#!/usr/bin/env node
// Checks that README.md and README.zh-CN.md list the same links in the same order,
// have no duplicate links, and that every link resolves.
// Usage: node scripts/check-links.mjs [--strict]

import { readFile } from "node:fs/promises";

const STRICT = process.argv.includes("--strict");
const FILES = ["README.md", "README.zh-CN.md"];
const LINK_RE = /\[[^\]]*\]\((https?:\/\/[^)\s]+)\)/g;
const BOT_PROTECTED = new Set([
  "x.com",
  "twitter.com",
  "reddit.com",
  "www.reddit.com",
  "lovable.dev",
  "replit.com",
  "emergent.sh",
  "onesvibe.app",
  "deeplearning.ai",
  "www.deeplearning.ai",
]);

const extract = (markdown) => [...markdown.matchAll(LINK_RE)].map((m) => m[1].replace(/[.,;]$/, ""));

const docs = await Promise.all(FILES.map(async (f) => [f, extract(await readFile(new URL(`../${f}`, import.meta.url), "utf8"))]));
const [[, enLinks], [, zhLinks]] = docs;

const errors = [];
const warnings = [];

// 1. Duplicate links inside each file.
for (const [file, links] of docs) {
  const seen = new Set();
  for (const link of links) {
    if (seen.has(link)) errors.push(`duplicate link in ${file}: ${link}`);
    seen.add(link);
  }
}

// 2. Parity between the two language versions (same links, same order).
if (enLinks.length !== zhLinks.length) {
  errors.push(`link count differs: README.md has ${enLinks.length}, README.zh-CN.md has ${zhLinks.length}`);
} else {
  for (let i = 0; i < enLinks.length; i++) {
    if (enLinks[i] !== zhLinks[i]) {
      errors.push(`link order differs at position ${i + 1}: README.md has ${enLinks[i]}, README.zh-CN.md has ${zhLinks[i]}`);
    }
  }
}

// 3. Link reachability.
async function check(url) {
  let lastError = "";
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(url, {
        redirect: "follow",
        signal: AbortSignal.timeout(20000),
        headers: {
          "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36",
          Accept: "text/html,application/xhtml+xml,application/json,*/*",
        },
      });
      await res.body?.cancel();
      return { url, status: res.status };
    } catch (error) {
      lastError = error?.name === "TimeoutError" ? "timeout" : (error?.cause?.code ?? error?.message ?? String(error));
    }
  }
  return { url, status: 0, error: lastError };
}

async function runPool(items, worker, size) {
  const results = [];
  let next = 0;
  await Promise.all(Array.from({ length: size }, async () => {
    while (next < items.length) {
      const index = next++;
      results[index] = await worker(items[index]);
    }
  }));
  return results;
}

const results = await runPool([...new Set(enLinks)], check, 6);
let ok = 0;

for (const { url, status, error } of results) {
  const host = new URL(url).hostname;
  if (status >= 200 && status < 400) {
    ok++;
  } else if (status === 0) {
    warnings.push(`unreachable (${error}): ${url}`);
  } else if (BOT_PROTECTED.has(host) && [403, 429, 999].includes(status)) {
    warnings.push(`bot-protected (${status}): ${url}`);
  } else if (status === 429 || status === 999) {
    warnings.push(`rate-limited (${status}): ${url}`);
  } else if (status >= 500) {
    warnings.push(`server error (${status}): ${url}`);
  } else {
    errors.push(`dead link (${status}): ${url}`);
  }
}

console.log(`Checked ${results.length} links: ${ok} ok, ${warnings.length} warnings, ${errors.length} errors`);
for (const w of warnings) console.warn(`WARN  ${w}`);
for (const e of errors) console.error(`ERROR ${e}`);

if (errors.length > 0 || (STRICT && warnings.length > 0)) process.exit(1);

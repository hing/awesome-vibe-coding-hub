# Contributing

Thanks for helping grow this list. Issues and pull requests are both welcome.

## What belongs here

Entries must fit one of the two parts of this hub, and the boundary is strict:

1. **Vibe-Coded Projects (Part 1)** — shipped products whose authors state the code was written by AI agents. One entry per product, linked to the live app when there is one (otherwise its repository), filed under web app, desktop/mobile app, game, developer tool, or system/experiment. Tools that help you vibe-code belong in Part 2, even if they were themselves vibe-coded.
2. **Vibe Coding Resources (Part 2)** — builders, agents, skills, spec and context tooling, design polish, templates, quality checks, learning material and communities. Galleries, directories and awesome lists live in the last section of Part 2, not in Part 1.

Please keep the list opinionated. Before proposing an entry, check that it is:

- Related to vibe coding or AI-assisted building, not general software development.
- Public, reachable, and linked to its canonical source (the repository or the official website).
- Actively maintained and not archived. Archived projects are removed, even popular ones.
- Not already on the list. Duplicate links are rejected by CI.

## Adding an entry

1. Pick the section that fits best. If nothing fits, open an issue to discuss a new section first.
2. Use the exact item format:

   ```markdown
   - [Name](https://example.com) - Short, factual description ending with a period.
   ```

3. Keep descriptions short (one sentence), neutral and specific about what the thing does. No marketing language, no emoji, no star counts.
4. Include only one link per item.
5. Add the entry to **both** [README.md](./README.md) and [README.zh-CN.md](./README.zh-CN.md), in the same position, with the same link and an accurate Chinese description.
6. If the entry introduces a new section or subsection, update the table of contents in both READMEs as well.

## Before opening a pull request

Run the same checks as CI:

```bash
npx --yes awesome-lint
node scripts/check-links.mjs
```

- `awesome-lint` validates the format of `README.md`.
- `check-links.mjs` checks that every link resolves and that both READMEs list the same links in the same order.

Fix any failures reported as errors before submitting.

## Review process

Maintainers review pull requests for relevance, accuracy and wording. A pull request may be declined if an entry duplicates an existing one, points to an unmaintained project, or reads like promotion rather than documentation. Link degrades are re-checked on a weekly schedule, so entries can be removed later without notice.

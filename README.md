# Awesome Vibe Coding Hub [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

> A curated list of things built with vibe coding and the resources that make vibe coding work: builders, agents, skills, specs, context tooling, design polish and learning material.

**English** | [简体中文](./README.zh-CN.md)

Vibe coding is the practice of describing what you want and letting an AI model write, run and fix the code. This hub is split into two parts so outputs and inputs never mix:

- **Vibe-Coded Projects (Part 1)** are things that exist because someone vibe-coded them: apps, games, tools and systems whose authors state the code was written by AI agents.
- **Vibe Coding Resources (Part 2)** are things that help you vibe-code or catalogue its output: builders, agents, skills, specs, design polish, reviews, courses and directories. They are inputs, not outputs.

Every entry was verified against its source repository or website at the time of writing.

## Contents

- [Start Here](#start-here)
- [Vibe-Coded Projects (Part 1)](#vibe-coded-projects-part-1)
  - [Web apps and SaaS](#web-apps-and-saas)
  - [Desktop and mobile apps](#desktop-and-mobile-apps)
  - [Games](#games)
  - [Developer tools and utilities](#developer-tools-and-utilities)
  - [Systems, hardware and experiments](#systems-hardware-and-experiments)
- [Vibe Coding Resources (Part 2)](#vibe-coding-resources-part-2)
  - [Builders and editors](#builders-and-editors)
  - [Coding agents and terminal tools](#coding-agents-and-terminal-tools)
  - [Specs, context and standards](#specs-context-and-standards)
  - [Agent skills and extensions](#agent-skills-and-extensions)
  - [Design and anti-slop](#design-and-anti-slop)
  - [Templates and starters](#templates-and-starters)
  - [Quality and security](#quality-and-security)
  - [Learning and community](#learning-and-community)
  - [Galleries, directories and awesome lists](#galleries-directories-and-awesome-lists)

## Start Here

- [Vibe coding (Wikipedia)](https://en.wikipedia.org/wiki/Vibe_coding) - Definition, origin and criticism of the term.
- [Andrej Karpathy's original post](https://x.com/karpathy/status/1886192184808149383) - The post that coined "vibe coding".
- [Not all AI-assisted programming is vibe coding](https://simonwillison.net/2025/Mar/19/vibe-coding/) - Simon Willison's essay on where vibe coding ends and engineering begins.

## Vibe-Coded Projects (Part 1)

100 shipped products whose authors state AI wrote the code. Grouped by what they are; galleries and directories that track new ones are listed at the end of Part 2.

### Web apps and SaaS

- [MenuGen](https://www.menugen.app) - Take a photo of a restaurant menu and get AI-generated images for every dish; built by Andrej Karpathy.
- [isometric.nyc](https://isometric.nyc) - Giant isometric pixel-art map of New York City built with coding agents and no hand-written code.
- [TikZ Editor](https://tikz.dev/editor/) - WYSIWYG editor for LaTeX TikZ figures, built almost entirely by Codex.
- [ASCII Tree Editor](https://asciitree.reorx.com) - Draw and edit ASCII tree diagrams, vibe-coded with Claude Code.
- [Draw a Fish](https://drawafish.com) - Sketch a fish and watch it swim in a shared tank with everyone else's.
- [DummyForms](https://dummyforms.com) - No-code form builder with drag-and-drop and AI form generation; won a Lovable hackathon.
- [Beatseek](https://beatseek.io) - Unified music search with advanced filtering across streaming platforms.
- [GeneGuessr](https://geneguessr.brinedew.bio) - Daily biology puzzle made with Claude by a biologist.
- [MoleCheck](https://molecheck.info) - Skin cancer learning app by a dermatologist, coded with Gemini in a few hours.
- [CarbScan](https://carbscan.ai) - AI carbohydrate counting app for managing diabetes and blood glucose.
- [Mealmuse](https://mealmuse.ai) - AI meal planner that creates recipes from photos of your fridge or pantry.
- [CrossCanon](https://www.crosscanon.com) - Semantic search across the full text of the Bible.
- [Mixcard](https://mixcard.me) - Turns Spotify playlists into printable vintage-style postcards with QR codes.
- [Uncurl.dev](https://uncurl.dev) - Turns curl commands into shareable links that anyone can run.
- [Spikelog](https://spikelog.com) - Simple metrics charts for scripts, cron jobs and MVPs, built in a day with Cursor.
- [Babel Life](https://babel-life.netlify.app) - Bilingual reading site based on Borges' Library of Babel, where each of 81 books is a complete life.
- [Flowbound](https://www.flowbound.app) - Psychology-based productivity app with exercises for overcoming procrastination.
- [IntervalKit](https://projects.alesh.com/intervalkit/) - Learn scales, chords and how they combine, for guitar and other instruments.
- [Nebula](https://bryanjj.github.io/nebula/) - Real-time 4D fractal explorer in the browser using WebGPU.
- [Time Tracker](https://time.wisdemic.com) - Simple time tracking for productivity.
- [Standup Buddy](https://standup-buddy.lovable.app) - Randomizes a team's standup order with a single click.
- [Foundertrace](https://foundertrace.com) - Maps chains of YC startups founded by former employees of other YC startups.
- [Paddles.ai](https://www.paddles.ai) - Tracks and analyzes pickleball matches with AI-powered insights.
- [My Baby Logger](https://mybabylogger.com) - Tracks feedings, sleep, diapers and medications for newborns.
- [Plinq](https://plinq.com.br) - Brazilian women's safety platform for instant access to public criminal records.
- [Refetch](https://refetch.io) - Open-source alternative to Hacker News for exploring tech discussions.
- [NextReset](https://nextreset.ai/) - Tracks observed Codex reset history alongside official incident sources.
- [NanoBananaEditor](https://github.com/markfulton/NanoBananaEditor) - AI image generator and editor powered by Gemini 2.5 Flash.
- [bidboard.games](https://bidboard.games) - Pay-to-rank leaderboard for game sites, ranked by how much each has paid.
- [LunchBox Buddy](https://joyful-froyo-b4482b.netlify.app) - AI school lunch suggestions from photos of your fridge.
- [Lash Tracker](https://lash-map-tracker.replit.app) - Tracks eyelash styles and application methods with photos.

### Desktop and mobile apps

- [Context](https://github.com/indragiek/Context) - Native macOS client for testing and debugging MCP servers, built with Claude Code.
- [Davit](https://davit.app) - Native Mac app for managing Apple containers, mostly vibe-coded.
- [ASCIIKeyboard](https://github.com/levz0r/ASCIIKeyboard) - macOS menu bar app that transforms typing into ASCII art with FIGlet fonts.
- [Musicwall](https://apps.microsoft.com/detail/9nbkrvxhdpvw) - Organizes music, YouTube and local videos into thematic memory walls on a virtual turntable.
- [Nano-Banana-Desktop](https://github.com/danielrosehill/Nano-Banana-Desktop) - Linux desktop AI image editing utility.
- [Alook](https://github.com/alookai/alook) - Team chat where people and local coding agents share channels, built with Claude Code.
- [Klakk](https://tryklakk.com/en/keyboard-sounds/) - Plays mechanical keyboard sounds as you type on Mac and Windows.
- [Dog-e-dex](https://apps.apple.com/app/dog-e-dex/id6741032284) - iOS app that identifies and collects dog breeds from photos.
- [Pouched](https://apps.apple.com/us/app/nicotine-pouch-tracker-pouched/id6740014859) - iOS tracker for tapering nicotine pouch usage.
- [IPVIO-Stream](https://github.com/Emrodev/IPVIO-Stream) - IPTV player for Android TV, Google TV, Fire TV and phones, vibecoded with Claude.
- [ai-novelist](https://github.com/FlickeringLamp/ai-novelist) - Chinese desktop writing tool exploring vibe coding in creative writing, with RAG, MCP and skills.

### Games

- [Fly](https://fly.pieter.com) - Free-to-play multiplayer flight sim with dogfights, 100% made with AI.
- [FULL SEND](https://fullsend.game) - Instant-loading 2D multiplayer racer built with Cursor.
- [The Great Taxi Assignment](https://great-taxi-assignment.netlify.app) - Retro 3D taxi sim that won first place at the 2025 Vibe Coding Game Jam.
- [A Game About Capybaras Delivering Food](https://capybara-vibejam26.leocoout.dev) - Cozy multiplayer open world where capybaras deliver food by scooter; Vibe Jam 2026 winner, built with Claude Code.
- [WenWare](https://wen-ware.com) - Time-travel GeoGuessr on 360-degree historical scenes; Vibe Jam 2026 third place with Codex.
- [Eyrie](https://playeyrie.com) - Drop-in co-op wave roguelike about catching spirits and defending a shrine, built with Claude Code.
- [Kanso](https://www.kansogame.com) - Grow living digital bonsai trees in calm scenes; Vibe Jam 2026 Most Zen, made with Codex and Claude.
- [HALDANE-4](https://haldane4.denisbondare.com) - Short ASCII horror story about a solo descent beneath the Antarctic ice, built with Cursor.
- [BeetleJump](https://beetlejump.com) - Multiplayer platformer race to climb to the top, built with Claude Code.
- [Undersphere](https://playundersphere.com) - Multiplayer FPS fought inside a spherical world with shifting gravity, built with Cursor.
- [Null Range](https://nullrange.com) - Multiplayer first-person space dogfighting built with Cursor.
- [Vector Tango](https://www.vector-tango.com/play/) - Low-poly 3D air traffic control game with aerial combat; Vibe Jam 2025 third place.
- [Vibe Sail](https://vibesail.com) - Relaxing multiplayer 3D sailing simulator with exploration and cargo missions.
- [Swingers](https://swing.offmylawn.com) - Swing through a city with friends and compete to cause the most damage, built with Claude Code.
- [World of ClaudeCraft](https://worldofclaudecraft.com/) - Open-source, classic-style browser MMORPG with classes, quests, dungeons and PvP.
- [Three.js Quake](https://mrdoob.github.io/three-quake/) - Quake's shareware episode ported to the browser by the creator of Three.js, built with Claude.
- [Formula Minus One](https://fm1.moises.cloud/) - WebGPU futuristic racer inspired by F-Zero and Wipeout, built with Codex and Claude.
- [Draw Line Racing](https://drawlineracing.chyuang.com/) - Draw a racing line around country-shaped circuits, then watch your car drive it.
- [Swervle](https://swervle.com/) - Wordle-style daily racing game with a new 90-second procedural route every day.
- [San Francisco -- The Game](https://sf.thijs.gg/) - Explore San Francisco rebuilt from Apple Maps data, alone or with other players.
- [Concordia](https://concordia.davidveksler.com/explore/) - Walk through a full-scale rotating space city from family kitchen to shipyard.
- [Island Adventure](https://ja.sperdeboer.nl/island/) - Survive a plane crash by gathering, crafting, fishing, cooking and building a shelter.
- [MAGICAL.EXE](https://magical-exe.redmint.studio/) - Cozy magical-girl RPG inside a fake terminal where you type commands to explore the city.
- [Simple RTS](https://simple-rts.com/play) - Browser real-time strategy with gold, wood, bases, armies and online multiplayer.
- [VybeCiv](https://vaigames.com/vybeciv/) - Turn-based 4X that grows city-building on Earth into a Solar System simulation.
- [Paper Generals](https://papergenerals.com/) - Chess and xiangqi on hand-drawn notebook-paper boards with daily puzzles.
- [20-0](https://www.20-0.com/) - Draft an all-time NFL roster from random franchise eras and chase a perfect season.
- [EraGuessr](https://eraguessr.ai/play/daily) - Guess when and where a photorealistic historical scene is set, with a new scene every day.
- [Suika Game](https://suika.live/) - Drop and merge fruits in a physics jar with leaderboards, built with Cursor.
- [Word Spies](https://wordspies.com/) - Codenames-style word game where any seat can be a person or an LLM.
- [2 Minute Drill Game](https://2minutedrillgame.app/) - Call every play in a real late-game NFL drive and get graded on win probability.
- [Jigsaw Haiku](https://jigsawhaiku.com) - Daily jigsaw puzzle that reveals a haiku, coded entirely by Claude.
- [Pixel Pokemon](https://github.com/0xClouds/pixel_pokemon) - Browser pixel-art Pokemon-style game built with Next.js and TypeScript.
- [Tower of Time](https://github.com/maciej-trebacz/tower-of-time-game) - Tower defense game with time-rewind mechanics, about 95% of the codebase written by AI.
- [Neon Zenith](https://github.com/billpwchan/neon-zenith) - Cyberpunk city flythrough built in a weekend with Claude Code.
- [Vibe Jet](https://github.com/cedrickchee/vibe-jet) - 3D multiplayer flying game created with Gemini 2.5 Pro through vibe coding.
- [Almost Surgery](https://almostsurgery.ragim.dev) - Darkly comic surgery simulator where you saw, cut and electrocute patients for money, built with Codex.
- [Quasar Saz](https://github.com/cleak/quasar-saz/releases/tag/v1.1) - Six-stage action game Claude Code designed from a dog's random keystrokes.
- [FragByte](https://www.fragbyte.fun/) - Valorant-inspired arena shooter with a katana parry and grappling hook.
- [Midway: Open Pacific](https://midway.threenative.com/) - 3D flight combat with Pacific dogfights and carrier strikes in the browser.
- [OpenAero DFW](https://mutaafaziz.com/openaero/) - Fly a 737-800, Cessna 172S or F-16C over satellite imagery of Dallas-Fort Worth.
- [Utsuroi](https://utsuroi.billpwchan.art/) - Walk a Kyoto house and garden where scrolling is the clock, from before dawn to night.
- [Halcyon](https://halcyon.billpwchan.art) - Walk, swim, sail and fly around a tropical atoll from sunrise to bioluminescent night.
- [Emoji Sim](https://emojisim.com/) - Watch emoji villagers gather wood, wool and meat and place buildings to grow a village.
- [Hoardborn](https://hoardborn.com/) - Idle action RPG with procedural dungeons, loot crafting and helper characters.
- [Ink Side Down](https://arkai.win/games/ink-side-down/) - Daily browser logic puzzle where you roll a cube so its inked side prints only the marked squares.

### Developer tools and utilities

- [micasa](https://github.com/micasa-dev/micasa) - Track home maintenance, projects and appliances from the terminal, written almost entirely by AI agents.
- [pgs-release](https://connollydavid.github.io/pgs-release/) - Adds text-to-Blu-ray PGS subtitle encoding to FFmpeg, closing a gap open since 2014.
- [Faceoff](https://www.vincentgregoire.com/faceoff/) - Follow live NHL games, standings and stats in the terminal, vibe-coded with Claude Code.
- [Markdown Printer](https://github.com/levz0r/markdown-printer) - Browser extension that converts and saves web pages as formatted Markdown files.
- [treepilot](https://github.com/smestern/treepilot) - Hacky, vibecoded AI genealogy research agent built on the GitHub Copilot SDK.
- [DeepSeek OCR App](https://github.com/rdumasia303/deepseek_ocr_app) - React plus FastAPI OCR web application described by its author as a quick vibe-coded app.

### Systems, hardware and experiments

- [CleanYourTV](https://github.com/Gathin23/cleanyourtv) - Debloats Android or Google TV over Wi-Fi and replaces the ad-filled launcher; written with Claude Code.
- [VibeOS](https://github.com/kaansenol5/VibeOS) - Hobby operating system for AArch64, vibecoded from scratch with Claude Code.
- [vib-OS](https://github.com/viralcode/vib-OS) - Multi-architecture operating system with a custom kernel, built by vibecoding.
- [Vibe](https://github.com/holoduke/Vibe) - Open-world 3D game and its C++20/Vulkan engine, with every line of code written by AI agents.
- [tg-ws-proxy-rs](https://github.com/valnesfjord/tg-ws-proxy-rs) - Rust WebSocket bridge proxy for Telegram MTProto, vibecoded as a port of an existing project.
- [vibe-mouse](https://github.com/CSCB/vibe-mouse) - Vibecoded interactive mouse project paired with an open-source robot actuator and mobile monitoring.

## Vibe Coding Resources (Part 2)

Inputs for the practice: what you use before, during and after vibe coding, plus directories that catalogue its output.

### Builders and editors

- [Lovable](https://lovable.dev/) - Idea-to-app builder for full-stack web applications.
- [Bolt](https://bolt.new/) - Prompt, run, edit and deploy web and mobile apps in the browser.
- [v0](https://v0.app/) - Vercel's AI builder for full-stack web apps and agents.
- [Replit](https://replit.com/) - Cloud development environment whose agent builds apps from a description.
- [Google AI Studio](https://aistudio.google.com/) - Prompt-based app prototyping with Gemini models.
- [Firebase Studio](https://studio.firebase.google.com/) - Google's agentic cloud environment for full-stack AI apps.
- [Emergent](https://emergent.sh/) - Multi-agent builder that plans, codes, tests and deploys full-stack apps.
- [Rork](https://rork.com/) - Builds React Native and Expo mobile apps from prompts.
- [Dyad](https://github.com/dyad-sh/dyad) - Free local AI app builder positioned as a self-hosted alternative to v0, Lovable, Replit and Bolt.
- [bolt.diy](https://github.com/stackblitz-labs/bolt.diy) - Open-source Bolt that works with any LLM provider.
- [VibeSDK](https://github.com/cloudflare/vibesdk) - Cloudflare's open-source platform for building your own vibe-coding platform.
- [Freebuff](https://github.com/CodebuffAI/freebuff) - Free coding agent for desktop, terminal, browser and full-stack deployment.
- [Convex Chef](https://github.com/convex/chef) - AI app builder with a backend built in.
- [sandboxd](https://github.com/tastyeffectco/sandboxd) - Self-hosted app builder that runs agents in isolated sandboxes with live preview URLs.
- [Cursor](https://cursor.com/) - AI code editor with agents, tab completion and a plugin ecosystem.
- [Windsurf](https://windsurf.com/) - Agentic IDE built around Cascade and Supercomplete.
- [Google Antigravity](https://antigravity.google/) - Google's agentic development platform for orchestrating multiple agents.
- [Kiro](https://kiro.dev/) - Spec-driven AI IDE from AWS.
- [Trae](https://www.trae.ai/) - ByteDance's AI IDE with a natural-language builder mode.
- [Zed](https://zed.dev/) - Rust-based editor with built-in AI agents and real-time collaboration.
- [GitHub Copilot](https://github.com/features/copilot) - AI pair programmer and coding agent across VS Code, JetBrains and GitHub.

### Coding agents and terminal tools

- [Claude Code](https://github.com/anthropics/claude-code) - Anthropic's agentic coding tool that lives in the terminal and understands your codebase.
- [Codex](https://github.com/openai/codex) - OpenAI's coding agent that runs in your terminal.
- [Gemini CLI](https://github.com/google-gemini/gemini-cli) - Google's open-source terminal agent with MCP support.
- [Qwen Code](https://github.com/QwenLM/qwen-code) - Open-source coding agent for terminal, IDE, desktop and browser.
- [Kimi Code](https://github.com/MoonshotAI/kimi-code) - Moonshot AI's coding agent CLI, successor to the archived kimi-cli.
- [OpenCode](https://github.com/sst/opencode) - Open-source coding agent that works with any model.
- [Aider](https://github.com/Aider-AI/aider) - Git-first AI pair programming in the terminal.
- [Goose](https://github.com/block/goose) - Block's extensible on-machine agent that connects to tools over MCP.
- [OpenHands](https://github.com/All-Hands-AI/OpenHands) - Open-source AI-driven development agent with CLI, GUI and cloud modes.
- [Crush](https://github.com/charmbracelet/crush) - Terminal coding agent with a polished TUI.
- [Cline](https://github.com/cline/cline) - Autonomous coding agent available as an IDE extension, CLI or SDK.
- [Kilo Code](https://github.com/Kilo-Org/kilocode) - All-in-one agentic engineering platform and open-source coding agent.
- [Continue](https://github.com/continuedev/continue) - Open-source IDE extensions, CLI and source-controlled AI checks for CI.
- [avante.nvim](https://github.com/yetone/avante.nvim) - Cursor-like AI workflow inside Neovim.
- [codecompanion.nvim](https://github.com/olimorris/codecompanion.nvim) - AI-assisted coding for Neovim with agents and slash commands.
- [vibe-kanban](https://github.com/BloopAI/vibe-kanban) - Kanban board for managing and orchestrating coding agents.
- [claude-squad](https://github.com/smtg-ai/claude-squad) - Manages multiple terminal agents such as Claude Code, Codex, OpenCode and Amp.
- [Superset](https://github.com/superset-sh/superset) - Orchestrates many coding agents in parallel on your own subscriptions.
- [Parallel Code](https://github.com/johannesjo/parallel-code) - Runs agent CLIs in parallel Git worktrees and shows what each one changed.
- [t3code](https://github.com/pingdotgg/t3code) - Controls Claude Code, Codex and other agents from any computer or phone.
- [CCPM](https://github.com/automazeio/ccpm) - Project management for agents using GitHub Issues and Git worktrees for parallel execution.
- [Claude Task Master](https://github.com/eyaltoledano/claude-task-master) - AI task management that drops into Cursor, Lovable, Windsurf, Roo and others.
- [HAPI](https://github.com/tiann/hapi) - Self-hosted hub for running Claude Code, Codex and other coding agents locally, with remote control from native iOS and Android apps, web/PWA and Telegram.

### Specs, context and standards

- [Spec Kit](https://github.com/github/spec-kit) - GitHub's toolkit for spec-driven development with coding agents.
- [OpenSpec](https://github.com/Fission-AI/OpenSpec) - Spec-driven development for AI coding assistants.
- [BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD) - Agile, agent-based method for AI-driven development.
- [GSD Core](https://github.com/open-gsd/gsd-core) - Spec-driven workflow that takes agents from plan to verified ship; successor to the archived get-shit-done project.
- [cc-sdd](https://github.com/gotalab/cc-sdd) - Minimal spec-driven harness with Agent Skills for Claude Code, Codex, Cursor and others.
- [awesome-ralph](https://github.com/snwfdhmp/awesome-ralph) - Resources on Ralph, the technique of running coding agents in loops until specs are met.
- [Context7](https://github.com/upstash/context7) - Injects up-to-date, version-specific library documentation into agent context.
- [Graphify](https://github.com/Graphify-Labs/graphify) - Turns a codebase, docs, SQL schemas, configs and PDFs into a queryable knowledge graph.
- [Understand Anything](https://github.com/KnowifyLab/Understand-Anything) - Turns any codebase into an interactive knowledge graph you can explore and question.
- [claude-context](https://github.com/zilliztech/claude-context) - Code-search MCP that makes a whole codebase available as context.
- [Headroom](https://github.com/headroomlabs-ai/headroom) - Compresses tool outputs, logs, files and RAG chunks before they reach the model.
- [Floorplan](https://github.com/haydenschmitty/floorplan) - Interactive plain-English map of a codebase drawn by Claude or Codex.
- [AGENTS.md](https://agents.md/) - Open format for guiding coding agents, stewarded by the Linux Foundation.
- [llms.txt](https://llmstxt.org/) - Proposal for a markdown file that helps language models use your website.

### Agent skills and extensions

- [Agent Skills](https://github.com/anthropics/skills) - Anthropic's public repository of Agent Skills.
- [Superpowers](https://github.com/obra/superpowers) - Agentic skills framework and software development methodology.
- [Matt Pocock's skills](https://github.com/mattpocock/skills) - Skills for real engineers, straight from the author's `.agents` directory.
- [Addy Osmani's agent-skills](https://github.com/addyosmani/agent-skills) - Production-grade engineering skills for coding agents.
- [wshobson/agents](https://github.com/wshobson/agents) - Marketplace of plugins, agents, skills and commands for Claude Code, Codex, Cursor and more.
- [VoltAgent claude-code-skills](https://github.com/VoltAgent/claude-code-skills) - Curated collection of 1000+ agent skills from official teams and the community.
- [awesome-copilot](https://github.com/github/awesome-copilot) - Community-contributed instructions, agents, skills and configurations for GitHub Copilot.
- [claude-code-statusline](https://github.com/levz0r/claude-code-statusline) - Customizable Claude Code statusline showing session info, token usage and cost.
- [html-to-markdown-mcp](https://github.com/levz0r/html-to-markdown-mcp) - MCP server that converts HTML content to Markdown with Turndown.js.
- [skills.sh](https://skills.sh/) - Agent Skills directory and CLI for installing skills across agent platforms.

### Design and anti-slop

- [DESIGN.md specification](https://github.com/google-labs-code/design.md) - Google's format specification for describing a visual identity to coding agents.
- [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) - Collection of DESIGN.md analyses of popular brand design systems.
- [Impeccable](https://github.com/pbakaus/impeccable) - Design vocabulary for coding agents: polish, critique, audit and slop-catching.
- [taste-skill](https://github.com/Leonxlnx/taste-skill) - Skills that give agents art direction, reference images and browser checks instead of generic AI pages.
- [anti-slop](https://github.com/miqdadbadjuber/anti-slop) - Rules for filtering generic AI-generated UI designs, text and code.
- [unslop](https://github.com/heydamir/unslop) - Skill that turns vibecoded, AI-looking UI into a designed interface.
- [Emil Kowalski's skills](https://github.com/emilkowalski/skills) - Design engineering skills for designers and engineers.
- [Onlook](https://github.com/onlook-dev/onlook) - Open-source AI-first design tool for visually building and editing code.
- [Open Design](https://github.com/nexu-io/open-design) - Local-first collaborative AI design agent workspace.

### Templates and starters

- [vibe-coding-prompt-template](https://github.com/KhazP/vibe-coding-prompt-template) - Templates and workflow for generating PRDs, tech designs and MVPs in AI IDEs.
- [UllrAI SaaS Starter](https://github.com/UllrAI/SaaS-Starter) - Full-stack SaaS starter kit developed entirely via vibe coding.
- [OpenVibeCoding](https://github.com/TencentCloudBase/OpenVibeCoding) - Tencent CloudBase's open vibecoding template.
- [Better-Fullstack](https://github.com/Marve10s/Better-Fullstack) - Scaffolds full-stack apps with a visual builder and CLI across several languages.
- [awesome-vibe-coding-websites](https://github.com/liyupi/awesome-vibe-coding-websites) - Library of 1,100+ AI website templates, shadcn components, motion effects and DESIGN.md files.
- [awesome-cursorrules](https://github.com/PatrickJS/awesome-cursorrules) - Curated `.cursorrules` configuration files for the Cursor editor.

### Quality and security

- [Open Code Review](https://github.com/alibaba/open-code-review) - Alibaba's hybrid code review tool combining deterministic pipelines with an LLM agent.
- [gstack](https://github.com/garrytan/gstack) - Review, QA, a destructive-command guard and evidence-carrying PRs for agent-written code.
- [SecureVibes](https://github.com/anshumanbh/securevibes) - Security system for protecting vibecoded applications.
- [vibe-security-skill](https://github.com/raroque/vibe-security-skill) - Agent skill that audits vibe-coded apps for common AI-introduced vulnerabilities.
- [AXguard](https://github.com/awarexone/AXguard) - Open-source scanner that finds and fixes vulnerabilities in vibe-coded projects before shipping.
- [Gentleman Guardian Angel](https://github.com/Gentleman-Programming/gentleman-guardian-angel) - Provider-agnostic AI code review that enforces your coding standards.

### Learning and community

- [easy-vibe](https://github.com/datawhalechina/easy-vibe) - Datawhale's Vibe Coding 101 course for AI product builders.
- [vibe-vibe](https://github.com/datawhalechina/vibe-vibe) - Systematic vibe coding tutorial that goes from zero to full-stack.
- [AI Guide (liyupi)](https://github.com/liyupi/ai-guide) - Chinese AI resource compendium with a zero-based vibe coding tutorial.
- [how-to-vibecoding](https://github.com/1EchA/how-to-vibecoding) - Chinese tutorial series on vibecoding, MCP, Skills and multi-agent collaboration.
- [CS146S 中文版](https://github.com/szwango/CS146S_CN) - Chinese edition of the CS146S course materials, assignments and vibe coding tooling.
- [claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) - From vibe coding to agentic engineering: practices for Claude Code.
- [claude-code-ultimate-guide](https://github.com/FlorianBruniaux/claude-code-ultimate-guide) - Comprehensive Claude Code guide covering agentic workflows, hooks, skills and MCP.
- [claude-code-for-beginners](https://github.com/koki7o/claude-code-for-beginners) - Beginner's course on AI-powered development with Claude Code.
- [context-engineering-intro](https://github.com/coleam00/context-engineering-intro) - Introduction to context engineering, the discipline behind reliable agentic coding.
- [vibe-coding guide (EnzeD)](https://github.com/EnzeD/vibe-coding) - Best practices and tips for the original prompt-driven style of vibe coding.
- [ai-assisted-engineering](https://github.com/JohnCrickett/ai-assisted-engineering) - A guide to AI-assisted software engineering.
- [Vibe Coding 101 with Replit](https://www.deeplearning.ai/short-courses/vibe-coding-101-with-replit/) - DeepLearning.AI short course.
- [r/vibecoding](https://www.reddit.com/r/vibecoding/) - Subreddit for vibe coding discussions and showcases.
- [r/ChatGPTCoding](https://www.reddit.com/r/ChatGPTCoding/) - Subreddit about coding with LLM assistants.
- [Vibe Coding Forem](https://vibe.forem.com/) - Community forum for AI-assisted development.
- [Vibehackers](https://vibehackers.io) - Directory of Claude Code plugins, skills, agents and commands.
- [GitHub topic: vibe-coding](https://github.com/topics/vibe-coding) - Repositories tagged with the vibe-coding topic.

### Galleries, directories and awesome lists

Collections of vibe-coded projects and of vibe coding resources. Start at the first group if you want to browse finished work, and at the second if you want more tooling and reading.

- [awesome-vibecoded-apps](https://github.com/levz0r/awesome-vibecoded-apps) - Real apps built with vibe coding using Claude Code, Cursor, Lovable and others; also published as a link-checked site.
- [awesome-vibe-coded-apps](https://github.com/JefferyLee/awesome-vibe-coded-apps) - Curated vibe-coded web apps, machine-verified and regenerated every few days.
- [awesome-ai-built-games](https://github.com/lappemic/awesome-ai-built-games) - Playable games built with coding agents such as Claude Code, Cursor, Codex, Gemini and Grok.
- [awesome-vibe-games](https://github.com/yldm-ai/awesome-vibe-games) - Index of browser games people vibe-coded and shared on X, with model, creator and play link.
- [RemadeByAI](https://remadebyai.com) - Directory of 600+ apps and games built with AI, noting how AI helped build each one.
- [BuiltByVibe](https://builtbyvibe.dev) - Community directory for discovering apps built with AI coding tools.
- [Vibe Jam](https://vibejam.com/) - Annual browser game jam where AI must write most of the code, with 2,000+ entries across 2025 and 2026.
- [awesome-vibe-coding (filipecalegario)](https://github.com/filipecalegario/awesome-vibe-coding) - One of the most popular vibe coding reference lists, available in several languages.
- [awesome-vibe-coding (awesome-vibe-coding)](https://github.com/awesome-vibe-coding/awesome-vibe-coding) - Hand-picked collection of tools and resources for vibe coding.
- [awesome-vibe-coding (taskade)](https://github.com/taskade/awesome-vibe-coding) - Tools and resources with a focus on app builders, editors and workflows.
- [awesome-vibe-coding-resources](https://github.com/acvnace/awesome-vibe-coding-resources) - Curated resources for vibe coding.
- [awesome-vibe-coding-tools](https://github.com/jiji262/awesome-vibe-coding-tools) - Plugins, IDEs and development tools for AI-assisted coding.
- [awesome-agent-ecosystem](https://github.com/0xWelt/awesome-agent-ecosystem) - Coding harnesses, vibe-coding communities and the tools agents call.
- [awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code) - Curated resources for Claude Code.
- [awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills) - Curated Claude Skills, resources and related tools.

## Contributing

Contributions are welcome. Read the [contribution guidelines](CONTRIBUTING.md) before opening a pull request.

The list is released under CC0 1.0; see [LICENSE](LICENSE).

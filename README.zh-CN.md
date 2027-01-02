# Awesome Vibe Coding Hub [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

> 精选用 Vibe Coding 做出来的项目，以及让 Vibe Coding 更好用的资源：构建器、Agent、Skills、规格文档、上下文工具、设计打磨与学习材料。

[English](./README.md) | **简体中文**

Vibe Coding 指用自然语言描述需求，让 AI 模型直接写代码、运行并修复。为避免产出与输入混在一起，本仓库分成两部分：

- **Vibe Coding 成品（第一部分）** 是因为有人用 Vibe Coding 而存在的东西：应用、游戏、工具与系统，作者明确说明代码由 AI Agent 编写。
- **Vibe Coding 资源（第二部分）** 是帮你做 Vibe Coding 或整理其产出的东西：构建器、Agent、Skills、规格、设计打磨、代码评审、课程与导航站。它们是输入，不是产出。

所有条目在收录时都核对过对应的源码仓库或官网。

## 目录

- [开始之前](#开始之前)
- [Vibe Coding 成品（第一部分）](#vibe-coding-成品第一部分)
  - [Web 应用与 SaaS](#web-应用与-saas)
  - [桌面与移动应用](#桌面与移动应用)
  - [游戏](#游戏)
  - [开发者工具与实用工具](#开发者工具与实用工具)
  - [系统、硬件与实验性项目](#系统硬件与实验性项目)
- [Vibe Coding 资源（第二部分）](#vibe-coding-资源第二部分)
  - [构建器与编辑器](#构建器与编辑器)
  - [编码 Agent 与终端工具](#编码-agent-与终端工具)
  - [规范、上下文与标准](#规范上下文与标准)
  - [Agent Skills 与扩展](#agent-skills-与扩展)
  - [设计与反 AI 味](#设计与反-ai-味)
  - [模板与起步套件](#模板与起步套件)
  - [质量与安全](#质量与安全)
  - [学习与社区](#学习与社区)
  - [合集、导航与 Awesome 列表](#合集导航与-awesome-列表)

## 开始之前

- [Vibe coding（维基百科）](https://en.wikipedia.org/wiki/Vibe_coding) - 这个词的定义、起源与争议。
- [Andrej Karpathy 的原帖](https://x.com/karpathy/status/1886192184808149383) - 首次提出 "vibe coding" 的帖子。
- [并非所有 AI 辅助编程都是 Vibe Coding](https://simonwillison.net/2025/Mar/19/vibe-coding/) - Simon Willison 谈 Vibe Coding 与工程实践的边界。

## Vibe Coding 成品（第一部分）

100 个已上线、作者明确说明由 AI 编写代码的作品，按品类归类；持续追踪新作品的合集与导航站列在第二部分的最后。

### Web 应用与 SaaS

- [MenuGen](https://www.menugen.app) - 拍下餐厅菜单，为每道菜生成配图，由 Andrej Karpathy 打造。
- [isometric.nyc](https://isometric.nyc) - 巨幅等距像素风纽约地图，完全由编码 Agent 生成，没有手写代码。
- [TikZ Editor](https://tikz.dev/editor/) - LaTeX TikZ 图形的所见即所得编辑器，几乎完全由 Codex 编写。
- [ASCII Tree Editor](https://asciitree.reorx.com) - 绘制与编辑 ASCII 树状图，用 Claude Code Vibe Coding 完成。
- [Draw a Fish](https://drawafish.com) - 随手画一条鱼，看它在共享鱼缸里和其他人的鱼一起游动。
- [DummyForms](https://dummyforms.com) - 支持拖拽与 AI 生成的无代码表单构建器，Lovable 黑客松获奖作品。
- [Beatseek](https://beatseek.io) - 跨多个流媒体平台的统一音乐搜索与高级筛选工具。
- [GeneGuessr](https://geneguessr.brinedew.bio) - 一位生物学家用 Claude 做的每日生物学谜题。
- [MoleCheck](https://molecheck.info) - 皮肤科医生用 Gemini 几小时写出的皮肤癌科普应用。
- [CarbScan](https://carbscan.ai) - 面向糖尿病与血糖管理的 AI 碳水计数应用。
- [Mealmuse](https://mealmuse.ai) - 根据冰箱或储物柜照片生成食谱的 AI 膳食规划应用。
- [CrossCanon](https://www.crosscanon.com) - 对整本圣经全文做语义搜索。
- [Mixcard](https://mixcard.me) - 把 Spotify 歌单做成带二维码的复古风可打印明信片。
- [Uncurl.dev](https://uncurl.dev) - 把 curl 命令变成任何人都能运行的分享链接。
- [Spikelog](https://spikelog.com) - 为脚本、定时任务和 MVP 提供简单指标图表，用 Cursor 一天做完。
- [Babel Life](https://babel-life.netlify.app) - 基于博尔赫斯《巴别图书馆》的双语阅读站，81 本书各是一段完整人生。
- [Flowbound](https://www.flowbound.app) - 基于心理学的效率应用，用练习帮助克服拖延。
- [IntervalKit](https://projects.alesh.com/intervalkit/) - 面向吉他等乐器，学习音阶、和弦及其组合方式。
- [Nebula](https://bryanjj.github.io/nebula/) - 基于 WebGPU 的浏览器实时四维分形探索器。
- [Time Tracker](https://time.wisdemic.com) - 简洁的时间追踪工具。
- [Standup Buddy](https://standup-buddy.lovable.app) - 一键随机化团队站会发言顺序。
- [Foundertrace](https://foundertrace.com) - 梳理 YC 创业公司前员工创办下一家 YC 公司的关系链。
- [Paddles.ai](https://www.paddles.ai) - 用 AI 记录并分析你的匹克球比赛。
- [My Baby Logger](https://mybabylogger.com) - 记录新生儿喂养、睡眠、换尿布与用药。
- [Plinq](https://plinq.com.br) - 巴西女性安全平台，可即时查询公开犯罪记录。
- [Refetch](https://refetch.io) - 开源的 Hacker News 替代品，用于浏览技术讨论。
- [NextReset](https://nextreset.ai/) - 记录 Codex 额度重置情况并对照官方事故说明。
- [NanoBananaEditor](https://github.com/markfulton/NanoBananaEditor) - 基于 Gemini 2.5 Flash 的 AI 图像生成与编辑应用。
- [bidboard.games](https://bidboard.games) - 游戏站点的付费排名榜，按各家付费多少排序。
- [LunchBox Buddy](https://joyful-froyo-b4482b.netlify.app) - 根据冰箱照片给学校午餐出主意的 AI 应用。
- [Lash Tracker](https://lash-map-tracker.replit.app) - 用照片记录睫毛款式与操作手法。

### 桌面与移动应用

- [Context](https://github.com/indragiek/Context) - 原生 macOS 的 MCP 服务器测试与调试客户端，用 Claude Code 编写。
- [Davit](https://davit.app) - 管理 Apple 容器（container）的原生 Mac 应用，主要由 Vibe Coding 完成。
- [ASCIIKeyboard](https://github.com/levz0r/ASCIIKeyboard) - 把输入实时转成多种 FIGlet 字体 ASCII 艺术的 macOS 菜单栏应用。
- [Musicwall](https://apps.microsoft.com/detail/9nbkrvxhdpvw) - 把音乐、YouTube 与本地视频整理成主题回忆墙，并在虚拟唱机上播放。
- [Nano-Banana-Desktop](https://github.com/danielrosehill/Nano-Banana-Desktop) - Linux 桌面 AI 图像编辑工具。
- [Alook](https://github.com/alookai/alook) - 让真人和本地编码 Agent 同处一个频道的团队聊天工具，用 Claude Code 编写。
- [Klakk](https://tryklakk.com/en/keyboard-sounds/) - 在 Mac 与 Windows 上模拟机械键盘声的输入音效应用。
- [Dog-e-dex](https://apps.apple.com/app/dog-e-dex/id6741032284) - 拍照识别并收集犬种的 iOS 应用。
- [Pouched](https://apps.apple.com/us/app/nicotine-pouch-tracker-pouched/id6740014859) - 帮助逐步减少尼古丁袋使用的 iOS 记录应用。
- [IPVIO-Stream](https://github.com/Emrodev/IPVIO-Stream) - 面向 Android TV、Google TV、Fire TV 与手机的 IPTV 播放器，用 Claude Vibe Coding 完成。
- [ai-novelist](https://github.com/FlickeringLamp/ai-novelist) - 中文桌面写作工具，探索 Vibe Coding 在文学创作中的应用，含 RAG、MCP 与 skills。

### 游戏

- [Fly](https://fly.pieter.com) - 免费多人在线空战飞行模拟，100% 由 AI 制作。
- [FULL SEND](https://fullsend.game) - 秒开的 2D 多人在线赛车，用 Cursor 构建。
- [The Great Taxi Assignment](https://great-taxi-assignment.netlify.app) - 复古 3D 出租车模拟，2025 Vibe Coding Game Jam 第一名。
- [A Game About Capybaras Delivering Food](https://capybara-vibejam26.leocoout.dev) - 骑踏板车送外卖的卡皮巴拉多人开放世界，Vibe Jam 2026 冠军，用 Claude Code 制作。
- [WenWare](https://wen-ware.com) - 在 360° 历史场景中猜地点与年份的时光旅行版 GeoGuessr，Vibe Jam 2026 第三名，用 Codex 完成。
- [Eyrie](https://playeyrie.com) - 抓灵魂、守神龛的多人合作波次 Roguelike，用 Claude Code 制作。
- [Kanso](https://www.kansogame.com) - 在宁静场景里培育数字盆景，Vibe Jam 2026 最禅意奖，用 Codex 与 Claude 制作。
- [HALDANE-4](https://haldane4.denisbondare.com) - 潜入南极冰架之下的短篇 ASCII 恐怖故事，用 Cursor 构建。
- [BeetleJump](https://beetlejump.com) - 多人攀爬竞速平台跳跃游戏，用 Claude Code 制作。
- [Undersphere](https://playundersphere.com) - 在重力不断变化的球体内部对战的多人 FPS，用 Cursor 构建。
- [Null Range](https://nullrange.com) - 多人在线第一人称太空狗斗，用 Cursor 构建。
- [Vector Tango](https://www.vector-tango.com/play/) - 低多边形 3D 空管与空战游戏，Vibe Jam 2025 第三名。
- [Vibe Sail](https://vibesail.com) - 休闲向多人在线 3D 帆船模拟，含探索与货运任务。
- [Swingers](https://swing.offmylawn.com) - 和朋友在城市上空荡绳搞破坏，比谁造成的损失更大，用 Claude Code 制作。
- [World of ClaudeCraft](https://worldofclaudecraft.com/) - 开源的经典风格浏览器 MMORPG，含职业、任务、副本与 PvP。
- [Three.js Quake](https://mrdoob.github.io/three-quake/) - Three.js 作者借助 Claude 把 Quake 试玩章节移植到浏览器。
- [Formula Minus One](https://fm1.moises.cloud/) - 受 F-Zero 与 Wipeout 启发的 WebGPU 未来赛车，用 Codex 与 Claude 制作。
- [Draw Line Racing](https://drawlineracing.chyuang.com/) - 在按国家轮廓设计的赛道上画出行车线，再看车自己跑。
- [Swervle](https://swervle.com/) - Wordle 式的每日 90 秒程序化生成赛车谜题。
- [San Francisco -- The Game](https://sf.thijs.gg/) - 用 Apple Maps 数据重建的旧金山，可独自或与其他玩家一起探索。
- [Concordia](https://concordia.davidveksler.com/explore/) - 走进一座全尺寸旋转太空城市，从家庭厨房逛到船坞。
- [Island Adventure](https://ja.sperdeboer.nl/island/) - 坠机荒岛求生：采集、制作、钓鱼、烹饪并搭建庇护所。
- [MAGICAL.EXE](https://magical-exe.redmint.studio/) - 在伪终端里输入命令探索城市的魔法少女 RPG。
- [Simple RTS](https://simple-rts.com/play) - 浏览器即时战略：采金伐木、建基地、造兵并支持在线对战。
- [VybeCiv](https://vaigames.com/vybeciv/) - 从地球城市建设一路扩展到太阳系的回合制 4X。
- [Paper Generals](https://papergenerals.com/) - 画在笔记本纸上的国际象棋与中国象棋，附每日残局。
- [20-0](https://www.20-0.com/) - 从各队不同年代随机选人组建 NFL 历史阵容，冲击全胜赛季。
- [EraGuessr](https://eraguessr.ai/play/daily) - 猜测写实历史场景的拍摄年代与地点，每天更新。
- [Suika Game](https://suika.live/) - 在物理罐子里投放合并水果，带排行榜，用 Cursor 构建。
- [Word Spies](https://wordspies.com/) - 代号（Codenames）式猜词游戏，任意座位都可以是真人或 LLM。
- [2 Minute Drill Game](https://2minutedrillgame.app/) - 在真实 NFL 决胜时刻叫战术，并按胜率变化打分。
- [Jigsaw Haiku](https://jigsawhaiku.com) - 每天拼完一幅拼图，揭开一首俳句，完全由 Claude 编写。
- [Pixel Pokemon](https://github.com/0xClouds/pixel_pokemon) - 用 Next.js 与 TypeScript 写的像素风浏览器宝可梦游戏。
- [Tower of Time](https://github.com/maciej-trebacz/tower-of-time-game) - 带时间倒流机制的塔防游戏，约 95% 代码由 AI 编写。
- [Neon Zenith](https://github.com/billpwchan/neon-zenith) - 在浏览器里穿行雨夜赛博城市的作品，用一个周末配合 Claude Code 完成。
- [Vibe Jet](https://github.com/cedrickchee/vibe-jet) - 借助 Gemini 2.5 Pro，以 Vibe Coding 方式做出的 3D 多人在线飞行游戏。
- [Almost Surgery](https://almostsurgery.ragim.dev) - 黑色幽默的手术模拟：锯、切、电击病人换钱，用 Codex 制作。
- [Quasar Saz](https://github.com/cleak/quasar-saz/releases/tag/v1.1) - Claude Code 根据一只狗的随机敲键设计出的六关卡动作游戏。
- [FragByte](https://www.fragbyte.fun/) - 受 Valorant 启发的竞技场射击，带武士刀弹反与抓钩。
- [Midway: Open Pacific](https://midway.threenative.com/) - 浏览器里的 3D 太平洋空战与航母打击任务。
- [OpenAero DFW](https://mutaafaziz.com/openaero/) - 在达拉斯-沃斯堡真实卫星影像上驾驶 737-800、塞斯纳 172S 或 F-16C。
- [Utsuroi](https://utsuroi.billpwchan.art/) - 漫步京都宅邸与庭院，滚动即时间，从黎明走到夜晚。
- [Halcyon](https://halcyon.billpwchan.art) - 在热带环礁上步行、游泳、航行与飞行，从日出到发光夜晚。
- [Emoji Sim](https://emojisim.com/) - 看 emoji 村民采集木、毛、肉，并放置建筑发展村庄。
- [Hoardborn](https://hoardborn.com/) - 带程序化地下城、装备打造与随从角色的放置动作 RPG。
- [Ink Side Down](https://arkai.win/games/ink-side-down/) - 在浏览器里玩的每日逻辑解谜游戏：滚动方块，让着墨的一面只印在标记的格子上。

### 开发者工具与实用工具

- [micasa](https://github.com/micasa-dev/micasa) - 在终端里记录家庭维护、项目与家电，几乎完全由 AI Agent 编写。
- [pgs-release](https://connollydavid.github.io/pgs-release/) - 为 FFmpeg 补上蓝光 PGS 字幕编码，填补了自 2014 年以来的空白。
- [Faceoff](https://www.vincentgregoire.com/faceoff/) - 在终端里查看 NHL 实时比分、排名与数据，用 Claude Code Vibe Coding 完成。
- [Markdown Printer](https://github.com/levz0r/markdown-printer) - 把网页转换并保存为格式化 Markdown 的浏览器扩展。
- [treepilot](https://github.com/smestern/treepilot) - 基于 GitHub Copilot SDK 的 AI 家谱研究 Agent，作者自称是随手 Vibe Coding 的作品。
- [DeepSeek OCR App](https://github.com/rdumasia303/deepseek_ocr_app) - React + FastAPI 的 OCR 网页应用，作者自称是"随手 Vibe Coding 的小应用"。

### 系统、硬件与实验性项目

- [CleanYourTV](https://github.com/Gathin23/cleanyourtv) - 通过 Wi-Fi 精简 Android / Google TV 预装应用并替换满是广告的桌面，用 Claude Code 写成。
- [VibeOS](https://github.com/kaansenol5/VibeOS) - 面向 AArch64 的业余操作系统，完全用 Claude Code 从零 Vibe Coding 出来。
- [vib-OS](https://github.com/viralcode/vib-OS) - 带自定义内核的多架构操作系统，由 Vibe Coding 构建。
- [Vibe](https://github.com/holoduke/Vibe) - 开放世界 3D 游戏及其 C++20/Vulkan 引擎，每一行代码都由 AI Agent 编写。
- [tg-ws-proxy-rs](https://github.com/valnesfjord/tg-ws-proxy-rs) - Telegram MTProto 的 Rust WebSocket 桥接代理，对既有项目的 Vibe Coding 移植版。
- [vibe-mouse](https://github.com/CSCB/vibe-mouse) - Vibe Coding 的交互鼠标项目，配套开源机器人执行器与移动端监控方案。

## Vibe Coding 资源（第二部分）

服务于 Vibe Coding 本身的输入项：动手前后会用到的工具、规范与资料，以及整理其产出的导航站。

### 构建器与编辑器

- [Lovable](https://lovable.dev/) - 从想法直接生成全栈 Web 应用。
- [Bolt](https://bolt.new/) - 在浏览器里用提示词生成、运行、修改并部署 Web 与移动应用。
- [v0](https://v0.app/) - Vercel 的全栈 Web 应用与 Agent 生成器。
- [Replit](https://replit.com/) - 云端开发环境，内置 Agent 按描述直接搭建应用。
- [Google AI Studio](https://aistudio.google.com/) - 用 Gemini 模型做提示词驱动的应用原型。
- [Firebase Studio](https://studio.firebase.google.com/) - Google 面向全栈 AI 应用的 Agent 化云端开发环境。
- [Emergent](https://emergent.sh/) - 多 Agent 构建器，自动完成规划、编码、测试与部署。
- [Rork](https://rork.com/) - 用提示词生成 React Native / Expo 移动应用。
- [Dyad](https://github.com/dyad-sh/dyad) - 免费本地 AI 应用构建器，可视为 v0、Lovable、Replit、Bolt 的自托管替代。
- [bolt.diy](https://github.com/stackblitz-labs/bolt.diy) - Bolt 的开源版本，支持任意 LLM 供应商。
- [VibeSDK](https://github.com/cloudflare/vibesdk) - Cloudflare 开源平台，用来搭建属于你自己的 Vibe Coding 平台。
- [Freebuff](https://github.com/CodebuffAI/freebuff) - 覆盖桌面端、终端、浏览器与全栈部署的免费编码 Agent。
- [Convex Chef](https://github.com/convex/chef) - 自带后端的 AI 应用构建器。
- [sandboxd](https://github.com/tastyeffectco/sandboxd) - 自托管应用构建器，Agent 在隔离沙箱中开发并提供实时预览地址。
- [Cursor](https://cursor.com/) - 带 Agent、补全与插件生态的 AI 代码编辑器。
- [Windsurf](https://windsurf.com/) - 以 Cascade 与 Supercomplete 为核心的 Agent 化 IDE。
- [Google Antigravity](https://antigravity.google/) - Google 的 Agent 开发平台，支持并行编排多个 Agent。
- [Kiro](https://kiro.dev/) - AWS 出品的规格驱动 AI IDE。
- [Trae](https://www.trae.ai/) - 字节跳动的 AI IDE，内置自然语言 Builder 模式。
- [Zed](https://zed.dev/) - Rust 编写的编辑器，内置 AI Agent 与实时协作。
- [GitHub Copilot](https://github.com/features/copilot) - 横跨 VS Code、JetBrains 与 GitHub 的 AI 结对编程与编码 Agent。

### 编码 Agent 与终端工具

- [Claude Code](https://github.com/anthropics/claude-code) - Anthropic 的终端 Agent 编程工具，能理解整个代码库。
- [Codex](https://github.com/openai/codex) - OpenAI 的运行在终端里的编码 Agent。
- [Gemini CLI](https://github.com/google-gemini/gemini-cli) - Google 的开源终端 Agent，支持 MCP。
- [Qwen Code](https://github.com/QwenLM/qwen-code) - 开源编码 Agent，覆盖终端、IDE、桌面与浏览器。
- [Kimi Code](https://github.com/MoonshotAI/kimi-code) - 月之暗面的编码 Agent CLI，已归档 kimi-cli 的继任者。
- [OpenCode](https://github.com/sst/opencode) - 可与任意模型搭配的开源编码 Agent。
- [Aider](https://github.com/Aider-AI/aider) - Git 优先的终端结对编程工具。
- [Goose](https://github.com/block/goose) - Block 的可扩展本机 Agent，通过 MCP 连接外部工具。
- [OpenHands](https://github.com/All-Hands-AI/OpenHands) - 开源 AI 开发 Agent，提供 CLI、GUI 与云端模式。
- [Crush](https://github.com/charmbracelet/crush) - 拥有精致 TUI 的终端编码 Agent。
- [Cline](https://github.com/cline/cline) - 自主编码 Agent，可作为 IDE 扩展、CLI 或 SDK 使用。
- [Kilo Code](https://github.com/Kilo-Org/kilocode) - 一体化 Agent 工程平台与开源编码 Agent。
- [Continue](https://github.com/continuedev/continue) - 开源 IDE 扩展、CLI 以及可纳入 CI 的 AI 检查。
- [avante.nvim](https://github.com/yetone/avante.nvim) - 在 Neovim 里获得类 Cursor 的 AI 体验。
- [codecompanion.nvim](https://github.com/olimorris/codecompanion.nvim) - 面向 Neovim 的 AI 辅助编码，支持 Agent 与斜杠命令。
- [vibe-kanban](https://github.com/BloopAI/vibe-kanban) - 管理并编排编码 Agent 的看板。
- [claude-squad](https://github.com/smtg-ai/claude-squad) - 在一个终端里管理 Claude Code、Codex、OpenCode、Amp 等多个终端 Agent。
- [Superset](https://github.com/superset-sh/superset) - 用你自己的订阅并行编排大量编码 Agent。
- [Parallel Code](https://github.com/johannesjo/parallel-code) - 在并行 Git worktree 里运行多个 Agent CLI，并展示各自改动。
- [t3code](https://github.com/pingdotgg/t3code) - 用电脑或手机远程操控 Claude Code、Codex 等 Agent。
- [CCPM](https://github.com/automazeio/ccpm) - 基于 GitHub Issues 与 Git worktree 的 Agent 项目管理方式。
- [Claude Task Master](https://github.com/eyaltoledano/claude-task-master) - 可接入 Cursor、Lovable、Windsurf、Roo 等工具的 AI 任务管理。
- [HAPI](https://github.com/tiann/hapi) - 在本机运行 Claude Code、Codex 等编码 Agent 的自托管 hub，可通过 iOS、Android 原生应用、网页/PWA 或 Telegram 远程控制。

### 规范、上下文与标准

- [Spec Kit](https://github.com/github/spec-kit) - GitHub 官方的规格驱动开发工具箱。
- [OpenSpec](https://github.com/Fission-AI/OpenSpec) - 面向 AI 编码助手的规格驱动开发方案。
- [BMAD-METHOD](https://github.com/bmad-code-org/BMAD-METHOD) - 面向 AI 驱动开发的敏捷 Agent 方法论。
- [GSD Core](https://github.com/open-gsd/gsd-core) - 从规划到验证交付的规格驱动工作流，已归档项目 get-shit-done 的继任者。
- [cc-sdd](https://github.com/gotalab/cc-sdd) - 轻量规格驱动框架，以 Agent Skills 形式支持 Claude Code、Codex、Cursor 等。
- [awesome-ralph](https://github.com/snwfdhmp/awesome-ralph) - 关于 Ralph 的资源合集，即让编码 Agent 循环执行直到满足规格的做法。
- [Context7](https://github.com/upstash/context7) - 把与版本对应的最新文档注入 Agent 上下文。
- [Graphify](https://github.com/Graphify-Labs/graphify) - 将代码库、文档、SQL schema、配置与 PDF 转成可查询的知识图谱。
- [Understand Anything](https://github.com/KnowifyLab/Understand-Anything) - 把任意代码库变成可探索、可提问的交互式知识图谱。
- [claude-context](https://github.com/zilliztech/claude-context) - 让整个代码库成为上下文的代码搜索 MCP。
- [Headroom](https://github.com/headroomlabs-ai/headroom) - 在进入模型前压缩工具输出、日志、文件与 RAG 片段。
- [Floorplan](https://github.com/haydenschmitty/floorplan) - 由 Claude 或 Codex 绘制、用大白话解释代码结构的交互地图。
- [AGENTS.md](https://agents.md/) - 由 Linux 基金会维护的编码 Agent 指导文件开放格式。
- [llms.txt](https://llmstxt.org/) - 让语言模型更好使用网站内容的 markdown 文件约定。

### Agent Skills 与扩展

- [Agent Skills](https://github.com/anthropics/skills) - Anthropic 公开的 Agent Skills 仓库。
- [Superpowers](https://github.com/obra/superpowers) - Agent Skills 框架与软件开发方法论。
- [Matt Pocock 的 skills](https://github.com/mattpocock/skills) - 来自作者 `.agents` 目录的一线工程技能集。
- [Addy Osmani 的 agent-skills](https://github.com/addyosmani/agent-skills) - 面向编码 Agent 的生产级工程技能。
- [wshobson/agents](https://github.com/wshobson/agents) - 面向 Claude Code、Codex、Cursor 等的插件、Agent、Skill 与命令市场。
- [VoltAgent claude-code-skills](https://github.com/VoltAgent/claude-code-skills) - 来自官方团队与社区的 1000+ Agent Skills 精选集。
- [awesome-copilot](https://github.com/github/awesome-copilot) - 社区贡献的 GitHub Copilot 指令、Agent、Skill 与配置。
- [claude-code-statusline](https://github.com/levz0r/claude-code-statusline) - 可自定义的 Claude Code 状态栏，显示会话信息、Token 用量与费用。
- [html-to-markdown-mcp](https://github.com/levz0r/html-to-markdown-mcp) - 用 Turndown.js 把 HTML 转成 Markdown 的 MCP 服务器。
- [skills.sh](https://skills.sh/) - Agent Skills 目录与跨平台安装 CLI。

### 设计与反 AI 味

- [DESIGN.md 规范](https://github.com/google-labs-code/design.md) - Google 提出的视觉风格描述格式，供编码 Agent 使用。
- [awesome-design-md](https://github.com/VoltAgent/awesome-design-md) - 对主流品牌设计系统进行 DESIGN.md 分析的合集。
- [Impeccable](https://github.com/pbakaus/impeccable) - 给编码 Agent 的设计词汇表：打磨、评审、审计与反 AI 套路。
- [taste-skill](https://github.com/Leonxlnx/taste-skill) - 让 Agent 具备艺术指导、参考图与浏览器验证能力，而不是生成千篇一律的 AI 页面。
- [anti-slop](https://github.com/miqdadbadjuber/anti-slop) - 过滤泛 AI 风格 UI、文案与代码的规则。
- [unslop](https://github.com/heydamir/unslop) - 把 AI 味十足的 Vibe Coding 界面改造成有设计感界面的 Skill。
- [Emil Kowalski 的 skills](https://github.com/emilkowalski/skills) - 面向设计师与工程师的设计工程技能。
- [Onlook](https://github.com/onlook-dev/onlook) - 开源 AI 设计工具，可视化构建并编辑代码。
- [Open Design](https://github.com/nexu-io/open-design) - 本地优先的协作式 AI 设计 Agent 工作台。

### 模板与起步套件

- [vibe-coding-prompt-template](https://github.com/KhazP/vibe-coding-prompt-template) - 在 AI IDE 中生成 PRD、技术方案与 MVP 的提示词模板与流程。
- [UllrAI SaaS Starter](https://github.com/UllrAI/SaaS-Starter) - 完全通过 Vibe Coding 开发的全栈 SaaS 起步套件。
- [OpenVibeCoding](https://github.com/TencentCloudBase/OpenVibeCoding) - 腾讯云 CloudBase 的开放 Vibe Coding 模板。
- [Better-Fullstack](https://github.com/Marve10s/Better-Fullstack) - 通过可视化构建器与 CLI，跨多种语言脚手架全栈应用。
- [awesome-vibe-coding-websites](https://github.com/liyupi/awesome-vibe-coding-websites) - 收录 1100+ AI 网站模板、shadcn 组件、动效与 DESIGN.md 文件的资源库。
- [awesome-cursorrules](https://github.com/PatrickJS/awesome-cursorrules) - 面向 Cursor 编辑器的 `.cursorrules` 配置合集。

### 质量与安全

- [Open Code Review](https://github.com/alibaba/open-code-review) - 阿里巴巴的混合式代码评审工具，确定性流水线配合 LLM Agent。
- [gstack](https://github.com/garrytan/gstack) - 针对 Agent 编写代码的评审、QA、破坏性命令保护与可追溯 PR。
- [SecureVibes](https://github.com/anshumanbh/securevibes) - 保护 Vibe Coding 应用的安全系统。
- [vibe-security-skill](https://github.com/raroque/vibe-security-skill) - 审计 Vibe Coding 应用常见 AI 引入漏洞的 Agent Skill。
- [AXguard](https://github.com/awarexone/AXguard) - 在上线前扫描并修复 Vibe Coding 项目漏洞的开源工具。
- [Gentleman Guardian Angel](https://github.com/Gentleman-Programming/gentleman-guardian-angel) - 与模型无关的 AI 代码评审工具，用于强制执行团队规范。

### 学习与社区

- [easy-vibe](https://github.com/datawhalechina/easy-vibe) - Datawhale 面向 AI 产品构建者的 Vibe Coding 101 课程。
- [vibe-vibe](https://github.com/datawhalechina/vibe-vibe) - 从零到全栈的系统化 Vibe Coding 教程。
- [AI 指南（程序员鱼皮）](https://github.com/liyupi/ai-guide) - 中文 AI 资源大全，包含零基础 Vibe Coding 教程。
- [how-to-vibecoding](https://github.com/1EchA/how-to-vibecoding) - 中文 Vibe Coding 系列教程，覆盖 MCP、Skills 与多 Agent 协作。
- [CS146S 中文版](https://github.com/szwango/CS146S_CN) - 中文版 CS146S 课程材料、作业与 Vibe Coding 工具。
- [claude-code-best-practice](https://github.com/shanraisshan/claude-code-best-practice) - 从 Vibe Coding 走向 Agent 工程：Claude Code 实践要点。
- [claude-code-ultimate-guide](https://github.com/FlorianBruniaux/claude-code-ultimate-guide) - 覆盖 Agent 工作流、hooks、Skills 与 MCP 的 Claude Code 综合指南。
- [claude-code-for-beginners](https://github.com/koki7o/claude-code-for-beginners) - 面向初学者的 Claude Code 开发入门课。
- [context-engineering-intro](https://github.com/coleam00/context-engineering-intro) - 上下文工程入门，这是让编码 Agent 稳定工作的关键方法。
- [vibe-coding 指南（EnzeD）](https://github.com/EnzeD/vibe-coding) - 面向提示词驱动式 Vibe Coding 的最佳实践与技巧。
- [ai-assisted-engineering](https://github.com/JohnCrickett/ai-assisted-engineering) - AI 辅助软件工程指南。
- [Vibe Coding 101 with Replit](https://www.deeplearning.ai/short-courses/vibe-coding-101-with-replit/) - DeepLearning.AI 短课。
- [r/vibecoding](https://www.reddit.com/r/vibecoding/) - Vibe Coding 讨论与作品分享板块。
- [r/ChatGPTCoding](https://www.reddit.com/r/ChatGPTCoding/) - 用大模型辅助编程的讨论社区。
- [Vibe Coding Forem](https://vibe.forem.com/) - AI 辅助开发社区论坛。
- [Vibehackers](https://vibehackers.io) - Claude Code 插件、Skills、Agent 与命令目录。
- [GitHub topic: vibe-coding](https://github.com/topics/vibe-coding) - 打了 vibe-coding 标签的仓库。

### 合集、导航与 Awesome 列表

整理 Vibe Coding 成品与资源的合集站点：想逛已完成的作品看前半部分，想找更多工具和资料看后半部分。

- [awesome-vibecoded-apps](https://github.com/levz0r/awesome-vibecoded-apps) - 用 Claude Code、Cursor、Lovable 等工具 Vibe Coding 出来的真实应用，另有定期检查链接的站点版本。
- [awesome-vibe-coded-apps](https://github.com/JefferyLee/awesome-vibe-coded-apps) - 精选 Vibe Coding 网页应用，每隔几天自动校验并重新生成。
- [awesome-ai-built-games](https://github.com/lappemic/awesome-ai-built-games) - 用 Claude Code、Cursor、Codex、Gemini、Grok 等编码 Agent 做出来、可直接游玩的游戏。
- [awesome-vibe-games](https://github.com/yldm-ai/awesome-vibe-games) - 整理网友在 X 上分享的 Vibe Coding 浏览器游戏，标注模型、作者与试玩链接。
- [RemadeByAI](https://remadebyai.com) - 收录 600+ 用 AI 构建的应用与游戏，并标注 AI 在其中的作用。
- [BuiltByVibe](https://builtbyvibe.dev) - 发现 AI 编程工具作品的社区目录。
- [Vibe Jam](https://vibejam.com/) - 要求 AI 编写大部分代码的年度浏览器游戏 Game Jam，2025 与 2026 两届共有 2000+ 参赛作品。
- [awesome-vibe-coding（filipecalegario）](https://github.com/filipecalegario/awesome-vibe-coding) - 最流行的 Vibe Coding 参考列表之一，提供多语言版本。
- [awesome-vibe-coding（awesome-vibe-coding）](https://github.com/awesome-vibe-coding/awesome-vibe-coding) - 精选 Vibe Coding 工具与资源合集。
- [awesome-vibe-coding（taskade）](https://github.com/taskade/awesome-vibe-coding) - 侧重应用构建器、编辑器与工作流的工具资源列表。
- [awesome-vibe-coding-resources](https://github.com/acvnace/awesome-vibe-coding-resources) - 精选 Vibe Coding 资源。
- [awesome-vibe-coding-tools](https://github.com/jiji262/awesome-vibe-coding-tools) - 面向 AI 辅助编程的插件、IDE 与开发工具。
- [awesome-agent-ecosystem](https://github.com/0xWelt/awesome-agent-ecosystem) - 编码 harness、Vibe Coding 社区与 Agent 调用的工具生态。
- [awesome-claude-code](https://github.com/hesreallyhim/awesome-claude-code) - Claude Code 资源精选。
- [awesome-claude-skills](https://github.com/ComposioHQ/awesome-claude-skills) - Claude Skills 及相关工具精选。

## 贡献

欢迎贡献内容。提交 Pull Request 前请阅读[贡献指南](CONTRIBUTING.md)。

本列表以 CC0 1.0 协议发布，详见 [LICENSE](LICENSE)。

[🇨🇳 简体中文](./README.md) | [🇬🇧 English](./README.en.md)

<p align="center">
  <img src="public/assets/bg/lordgod.png" width="640" alt="The Lord God Space"/>
</p>

<h1 align="center">Infinite Terror · The Lord God Space</h1>
<p align="center"><b>An AI-assisted Web text + hex-tactics Roguelike</b></p>

<p align="center">
  A Web text-and-hex-tactics Roguelike <b>co-developed by AI</b>.<br/>
  Inspired by <i>Infinite Terror</i> (无限恐怖) — a protagonist squad is thrown by "the Lord God" into horror-movie copies, growing stronger through survival, choices, and gene-lock breakthroughs, where failure means erasure.
</p>

<p align="center">
  <a href="https://github.com/miao771/wuxiankongbu-web/actions/workflows/deploy.yml"><img src="https://github.com/miao771/wuxiankongbu-web/actions/workflows/deploy.yml/badge.svg" alt="deploy"/></a>
  <a href="https://a8699f5ec7684685ab2c7823ea37532c.app.workbuddy.link/"><img src="https://img.shields.io/badge/🌐%20Play%20now-AgentOS%20Preview-8a5cff?style=flat" alt="play"/></a>
  <a href="https://miao771.github.io/wuxiankongbu-web/"><img src="https://img.shields.io/badge/📄%20GitHub%20Pages-Deployed-2ea043?style=flat" alt="pages"/></a>
</p>

---

## In One Sentence

> A web Roguelike that stays **faithful to the source (≈90% anchored)** — the Lord God Space upgrades, horror-copy survival, hex tactical combat, and gene-lock breakthroughs at the brink, built, deployed, and operated end-to-end by a **fully autonomous AI studio (zero human involvement)**.

## Play Online

- **🌐 AgentOS Preview (latest build)**: <https://a8699f5ec7684685ab2c7823ea37532c.app.workbuddy.link/>
- **📄 GitHub Pages (auto-deployed)**: <https://miao771.github.io/wuxiankongbu-web/>

> **⚠️ English localization status — partial (opt-in).** The game ships Chinese-first; English is an opt-in toggle in the Lord God Space hub, not the default. Current coverage: **UI ≈86% translated** (25/29 components wired to `$t`) and **17/17 narrative scripts have English versions** (16 copies via P-30, prologue via S-12). Any string without an English entry **falls back to Chinese by design** — the game never breaks or shows blank text, but you may still hit occasional Chinese lines in the newest content. For a fully consistent experience today, play in Chinese.

## Core Gameplay

- **The Lord God Space (hub)**: spend "Reward Points + Side-plot Points" to redeem bloodlines / skills / items / attributes, then dive into harder copies. You start alone and recruit companions (Zheng Zha, Zero, Zhan Lan, Zhao Yingkong, Zhang Heng, Chu Xuan…) in phases.
- **Hex tactical combat**: Into the Breach style — enemy intents telegraph → you move + use skills → end turn for synchronized resolution; a gene-lock burst triggers a time-stop sequence.
- **Attribute-checked narrative**: six attributes + willpower decide the success of in-copy choices; companion bonds / trust / betrayal / inner demons thread through the entire journey.
- **Faithful source systems**: dual currency, gene-lock layers 1→5, permanent companion death, cycle reset, team battles (demon team / clones).
- **Unified stage**: story / combat / dialogue render into one persistent stage (HUD + action log never vanish), cross-fading at center — no hard cuts.

## Screenshots

> Real in-game captures (main menu → Lord God's invitation → Lord God Space → in-game HUD), grabbed from a headless browser run — not promotional art.

### Opening: New Game → Prologue Choice (animated)

After clicking "New Game", the screen falls into a Matrix-style code waterfall; through the garble, the Lord God's invitation gradually locks into focus — **"Do you wish to understand the meaning of life?"** — followed by a YES / NO choice. Below is a looped GIF captured from a real run (≈7.5s):

<p align="center">
  <img src="screenshots/newgame_matrix.gif" width="640" alt="Prologue animation: New Game → code waterfall → YES/NO"/>
</p>

| Main Menu | Lord God's Invitation |
| --- | --- |
| ![Main Menu](screenshots/menu.png) | ![Lord God's Invitation](screenshots/prologue.png) |

| Lord God Space | In-Game HUD (six attributes / gene-lock / danger / inner demon / reward points) |
| --- | --- |
| ![Lord God Space](screenshots/lordgod.png) | ![In-Game HUD](screenshots/ingame.png) |

## Content Scale

- **14 playable copies + three-act finale**: Resident Evil / Ju-On / Final Destination / Alien / Jurassic / Mummy + RE2 / Alien2 / Starship / LOTR (team-battle composite nodes).
- **17 ink scripts in total**: compiled in-browser via inkjs, with branching narrative coupled to attribute checks in real time.
- **Three-volume epic + five endings**: gene-lock awakening → cross-world team battles → the truth (Transformers / Dragon Ball / Shu Mountain / a box-within-box finale), converging to 5 main endings.

## Tech Stack

Vue 3 (SFC) + TypeScript + Vite + Tailwind + Pinia. Local save + JSON import/export.
OSS base: `boardgame.io` (turn state machine), `honeycomb-grid` (hexagons), `rot-js` (pathfinding), `inkjs` (narrative runtime).

## Run Locally

```bash
npm install
npm run dev        # dev server at localhost:5173
npm run typecheck  # vue-tsc --noEmit
npm run build      # output to dist/
npm run preview    # preview the production build
```

## Deployment

- **GitHub Pages (auto)**: pushing to `main` triggers `.github/workflows/deploy.yml`, which builds and publishes to the `gh-pages` branch.
- **AgentOS / CloudStudio static hosting**: see `PUBLISH_LOG.md` and `STUDIO_OPS.md`.
- **One-click publish script**: `pwsh scripts/publish.ps1` (requires a configured git remote and GitHub token).

## Directory Overview

```
src/game/        core loop, survival checks, gene-lock, GOAP, tactics engine
src/data/        Lord God exchange, copies, companions, balance numbers, portrait registry
src/story/       ink narrative sources (compiled in-browser via inkjs)
src/components/   HUD / Lord God Space / combat view / story view
public/assets/    art deliverables (scene backgrounds / character portraits / enemy art / tactical terrain)
sounds/           audio assets
tools/            balance simulation and smoke tests, etc.
```

## Directory Notes

This repository contains **pure game code and assets**; worldbuilding canon, narrative outline, art/audio specs, and ops/audit docs are not part of this public repository.

## License

Source code is released under the **MIT License** (see [LICENSE](./LICENSE)).
The game's world, characters, and plot derive from the spirit of *Infinite Terror* (无限恐怖) and constitute a fan-made secondary creation, not an officially authorized commercial work.

---

*This repository is maintained by a closed-loop agent studio (zero human involvement); build, audit, deployment, operations, and support are all executed automatically by AI.*

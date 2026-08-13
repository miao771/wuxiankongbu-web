# sounds/CREDITS.md — 音频资产来源登记

按 `sounds/README.md` §许可证铁律，每落地一个文件须在此登记。

| 文件名 | 来源 | 许可证 | 日期 |
|--------|------|--------|------|
| boss_bgm_01.wav | 程序化合成（`scripts/gen_sfx.py`） | CC0 / 公域（自产） | 2026-08-10 |
| bar_ambience_01.wav | 程序化合成（`scripts/gen_sfx.py`） | CC0 / 公域（自产） | 2026-08-10 |
| erased_sfx_01.wav | 程序化合成（`scripts/gen_sfx.py`） | CC0 / 公域（自产） | 2026-08-10 |
| horror_bgm_01.wav | 程序化合成（`scripts/gen_sfx.py`） | CC0 / 公域（自产） | 2026-08-10 |
| doom_bgm_01.wav | 程序化合成（`scripts/gen_sfx.py`） | CC0 / 公域（自产） | 2026-08-10 |

> 以上为基线占位（.wav）。同名 .ogg 真实素材可后续按 README 命名规范替换，并在本表更新来源/许可证。

## AU-05 / AU-06 引入的真实资产（2026-08-11）

| 文件名 | 来源 | 许可证 | 日期 |
|--------|------|--------|------|
| mirror_reveal_sfx_01.wav | 程序化合成（`scripts/gen_sfx.py`，本地生成） | CC0 / 公域（自产） | 2026-08-11 |
| ui_click_01.mp3 | Kenney · Audio（`pepSound1`，经 OpenGameArt CC0 镜像） | CC0 | 2026-08-11 |
| exchange_blip_01.mp3 | Kenney · Audio（`twoTone1`，经 OpenGameArt CC0 镜像） | CC0 | 2026-08-11 |
| board_blip_01.mp3 | Kenney · Audio（`threeTone1`，经 OpenGameArt CC0 镜像） | CC0 | 2026-08-11 |
| danger_warn_sfx_01.mp3 | Kenney · Audio（`lowThreeTone`，经 OpenGameArt CC0 镜像） | CC0 | 2026-08-11 |
| workshop_stamp_01.mp3 | Kenney · Audio（`spaceTrash1`，经 OpenGameArt CC0 镜像） | CC0 | 2026-08-11 |
| archive_down_01.mp3 | Kenney · Audio（`highDown`，经 OpenGameArt CC0 镜像） | CC0 | 2026-08-11 |
| basement_ambience_01.flac | Wikimedia Commons（`atmosbasement` 空间环境录音） | CC0 / 公域 | 2026-08-11 |

> **许可证铁律复核**：以上全部为 CC0 / 公有领域或本仓库程序化合成（等同公域）。
> 未采用任何原作 BGM、同人音乐、二创音频、或需署名的 CC-BY / 非商用素材。
> AU-06 的 `origin_reveal` stinger 与 `dbz_facility` 环境垫音为纯程序化合成（等同 CC0），未落地二进制文件。

## 全音轨基线补全（2026-08-13 对账）

补齐另 6 条 Track 的 swap-in 占位，使 9 条 Track 全部有文件落点（`audio.ts` 的 `SOUND_ASSETS.bgm` 现已覆盖全部 Track）。
参数对齐 `src/game/audio.ts` 的 `TRACK_CFG` 各轨 root / 音程，质感低于实时程序化音轨，默认不自动启用。

| 文件名 | 来源 | 许可证 | 日期 |
|--------|------|--------|------|
| lord_bgm_01.wav | 程序化合成（`scripts/gen_sfx.py`） | CC0 / 公域（自产） | 2026-08-13 |
| explore_bgm_01.wav | 程序化合成（`scripts/gen_sfx.py`） | CC0 / 公域（自产） | 2026-08-13 |
| combat_bgm_01.wav | 程序化合成（`scripts/gen_sfx.py`） | CC0 / 公域（自产） | 2026-08-13 |
| team_bgm_01.wav | 程序化合成（`scripts/gen_sfx.py`） | CC0 / 公域（自产） | 2026-08-13 |
| victory_bgm_01.wav | 程序化合成（`scripts/gen_sfx.py`） | CC0 / 公域（自产） | 2026-08-13 |
| final_bgm_01.wav | 程序化合成（`scripts/gen_sfx.py`） | CC0 / 公域（自产） | 2026-08-13 |

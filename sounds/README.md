# sounds/ — 音频资产目录

《无限恐怖·主神空间》的真实音频资产存放处。设计口径见根目录 `AUDIO_GUIDE.md`。

## 当前状态

**已有程序化合成的基线音效。** 本作音频默认由 Web Audio 程序化合成（`src/game/audio.ts`），
但 `sounds/` 现在也接受**真实可播放的音频文件**作为替换/补充——本地合成（`scripts/gen_sfx.py`，
纯标准库、零依赖）已生成 P0~P2 清单的基线 .wav（`boss_bgm_01` / `bar_ambience_01` / `erased_sfx_01` /
`horror_bgm_01` / `doom_bgm_01` 等）。`playBgm()` 优先用文件源，程序化合成自动降级为回退。

**允许放置的文件**：CC0 / 公有领域素材，或本仓库程序化合成的基线文件（等同公域）。
**禁止**：伪造二进制（声称有某文件实际没有）、任何受版权 / 原作 / 同人音频。
没有合适素材时**可以保持某条目为空**，但不要为了让目录"看起来满"而塞占位破文件。

## 命名规范

```
<事件或场景>_<用途>_<序号>.<ext>
```

- 全小写 + 下划线分词；序号两位、从 `01` 起
- `<用途>` 取值：`bgm` / `ambience` / `sfx` / `voice`
- **不覆盖既有资产**：同名冲突一律递增序号
- 格式：循环 BGM/环境音用 `.ogg`（体积），短 SFX 用 `.wav`（避免解码延迟）

示例：`lord_bgm_01.ogg`、`boss_bgm_01.ogg`、`bar_ambience_01.ogg`、`erased_sfx_01.wav`

## 接入方式（放进来就生效，无需改调用方）

```ts
import { setBgmSource, playVoiceover } from '@/game/audio'

setBgmSource('boss', '/sounds/boss_bgm_01.ogg') // 八条 track 均支持
playVoiceover('/sounds/zhengzha_line_01.ogg')
```

`playBgm()` 优先使用文件源，程序化合成自动降级为回退方案。

## 许可证铁律

1. **只收 CC0 / 公有领域素材。** CC-BY、CC-BY-SA、非商用、需署名的一律不收。
2. **严禁**《无限恐怖》原作 BGM、同人音乐、任何既有二创音频。只用自产或公域素材。
3. 每落地一个文件，必须在 `sounds/CREDITS.md` 登记：文件名、来源 URL、许可证、下载日期。
4. 无法确认许可证的素材，**默认不可用**。

## 待补清单（按性价比排序）

| 优先级 | 文件名 | 用途 | 备注 |
|--------|--------|------|------|
| P0 | `boss_bgm_01.ogg` | 强制战棋 Boss | 程序化合成最吃亏的「重」，真实低频打击循环收益最大 |
| P0 | `bar_ambience_01.ogg` | 酒吧情报所 | 合成噪声只能到「有东西在响」，真实底噪才有「有人在」 |
| P1 | `erased_sfx_01.wav` | 抹杀 | 全作最重的一声，值得真实次声/金属混响 |
| P2 | `horror_bgm_01.ogg` | 咒怨 / 死神来了 | 心理恐怖长尾，真实空间混响优于合成 |
| P2 | `doom_bgm_01.ogg` | 魔戒终局 / 恶魔队团战 | 可用 Musopen 公有领域管弦录音改造 |

CC0 来源入口见 `AUDIO_GUIDE.md` §7.4。

> 以上条目已由 `scripts/gen_sfx.py` 生成为**基线 .wav**（同名 .ogg 可后续按规范替换，并在 `CREDITS.md` 更新来源）。生成的文件即"自己生成声音文件"的落地结果，无需联网或 connector。

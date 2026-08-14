// 副本：咒怨（Ju-On）。含原生NPC、主线/支线任务、遭遇链、抹杀条件
import type { Scenario } from '../game/types'
// 楚轩伏笔线的 flag 名称唯一真相源（STORYLINE.md §4）：此处只引用，绝不另起字符串字面量
import { CHU_CLUE_FLAGS } from './story'
// 天神队再遇对峙台词（P-17）：单源放 dialogues.ts，本文件引用，避免台词散落两处
import { TIANSHEN_REUNION_TALK } from './dialogues'

export const SCENARIOS: Scenario[] = [
  {
    id: 'juon',
    title: '咒怨',
    theme: '日式怨灵 · 诅咒之家',
    bg: '/assets/bg/juon.png',
    intro:
      '主神的声音在脑海炸开：「副本载入：咒怨。主线任务：于宅邸内存活至黎明。支线任务：救出被困少年。失败——抹杀。」',
    natives: [
      {
        id: 'kayako',
        name: '伽椰子',
        kind: 'threat',
        desc: '自天花板倒垂而下的怨灵，颈骨碎裂作响，所及之处怨气如潮。',
        canRecruit: false,
        threat: 95,
        image: '/assets/npcs/kayako.png'
      },
      {
        id: 'boy',
        name: '被困少年',
        kind: 'neutral',
        desc: '蜷缩在阁楼的活人，手腕被勒出血痕，是支线目标。',
        canRecruit: true,
        threat: 5
      }
    ],
    mainTask: '于宅邸内存活至黎明',
    sideTask: '救出被困少年',
    encounters: [
      {
        id: 'arrive',
        zone: '咒怨·诅咒之家',
        title: '降临 · 诅咒之家',
        text:
          '你站在一栋阴湿的日式老屋前。门内传来婴儿般的呜咽，空气里飘着腐朽与香灰的味道。',
        story: 'juon_curse',
        choices: [
          {
            label: '屏息潜入（敏捷）',
            check: { attr: 'agi', difficulty: 60 },
            resultText: '你贴着墙根滑入，避开了一处塌陷的地板。',
            failText: '你踩断朽木，巨响惊动了屋内的“东西”，一道黑影掠过。',
            failEffects: [{ kind: 'damage', value: 12 }],
            next: 'corridor'
          },
          {
            label: '暴力破门（力量）',
            check: { attr: 'str', difficulty: 50 },
            resultText: '你踹开木门，堂而皇之地踏入。',
            failText: '门纹丝不动，反震令你胫骨生疼。',
            failEffects: [{ kind: 'damage', value: 8 }],
            effects: [{ kind: 'damage', value: 5 }],
            next: 'corridor'
          }
        ]
      },
      {
        id: 'corridor',
        zone: '咒怨·幽暗长廊',
        title: '幽暗长廊',
        text:
          '走廊尽头有一扇半开的纸门，门后似有黑影蠕动；左侧楼梯通往二层，右侧是一道渗着血迹的地下室门。',
        choices: [
          {
            label: '上楼探查（智力）',
            check: { attr: 'int', difficulty: 60 },
            resultText: '你识破楼梯的承重陷阱，绕开断裂的踏板。',
            failText: '你踩空一阶，慌乱中滚下几级，磕伤了肩膀。',
            failEffects: [{ kind: 'damage', value: 14 }],
            next: 'attic'
          },
          {
            // 意志检定（§2.6 第4节「对抗恐惧 / 魅惑 / 心魔诱惑」类）：怨气直冲心神，成败关乎「守不守得住自己」。
            // 标 will:true 后引擎改用 effectiveWill（spi + 基因锁加成 − 心魔惩罚）判定、显示为「意志」，失败滋长心魔。
            // 基线（基因锁0/心魔0）effectiveWill === spi，故 difficulty 无需重算；纯侦察类 spi 检定不得标 will（A-21）。
            label: '进入地下室（意志）',
            check: { attr: 'spi', difficulty: 55, will: true },
            resultText: '你强压心悸推门，浓郁的怨气扑面却未击溃心神。',
            failText: '怨气如针扎入脑海，你惨叫着跌出门外。',
            failEffects: [{ kind: 'damage', value: 18 }],
            next: 'kayako'
          },
          {
            label: '沿主路快步穿过（敏捷）',
            check: { attr: 'agi', difficulty: 65 },
            resultText: '你快步穿过长廊，几乎与一缕黑发擦肩而过。',
            failText: '黑发缠上脚踝将你绊倒，发丝割破了皮肤。',
            failEffects: [{ kind: 'damage', value: 16 }],
            dangerDelta: 6,
            next: 'boy'
          },
          {
            label: '贴墙静听屋内的规律（精神）',
            check: { attr: 'spi', difficulty: 54 },
            delegatable: true,
            resultText: '你贴着墙根屏息，听出伽椰子的爬行每隔三息停一次——那是它"找人"的间隙。',
            failText: '你屏息太久，呼吸一重，黑发立刻缠了上来。',
            failEffects: [{ kind: 'damage', value: 8 }],
            effects: [{ kind: 'message', text: '你摸清了怨灵的爬行间隙（危险度下降，未恢复任何生命）' }],
            dangerDelta: -12,
            next: 'boy'
          }
        ]
      },
      {
        id: 'attic',
        zone: '咒怨·阁楼',
        title: '阁楼 · 少年',
        text: '阁楼角落缩着一个发抖的少年，手腕被绳子勒出血痕。他是支线目标。',
        choices: [
          {
            label: '割绳救出少年（支线）',
            resultText: '你割断绳索，少年死死抓住你的衣角。主神提示：支线剧情 +1。',
            effects: [
              { kind: 'branch', value: 1 },
              { kind: 'message', text: '支线任务完成：救出少年（支线剧情+1）' },
              { kind: 'recruit', npcId: 'boy' }
            ],
            next: 'kayako'
          },
          {
            label: '放弃，径直下楼',
            resultText: '你转身离去，少年的呜咽在身后渐渐微弱。',
            next: 'altar'
          }
        ]
      },
      {
        id: 'boy',
        zone: '咒怨·血迹地下室',
        title: '血迹地下室',
        text: '地下室里，少年被铁链锁在墙边，眼神涣散。怨气在头顶汇聚。',
        choices: [
          {
            label: '撬锁救人（支线）',
            check: { attr: 'int', difficulty: 55 },
            resultText: '你用随身的铁丝撬开锁链，少年瘫软在地。主神：支线剧情 +1。',
            failText: '锁链纹丝不动，怨气已逼近，你只得先逃。',
            failEffects: [{ kind: 'damage', value: 10 }],
            effects: [
              { kind: 'branch', value: 1 },
              { kind: 'message', text: '支线任务完成：救出少年（支线剧情+1）' },
              { kind: 'recruit', npcId: 'boy' }
            ],
            next: 'kayako'
          },
          {
            label: '不理，冲向出口',
            resultText: '你丢下少年冲向楼梯。',
            next: 'altar'
          }
        ]
      },
      {
        id: 'altar',
        zone: '咒怨·佛坛',
        title: '佛坛 · 渡桥',
        text:
          '阁楼与正厅之间，有一间供着残缺佛像的小间。香灰下压着一本被翻烂的线装册——记的竟不是经文，而是这栋宅子里每一个"消失者"的名字，笔迹从颤到稳，像有人在长年累月地誊抄死亡。佛龛后有一道暗门，通向怨灵盘踞的正厅。',
        choices: [
          {
            label: '辨认册上的名字规律（智力）',
            check: { attr: 'int', difficulty: 54 },
            delegatable: true,
            resultText: '你看出名字按"进门先后"排布，越靠后的字迹越从容——最后几个，是被宅子"劝"留下来的。',
            failText: '墨迹晕开，你只认出自己的名字被写在了一处空白的边上。',
            failEffects: [{ kind: 'damage', value: 6 }],
            next: 'kayako'
          },
          {
            label: '屏息听暗门后的动静（精神）',
            check: { attr: 'spi', difficulty: 52 },
            resultText: '你把耳朵贴上木门，听见伽椰子的爬行声停在了三步之外——它在等门开。',
            failText: '你听得太入神，呼吸一重，门缝里渗出一缕黑发。',
            failEffects: [{ kind: 'damage', value: 8 }],
            effects: [{ kind: 'message', text: '你摸清了怨灵的节奏（危险度下降，未恢复任何生命）' }],
            dangerDelta: -12,
            next: 'kayako'
          },
          {
            label: '直接推开暗门',
            resultText: '你一把推开佛龛后的暗门，直面正厅的怨灵。',
            effects: [{ kind: 'damage', value: 4 }],
            dangerDelta: 4,
            next: 'kayako'
          }
        ]
      },
      {
        id: 'kayako',
        zone: '咒怨·怨灵厅',
        title: '怨鬼 · 伽椰子',
        text:
          '黑发如潮水般从天花板垂落，苍白的女人倒着爬来，颈骨发出咔咔脆响，怨气几乎冻结空气。',
        npcRef: 'kayako',
        combat: 'kayako',
        combatNext: 'climax',
        dialogue: [
          { speaker: '伽椰子', portrait: '/assets/npcs/kayako.png', emotion: 'angry', text: '……喀、喀……你、也、要、留、下、来……', side: 'right' },
          { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'combat', text: '（不能再逃了。要么击穿她，要么被她吞没。）', side: 'left' }
        ],
        choices: [
          {
            label: '布置念力壁垒，再迎战（精神）',
            check: { attr: 'spi', difficulty: 80 },
            resultText: '你以精神力在身前压出一层看不见的墙，怨气撞上去发出闷响。',
            failText: '精神壁垒在成形前崩碎，怨气灌入七窍，你口鼻溢血地被推上战场。',
            failEffects: [{ kind: 'damage', value: 25 }],
            prep: {
              success: { label: '念力壁垒', note: '怨气撞不进这层墙', playerShield: 26, allyShield: 10 },
              fail: { label: '壁垒崩碎', note: '你带着七窍的血迎战', enemyAtkMul: 1.15 }
            }
          },
          {
            label: '沿走廊泼洒燃油（智力）',
            check: { attr: 'int', difficulty: 70 },
            resultText: '你把找到的燃油沿她的必经之路铺开，只等一点火星。',
            failText: '油罐脱手在脚边炸开，火星燎伤小腿，反倒把她的怨气烧得更旺。',
            failEffects: [{ kind: 'damage', value: 18 }],
            prep: {
              success: { label: '火线埋伏', note: '走廊被燃油覆盖', barrels: 2, enemyHpMul: 0.88 },
              fail: { label: '引火烧身', note: '怨气被火光激怒', enemyAtkMul: 1.2 }
            }
          },
          {
            label: '抢占楼梯口的死角（敏捷）',
            check: { attr: 'agi', difficulty: 85 },
            resultText: '你抢在黑发合拢前翻进楼梯死角——她要绕一圈才能碰到你。',
            failText: '你绊倒在地，黑发缠颈将你拖回原地，姿势难看极了。',
            failEffects: [{ kind: 'damage', value: 30 }],
            prep: {
              success: { label: '抢占死角', note: '她这一息动弹不得', firstStrike: true },
              fail: { label: '被拖回原地', note: '开场即被压制', enemyAtkMul: 1.1 }
            }
          },
          {
            label: '不做布置，直接扑上去（力量）',
            resultText: '你什么都不准备，迎着黑发扑了上去——怨气瞬间贯穿胸腔。',
            effects: [{ kind: 'damage', value: 40 }],
            prep: {
              success: { label: '莽撞冲锋', note: '你以伤换势', enemyHpMul: 0.9, enemyAtkMul: 1.25 }
            }
          }
        ]
      },
      {
        id: 'climax',
        zone: '咒怨·黎明屋外',
        title: '黎明之前',
        text: '窗外的天色由墨转灰，诅咒的潮汐开始退去。主神提示：主线完成倒计时 30 秒。',
        choices: [
          {
            label: '守住最后时刻（体质）',
            check: { attr: 'vit', difficulty: 60 },
            resultText: '你咬牙撑过最后的侵蚀，晨光刺破窗纸。',
            failText: '你在最后一刻脱力昏死，所幸怨气已散。',
            failEffects: [{ kind: 'damage', value: 12 }]
          },
          {
            label: '撞窗突围（力量）',
            check: { attr: 'str', difficulty: 70 },
            resultText: '你撞碎窗扉跃出，玻璃划得满身是血却活了下来。',
            failText: '窗框锈死，你撞得头破血流。',
            failEffects: [{ kind: 'damage', value: 20 }]
          }
        ]
      }
    ],
    successText:
      '晨光彻底驱散了怨气。你瘫坐在屋外，身旁蹲着一个从这栋房子里活着走出来的短发少女——她刀口上的血还没干，眼神却干净得吓人。主神冰冷而满意的提示随后落下：「副本完成。结算开始。」',
    reward: { points: 800, branch: 1 },
    exploreLimit: 3,
    recruitOnClear: ['zhao']
  }
]

// 副本七：生化危机2（RE2）。追踪者 Nemesis 追击 + 完整遭遇链
SCENARIOS.push({
  id: 're2',
  title: '生化危机2 · 追踪者',
  theme: '燃烧的浣熊市 · 生化炼狱',
  bg: '/assets/bg/re2_city.png',
  intro:
    '主神：「副本载入：生化危机2。主线任务：取得 G 病毒样本并撤离浣熊市。支线任务：救出被困的记者。失败——抹杀。」',
  natives: [
    {
      id: 'zombie2',
      name: '丧尸群',
      kind: 'threat',
      desc: '被 T 病毒彻底吞噬的行尸，在火光中成群游荡。',
      canRecruit: false,
      threat: 42,
      image: '/assets/npcs/zombie.png'
    },
    {
      id: 'nemesis',
      name: '追踪者 · Nemesis',
      kind: 'threat',
      desc: '保护伞的终极兵器，搭载重型火炮，专为猎杀而生。',
      canRecruit: false,
      threat: 97,
      image: '/assets/npcs/tyrant.png'
    },
    {
      id: 'journalist',
      name: '幸存记者',
      kind: 'neutral',
      desc: '困在警局密室的活人，掌握 G 病毒坐标。',
      canRecruit: true,
      threat: 5
    }
  ],
  mainTask: '取得 G 病毒样本并撤离浣熊市',
  sideTask: '救出被困的记者',
  encounters: [
    {
      id: 'street',
      zone: '生化危机2·燃烧的街道',
      title: '燃烧的街道',
      text: '浣熊市在火海中崩塌，丧尸如潮水漫过街角。远处传来重型脚步——有什么东西正在"追踪"你。',
      story: 're2_raccoon',
      choices: [
        {
          label: '潜行绕过尸群（敏捷）',
          check: { attr: 'agi', difficulty: 60 },
          delegatable: true,
          resultText: '你沿废墟阴影挪动，避开了扑来的腐肉。',
          failText: '你踩碎一节骨甲，脆响引来围攻。',
          failEffects: [{ kind: 'damage', value: 14 }],
          next: 'barricade'
        },
        {
          label: '火力开路（力量）',
          check: { attr: 'str', difficulty: 54 },
          resultText: '你撞开丧尸，强行撕开通路。',
          failText: '丧尸太多，你被拖拽着撞上墙。',
          failEffects: [{ kind: 'damage', value: 20 }],
          next: 'barricade'
        }
      ]
    },
    {
      // —— 新增中段①：军方街垒。城市级封锁的第一道证据：他们放弃的不是街，是三十万人 ——
      id: 'barricade',
      zone: '生化危机2·军方街垒',
      title: '街垒 · 被放弃的封锁线',
      text:
        '沙袋、铁丝网、烧穿的装甲车横在主干道上——街垒是朝内架的。士兵不是在挡外面的东西进来，是在挡里面的人出去。自动哨戒塔还在通电，红点每四秒扫过一次街心；铁丝网另一侧堆着他们自己人的尸体。',
      choices: [
        {
          label: '徒手掀开焊死的路障（力量）',
          check: { attr: 'str', difficulty: 58 },
          delegatable: true,
          resultText: '你把焊点一个个掰开，铁皮卷起，硬生生撕出一个能侧身钻过的口子。',
          failText: '焊缝纹丝不动，反震震裂虎口——你只换来满手血和一身汗味。',
          failEffects: [{ kind: 'damage', value: 16 }],
          next: 'station'
        },
        {
          label: '摘下士兵的身份牌，骗过哨戒塔（智力）',
          check: { attr: 'int', difficulty: 60 },
          resultText: '你把身份牌别在胸前，哨戒塔的红点在你身上停了半秒，然后移开了。',
          failText: '身份牌早被系统注销，红点锁死你的胸口——你翻滚躲开时被打穿了肩带。',
          failEffects: [{ kind: 'damage', value: 22 }],
          dangerDelta: 6,
          next: 'station'
        },
        {
          label: '贴着装甲车残骸伏下，先数完哨戒塔的一整轮（精神）',
          check: { attr: 'spi', difficulty: 52 },
          delegatable: true,
          resultText:
            '你把自己压进车底的阴影，一动不动地数完两轮扫描。四秒一圈、第三秒有半秒的盲角——街垒不再是墙，是一张有缝的时刻表。',
          failText: '你在阴影里待得太久，肌肉发僵，起身时膝盖一软撞响了钢板。',
          failEffects: [{ kind: 'damage', value: 6 }],
          effects: [{ kind: 'message', text: '你摸清了哨戒塔的扫描周期（危险度下降，未恢复任何生命）' }],
          dangerDelta: -12,
          next: 'station'
        }
      ]
    },
    {
      id: 'station',
      zone: '生化危机2·警察局废墟',
      title: '警察局废墟 · 信标',
      text:
        '浣熊市警局的穹顶塌了半边，雨水混着灰落在大理石徽章上。值班表还钉在墙上，最后一栏的签名写到一半就断了。终端仍亮着，屏幕上叠着两样东西：一份记者信标，和一串 G 病毒的坐标。密室铁门后有人在低喘——喘得很轻，像怕被听见。',
      choices: [
        {
          label: '拷下坐标并救人（支线）',
          check: { attr: 'int', difficulty: 56 },
          delegatable: true,
          resultText: '你救出记者并拷下样本坐标。她攥着录音笔的手一直在抖，却先把笔递给了你。主神：支线剧情 +1。',
          failText: '系统自锁，你只抢出半份数据；铁门后的喘息又轻了一些。',
          failEffects: [{ kind: 'damage', value: 8 }],
          effects: [
            { kind: 'branch', value: 1 },
            { kind: 'message', text: '支线任务完成：救出记者（支线剧情+1）' },
            { kind: 'recruit', npcId: 'journalist' },
            { kind: 'flag', flag: 're2_journalist' }
          ],
          next: 'sewer'
        },
        {
          label: '翻警员的最后一班日志，找那东西的来路（精神）',
          check: { attr: 'spi', difficulty: 54 },
          resultText:
            '日志的最后三页全是同一行字：「它只追穿制服的人。」写字的人后来撕掉了自己的警徽——那枚警徽就掉在桌下。',
          failText: '纸页被水泡烂，字迹一碰就化。你只读到半句「它只追……」。',
          failEffects: [{ kind: 'damage', value: 6 }],
          next: 'sewer'
        },
        {
          label: '直取样本，毁掉终端',
          dangerDelta: 8,
          resultText: '你砸碎终端抢出样本，火光引来了更大的东西。铁门后的喘息戛然而止。',
          effects: [{ kind: 'damage', value: 6 }],
          next: 'sewer'
        }
      ]
    },
    {
      // —— 新增中段②：下水道潜行，末端即二选一互斥分叉（地铁隧道 vs 天台索道）——
      id: 'sewer',
      zone: '生化危机2·地下排污道',
      title: '下水道 · 两条出城的路',
      text:
        '污水没到膝盖，管壁上挂着一层不断收缩的黄色黏膜——G 病毒在这里长得比在地面上好。前方管道分作两股：左侧铁梯通向废弃地铁隧道，一路向东出城，快，但轨道上全是被封死在车厢里的东西；右侧检修井通向街区天台，可以走消防索道横渡，慢，但看得见追踪者在哪。主神：「路线互斥。你身后的这条管道不会再打开第二次。」',
      choices: [
        {
          label: '互斥 · 走地铁隧道（快，但要从尸群的车厢间挤过去）',
          check: { attr: 'vit', difficulty: 60 },
          delegatable: true,
          resultText: '你踩着枕木一路向东，黏膜在背后不断合拢——这条路只通向前。',
          failText: '你在两节车厢的缝隙里被卡住，玻璃与指甲同时刮在你身上，硬拽出来时半边袖子留在了里面。',
          failEffects: [{ kind: 'damage', value: 20 }],
          effects: [{ kind: 'flag', flag: 're2_subway' }],
          next: 'subway'
        },
        {
          label: '互斥 · 上天台走索道（慢，但能看清追踪者的位置）',
          check: { attr: 'agi', difficulty: 62 },
          resultText: '你撬开检修井盖爬上街区天台。整座燃烧的城市在脚下摊开，你终于能看见它在哪。',
          failText: '井盖锈死，你硬顶开的一瞬失手滑落半层，肋侧狠狠撞在梯档上。',
          failEffects: [{ kind: 'damage', value: 18 }],
          effects: [{ kind: 'flag', flag: 're2_rooftop' }],
          next: 'rooftop'
        }
      ]
    },
    {
      // —— 互斥路线 A：地铁隧道（快路，压力靠"熄灯听风"释放）——
      id: 'subway',
      zone: '生化危机2·废弃地铁隧道',
      title: '地铁隧道 · 向东',
      requires: ['re2_subway'],
      closes: ['rooftop'],
      // 重温软锁兜底（A-11）：closes 令牌随存档留存，重温时若改走另一条支路，本路虽满足 requires
      // 却已被关闭；resolveEncounterId 会沿本遭遇自身的 next 继续找出口。缺了它就返回空串 → 空界面软锁。
      // 写作约定：此后任何带 requires 守卫的遭遇，必须同时写自身 next，且只能指向汇流点，绝不指向互斥兄弟。
      next: 'nemesis',
      text:
        '隧道里没有火，因此也没有光。第三轨还带着电，每隔一段就有一次啪的放电，把前方十米照成惨白，也把车厢里那些贴着玻璃的脸照成惨白。',
      choices: [
        {
          label: '沿枕木全速疾行（敏捷）',
          check: { attr: 'agi', difficulty: 64 },
          delegatable: true,
          resultText: '你踩着枕木的节奏跑，把放电的间隔当成节拍器，一路没有踩空。',
          failText: '你踩进一段被腐蚀空的枕木，脚踝一沉，膝盖磕在钢轨上。',
          failEffects: [{ kind: 'damage', value: 18 }],
          next: 'nemesis'
        },
        {
          label: '从第三轨引电，给自己搭一个临时电磁陷阱（智力）',
          check: { attr: 'int', difficulty: 68 },
          resultText: '你把断掉的信号电缆搭上第三轨，在隧道中段留下了一段会自己咬人的路。',
          failText: '电缆回火，你被震得整条右臂发麻，陷阱没搭成，倒是把电给放光了。',
          failEffects: [{ kind: 'damage', value: 22 }],
          next: 'nemesis'
        },
        {
          label: '熄掉所有光源，靠隧道风判断它在哪一侧（精神）',
          check: { attr: 'spi', difficulty: 56 },
          delegatable: true,
          resultText:
            '你关掉手电，让黑暗彻底盖住自己。风从东侧灌来，带着火药与机油味——它在你身后，而且和你走的不是同一条隧道。',
          failText: '黑暗里你失去了方向感，摸着管壁走了一段回头路，才重新找到风。',
          failEffects: [{ kind: 'damage', value: 6 }],
          effects: [{ kind: 'message', text: '你确认了追踪者不在这条隧道（危险度下降，未恢复任何生命）' }],
          dangerDelta: -12,
          next: 'nemesis'
        }
      ]
    },
    {
      // —— 互斥路线 B：天台索道（慢路，用视野换情报）——
      id: 'rooftop',
      zone: '生化危机2·街区天台',
      title: '天台索道 · 俯瞰浣熊市',
      requires: ['re2_rooftop'],
      closes: ['subway'],
      next: 'nemesis', // 重温软锁兜底（A-11）：本路被关闭时静默跳至汇流点 nemesis
      text:
        '从这里看下去，浣熊市不像一座正在死掉的城，更像一张被人从中间点着的地图。消防索道在两栋楼之间绷成一条黑线，风一吹就抖。而下面某条街上，有一个点始终在动，且从不改变速度。',
      choices: [
        {
          label: '徒手横渡索道（力量）',
          check: { attr: 'str', difficulty: 62 },
          delegatable: true,
          resultText: '你双手交替吊过索道，掌心磨破，落地时踉跄了一下，人还整着。',
          failText: '索道中段的钢丝断了三股，你半吊在半空晃了很久，最后是靠自己一寸寸捞回来的。',
          failEffects: [{ kind: 'damage', value: 20 }],
          next: 'nemesis'
        },
        {
          label: '在天台上标出全城尸群的流向（智力）',
          check: { attr: 'int', difficulty: 66 },
          resultText:
            '你用记号笔在通风机罩上画出六条街的尸群流向——所有箭头都从同一个点向外辐射。它走到哪儿，哪儿的东西就被推开。',
          failText: '烟太浓，你只标出两条街就被熏得睁不开眼，图画到一半作废。',
          failEffects: [{ kind: 'damage', value: 10 }],
          next: 'nemesis'
        },
        {
          label: '趴在女儿墙后，等它走完一整圈巡回（体质）',
          check: { attr: 'vit', difficulty: 58 },
          resultText:
            '你在水泥地上趴了十七分钟，直到那个点绕回起点。它的巡回是闭合的——也就是说，它有一段时间不在任何地方。',
          failText: '你趴得太久，起身时腿麻得站不稳，膝盖磕在排水口上。',
          failEffects: [{ kind: 'damage', value: 6 }],
          effects: [{ kind: 'message', text: '你掌握了追踪者的巡回周期（危险度下降，未恢复任何生命）' }],
          dangerDelta: -12,
          next: 'nemesis'
        }
      ]
    },
    {
      id: 'nemesis',
      zone: '生化危机2·追踪者厅',
      title: '追踪者 · Nemesis',
      text: '钢门被炮火轰碎，三米高的生化兵器踏着余烬走来，胸前"NEMESIS"字样在火光中狞笑。',
      npcRef: 'nemesis',
      combat: 'nemesis',
      combatNext: 'escape',
      dialogue: [
        { speaker: '追踪者', portrait: '/assets/npcs/tyrant.png', emotion: 'angry', text: 'S.T.A.R.S……（低沉的合成音，无理智的杀意）', side: 'right' },
        { speaker: '你', portrait: '/assets/avatars/player_combat.png', emotion: 'combat', text: '（样本就在它身后。击穿它，或成为标本。）', side: 'left' }
      ],
      choices: [
        {
          label: '先在它的必经之路埋设高爆装置（智力）',
          check: { attr: 'int', difficulty: 80 },
          resultText: '你算准它的推进节奏，把高爆装置贴在承重柱与油罐之间。',
          failText: '引爆时序算错，火舌先舔过你的后背，装置全废。',
          failEffects: [{ kind: 'damage', value: 26 }],
          prep: {
            success: { label: '高爆预埋', note: '装甲已被预先撕开一道口子', enemyHpMul: 0.78, barrels: 2 },
            fail: { label: '自炸的埋伏', note: '你带着灼伤上阵', enemyAtkMul: 1.15 }
          }
        },
        {
          label: '把它引向酸液池的窄道（敏捷）',
          check: { attr: 'agi', difficulty: 84 },
          resultText: '你踩着样本柜绕出一条弧线，把它引进了满是酸液的窄道。',
          failText: '巨力横扫命中腰肋，你咳出血沫——它反倒把你逼到了开阔地。',
          failEffects: [{ kind: 'damage', value: 30 }],
          prep: {
            success: { label: '酸池诱敌', note: '它的落脚点全是腐蚀', enemyHpMul: 0.85, firstStrike: true },
            fail: { label: '被逼上开阔地', note: '无遮无拦', enemyAtkMul: 1.1 }
          }
        },
        {
          label: '呼叫队友交叉火力（精神）',
          check: { attr: 'spi', difficulty: 62 },
          resultText: '你把撤退线路和射界一句话讲清，所有人各就各位。',
          failText: '通讯被电磁干扰吞没，只有你自己听见了那句话——脚步声正从另一侧靠近。',
          failEffects: [{ kind: 'damage', value: 10 }],
          prep: {
            success: { label: '交叉火力', note: '全员进入射界', allyShield: 20, playerShield: 14 },
            fail: { label: '通讯中断', note: '另一头的东西也醒了', reinforce: true }
          }
        }
      ]
    },
    {
      id: 'escape',
      zone: '生化危机2·直升机坪',
      title: '直升机坪',
      timer: 25,
      text: '样本到手，旋翼的轰鸣在近处响起——但 Nemesis 的重炮正碾过身后的瓦砾。主神提示：主线完成倒计时 25 秒。',
      choices: [
        {
          label: '荡绳索跃向隔壁楼的停机坪（敏捷）',
          check: { attr: 'agi', difficulty: 66 },
          resultText: '你甩出钩索荡过火巷，在利爪抓到前一瞬落进机舱。',
          failText: '绳索擦过炮口，你被气浪掀飞，所幸保住性命。',
          failEffects: [{ kind: 'damage', value: 16 }]
        },
        {
          label: '用车架焊死路口，挡住 Nemesis（力量）',
          check: { attr: 'str', difficulty: 72 },
          resultText: '你掀翻废弃警车焊死路口，将追兵隔绝在外。',
          failText: '焊枪卡死，你只得弃车而逃。',
          failEffects: [{ kind: 'damage', value: 20 }]
        }
      ]
    }
  ],
  successText: '浣熊市在身后化为火海。主神：「副本完成。结算开始。」',
  reward: { points: 1050, branch: 1 },
  exploreLimit: 4
})

// 副本八：异形2（Aliens）。异形女王 Queen 母巢猎杀 + 完整遭遇链
SCENARIOS.push({
  id: 'alien2',
  title: '异形2 · 异形女王',
  theme: '太空殖民星 · 母巢猎杀',
  bg: '/assets/bg/alien2_hive.png',
  intro:
    '主神：「副本载入：异形2。主线任务：摧毁母巢并护送幸存陆战队员撤离。支线任务：救出幸存的殖民陆战队员。失败——抹杀。」',
  natives: [
    {
      id: 'alien2',
      name: '异形 · 战士',
      kind: 'threat',
      desc: '酸血外骨骼的完美猎手，护卫着母巢核心。',
      canRecruit: false,
      threat: 90,
      image: '/assets/npcs/alien.png'
    },
    {
      id: 'queen',
      name: '异形女王 · 母巢之主',
      kind: 'threat',
      desc: '巢穴的孕育核心，骨尾与酸血可瞬间撕裂舱壁。',
      canRecruit: false,
      threat: 99,
      image: '/assets/npcs/alien.png'
    },
    {
      id: 'marine',
      name: '幸存陆战队员',
      kind: 'neutral',
      desc: '缩在通风管里的活人，掌着母巢结构图。',
      canRecruit: true,
      threat: 5
    }
  ],
  mainTask: '摧毁母巢并护送幸存陆战队员撤离',
  sideTask: '救出幸存的殖民陆战队员',
  encounters: [
    {
      id: 'dock',
      zone: '异形2·殖民采集平台',
      title: '殖民采集平台',
      story: 'alien2_hive',
      text: '这里本该是 LV-426 的矿石采集平台，如今传送带已被酸液蚀穿，钢架间垂着成串的卵囊——殖民地工人的安全帽还挂在钩子上，人却不知所踪。通风管深处，是母巢规律的搏动声。',
      choices: [
        {
          label: '贴着钢架潜行（敏捷）',
          check: { attr: 'agi', difficulty: 62 },
          resultText: '你贴着酸蚀的钢架挪动，避开了卵囊分泌的腐蚀液滴。',
          failText: '你碰落一顶安全帽，金属撞击声在平台里回荡，惊动了暗处的东西。',
          failEffects: [{ kind: 'damage', value: 14 }],
          next: 'colony_ruins'
        },
        {
          label: '抄起电锯开路（力量）',
          check: { attr: 'str', difficulty: 57 },
          resultText: '你挥退扑来的幼体，强行撕开一条通向研究站的通道。',
          failText: '幼体太多，你被拖拽着撞上采集机残骸。',
          failEffects: [{ kind: 'damage', value: 20 }],
          next: 'colony_ruins'
        }
      ]
    },
    {
      // —— 殖民地废墟（陆战队员支线）：维兰德研究站的情报与幸存陆战队员在此收编 ——
      id: 'colony_ruins',
      zone: '异形2·殖民地废墟',
      title: '殖民地废墟',
      text:
        '坍塌的居住舱里，终端还亮着——屏幕上是陆战队员的坐标与母巢结构图，墙角标本罐泡着不同龄期的异形幼体，一份未发送的备忘录写着：「活体样本优先于殖民者生命。」通风管深处，有什么东西在轻轻喘息。',
      choices: [
        {
          label: '下载数据并救出陆战队员（支线）',
          check: { attr: 'int', difficulty: 58 },
          delegatable: true,
          resultText: '你拷下结构图并救出蜷在管口的陆战队员。主神：支线剧情 +1。',
          failText: '系统自锁，你只抢出半份数据，陆战队员被拖进了更深的黑暗。',
          failEffects: [{ kind: 'damage', value: 8 }],
          effects: [
            { kind: 'branch', value: 1 },
            { kind: 'message', text: '支线任务完成：救出陆战队员（支线剧情+1）' },
            { kind: 'recruit', npcId: 'marine' },
            { kind: 'flag', flag: 'alien2_marine' }
          ],
          next: 'vents'
        },
        {
          label: '炸开标本罐，逼出藏身的幼体（力量）',
          check: { attr: 'str', difficulty: 56 },
          resultText: '你抡起合金杆砸碎罐阵，把扑出的幼体钉死在舱壁上。',
          failText: '酸液溅了一身，你被幼体拖出三米远。',
          failEffects: [{ kind: 'damage', value: 18 }],
          next: 'vents'
        },
        {
          label: '用信号干扰诱开追兵，自己静默穿过（精神）',
          check: { attr: 'spi', difficulty: 54 },
          delegatable: true,
          resultText: '你放出一段循环心跳的假信号，母巢的注意力被引向另一侧。',
          failText: '干扰频率算错，假信号反而把你标成了最显眼的猎物。',
          failEffects: [{ kind: 'damage', value: 10 }],
          effects: [{ kind: 'message', text: '你错开了母巢的巡路（危险度下降，未恢复任何生命）' }],
          dangerDelta: -10,
          next: 'vents'
        }
      ]
    },
    {
      // —— 通风管潜行：母巢的呼吸就在头顶 ——
      id: 'vents',
      zone: '异形2·通风管网',
      title: '通风管网',
      text:
        '狭窄的管网里，酸液顺着管壁滴落。母巢的搏动声贴着金属传来，近得能感到震动——前方一道检修口通向动力装甲库，另一道直插巢穴外壳。主神：「路线不互斥，但时间互斥：你慢一步，它先醒一步。」',
      choices: [
        {
          label: '贴着管壁全速爬行（敏捷）',
          check: { attr: 'agi', difficulty: 64 },
          delegatable: true,
          resultText: '你把自己压成一线，在酸液漫过前一寸爬过节点。',
          failText: '管卡住肩胛，你被倒钩刮下大片皮肉才挣脱。',
          failEffects: [{ kind: 'damage', value: 18 }],
          next: 'armory'
        },
        {
          label: '辨听管网结构，找最短路径（智力）',
          check: { attr: 'int', difficulty: 62 },
          resultText: '你凭回声推演出管网拓扑，省下一段绕路。',
          failText: '回声杂乱，你拐进一条死路，又退回来。',
          failEffects: [{ kind: 'damage', value: 8 }],
          next: 'armory'
        },
        {
          label: '关灯静听，等母巢换气间隙（体质）',
          check: { attr: 'vit', difficulty: 58 },
          delegatable: true,
          resultText: '你卡着母巢每四次搏动里的那一次停顿挪动，全程没惊动它。',
          failText: '你在管里僵得太久，起身时腿麻得栽进酸液。',
          failEffects: [{ kind: 'damage', value: 6 }],
          effects: [{ kind: 'message', text: '你摸清了母巢的搏动节律（危险度下降，未恢复任何生命）' }],
          dangerDelta: -10,
          next: 'armory'
        }
      ]
    },
    {
      // —— 动力装甲取用：互斥分叉（带甲慢/轻装快），mirror re2 sewer 写法 ——
      id: 'armory',
      zone: '异形2·动力装甲库',
      title: '动力装甲库',
      text:
        '一排殖民军的动力装甲立在支架上，指示灯还亮着——它们能硬抗骨尾，却重得拖慢脚步。角落里还有一套轻装外骨骼，灵活但挡不住酸血。主神：「互斥：你只能取一种，另一种会随你离开而锁死。」',
      choices: [
        {
          label: '互斥 · 着动力装甲（重甲慢，但能扛女王一击）',
          check: { attr: 'str', difficulty: 60 },
          delegatable: true,
          resultText: '你钻进装甲，伺服电机嗡鸣着撑直你的腰——接下来每一步都很重，但很稳。',
          failText: '接驳卡扣没扣死，你刚迈步就摔在支架上，磕裂了护胫。',
          failEffects: [{ kind: 'damage', value: 16 }],
          effects: [{ kind: 'flag', flag: 'alien2_powerarmor' }],
          next: 'prep_heavy'
        },
        {
          label: '互斥 · 取轻装外骨骼（快，但脆）',
          check: { attr: 'agi', difficulty: 58 },
          resultText: '你套上外骨骼，整个人轻了一截——能抢在女王苏醒前抢到先机。',
          failText: '骨架尺寸不对，你卡在关节里半天才挣出来。',
          failEffects: [{ kind: 'damage', value: 10 }],
          effects: [{ kind: 'flag', flag: 'alien2_light' }],
          next: 'prep_light'
        }
      ]
    },
    {
      // —— 着甲整备（互斥路线 A）——
      id: 'prep_heavy',
      zone: '异形2·装甲整备间',
      title: '装甲整备',
      requires: ['alien2_powerarmor'],
      closes: ['prep_light'],
      next: 'core', // 重温软锁兜底（A-11）：本路被关闭时静默跳至汇流点 core
      text: '你花时间校准装甲的伺服阈值，把每一处接缝压到严丝合缝。重甲让你慢，但也意味着女王的第一记骨尾劈不穿你。',
      choices: [
        {
          label: '给装甲挂载酸液喷罐（智力）',
          check: { attr: 'int', difficulty: 60 },
          resultText: '你把维兰德的酸液罐接进装甲喷口，近身时就是一片腐蚀雨。',
          failText: '管路接反，酸液反喷糊了你一脸。',
          failEffects: [{ kind: 'damage', value: 14 }],
          next: 'core'
        },
        {
          label: '原地静默待机，蓄力（体质）',
          check: { attr: 'vit', difficulty: 56 },
          delegatable: true,
          resultText: '你借着装甲的重量沉住气，把心率压到最低——母巢一时没发现你。',
          failText: '装甲太沉，你僵在原地喘不上气。',
          failEffects: [{ kind: 'damage', value: 6 }],
          effects: [{ kind: 'message', text: '你以重甲换来了一次先手（危险度下降，未恢复任何生命）' }],
          dangerDelta: -10,
          next: 'core'
        }
      ]
    },
    {
      // —— 轻装疾走（互斥路线 B）——
      id: 'prep_light',
      zone: '异形2·轻装疾走',
      title: '轻装疾走',
      requires: ['alien2_light'],
      closes: ['prep_heavy'],
      next: 'core', // 重温软锁兜底（A-11）：本路被关闭时静默跳至汇流点 core
      text: '外骨骼让你几乎无声。你抢在母巢完全苏醒前贴近巢壳，却也把自己暴露在了没有掩护的开阔处。',
      choices: [
        {
          label: '顺巢壳裂缝潜入（敏捷）',
          check: { attr: 'agi', difficulty: 66 },
          delegatable: true,
          resultText: '你从裂缝滑进母巢外壳，在女王睁眼前抢到了它的背后。',
          failText: '裂缝比预想窄，你卡住时蹭下一身酸液。',
          failEffects: [{ kind: 'damage', value: 18 }],
          next: 'core'
        },
        {
          label: '先布设诱饵信号再靠近（智力）',
          check: { attr: 'int', difficulty: 62 },
          resultText: '你丢出一段假心跳，把女王的第一记扑杀引向空处。',
          failText: '诱饵太近，女王顺线摸到你脚边。',
          failEffects: [{ kind: 'damage', value: 12 }],
          next: 'core'
        }
      ]
    },
    {
      id: 'core',
      zone: '异形2·母巢核心',
      title: '母巢核心 · 异形女王',
      text: '黏稠的腔体中央搏动着核心，而一头异形女王自阴影里立起，骨尾扫断钢梁，卵囊在它脚下蠕动。',
      npcRef: 'queen',
      combat: 'queen',
      combatNext: 'escape',
      dialogue: [
        { speaker: '异形女王', portrait: '/assets/npcs/alien.png', emotion: 'angry', text: '嘶——（王者的威压，卵囊同时躁动）', side: 'right' },
        { speaker: '你', portrait: '/assets/avatars/player_combat.png', emotion: 'combat', text: '（核心就在它身后。击穿它，或死在这里。）', side: 'left' }
      ],
      choices: [
        {
          label: '先给卵囊挂上连锁引爆（智力）',
          check: { attr: 'int', difficulty: 78 },
          resultText: '你把炸药一枚枚按进卵囊之间——它每走一步都踩在自己的孩子上。',
          failText: '引爆序列写错，火舌舔过你的后背，女王被爆声彻底激怒。',
          failEffects: [{ kind: 'damage', value: 22 }],
          prep: {
            success: { label: '卵囊连爆', note: '母巢自身成了雷区', barrels: 3, enemyHpMul: 0.82 },
            fail: { label: '母怒', note: '你炸醒了整个巢穴', enemyAtkMul: 1.2, reinforce: true }
          }
        },
        {
          label: '割断腔体上方的酸液管（敏捷）',
          check: { attr: 'agi', difficulty: 82 },
          resultText: '你攀上钢梁割断管道，滚烫的酸液顺着它的背甲淌下。',
          failText: '骨尾扫中腰肋，你从钢梁上摔下，咳出血沫。',
          failEffects: [{ kind: 'damage', value: 28 }],
          prep: {
            success: { label: '酸雨淋背', note: '女王的背甲正在融化', enemyHpMul: 0.75, enemyAtkMul: 0.9 },
            fail: { label: '高处摔落', note: '开局姿态狼狈', enemyAtkMul: 1.12 }
          }
        },
        {
          label: '让队友护住撤离口，你独自吸引仇恨（体质）',
          check: { attr: 'vit', difficulty: 70 },
          resultText: '你把自己钉在腔体正中，所有骨尾都朝你来——身后的人因此安全。',
          failText: '你撑不住那一下威压，跪了下去，阵型当场散开。',
          failEffects: [{ kind: 'damage', value: 20 }],
          prep: {
            success: { label: '独担仇恨', note: '你护住了所有人', allyShield: 30, playerShield: 18, enemyAtkMul: 1.05 },
            fail: { label: '阵型散开', note: '各自为战', enemyAtkMul: 1.1 }
          }
        }
      ]
    },
    {
      id: 'escape',
      zone: '异形2·撤离通道',
      title: '撤离通道',
      timer: 20,
      text: '母巢在身后崩解成火球，逃生井的绿光近在咫尺——断壁间还垂着 queen 的残肢。主神提示：主线完成倒计时 20 秒。',
      choices: [
        {
          label: '顺制冷管道滑向接驳艇（敏捷）',
          check: { attr: 'agi', difficulty: 67 },
          resultText: '你贴着冰冷的管道滑下，在残肢扫到前一瞬落进接驳艇。',
          failText: '你滑得太急撞上舱壁，被残肢擦过肩头，所幸保住性命。',
          failEffects: [{ kind: 'damage', value: 16 }]
        },
        {
          label: '熔断舱壁，炸开逃生井（力量）',
          check: { attr: 'str', difficulty: 72 },
          resultText: '你抡起合金梁熔断舱壁，硬生生炸开一条生路。',
          failText: '熔断时机不对，火舌反卷，你只得弃井而逃。',
          failEffects: [{ kind: 'damage', value: 20 }]
        }
      ]
    }
  ],
  successText: '飞船在你身后解体成火球。主神：「副本完成。结算开始。」',
  reward: { points: 1000, branch: 1 },
  exploreLimit: 5
})

// 团战副本 · 星河战队（vs 印洲队）：主题电影氛围 + 指定对手队伍的团战
SCENARIOS.push({
  id: 'starship',
  title: '星河战队 · 虫潮',
  theme: '克兰达夫行星 · 虫海炼狱',
  bg: '/assets/bg/starship_bug.png',
  intro:
    '主神：「副本载入：星河战队。主线任务：在虫潮中歼灭虫巢核心，并击溃同期投放的印洲队。支线任务：保护新生宿主。失败——抹杀。」',
  natives: [
    {
      id: 'bug',
      name: '虫族战士',
      kind: 'threat',
      desc: '集群冲锋的甲壳生物，噬咬与酸液能撕碎装甲。',
      canRecruit: false,
      threat: 80,
      image: '/assets/npcs/alien.png'
    },
    {
      id: 'host',
      name: '新生宿主',
      kind: 'neutral',
      desc: '被虫族寄生的活人，支线保护目标。',
      canRecruit: false,
      threat: 0
    }
  ],
  mainTask: '歼灭虫巢核心，并击溃同期投放的印洲队',
  sideTask: '保护新生宿主',
  encounters: [
    {
      id: 'drop',
      zone: '星河·空降场',
      title: '空降 · 克兰达夫',
      story: 'starship_drop',
      text: '登陆舱砸进猩红的土地，远处虫潮如黑色海啸般涌来。你的探测器捕捉到另一股"轮回者"的能量签名——印洲队，同期投放。',
      choices: [
        {
          label: '抢占高地布防（智力）',
          check: { attr: 'int', difficulty: 60 },
          resultText: '你抢在虫潮前占住岩脊，架起交叉火力。',
          failText: '你慢了半拍，被第一波虫群冲散。',
          failEffects: [{ kind: 'damage', value: 16 }],
          next: 'rally'
        },
        {
          label: '直插虫巢（力量）',
          check: { attr: 'str', difficulty: 64 },
          resultText: '你撕开虫群，径直突向巢穴。',
          failText: '甲壳撞得你胫骨生疼。',
          failEffects: [{ kind: 'damage', value: 18 }],
          next: 'rally'
        }
      ]
    },
    {
      // —— 新增中段①：登陆场集结。建立"虫海"的战场规模，而非 3 段撑起的遭遇 ——
      id: 'rally',
      zone: '星河·登陆场集结',
      title: '登陆场 · 集结',
      text:
        '空降舱在猩红土地砸出一圈焦痕。幸存的新人蜷在舱壁后发抖，而地平线上，虫潮的黑线正以肉眼可见的速度变粗。你只有几分钟，把这群乌合之众拢成一支能站住的队伍。',
      choices: [
        {
          label: '架设交叉火力点（智力）',
          check: { attr: 'int', difficulty: 62 },
          delegatable: true,
          resultText: '你用登陆舱残骸搭出交叉射界，把虫潮的第一波压制在百米外。',
          failText: '射界算错，火力点被侧翼的跳虫抄了后路。',
          failEffects: [{ kind: 'damage', value: 16 }],
          next: 'outpost'
        },
        {
          label: '清点补给与伤员（精神）',
          check: { attr: 'spi', difficulty: 54 },
          delegatable: true,
          resultText: '你一一点过每个人的名字与伤势，慌乱在清单里沉淀成了秩序。',
          failText: '你数到一半，又一阵尖啸打断——名单上少了两个人。',
          failEffects: [{ kind: 'damage', value: 8 }],
          effects: [{ kind: 'message', text: '你稳住了队伍的慌乱（危险度下降，未恢复任何生命）' }],
          dangerDelta: -12,
          next: 'outpost'
        },
        {
          label: '强袭试探虫潮边缘（力量）',
          check: { attr: 'str', difficulty: 60 },
          resultText: '你带人冲出去，捅穿第一排虫壳，探清了它们的冲锋节奏。',
          failText: '甲壳比你想象的硬，反冲震得你虎口崩裂。',
          failEffects: [{ kind: 'damage', value: 18 }],
          dangerDelta: 6,
          next: 'outpost'
        }
      ]
    },
    {
      // —— 新增中段②：前哨阵地（支线：保护新生宿主）——
      id: 'outpost',
      zone: '星河·前哨阵地',
      title: '前哨 · 新生宿主',
      text:
        '岩脊另一端有座半塌的前哨站，里面锁着一个被虫族寄生的活人——"宿主"还吊着一口气，是支线保护目标，也是虫潮不惜绕路也要抢回的"种"。远处，印洲队的能量签名仍悬在虫潮背后，冷冷地，不靠近也不退去。',
      choices: [
        {
          label: '护送宿主到掩体（支线）',
          check: { attr: 'vit', difficulty: 58 },
          delegatable: true,
          resultText: '你把宿主扛进加固掩体，虫群在门外撞得嗡嗡作响。主神：支线剧情 +1。',
          failText: '宿主太沉，你被追兵逼得踉跄，掩体门只来得及半掩。',
          failEffects: [{ kind: 'damage', value: 14 }],
          effects: [
            { kind: 'branch', value: 1 },
            { kind: 'message', text: '支线任务完成：保护新生宿主（支线剧情+1）' },
            { kind: 'flag', flag: 'starship_host' }
          ],
          next: 'fork'
        },
        {
          label: '标记虫潮的指挥节点（智力）',
          check: { attr: 'int', difficulty: 64 },
          resultText: '你用信号弹标出虫群汇聚的"脑点"，为后续总攻钉下了坐标。',
          failText: '标记弹被酸液蚀穿，坐标只留下半截。',
          failEffects: [{ kind: 'damage', value: 10 }],
          next: 'fork'
        },
        {
          label: '静默观察虫群的编制（精神）',
          check: { attr: 'spi', difficulty: 56 },
          delegatable: true,
          resultText: '你趴在岩后数完了虫群的波次——每一波之间，都有一段足以换位的空隙。',
          failText: '你数到第三波就忍不住眨了眼，缝隙从此错位。',
          failEffects: [{ kind: 'damage', value: 6 }],
          effects: [{ kind: 'message', text: '你摸清了虫潮的波次空隙（危险度下降，未恢复任何生命）' }],
          dangerDelta: -10,
          next: 'fork'
        }
      ]
    },
    {
      // —— 二向互斥分叉：正面强攻 / 侧翼迂回（mirror re2 sewer 写法，requires+closes）——
      id: 'fork',
      zone: '星河·血色岔口',
      title: '血色岔口',
      text:
        '前哨站外，路分两股：左侧是虫巢正面那道被酸液浇透的破口，强攻最快也最惨；右侧贴着岩脊的盲肠小道，能绕到虫巢侧翼，却要穿过没有掩护的虫海浅滩。主神：「路线互斥。你选一条，另一条会随你身后合拢。」',
      choices: [
        {
          label: '互斥 · 正面强攻虫巢破口（快，正面硬撼）',
          resultText: '你带人扑向那道酸液破口——要快，要在它合拢前撕开。',
          effects: [{ kind: 'flag', flag: 'starship_frontal' }],
          next: 'frontal'
        },
        {
          label: '互斥 · 侧翼迂回岩脊盲肠（慢，但出其不意）',
          resultText: '你贴着岩脊潜入盲肠小道，把正面让给了虫潮的注意力。',
          effects: [{ kind: 'flag', flag: 'starship_flank' }],
          next: 'flank'
        }
      ]
    },
    {
      // —— 互斥路线 A：正面强攻 ——
      id: 'frontal',
      zone: '星河·虫巢破口',
      title: '正面 · 强攻',
      requires: ['starship_frontal'],
      closes: ['flank'],
      next: 'hive', // 重温软锁兜底（A-11）：本路被关闭时静默跳至汇流点 hive
      text:
        '酸液破口在近前张着嘴。虫壳在两侧叠成墙，每推进一步都要从它们的尸体上踩过去——但破口背后，就是搏动着的母脑。',
      choices: [
        {
          label: '集中火力砸开虫巢正面（力量）',
          check: { attr: 'str', difficulty: 62 },
          delegatable: true,
          resultText: '你抡起舱门残骸砸开正面，酸液与甲壳同时飞溅。',
          failText: '虫壳太硬，反震把你掀翻，被酸液燎了一身。',
          failEffects: [{ kind: 'damage', value: 20 }],
          next: 'hive'
        },
        {
          label: '以炸药在破口开路（智力）',
          check: { attr: 'int', difficulty: 66 },
          resultText: '你把炸药塞进破口缝隙，轰然一声，整片虫墙塌下半边。',
          failText: '引线受潮，爆炸只掀翻了你脚边的几只。',
          failEffects: [{ kind: 'damage', value: 14 }],
          next: 'hive'
        },
        {
          label: '贴地穿越火线（敏捷）',
          check: { attr: 'agi', difficulty: 60 },
          delegatable: true,
          resultText: '你贴着滚烫的地面钻过火线，在酸液漫过前一瞬钻进破口。',
          failText: '你慢了半拍，小腿被酸液舔出一道焦痕。',
          failEffects: [{ kind: 'damage', value: 12 }],
          effects: [{ kind: 'message', text: '你抢在虫墙合拢前穿了过去（危险度下降，未恢复任何生命）' }],
          dangerDelta: -10,
          next: 'hive'
        }
      ]
    },
    {
      // —— 互斥路线 B：侧翼迂回 ——
      id: 'flank',
      zone: '星河·岩脊盲肠',
      title: '侧翼 · 迂回',
      requires: ['starship_flank'],
      closes: ['frontal'],
      next: 'hive', // 重温软锁兜底（A-11）：本路被关闭时静默跳至汇流点 hive
      text:
        '盲肠小道窄得只容一人侧身。虫海在脚下的浅滩翻涌，你贴着岩壁挪动，每一步都可能在下一秒被潮水卷走——但尽头，是虫巢毫无防备的侧腹。',
      choices: [
        {
          label: '侧翼包抄抢占制高点（敏捷）',
          check: { attr: 'agi', difficulty: 64 },
          delegatable: true,
          resultText: '你攀上侧翼的岩角，把整片虫巢侧腹纳入射界。',
          failText: '岩角崩落，你差点栽进浅滩，被虫海吞没半截腿。',
          failEffects: [{ kind: 'damage', value: 18 }],
          next: 'hive'
        },
        {
          label: '断虫巢后勤（智力）',
          check: { attr: 'int', difficulty: 68 },
          resultText: '你炸断侧腹的营养管，虫巢的搏动肉眼可见地慢了一拍。',
          failText: '管线太韧，你只炸开一层皮，反被溅出的黏液糊了满脸。',
          failEffects: [{ kind: 'damage', value: 12 }],
          next: 'hive'
        },
        {
          label: '潜伏等虫群换防（精神）',
          check: { attr: 'spi', difficulty: 58 },
          delegatable: true,
          resultText: '你卡着虫群换防的空隙一动不动，等侧腹彻底空下来的那一瞬。',
          failText: '你屏息太久，换防的虫兵还是嗅到了你——一只贴着脸爬过。',
          failEffects: [{ kind: 'damage', value: 6 }],
          effects: [{ kind: 'message', text: '你等到了虫群换防的空隙（危险度下降，未恢复任何生命）' }],
          dangerDelta: -12,
          next: 'hive'
        }
      ]
    },
    {
      id: 'hive',
      zone: '星河·虫巢核心',
      title: '虫巢核心',
      text: '母脑在腔体中央搏动，而岩脊另一端，印洲队的成员正冷冷注视着你——团战，就在虫潮与敌意之间展开。你已汇入虫巢，却也把自己摆在了两支队伍的视线交汇处。',
      choices: [
        {
          label: '先引爆虫巢（支线）',
          check: { attr: 'int', difficulty: 62 },
          resultText: '你布下燃料管线点燃母脑，火光中印洲队的杀意更盛。主神：支线剧情 +1。',
          failText: '引线受潮，爆炸只惊起更小的一群。',
          failEffects: [{ kind: 'damage', value: 12 }],
          effects: [
            { kind: 'branch', value: 1 },
            { kind: 'message', text: '支线任务完成：保护新生宿主（支线剧情+1）' }
          ],
          next: 'meeting'
        },
        {
          label: '径直逼近印洲队',
          resultText: '你穿过火线与酸液，朝那股能量签名走去。',
          effects: [{ kind: 'damage', value: 6 }],
          next: 'meeting'
        }
      ]
    },
    {
      // —— 印洲队照面（对话，非战斗）：原著重量在于"先谈判、后决战"，不开打 ——
      id: 'meeting',
      zone: '星河·照面·印洲',
      title: '照面 · 不开打',
      text: '虫巢的火光尚未熄灭，岩脊另一端，印洲队的成员自虚空中凝实。他们没举武器——只是看着你，像在看一面迟早会碎的镜子。楚轩不会在这里出现，他要到通关之后才入队；此刻，只有你与那道冷冷的视线对峙。',
      dialogue: [
        { speaker: '印洲队·湿婆', portrait: '/assets/bg/lordgod.png', emotion: 'calm', text: '中洲队……你们赢了这一场虫潮，却赢不了"被投放"这件事本身。', side: 'right' },
        { speaker: '你', portrait: '/assets/avatars/player_combat.png', emotion: 'combat', text: '（先活过眼前，再谈输赢。）', side: 'left' }
      ],
      choices: [
        {
          // 意志检定：对抗怯意（failText「喉头发紧…泄了半分气势」＝恐惧压过心神），非侦察统筹。
          label: '（以眼神回敬，抬枪瞄准）',
          check: { attr: 'spi', difficulty: 60, will: true },
          delegatable: true,
          resultText: '你没接话，只是把枪口稳稳对上那道能量签名——空气里的敌意瞬间绷紧。',
          failText: '你喉头发紧，那句狠话卡在齿间，反倒泄了半分气势。',
          failEffects: [{ kind: 'damage', value: 6 }],
          next: 'teamwar'
        },
        {
          label: '转身召集队友，列好阵型',
          resultText: '你不接招，转身把身后的人拢成一道墙——沉默，有时比叫阵更有分量。',
          next: 'teamwar'
        }
      ]
    },
    {
      id: 'teamwar',
      zone: '星河·团战·印洲',
      title: '团战 · 印洲队',
      text: '印洲队的成员自虚空中凝聚——湿婆系的神性单位与复制体环绕四周，杀意凝成了实质。这一战，败者抹杀。',
      dialogue: [
        { speaker: '印洲队', portrait: '/assets/bg/lordgod.png', emotion: 'angry', text: '中洲队……你们只是我们登顶的踏脚石。', side: 'right' },
        { speaker: '你', portrait: '/assets/avatars/player_combat.png', emotion: 'combat', text: '（踏脚石？那就踩碎给你们看。）', side: 'left' }
      ],
      teamBattleVs: 'yinzhou',
      choices: []
    }
  ],
  successText:
    '虫巢与印洲队同归于尽于火海。灰烬里走出一个戴眼镜的男人，他从头到尾没有开过一枪，却把两支队伍的走位算得分毫不差：「你的胜率原本是 11%。我把它抬到了 63%。收下我，下一场我给你 90%。」主神：「副本完成。结算开始。」',
  reward: { points: 800, branch: 1 },
  exploreLimit: 5,
  recruitOnClear: ['chu']
})

// 团战副本 · 魔戒（vs 天神队）：主题电影氛围 + 指定对手队伍的团战
SCENARIOS.push({
  id: 'lotr',
  title: '魔戒 · 末日火山',
  theme: '中土 · 末日裂隙',
  bg: '/assets/bg/lotr_doom.png',
  intro:
    '主神：「副本载入：魔戒。主线任务：护送魔戒至末日裂隙销毁，并击溃同期投放的天神队。支线任务：唤醒树须。失败——抹杀。」',
  natives: [
    {
      id: 'wraith',
      name: '戒灵',
      kind: 'threat',
      desc: '追随魔戒的幽影骑士，尖啸能撕裂心神。',
      canRecruit: false,
      threat: 82,
      image: '/assets/npcs/kayako.png'
    },
    {
      id: 'orc',
      name: '半兽人',
      kind: 'threat',
      desc: '索伦的炮灰，成群结队。',
      canRecruit: false,
      threat: 45,
      image: '/assets/npcs/zombie.png'
    },
    {
      id: 'ent',
      name: '树须',
      kind: 'neutral',
      desc: '沉睡的法贡森林牧树者，支线唤醒目标。',
      canRecruit: false,
      threat: 0
    }
  ],
  mainTask: '护送魔戒至末日裂隙，并击溃同期投放的天神队',
  sideTask: '唤醒树须',
  encounters: [
    {
      id: 'shrine',
      zone: '魔戒·瑞文戴尔',
      title: '瑞文戴尔',
      story: 'lotr_shrine',
      text: '精灵的灯火在河谷中摇曳，爱隆王将魔戒的宿命交予你。远处，一股"非中洲"的强大气息正悄然逼近——天神队，同期投放。',
      choices: [
        {
          label: '研读魔戒铭文（智力）',
          check: { attr: 'int', difficulty: 60 },
          resultText: '你读懂了销毁魔戒的咒文，前路清晰了些。',
          failText: '古文字令你头晕目眩。',
          failEffects: [{ kind: 'damage', value: 10 }],
          next: 'blackgate'
        },
        {
          // 意志检定：魔戒魅惑是全作最典型的「对抗诱惑」，原 label 已自名「锤炼意志」却走裸 spi，属漏标。
          label: '锤炼意志，压下魔戒的渴望（意志）',
          check: { attr: 'spi', difficulty: 62, will: true },
          resultText: '你压下心底被魔戒侵蚀的渴望。',
          failText: '魔戒的低语刺痛神魂。',
          failEffects: [{ kind: 'damage', value: 12 }],
          next: 'blackgate'
        }
      ]
    },
    {
      // —— 新增中段①：黑门外围。铺陈天神队的压迫，而非 3 段撑起的末日火山 ——
      id: 'blackgate',
      zone: '魔戒·黑门外围',
      title: '黑门 · 外围',
      text:
        '末日火山的阴影在 horizon 上拉出一道黑线。魔多的大门半开，戒灵的尖啸在峡谷间来回撞。你停在外围，先看清这片战场——天神队的人影，已立在山巅，像在等一场不用他们出手的戏。',
      choices: [
        {
          label: '辨识黑门符文（智力）',
          check: { attr: 'int', difficulty: 62 },
          delegatable: true,
          resultText: '你认出黑门是虚掩的诱饵——真正的裂隙在侧翼的熔岩缝里。',
          failText: '符文是古辛达林语，你只认出半句警告。',
          failEffects: [{ kind: 'damage', value: 10 }],
          next: 'fork'
        },
        {
          label: '聆听戒灵的巡行节奏（精神）',
          check: { attr: 'spi', difficulty: 56 },
          delegatable: true,
          resultText: '你闭眼跟着尖啸的回声，数清了戒灵绕山的周期。',
          failText: '魔戒的低语盖过了尖啸，你数乱了。',
          failEffects: [{ kind: 'damage', value: 8 }],
          effects: [{ kind: 'message', text: '你摸清了戒灵的巡行（危险度下降，未恢复任何生命）' }],
          dangerDelta: -12,
          next: 'fork'
        },
        {
          label: '强压黑门试探守军（力量）',
          check: { attr: 'str', difficulty: 60 },
          resultText: '你撞开黑门虚掩的缝，惊起一小队半兽人，却也看清了门后的布防。',
          failText: '门后机关弹出，利刺擦过肋间。',
          failEffects: [{ kind: 'damage', value: 16 }],
          dangerDelta: 6,
          next: 'fork'
        }
      ]
    },
    {
      // —— 三向互斥分叉：护送魔戒 / 唤醒树须(支线) / 直取裂隙（requires+closes，mirror re2）——
      id: 'fork',
      zone: '魔戒·血色岔口',
      title: '三向岔口',
      text:
        '通往裂隙的路分三股：左侧你护着魔戒一路直插，最稳却最慢；正中法贡森林的方向，沉睡的树须或许能为你撕开一条路，但要花时间去唤醒；右侧是直插裂隙的险径，快，却把背后彻底交给半兽人。主神：「路线互斥。你选一条，另两条随你身后合拢。」',
      choices: [
        {
          label: '互斥 · 护送魔戒直插（稳，最慢）',
          resultText: '你把魔戒贴身收好，沿最宽的熔岩桥一路向前。',
          effects: [{ kind: 'flag', flag: 'lotr_escort' }],
          next: 'escort1'
        },
        {
          label: '互斥 · 唤醒树须（支线，绕路）',
          resultText: '你转向法贡森林——能多一个牧树者为伍，但魔戒要在林中多留一阵。',
          effects: [{ kind: 'flag', flag: 'lotr_ent' }],
          next: 'ent'
        },
        {
          label: '互斥 · 直取裂隙险径（快，暴露背后）',
          resultText: '你丢下掩护，直插裂隙——半兽人的号角立刻在你背后吹响。',
          effects: [{ kind: 'flag', flag: 'lotr_rift' }],
          next: 'rift'
        }
      ]
    },
    {
      // —— 互斥路线 A：护送魔戒（两段）——
      id: 'escort1',
      zone: '魔戒·熔岩桥',
      title: '护送 · 熔岩桥',
      requires: ['lotr_escort'],
      closes: ['ent', 'rift'],
      // 重温软锁兜底（A-11）：三向分叉的汇流点是 mountdoom。注意不能指向 escort2——它同守 lotr_escort，
      // 本路被关闭时它同样不可达，指过去只是把软锁往后挪一格。
      next: 'mountdoom',
      text: '魔戒在怀中发烫。熔岩桥宽得能并排走三人，却也长得出奇——桥那头，半兽人的号角已能听见。',
      choices: [
        {
          // 意志检定：对抗魔戒魅惑（failText「差点把它往裂隙外扔」＝被诱惑夺走判断）。
          label: '以心神压住魔戒的侵蚀（意志）',
          check: { attr: 'spi', difficulty: 64, will: true },
          delegatable: true,
          resultText: '你把魔戒的渴望死死按在胸口，一步没停地走完长桥。',
          failText: '魔戒的低语钻进脑海，你差点把它往裂隙外扔。',
          failEffects: [{ kind: 'damage', value: 12 }],
          next: 'escort2'
        },
        {
          label: '沿途布置阻路石（力量）',
          check: { attr: 'str', difficulty: 60 },
          resultText: '你掀翻桥侧的焦岩堵住追兵，给自己挣出一段喘息。',
          failText: '岩石太烫，你刚搬起就烫得脱手。',
          failEffects: [{ kind: 'damage', value: 14 }],
          next: 'escort2'
        }
      ]
    },
    {
      id: 'escort2',
      zone: '魔戒·桥尽头',
      title: '护送 · 桥尽头',
      requires: ['lotr_escort'],
      next: 'mountdoom', // 重温软锁兜底（A-11）：本路被关闭时静默跳至汇流点 mountdoom
      text: '长桥到了尽头，裂隙的硫烟扑面而来。魔戒比任何时候都重——而天神队的人影，已在山巅转过了头。',
      choices: [
        {
          label: '最后冲刺裂隙（敏捷）',
          check: { attr: 'agi', difficulty: 66 },
          delegatable: true,
          resultText: '你抱着魔戒冲过最后的硫滩，在裂隙前刹住脚。',
          failText: '硫滩塌了一块，你踉跄着摔在裂隙边。',
          failEffects: [{ kind: 'damage', value: 16 }],
          next: 'mountdoom'
        },
        {
          // 意志检定：对抗魔戒魅惑（「让魔戒的躁动沉进肺腑」＝压住诱惑）。与 escort1 为互斥分叉，单轮只遇其一。
          label: '静立稳住心神，等魔戒安静（意志）',
          check: { attr: 'spi', difficulty: 60, will: true },
          delegatable: true,
          resultText: '你在裂隙前站定，让魔戒的躁动沉进肺腑——它终于不再拽你了。',
          failText: '你站得太久，半兽人的箭已到了弦上。',
          failEffects: [{ kind: 'damage', value: 8 }],
          effects: [{ kind: 'message', text: '你压住了魔戒的躁动（危险度下降，未恢复任何生命）' }],
          dangerDelta: -10,
          next: 'mountdoom'
        }
      ]
    },
    {
      // —— 互斥路线 B：唤醒树须（支线，branch 出口）——
      id: 'ent',
      zone: '魔戒·法贡森林',
      title: '唤醒 · 树须',
      requires: ['lotr_ent'],
      closes: ['escort1', 'rift'],
      next: 'mountdoom',  // 重温软锁兜底（A-11）：lotr 三向分叉汇流点
      text:
        '法贡森林的树影比记忆里老得多。沉睡的牧树者树须盘根错节，要唤醒他，得先让他"记起"自己是谁——而魔戒在他脚边，像一块不该存在的石头。',
      choices: [
        {
          label: '以心神共鸣唤醒树须（支线）',
          check: { attr: 'spi', difficulty: 66 },
          resultText: '你把手按上古老的树皮，把森林的记忆一句句念给他听。树须睁开了眼。主神：支线剧情 +1。',
          failText: '记忆太碎，树须只翻了个身，又睡了回去。',
          failEffects: [{ kind: 'damage', value: 10 }],
          effects: [
            { kind: 'branch', value: 1 },
            { kind: 'message', text: '支线任务完成：唤醒树须（支线剧情+1）' },
            { kind: 'flag', flag: 'lotr_ent_done' }
          ],
          next: 'mountdoom'
        },
        {
          label: '攀上树须肩头查探路（敏捷）',
          check: { attr: 'agi', difficulty: 62 },
          delegatable: true,
          resultText: '你爬上树须的肩头，借他的高度看清了通往裂隙的林间小道。',
          failText: '树皮太滑，你差点从半空栽进荆棘。',
          failEffects: [{ kind: 'damage', value: 14 }],
          next: 'mountdoom'
        }
      ]
    },
    {
      // —— 互斥路线 C：直取裂隙（快，暴露背后）——
      id: 'rift',
      zone: '魔戒·裂隙险径',
      title: '直取 · 裂隙',
      requires: ['lotr_rift'],
      closes: ['escort1', 'ent'],
      next: 'mountdoom',  // 重温软锁兜底（A-11）：lotr 三向分叉汇流点
      text: '险径贴着熔岩缝，半兽人在你背后汇成黑潮。每一秒，都是在用后背换速度。',
      choices: [
        {
          label: '沿熔岩缝疾行（敏捷）',
          check: { attr: 'agi', difficulty: 68 },
          delegatable: true,
          resultText: '你踩着冷却的岩壳一路狂奔，把半兽人的号角甩在身后半里。',
          failText: '岩壳塌了一块，你陷进滚烫的灰里。',
          failEffects: [{ kind: 'damage', value: 18 }],
          next: 'mountdoom'
        },
        {
          label: '以炸药封死追兵来路（智力）',
          check: { attr: 'int', difficulty: 64 },
          resultText: '你引爆险径的瓦斯缝，把追兵堵在了塌方之后。',
          failText: '引爆时机不对，火花反卷，燎了你一身。',
          failEffects: [{ kind: 'damage', value: 12 }],
          next: 'mountdoom'
        },
        {
          label: '贴着岩壁静等追兵换防（精神）',
          check: { attr: 'spi', difficulty: 58 },
          delegatable: true,
          resultText: '你卡着半兽人换防的空隙一动不动，等黑潮从你身边退去。',
          failText: '你屏息太久，换防的兽兵还是嗅到了你。',
          failEffects: [{ kind: 'damage', value: 6 }],
          effects: [{ kind: 'message', text: '你等到了追兵换防的空隙（危险度下降，未恢复任何生命）' }],
          dangerDelta: -12,
          next: 'mountdoom'
        }
      ]
    },
    {
      id: 'mountdoom',
      zone: '魔戒·末日火山',
      title: '末日火山',
      text: '焦黑的山体喷吐硫烟，裂隙在脚下翻涌。无论你从哪条路汇来，此刻都站在了同一道山脊上——半兽人的号角自四方响起，而天神队的成员，已先你一步立在了山巅。',
      choices: [
        {
          // 意志检定：末狱销毁前的最后一次魅惑反扑（failText「侵蚀在最后一刻反扑，你差点松手」）。
          label: '把魔戒按进裂隙边缘（意志）',
          check: { attr: 'spi', difficulty: 64, will: true },
          delegatable: true,
          resultText: '你蹲下身，将魔戒抵在裂隙边沿，滚烫的硫光映亮了你的脸。',
          failText: '魔戒的侵蚀在最后一刻反扑，你差点松手。',
          failEffects: [{ kind: 'damage', value: 10 }],
          next: 'standoff'
        },
        {
          label: '以熔岩掩护逼近（敏捷）',
          check: { attr: 'agi', difficulty: 66 },
          resultText: '你踏着冷却的岩壳绕到天神队侧翼，把裂隙纳入射界。',
          failText: '岩壳塌了一块，你陷进灰里，慢了半拍。',
          failEffects: [{ kind: 'damage', value: 16 }],
          next: 'standoff'
        },
        {
          label: '静观天神队的阵型（智力）',
          check: { attr: 'int', difficulty: 62 },
          delegatable: true,
          resultText: '你借山脊的起伏数清了他们的站位——最强的那个，始终站在最后。',
          failText: '硫烟太浓，你只看清三人的位置，阵型仍是一片模糊。',
          failEffects: [{ kind: 'damage', value: 8 }],
          effects: [{ kind: 'message', text: '你读出了天神队的阵型空当（危险度下降，未恢复任何生命）' }],
          dangerDelta: -10,
          next: 'standoff'
        }
      ]
    },
    {
      // —— 天神队对峙（对话，非战斗）：证明中洲队还差得远，抛出恶魔队钩子；勿重复 teamwar 中亚当的 C2 台词 ——
      id: 'standoff',
      zone: '魔戒·对峙·天神',
      title: '对峙 · 天神队',
      text: '宋天负手而立，身后罗应龙等环峙。他们没急着动手——像在丈量你与"登顶"之间还差多少。这一战，败者抹杀；但在此之前，他们想让你先看清差距。',
      dialogue: [
        { speaker: '宋天', portrait: '/assets/bg/lordgod.png', emotion: 'calm', text: '你们中洲队赢星河、赢魔戒，便以为摸到了天花板？第五层不是靠拼命，是靠"理解"。', side: 'right' },
        { speaker: '罗应龙', portrait: '/assets/bg/lordgod.png', emotion: 'angry', text: '别急。等你们撞上"自己"，就知道今天这场，不过是热身。', side: 'right' },
        { speaker: '你', portrait: '/assets/avatars/player_combat.png', emotion: 'combat', text: '（"撞上自己"……他指的是哪支队伍？）', side: 'left' }
      ],
      choices: [
        {
          // 意志检定：对抗怯意（resultText 自陈「差距可以追，但怯意不能露」，failText「手背了一瞬」）。
          label: '（以眼神接下战书，握紧武器）',
          check: { attr: 'spi', difficulty: 62, will: true },
          delegatable: true,
          resultText: '你没退，只是把武器握得更紧——差距可以追，但怯意不能露。',
          failText: '你的手背了一瞬，被宋天尽收眼底。',
          failEffects: [{ kind: 'damage', value: 6 }],
          next: 'teamwar'
        },
        {
          label: '沉默列阵，等他们先动',
          resultText: '你不接话，把身后的同伴拢成一道墙—— confrontation 留给战场。',
          next: 'teamwar'
        }
      ]
    },
    {
      id: 'teamwar',
      zone: '魔戒·团战·天神',
      title: '团战 · 天神队',
      text: '宋天负手而立，身后亚当、罗应龙等五人环峙——公认最强的队伍，将你视作登顶的最后一阶。这一战，败者抹杀。',
      dialogue: [
        { speaker: '宋天', portrait: '/assets/bg/lordgod.png', emotion: 'angry', text: '你们中洲队还太嫩。第五层不是靠拼命，而是靠「理解」。', side: 'right' },
        { speaker: '亚当', portrait: '/assets/bg/lordgod.png', emotion: 'calm', text: '（低声，几乎只是唇语）你的楚轩……迟早会明白这一点。不过——我在别的地方，见过这张脸。', side: 'right' },
        { speaker: '你', portrait: '/assets/avatars/player_combat.png', emotion: 'combat', text: '（那就用这场团战，让你们理解什么叫绝境。）', side: 'left' }
      ],
      teamBattleVs: 'tianshen',
      choices: []
    }
  ],
  successText: '魔戒坠入裂隙，天神队亦随火光消散。主神：「副本完成。结算开始。」',
  reward: { points: 1000, branch: 2 },
  exploreLimit: 5
})

export function findScenario(id: string) {
  return SCENARIOS.find((s) => s.id === id)
}

// 副本三：生化危机（Resident Evil）。丧尸洋馆 + 暴君 Boss 战斗
SCENARIOS.push({
  id: 're',
  title: '生化危机 · 洋馆',
  theme: '阿克雷山区 · 病毒噩梦',
  bg: '/assets/bg/re_mansion.png',
  intro:
    '主神：「副本载入：生化危机。主线任务：取得疫苗样本并撤离洋馆。支线任务：回收研究员日志。失败——抹杀。」',
  natives: [
    {
      id: 'zombie',
      name: '丧尸',
      kind: 'threat',
      desc: '被 T 病毒吞噬的行尸，成群游荡，撕咬带毒。',
      canRecruit: false,
      threat: 40,
      image: '/assets/npcs/zombie.png'
    },
    {
      id: 'tyrant',
      name: '暴君 · T-103',
      kind: 'threat',
      desc: '保护伞的终极生化兵器，炮击与巨力可碾碎一切。',
      canRecruit: false,
      threat: 98,
      image: '/assets/npcs/tyrant.png'
    },
    {
      id: 'researcher',
      name: '幸存研究员',
      kind: 'neutral',
      desc: '蜷缩在保险柜后的活人，掌着疫苗样本坐标。',
      canRecruit: true,
      threat: 5
    },
    {
      id: 'rookies',
      name: '同批新人',
      kind: 'neutral',
      desc: '与你同一批被投放的七个普通人。绝大多数会在天亮前变成数据——能活到直升机坪的，才配谈「队伍」。',
      canRecruit: true,
      threat: 8
    }
  ],
  mainTask: '取得疫苗样本并撤离洋馆',
  sideTask: '回收研究员日志',
  encounters: [
    {
      id: 'gate',
      title: '锈蚀的铁门',
      zone: '洋馆·前院门厅',
      text: '洋馆大门虚掩，门缝里渗出腐臭。几道人影正以不自然的姿态朝你挪来。这栋宅子只有两道入口——你选哪条，就决定了接下来站在哪一层。',
      story: 're_lab',
      choices: [
        {
          label: '攀藤架潜入，落点在二楼阳台（敏捷）',
          check: { attr: 'agi', difficulty: 58 },
          delegatable: true,
          resultText: '你翻上藤架滑入二楼阳台——整座洋馆的上层结构都在你脚下，下楼得绕。',
          failText: '你踩碎一节骨甲，脆响引来围攻，却也狼狈地翻进了二楼。',
          failEffects: [{ kind: 'damage', value: 14 }, { kind: 'flag', flag: 're_upstairs' }],
          effects: [{ kind: 'flag', flag: 're_upstairs' }],
          next: 'lab'
        },
        {
          label: '破前门强攻，顺手搜走门厅门禁卡（力量）',
          check: { attr: 'str', difficulty: 52 },
          delegatable: true,
          resultText: '你撞开丧尸，从门厅尸骸上摸走了门禁卡——但动静惊动了整栋宅子。',
          failText: '丧尸太多，你被拖拽着撞上墙，却仍在尸骸里抠出了门禁卡。',
          failEffects: [{ kind: 'damage', value: 20 }, { kind: 'flag', flag: 're_keycard' }],
          effects: [{ kind: 'flag', flag: 're_keycard' }, { kind: 'damage', value: 6 }],
          dangerDelta: 10,
          next: 'lab'
        }
      ]
    },
    {
      id: 'lab',
      title: '地下实验室',
      zone: '洋馆·地下实验室',
      text: '终端亮着，屏幕上是一份研究员的坐标与疫苗坐标。角落的保险柜后有人在低喘——如果你从二楼下来，这里比你想象的更暴露。',
      choices: [
        {
          label: '拷贝研究员日志（支线）',
          check: { attr: 'int', difficulty: 55 },
          delegatable: true,
          resultText: '你拷下日志与样本坐标。主神：支线剧情 +1。',
          failText: '系统自锁，你只抢出半份数据。',
          failEffects: [{ kind: 'damage', value: 8 }],
          effects: [
            { kind: 'branch', value: 1 },
            { kind: 'message', text: '支线任务完成：回收研究员日志（支线剧情+1）' },
            { kind: 'recruit', npcId: 'researcher' },
            { kind: 'flag', flag: 're_rescued' }
          ],
          next: 'fork'
        },
        {
          label: '直取样本，毁掉终端',
          resultText: '你砸碎终端抢出样本，火光引来了更大的东西。',
          effects: [{ kind: 'damage', value: 6 }],
          dangerDelta: 6,
          next: 'fork'
        },
        {
          // P-20（§5.5 降压出口）：re 此前零降压出口，此处补 1 处。只回压力与信息、不回血，沿用 re2 范式。
          label: '贴墙静听管线与通风走向（精神）',
          check: { attr: 'spi', difficulty: 52 },
          delegatable: true,
          resultText: '你屏息贴着墙根，把洋馆的管线与通风走向在脑中铺成一张图——你不再像个闯进笼子的东西，而像终于看清了笼子的纹路。',
          failText: '你听得太入神，呼吸一重，冷汗顺脊背滑下，却也记下了两三处岔口。',
          failEffects: [{ kind: 'damage', value: 4 }],
          effects: [{ kind: 'message', text: '你摸清了洋馆的管线走向（危险度下降，未恢复任何生命）' }],
          dangerDelta: -12,
          next: 'fork'
        }
      ]
    },
    {
      // —— 真分叉：三选一互斥路线（主线激光走廊 / 支线救援 / 险路货梯）——
      id: 'fork',
      title: '血色岔口',
      zone: '洋馆·血色岔口',
      text:
        '通道在此分作三股。左侧是保护伞核心区——激光走廊的幽蓝光栅在尽头明灭；右翼隔间里还亮着求救信号，一个幸存研究员的剪影贴在观察窗上；正前方一道货梯直通顶层停机坪，却也通向着尚未完全苏醒的「它」。主神：「路线互斥：你只能选一条走下去，其余两条随你身后合拢。」',
      choices: [
        {
          label: '主线 · 穿过激光走廊（稳妥，直插核心区）',
          resultText: '你压低身形钻进激光走廊的入口。',
          effects: [{ kind: 'flag', flag: 're_laser' }],
          next: 'laser1'
        },
        {
          label: '支线 · 绕去救援幸存研究员（互斥，额外支线剧情，但耗时）',
          resultText: '你转向隔着观察窗的剪影——能多救一个人，就多一点活着回去的筹码，但暴君会抢先苏醒。',
          effects: [{ kind: 'damage', value: 4 }, { kind: 'flag', flag: 're_rescued' }],
          dangerDelta: 8,
          next: 'rescue'
        },
        {
          label: '险路 · 货梯直插停机坪（跳过走廊，但「它」已先一步苏醒）',
          resultText: '你撞开货梯门按下顶层——钢缆的震动能惊醒任何沉睡的东西。',
          effects: [{ kind: 'damage', value: 6 }, { kind: 'flag', flag: 're_elevator' }],
          dangerDelta: 10,
          next: 'elevator'
        }
      ]
    },
    {
      id: 'laser1',
      zone: '洋馆·激光走廊',
      title: '激光走廊 · 第一道横切',
      text: '一道横切激光在天花板与地面发射器之间「亮—灭—亮—灭」地循环，周期两秒；灭灯那 0.8 秒，就是你的生路。但发射器每隔几轮会突然提速——读不准拍子，腰就会被整齐切开。',
      choices: [
        {
          label: '数准节奏，在灭灯那 0.8 秒滑铲而过（读秒·敏捷）',
          check: { attr: 'agi', difficulty: 52 },
          delegatable: true,
          resultText: '你卡着灭灯的瞬间贴地滑出，激光擦着后背掠过，毫发无伤。',
          failText: '你数错了拍子，激光在肋下烧出一道焦痕。',
          failEffects: [{ kind: 'damage', value: 16 }],
          next: 'laser2'
        },
        {
          label: '不等节奏，趁激光扫向远端时硬冲（蛮干·力量）',
          check: { attr: 'str', difficulty: 80 },
          resultText: '你赌对了它的远端相位硬冲而过——惊险，但节奏已被你搅乱。',
          failText: '你没读准相位就莽上去，激光整齐地切开你的侧腹。',
          failEffects: [{ kind: 'damage', value: 24 }],
          next: 'laser2'
        }
      ]
    },
    {
      id: 'laser2',
      zone: '洋馆·激光走廊',
      title: '激光走廊 · 错位时机',
      text: '两道竖激光反向错动，唯一的安全缝每 1.5 秒才出现一次，宽仅一肩。缝隙闭合的刹那激光会短暂交错——那是唯一能侧身挤过去的窗口；读不准相位，就只能赌命。',
      choices: [
        {
          label: '盯死相位，卡着安全缝侧身挤过（读相位·智力）',
          check: { attr: 'int', difficulty: 56 },
          resultText: '你在脑中推演光栅相位，卡着那道缝侧身挤出。',
          failText: '相位算错，一道竖激光擦过你的肩胛。',
          failEffects: [{ kind: 'damage', value: 18 }],
          next: 'laser3'
        },
        {
          label: '闭眼凭肌肉记忆硬穿（莽·敏捷）',
          check: { attr: 'agi', difficulty: 78 },
          resultText: '你闭眼凭着肌肉记忆连滚带爬，竟真穿了过去——手气不错。',
          failText: '直觉害了你，光栅在小腿上烙下一道。',
          failEffects: [{ kind: 'damage', value: 26 }],
          next: 'laser3'
        }
      ]
    },
    {
      id: 'laser3',
      zone: '洋馆·激光走廊',
      title: '激光走廊 · 移动光栅',
      text: '最后一段是匀速平移的网格光栅，与墙同速、每四秒一个波峰。它抬升的前一瞬会露出地面——跟着它的节拍跑，在合拢前翻出，才是活路；硬顶闸门只会让你慢半拍。',
      choices: [
        {
          label: '与它同频狂奔，在合拢前一瞬翻滚而出（跟节奏·敏捷）',
          check: { attr: 'agi', difficulty: 58 },
          delegatable: true,
          resultText: '你与光栅同频狂奔，在合拢前一瞬翻出安全区。',
          failText: '你被网格攫住，灼热的丝线勒进皮肉。',
          failEffects: [{ kind: 'damage', value: 24 }],
          next: 'tyrant'
        },
        {
          label: '双臂顶住两侧闸门硬扛，从缝里挤过去（硬抗·力量）',
          check: { attr: 'str', difficulty: 76 },
          resultText: '你双臂顶住闸门，硬生生在光栅前撑出一条缝挤了过去。',
          failText: '闸门太沉，你脱力滑倒，被光栅扫中。',
          failEffects: [{ kind: 'damage', value: 30 }],
          next: 'tyrant'
        }
      ]
    },
    {
      // —— 互斥支线：选择救援即放弃激光走廊的战术铺垫，绕路带人，换取额外支线剧情与队友 ——
      id: 'rescue',
      zone: '洋馆·观察窗',
      title: '观察窗后的求救',
      text:
        '隔着防弹玻璃，研究员把疫苗备份盘塞进传递舱，又递来一张皱巴巴的名单——上面是其余幸存者的位置。救他，意味着绕路、抬着他走、并替他挡下追兵；但多一个人，就多一份活下去的算力。',
      choices: [
        {
          label: '卸下舱门电路救人并取走备份盘（智力）',
          check: { attr: 'int', difficulty: 58 },
          resultText: '你卸下舱门电路，把研究员拽了出来，备份盘到手。主神：支线剧情 +1。',
          failText: '电路短路迸出火花，你只抢出备份盘，研究员被卡在窗后——你只能先走。',
          failEffects: [{ kind: 'damage', value: 10 }],
          effects: [
            { kind: 'branch', value: 1 },
            { kind: 'recruit', npcId: 'researcher' }
          ],
          next: 'tyrant'
        },
        {
          label: '一拳轰碎玻璃强拉，不顾电路（力量）',
          check: { attr: 'str', difficulty: 62 },
          resultText: '你一拳轰碎玻璃，连人带盘拖出来。主神：支线剧情 +1，研究员加入。',
          failText: '玻璃割伤了手臂，你勉强拖出备份盘，研究员已无力跟随。',
          failEffects: [{ kind: 'damage', value: 14 }],
          effects: [
            { kind: 'branch', value: 1 },
            { kind: 'recruit', npcId: 'researcher' }
          ],
          next: 'tyrant'
        }
      ]
    },
    {
      // —— 险路：跳过激光走廊，但暴君已先一步苏醒，战斗更被动 ——
      id: 'elevator',
      zone: '洋馆·货梯',
      title: '货梯 · 直插停机坪',
      text: '货梯嘶鸣着上升。钢缆的震动在寂静里格外刺耳——你赌它还没完全苏醒。',
      choices: [
        {
          label: '电梯门一开就翻滚而出（敏捷）',
          check: { attr: 'agi', difficulty: 66 },
          resultText: '门开的刹那你已滚出，正撞上刚睁开红眼的「它」——战斗不可避免，但你抢到了先机。',
          failText: '你慢了一步，门开时它已在门外等着，一记重拳把你砸进墙里。',
          failEffects: [{ kind: 'damage', value: 22 }],
          next: 'tyrant'
        },
        {
          label: '用货箱堵门再突围（智力）',
          check: { attr: 'int', difficulty: 60 },
          resultText: '你推动货箱卡住电梯口，争取到布防的一瞬。',
          failText: '货箱没卡稳，它撞开缝隙扑了出来。',
          failEffects: [{ kind: 'damage', value: 18 }],
          next: 'tyrant'
        }
      ]
    },
    {
      id: 'tyrant',
      zone: '洋馆·暴君厅',
      title: '暴君 · T-103',
      text: '钢门轰然炸开，三米高的生化兵器踏碎地砖走来，炮口对准了你。东侧火线仍在闷燃，中央大厅散落着保护伞的爆炸桶——这片空间，本就是你布置战场的底牌。',
      npcRef: 'tyrant',
        combat: 'tyrant',
        combatNext: 'escape',
        dialogue: [
        { speaker: '暴君', portrait: '/assets/npcs/tyrant.png', emotion: 'angry', text: '……（低沉的咆哮，无理智的杀意）', side: 'right' },
        { speaker: '你', portrait: '/assets/avatars/player_combat.png', emotion: 'combat', text: '（疫苗就在它身后。击穿它，或成为标本。）', side: 'left' }
      ],
      choices: [
        {
          label: '拆下消防栓，把过道浇成滑面（智力）',
          check: { attr: 'int', difficulty: 62 },
          resultText: '你拧爆消防栓，水漫过地砖——三米高的铁块最怕的就是失重。',
          failText: '阀门锈死拧不动，你只掰断了一根手指头的力气，它已经踏进射程。',
          failEffects: [{ kind: 'damage', value: 14 }],
          prep: {
            success: { label: '水漫过道', note: '你浇灭东侧火线、撬松地砖——它失去了火线的掩护，每一步都在打滑', enemyAtkMul: 0.82, firstStrike: true },
            fail: { label: '阀门锈死', note: '你白费了半分钟', enemyAtkMul: 1.08 }
          }
        },
        {
          label: '把实验室的液氮罐推到它的行进线上（力量）',
          check: { attr: 'str', difficulty: 66 },
          resultText: '你把两只液氮罐硬推到过道中央，白雾在它脚边翻滚。',
          failText: '罐体太沉，你腰背一阵撕裂般的痛，只推动了半米。',
          failEffects: [{ kind: 'damage', value: 18 }],
          prep: {
            success: { label: '液氮布阵', note: '它的行进线上全是可炸的罐', barrels: 2, enemyHpMul: 0.88 },
            fail: { label: '拉伤腰背', note: '你带着伤上阵', enemyAtkMul: 1.1 }
          }
        },
        {
          label: '躲进通风管等它先出手（敏捷）',
          check: { attr: 'agi', difficulty: 72 },
          resultText: '你缩进通风管屏住呼吸，等它的炮口转向别处，才从它背后落下。',
          failText: '管道承不住重量，你连人带铁皮砸在它面前——这下谁都躲不掉了。',
          failEffects: [{ kind: 'damage', value: 24 }],
          prep: {
            success: { label: '背后落地', note: '你从二楼就摸清的通风管背后落下，它的炮口还朝着别处', firstStrike: true, playerShield: 12 },
            fail: { label: '当面砸落', note: '正对着它的炮口', enemyAtkMul: 1.15 }
          }
        }
      ]
    },
    {
      id: 'escape',
      title: '直升机坪',
      zone: '洋馆·直升机坪',
      timer: 25,
      text: '疫苗到手，旋翼的轰鸣在近处响起。机舱边还蜷着两个同批新人——一个抱着狙击枪、始终不说话的男人，一个攥着断掉的项链、指节发白的短发女孩。他们都在看你，等一个把他们带走的人。（若你从地下实验室或观察窗带出了幸存者，他正抱着步枪在坪上替你压住追兵的火力；若你是从货梯直插上来，停机坪离你更近，但暴君的咆哮已在你背后炸开。）主神提示：主线完成倒计时 25 秒。',
      choices: [
        {
          label: '冲刺登机（敏捷）',
          check: { attr: 'agi', difficulty: 64 },
          resultText: '你扑进机舱，舱门在利爪抓到前一瞬闭合。',
          failText: '你慢了半步，被冲击波掀飞，所幸保住性命。',
          failEffects: [{ kind: 'damage', value: 16 }]
        },
        {
          label: '封锁舱门（力量）',
          check: { attr: 'str', difficulty: 70 },
          resultText: '你焊死舱门，将追兵隔绝在外，从容撤离。',
          failText: '焊枪卡死，你只得弃门而逃。',
          failEffects: [{ kind: 'damage', value: 20 }]
        }
      ]
    }
  ],
  successText:
    '洋馆在身后炸成火球。七个新人被投进来，坐上直升机的只有三个——你，和那两个还不知道自己叫什么名号的人。主神：「副本完成。结算开始。」',
  reward: { points: 1000, branch: 1 },
  exploreLimit: 4,
  recruitOnClear: ['lingdian', 'zhanlan']
})

// 副本四：死神来了（Final Destination）。纯检定/剧情流生存，无战斗
SCENARIOS.push({
  id: 'death',
  title: '死神来了 · 死亡设计',
  theme: '都市日常 · 巧合绞杀',
  bg: '/assets/bg/death.png',
  intro:
    '主神：「副本载入：死神来了。主线任务：于连环巧合中活到天亮。死亡会从最寻常处降临。失败——抹杀。」',
  natives: [
    {
      id: 'death',
      name: '死神 · 无形',
      kind: 'threat',
      desc: '从未现身的收割者，借巧合与意外收走性命。',
      canRecruit: false,
      threat: 90,
      image: '/assets/npcs/death.png'
    }
  ],
  mainTask: '活到天亮（连续躲过死亡设计）',
  sideTask: '救下濒死同事',
  encounters: [
    {
      id: 'premonition',
      zone: '死神·不祥预感',
      title: '不祥的预感',
      text: '公路上的货运列车驶过，你忽然头皮发麻——一种来自"顺序"的寒意爬上脊背：死亡正按一份名单，一个一个收人。你瞥见排在你前面的，是那个总在泡咖啡的同事，此刻正站在货车可能失控的轨迹上。',
      story: 'death_omens',
      choices: [
        {
          label: '出声提醒同事退到立柱后（精神）',
          check: { attr: 'spi', difficulty: 58 },
          resultText: '你一把拽住他退到立柱后——下一秒，失控的货车撞飞了他原本站定的位置。名单上的下一个，暂时空了出来。',
          failText: '你的警告被引擎轰鸣盖过，他只稍稍偏了偏身，仍卡在危险区边缘。',
          failEffects: [{ kind: 'damage', value: 6 }],
          dangerDelta: 4,
          next: 'aftermath'
        },
        {
          label: '自己先贴死墙面，让名单先挑别人（敏捷）',
          check: { attr: 'agi', difficulty: 54 },
          resultText: '你把自己压进墙角阴影，把视线让给死亡去挑别人。',
          failText: '你动得太急，反而撞进了一处本不该在的视野盲区。',
          failEffects: [{ kind: 'damage', value: 8 }],
          dangerDelta: 8,
          next: 'aftermath'
        },
        {
          label: '复盘名单的顺序（智力）',
          check: { attr: 'int', difficulty: 56 },
          delegatable: true,
          resultText: '你逼自己冷静，把刚才瞥见的名单顺序在脑中排了一遍——下一个，暂时不是你。',
          failText: '你越想越乱，顺序在脑中搅成一团。',
          failEffects: [{ kind: 'damage', value: 6 }],
          effects: [{ kind: 'message', text: '你理清了名单的顺序（危险度下降，未恢复任何生命）' }],
          dangerDelta: -12,
          next: 'aftermath'
        }
      ]
    },
    {
      id: 'aftermath',
        zone: '死神·余波',
        title: '余波',
        text: '公路的爆炸尘埃落定。你惊觉自己好像提前窥见了死亡的编排。',
        choices: [
          {
            label: '复盘规律（智力）',
            check: { attr: 'int', difficulty: 60 },
            resultText: '你记下了死亡顺序，下一步能抢在它前面。',
            failText: '你只抓住零碎的片段，死亡仍在逼近。',
            failEffects: [{ kind: 'damage', value: 12 }],
            next: 'theory'
          },
          {
            label: '闭眼装睡，赌一把',
            resultText: '你赌它忘了你，可赌注是命——而死亡从不为谁停留。',
            effects: [{ kind: 'damage', value: 8 }],
            dangerDelta: 6,
            next: 'theory'
          }
        ]
      },
      {
        // —— 推演分叉（非战斗、非空间）：玩家押注一条死亡链，未选的那条在后段回来收人 ——
        id: 'theory',
        zone: '死神·推演',
        title: '推演 · 两条死亡链',
        text:
          '你开始相信死亡不是随机的，而是一份名单、一条链。但链有两条算法：一条按"顺序"收人，一条按"亲密度"收人。你只能押注一条去相信——另一条，会从你身后，一格一格，走回来。',
        choices: [
          {
            label: '押注「顺序论」：它按名单先后收人',
            resultText: '你认定死亡是按顺序的，只要你不插队，名单上排在你前面的人会先走。',
            effects: [{ kind: 'flag', flag: 'death_chain_a' }],
            next: 'reckoning'
          },
          {
            label: '押注「亲密度论」：它收离你最近的人',
            resultText: '你认定死亡认人——谁和你最近，谁先被挑走。',
            effects: [{ kind: 'flag', flag: 'death_chain_b' }],
            next: 'reckoning'
          }
        ]
      },
      {
        id: 'reckoning',
        zone: '死神·清算',
        title: '清算 · 未选的链',
        text:
          '你以为你押中了。可死神从不按你写的剧本收人——你没选的那条链，正从你身后的阴影里，一格一格，走过来。若你信了顺序，亲密度那一条便来收你身边的人；若你信了亲密度，顺序那一条便来收名单上排在你前面的同事。',
        choices: [
          {
            label: '把未选的链也纳入推算（智力）',
            check: { attr: 'int', difficulty: 58 },
            delegatable: true,
            resultText: '你强行把两条链叠在一起算，终于看清：无论你信哪条，死亡都留了另一条做备份。',
            failText: '两条链互相抵消，你什么也没算清，只等到冷风灌进领口。',
            failEffects: [{ kind: 'damage', value: 12 }],
            next: 'subway'
          },
          {
            label: '接受命运，闭眼等它来（精神）',
            check: { attr: 'spi', difficulty: 56 },
            delegatable: true,
            resultText: '你不再挣扎，只是把同事往身后挡了挡——能多护一秒是一秒。',
            failText: '你闭眼太久，再睁眼时，名单上又少了一个名字。',
            failEffects: [{ kind: 'damage', value: 10 }],
            effects: [{ kind: 'message', text: '你与死亡达成了短暂的和解（危险度下降，未恢复任何生命）' }],
            dangerDelta: -10,
            next: 'subway'
          }
        ]
      },
      {
        id: 'subway',
      zone: '死神·地铁站台',
      title: '地铁站台',
      text: '末班车的气流卷起你的衣角。站台边缘的瓷砖，正诡异地一格格松动。',
      choices: [
        {
          label: '拉住同事退到黄线后（敏捷）',
          check: { attr: 'agi', difficulty: 68 },
          resultText: '你一把将同事拽回，下一秒整片站台塌陷。',
          failText: '你慢了半步，碎石擦伤了小腿。',
          failEffects: [{ kind: 'damage', value: 18 }],
          effects: [{ kind: 'message', text: '支线进度：救下同事（支线剧情+1）' }, { kind: 'branch', value: 1 }],
          next: 'dawn'
        },
        {
          label: '独自跃上列车（敏捷）',
          check: { attr: 'agi', difficulty: 72 },
          resultText: '你跃上车，车门在站台崩塌前合拢。',
          failText: '你被气浪掀翻，撞上立柱。',
          failEffects: [{ kind: 'damage', value: 22 }],
          next: 'dawn'
        }
      ]
    },
    {
      id: 'dawn',
      zone: '死神·黎明前',
      title: '天将破晓',
      text: '你躲在安全的角落，看东方泛起鱼肚白。死神的步伐，似乎停在了黎明前。',
      choices: [
        {
          // 意志检定：对抗死神侵蚀下的恐惧（「咬牙撑过最后的侵蚀」/失败「脱力昏死」），非侦察统筹。
          label: '守住最后清醒（意志）',
          check: { attr: 'spi', difficulty: 62, will: true },
          resultText: '你咬牙撑过最后的侵蚀，晨光刺破云层。',
          failText: '你在最后一刻脱力昏死，所幸死神已退。',
          failEffects: [{ kind: 'damage', value: 10 }]
        },
        {
          label: '冲出藏身处（力量）',
          check: { attr: 'str', difficulty: 66 },
          resultText: '你撞开安全门跃入晨光，玻璃划得满身是血却活了下来。',
          failText: '门框锈死，你撞得头破血流。',
          failEffects: [{ kind: 'damage', value: 16 }]
        }
      ]
    }
  ],
  successText: '第一缕阳光落在你肩头。死神收回了脚步。主神：「副本完成。结算开始。」',
  reward: { points: 950, branch: 2 },
  exploreLimit: 4
})

// 副本二：异形（Alien）。生化危机式猎杀，终点进入专用战斗场景对战异形
SCENARIOS.push({
  id: 'alien',
  title: '异形 · 巢穴',
  theme: '太空殖民船 · 生化猎杀',
  bg: '/assets/bg/alien_nest.png',
  intro:
    '主神：「副本载入：异形。主线任务：摧毁巢穴核心并撤离。支线任务：回收幸存者数据。失败——抹杀。」',
  natives: [
    {
      id: 'alien',
      name: '异形 · 战士',
      kind: 'threat',
      desc: '酸血外骨骼的完美猎手，骨尾横扫可贯穿舱壁。',
      canRecruit: false,
      threat: 92,
      image: '/assets/npcs/alien.png'
    },
    {
      id: 'survivor',
      name: '幸存船员',
      kind: 'neutral',
      desc: '缩在通风管里的活人，掌着巢穴结构图。',
      canRecruit: true,
      threat: 5
    }
  ],
  mainTask: '摧毁巢穴核心并撤离',
  sideTask: '回收幸存者数据',
  encounters: [
    {
      id: 'dock',
      zone: '异形·锈蚀货舱',
      title: '锈蚀货舱',
      story: 'alien_nest',
      text: '这艘打捞船的货舱早已断电，只有应急灯在浮尘里明灭。成排的冷冻眠舱被人从内部撬开，舱壁黏着半透明卵囊，某种湿润的爬行声正顺着通风管逼近——它已经在这艘船里住了很久。',
      choices: [
        {
          label: '踩着眠舱缝隙潜行（敏捷）',
          check: { attr: 'agi', difficulty: 60 },
          resultText: '你踩着撬开的眠舱边缘挪动，避开了卵囊滴落的腐蚀液。',
          failText: '你踩碎一节骨甲，脆响在静默的货舱里炸开，惊动了暗处的东西。',
          failEffects: [{ kind: 'damage', value: 14 }],
          next: 'lab'
        },
        {
          label: '抡起合金杆开路（力量）',
          check: { attr: 'str', difficulty: 55 },
          resultText: '你砸开扑来的幼体，强行撕开一条通向舰桥的通道。',
          failText: '幼体太多，你被拖拽着撞上眠舱残骸。',
          failEffects: [{ kind: 'damage', value: 20 }],
          next: 'lab'
        }
      ]
    },
    {
      id: 'lab',
      zone: '异形·舰载医疗舱',
      title: '舰载医疗舱',
      text: '这里本是船员的医疗与导航舱，如今终端还亮着，屏幕上滚动着最后一名船员的航行日志与这片星域的结构图——他在日志末尾反复写着同一个词："别让它们登陆"。',
      choices: [
        {
          label: '下载数据（支线）',
          check: { attr: 'int', difficulty: 55 },
          resultText: '你拷下结构图与船员信标。主神：支线剧情 +1。',
          failText: '系统自锁，你只抢出半份数据。',
          failEffects: [{ kind: 'damage', value: 8 }],
          effects: [
            { kind: 'branch', value: 1 },
            { kind: 'message', text: '支线任务完成：回收幸存者数据（支线剧情+1）' },
            { kind: 'recruit', npcId: 'survivor' }
          ],
          next: 'vent'
        },
        {
          label: '直接破坏终端',
          resultText: '你砸碎终端，火光引来了更大的东西。',
          effects: [{ kind: 'damage', value: 6 }],
          next: 'vent'
        }
      ]
    },
    {
      // —— 新增中段①：通风管潜行，推进绝望通道（线性，无分叉）——
      id: 'vent',
      zone: '异形·通风管网',
      title: '通风管 · 潜行',
      text: '医疗舱连着整艘船的通风管网。母巢的搏动声贴着金属传来，近得能感到震动——你只能顺着它，往更深的黑暗里走。',
      choices: [
        {
          label: '贴管壁潜行（敏捷）',
          check: { attr: 'agi', difficulty: 60 },
          delegatable: true,
          resultText: '你贴着管壁挪动，避开了卵囊滴落的腐蚀液。',
          failText: '你碰落一节骨甲，脆响在管里回荡，惊动了暗处的东西。',
          failEffects: [{ kind: 'damage', value: 14 }],
          next: 'bridge'
        },
        {
          label: '辨听管网结构找路（智力）',
          check: { attr: 'int', difficulty: 58 },
          resultText: '你凭回声推演出管网拓扑，省下一段绕路。',
          failText: '回声杂乱，你拐进一条死路，又退回来。',
          failEffects: [{ kind: 'damage', value: 8 }],
          next: 'bridge'
        },
        {
          label: '关灯静听母巢节律（精神）',
          check: { attr: 'spi', difficulty: 56 },
          delegatable: true,
          resultText: '你关掉手电，卡着母巢每四次搏动里的那一次停顿挪动，全程没惊动它。',
          failText: '你在管里僵得太久，起身时腿麻得栽进酸液。',
          failEffects: [{ kind: 'damage', value: 6 }],
          effects: [{ kind: 'message', text: '你摸清了母巢的搏动节律（危险度下降，未恢复任何生命）' }],
          dangerDelta: -10,
          next: 'bridge'
        }
      ]
    },
    {
      // —— 新增中段②：舰桥·船员最后的广播 ——
      id: 'bridge',
      zone: '异形·舰桥',
      title: '舰桥 · 遗言',
      text: '舰桥的座椅还保持着最后一个人的坐姿，全息屏上循环着一段没发完的广播："所有幸存者……前往……"话音断在电流声里。导航仪还亮着，指向巢穴的最深处。',
      choices: [
        {
          label: '调出航行日志坐标（智力）',
          check: { attr: 'int', difficulty: 60 },
          delegatable: true,
          resultText: '你从残存的日志里抠出巢穴核心的精确坐标，把它刻进导航仪。',
          failText: '坐标被酸液蚀穿，你只记下半个。',
          failEffects: [{ kind: 'damage', value: 10 }],
          next: 'hold'
        },
        {
          label: '固定摇晃的舱体（力量）',
          check: { attr: 'str', difficulty: 56 },
          resultText: '你用缆绳把翻倒的座椅捆死，在舰桥稳住了一个落脚点。',
          failText: '缆绳崩断，你撞上控制台，额角磕出血。',
          failEffects: [{ kind: 'damage', value: 14 }],
          next: 'hold'
        },
        {
          label: '静听舱外异形的动静（精神）',
          check: { attr: 'spi', difficulty: 54 },
          delegatable: true,
          resultText: '你把耳朵贴上舱壁，听出异形在舱外巡游的节奏——它还没发现这扇门。',
          failText: '你听得太入神，呼吸一重，舱壁外的爬行声停了。',
          failEffects: [{ kind: 'damage', value: 6 }],
          effects: [{ kind: 'message', text: '你摸清了异形的巡游节奏（危险度下降，未恢复任何生命）' }],
          dangerDelta: -12,
          next: 'hold'
        }
      ]
    },
    {
      // —— 新增中段③：货舱·卵囊潮，汇入巢穴核心 ——
      id: 'hold',
      zone: '异形·货舱',
      title: '货舱 · 卵囊潮',
      text: '货舱里成排的卵囊随船的晃动轻轻起伏，像一片不该呼吸的海。核心就在它们身后——你要穿过这片卵海，才能摸到它。',
      choices: [
        {
          label: '引爆卵囊潮开路（智力）',
          check: { attr: 'int', difficulty: 62 },
          delegatable: true,
          resultText: '你把炸药塞进卵囊之间，轰然一声，半片卵海塌成黏液。',
          failText: '引爆时序写错，火舌舔过你的后背。',
          failEffects: [{ kind: 'damage', value: 16 }],
          next: 'core'
        },
        {
          label: '借货箱掩护突进（敏捷）',
          check: { attr: 'agi', difficulty: 64 },
          resultText: '你借着翻倒的货箱一路翻滚，在异形转头前钻进核心。',
          failText: '货箱太滑，你摔在卵囊上，黏液糊了满身。',
          failEffects: [{ kind: 'damage', value: 18 }],
          next: 'core'
        },
        {
          label: '静伏等异形换防（精神）',
          check: { attr: 'spi', difficulty: 58 },
          delegatable: true,
          resultText: '你卡着异形换防的空隙一动不动，等卵海背后的路空出来。',
          failText: '你屏息太久，换防的异形还是嗅到了你。',
          failEffects: [{ kind: 'damage', value: 8 }],
          effects: [{ kind: 'message', text: '你等到了异形换防的空隙（危险度下降，未恢复任何生命）' }],
          dangerDelta: -10,
          next: 'core'
        }
      ]
    },
    {
      id: 'core',
      zone: '异形·巢穴核心',
      title: '巢穴核心 · 异形',
      text: '黏稠的腔体中央搏动着核心，而一头异形战士自阴影里立起，骨尾扫断钢梁。',
        npcRef: 'alien',
        combat: 'alien',
        combatNext: 'escape',
        dialogue: [
        { speaker: '异形', portrait: '/assets/npcs/alien.png', emotion: 'angry', text: '嘶——', side: 'right' },
        { speaker: '你', portrait: '/assets/avatars/player.png', emotion: 'combat', text: '（核心就在它身后。击穿它，或死在这里。）', side: 'left' }
      ],
      choices: [
        {
          label: '在核心四周布下连锁炸点（智力）',
          check: { attr: 'int', difficulty: 72 },
          resultText: '你把炸点埋进腔体的每一道褶皱，只等它踏进正中。',
          failText: '引爆序列出错，火舌先舔过你的后背，腔体震得整座巢都醒了。',
          failEffects: [{ kind: 'damage', value: 22 }],
          prep: {
            success: { label: '腔体雷区', note: '核心四周全是炸点', barrels: 3, enemyHpMul: 0.85 },
            fail: { label: '惊动母巢', note: '更多东西正在爬来', reinforce: true }
          }
        },
        {
          label: '割开头顶的酸囊，淋它一身（敏捷）',
          check: { attr: 'agi', difficulty: 76 },
          resultText: '你贴着墙攀上去割开酸囊，腐蚀的黏液顺着它的背脊淌下。',
          failText: '骨尾扫中腰肋，你摔进黏液里，咳出血沫。',
          failEffects: [{ kind: 'damage', value: 28 }],
          prep: {
            success: { label: '酸淋背脊', note: '它的外骨骼正在融化', enemyHpMul: 0.78, enemyAtkMul: 0.92 },
            fail: { label: '摔进黏液', note: '你浑身都是腐蚀液', enemyAtkMul: 1.12 }
          }
        },
        {
          label: '静止不动，等它先失去目标（精神）',
          check: { attr: 'spi', difficulty: 68 },
          resultText: '你把呼吸压到几乎停止——异形没有眼睛，它循着心跳找人。',
          failText: '心跳越压越响，它猛地转头，直勾勾"看"了过来。',
          failEffects: [{ kind: 'damage', value: 12 }],
          prep: {
            success: { label: '心跳静默', note: '它暂时失去了你的方位', firstStrike: true, playerShield: 10 },
            fail: { label: '心跳暴露', note: '它锁定了你', enemyAtkMul: 1.15 }
          }
        }
      ]
    },
    {
      id: 'escape',
      zone: '异形·撤离通道',
      title: '撤离通道',
      timer: 20,
      text: '核心在身后轰然炸裂，气闸的绿光近在咫尺——但酸液正顺着舱壁追来。主神提示：主线完成倒计时 20 秒。',
      choices: [
        {
          label: '沿通风管爬向逃生舱（敏捷）',
          check: { attr: 'agi', difficulty: 65 },
          resultText: '你钻进狭窄的通风管，在酸液漫过前一瞬滚进逃生舱。',
          failText: '你卡在管中慢了半拍，被酸液溅中后背，所幸保住性命。',
          failEffects: [{ kind: 'damage', value: 16 }]
        },
        {
          label: '启动巢穴自毁，焊死追兵（智力）',
          check: { attr: 'int', difficulty: 70 },
          resultText: '你敲下自毁密码，舱门在爆炸里焊死，将追兵隔绝在外。',
          failText: '密码错了一位，你只得弃门而逃。',
          failEffects: [{ kind: 'damage', value: 20 }]
        }
      ]
    }
  ],
  successText:
    '飞船在你身后解体成火球。逃生舱里多了一个替你挡下最后一记尾刺的壮汉，他捂着肩膀笑：「下回我还站你前面。」主神：「副本完成。结算开始。」',
  reward: { points: 900, branch: 1 },
  exploreLimit: 3,
  recruitOnClear: ['zhang']
})

// 副本五：侏罗纪公园（Jurassic）。基因造物失控 + 迅猛龙 Boss 战斗
SCENARIOS.push({
  id: 'jurassic',
  title: '侏罗纪公园 · 失控',
  theme: '努布拉岛 · 基因猎杀',
  bg: '/assets/bg/jurassic.png',
  intro:
    '主神：「副本载入：侏罗纪公园。主线任务：摧毁主控室并撤离小岛。支线任务：救出被困的古生物学家。失败——抹杀。」',
  natives: [
    {
      id: 'raptor',
      name: '迅猛龙',
      kind: 'threat',
      desc: '群体狩猎的智能掠食者，利爪与撕咬能撕开钢门。',
      canRecruit: false,
      threat: 88,
      image: '/assets/npcs/raptor.png'
    },
    {
      id: 'paleontologist',
      name: '古生物学家',
      kind: 'neutral',
      desc: '被锁在observation塔里的学者，握着主控室权限卡。',
      canRecruit: true,
      threat: 5
    }
  ],
  mainTask: '摧毁主控室并撤离',
  sideTask: '救出古生物学家',
  encounters: [
    {
      id: 'shore',
      zone: '侏罗纪·黑沙滩',
      title: '登陆 · 努布拉岛',
      text: '登陆艇搁浅在黑沙滩上，远处 Observation 塔的探照灯扫过树线。某种东西在灌木后低伏。',
      story: 'jurassic_island',
      choices: [
        {
          label: '潜入树线观察（敏捷）',
          check: { attr: 'agi', difficulty: 60 },
          resultText: '你伏低身形，看清了兽群的包围弧线。',
          failText: '你踩断枯枝，兽群瞬间锁定你的位置。',
          failEffects: [{ kind: 'damage', value: 16 }],
          next: 'tower'
        },
        {
          label: '直奔 Observation 塔（力量）',
          check: { attr: 'str', difficulty: 55 },
          resultText: '你扯断缠藤，冲进塔基。',
          failText: '塔门锈死，你撞得肩骨生疼。',
          failEffects: [{ kind: 'damage', value: 12 }],
          next: 'tower'
        }
      ]
    },
    {
      id: 'tower',
      zone: '侏罗纪·观察塔',
      title: 'Observation 塔',
      text: '塔里锁着一名古生物学家，他手里攥着主控室权限卡，却不敢靠近窗边的黑影。',
      choices: [
        {
          label: '割绳救人（支线）',
          check: { attr: 'int', difficulty: 52 },
          resultText: '你用铁丝捅开电子锁，学者把权限卡塞进你手心。主神：支线剧情 +1。',
          failText: '锁芯烧断，警报尖啸——兽群被引来了。',
          failEffects: [{ kind: 'damage', value: 12 }],
          effects: [
            { kind: 'branch', value: 1 },
            { kind: 'message', text: '支线任务完成：救出古生物学家（支线剧情+1）' },
            { kind: 'recruit', npcId: 'paleontologist' }
          ],
          next: 'fork'
        },
        {
          label: '抢过权限卡就走',
          resultText: '你夺卡转身，学者在身后惨叫——你没空回头。',
          effects: [{ kind: 'damage', value: 6 }],
          next: 'fork'
        }
      ]
    },
    {
      // —— 二向互斥分叉：北滩裸露 / 内陆密林（requires+closes，mirror re2）——
      id: 'fork',
      zone: '侏罗纪·岔口',
      title: '二向岔口',
      text:
        '通往主控室的山道分两股：北侧是贴着悬崖的裸露滩涂，视野好却无遮无拦，兽群一旦合围无处可躲；内陆是密林，遮蔽多却路窄，迅猛龙正好施展包抄。主神：「路线互斥。你选一条，另一条随你身后合拢。」',
      choices: [
        {
          label: '互斥 · 走北滩裸露路线（视野好，无掩护）',
          resultText: '你沿悬崖边的滩涂一路向前，整片山坡都在你脚下摊开。',
          effects: [{ kind: 'flag', flag: 'jurassic_north' }],
          next: 'north'
        },
        {
          label: '互斥 · 走内陆密林（遮蔽多，路窄）',
          resultText: '你钻进密林，把视野交给树影，换来一条能躲能藏的小道。',
          effects: [{ kind: 'flag', flag: 'jurassic_inland' }],
          next: 'inland'
        }
      ]
    },
    {
      // —— 互斥路线 A：北滩裸露 ——
      id: 'north',
      zone: '侏罗纪·北滩',
      title: '北滩 · 裸露路线',
      requires: ['jurassic_north'],
      closes: ['inland'],
      next: 'raptor',  // 重温软锁兜底（A-11）：jurassic 二向分叉汇流点
      text: '悬崖边的滩涂没有一棵能藏身的树。远处的兽群一览无余，可一旦它们扑来，你连个打滚的空隙都没有。',
      choices: [
        {
          label: '沿崖壁找落脚点（敏捷）',
          check: { attr: 'agi', difficulty: 64 },
          delegatable: true,
          resultText: '你踩着崖壁的凸起一路疾行，把兽群甩在坡下。',
          failText: '碎石塌了一片，你差点栽下悬崖。',
          failEffects: [{ kind: 'damage', value: 18 }],
          next: 'raptor'
        },
        {
          label: '以声东击西引开兽群（智力）',
          check: { attr: 'int', difficulty: 62 },
          resultText: '你砸响远处的岩壁，把兽群的注意力引向另一侧。',
          failText: '回音太短，兽群只偏了下头，又盯上了你。',
          failEffects: [{ kind: 'damage', value: 12 }],
          next: 'raptor'
        },
        {
          label: '趴伏等兽群换巡（精神）',
          check: { attr: 'spi', difficulty: 58 },
          delegatable: true,
          resultText: '你贴着崖壁一动不动，等兽群巡到坡底、视线错开的那一瞬。',
          failText: '你屏息太久，换巡的兽兵还是嗅到了你。',
          failEffects: [{ kind: 'damage', value: 6 }],
          effects: [{ kind: 'message', text: '你等到了兽群换巡的空隙（危险度下降，未恢复任何生命）' }],
          dangerDelta: -12,
          next: 'raptor'
        }
      ]
    },
    {
      // —— 互斥路线 B：内陆密林 ——
      id: 'inland',
      zone: '侏罗纪·密林',
      title: '密林 · 遮蔽路线',
      requires: ['jurassic_inland'],
      closes: ['north'],
      next: 'raptor',  // 重温软锁兜底（A-11）：jurassic 二向分叉汇流点
      text: '密林里树影交错，每一步都能藏身，可路窄得只容侧身——这正是迅猛龙最爱的包抄地形。',
      choices: [
        {
          label: '借树干掩护疾行（敏捷）',
          check: { attr: 'agi', difficulty: 66 },
          delegatable: true,
          resultText: '你贴着树干一路翻滚，在兽群合围前钻出林口。',
          failText: '树根绊了你一跤，兽群的嘶鸣已到耳边。',
          failEffects: [{ kind: 'damage', value: 18 }],
          next: 'raptor'
        },
        {
          label: '布设陷阱迟滞追兵（智力）',
          check: { attr: 'int', difficulty: 64 },
          resultText: '你用藤蔓和断枝在林口布下绊索，拖慢了追兵。',
          failText: '藤蔓太脆，一扯就断，追兵毫发无伤。',
          failEffects: [{ kind: 'damage', value: 12 }],
          next: 'raptor'
        },
        {
          label: '静伏听兽群方位（精神）',
          check: { attr: 'spi', difficulty: 56 },
          delegatable: true,
          resultText: '你卡着兽群的嗅探间隙一动不动，等林口彻底空下来。',
          failText: '你屏息太久，兽群还是循着气味摸了过来。',
          failEffects: [{ kind: 'damage', value: 6 }],
          effects: [{ kind: 'message', text: '你摸清了兽群的嗅探间隙（危险度下降，未恢复任何生命）' }],
          dangerDelta: -10,
          next: 'raptor'
        }
      ]
    },
    {
      id: 'raptor',
      zone: '侏罗纪·兽群合围',
      title: '兽群合围',
      text: '三头迅猛龙自三方包抄，阿尔法立于中央，喉间发出令人牙酸的嘶鸣。',
        npcRef: 'raptor',
        combat: 'raptor',
        combatNext: 'control',
        choices: [
        {
          label: '背靠集装箱，断掉它们的包抄路线（力量）',
          check: { attr: 'str', difficulty: 68 },
          resultText: '你抡起铁管把集装箱门砸得凹进去，硬生生封死了一侧的包抄线。',
          failText: '你被最先扑上来的那头压倒，鳞甲刮得满身血痕，阵位彻底散了。',
          failEffects: [{ kind: 'damage', value: 24 }],
          prep: {
            success: { label: '断其包抄', note: '它们只能从正面来', playerShield: 20, enemyAtkMul: 0.88 },
            fail: { label: '阵位被冲散', note: '三面受敌', enemyAtkMul: 1.15 }
          }
        },
        {
          label: '沿兽径铺设燃料管线（智力）',
          check: { attr: 'int', difficulty: 70 },
          resultText: '你顺着它们踩出的兽径铺开燃料管，只等第一个踩上去的倒霉蛋。',
          failText: '引线受潮点不着，火光反而惊起了更小的一群。',
          failEffects: [{ kind: 'damage', value: 18 }],
          prep: {
            success: { label: '兽径火线', note: '它们的来路全是燃料', barrels: 3, enemyHpMul: 0.85 },
            fail: { label: '惊起幼群', note: '又来了一头', reinforce: true }
          }
        },
        {
          label: '模仿阿尔法的嘶鸣扰乱兽群（精神）',
          check: { attr: 'spi', difficulty: 74 },
          resultText: '你学着那声嘶鸣喊了回去——兽群迟疑了一瞬，阿尔法愣在原地。',
          failText: '你的声音在它们听来只是猎物的求饶，嘶鸣立刻拔高。',
          failEffects: [{ kind: 'damage', value: 10 }],
          prep: {
            success: { label: '伪令扰群', note: '阿尔法迟疑了一瞬', firstStrike: true, enemyAtkMul: 0.9 },
            fail: { label: '猎物的求饶', note: '兽群更兴奋了', enemyAtkMul: 1.18 }
          }
        }
      ]
    },
    {
      id: 'control',
      zone: '侏罗纪·主控室',
      title: '主控室',
      text: '权限卡刷开主控室，屏幕上是整座岛的自毁倒计时。窗外，兽群的嘶鸣仍未远去。',
      choices: [
        {
          label: '启动自毁并撤离（智力）',
          check: { attr: 'int', difficulty: 64 },
          resultText: '你启动自毁，跳上最后一艘登陆艇。小岛在身后陷入火海。',
          failText: '系统卡死，你强行拔线，被电得手臂麻木。',
          failEffects: [{ kind: 'damage', value: 16 }],
          next: 'extraction'
        },
        {
          label: '炸毁主控室核心（力量）',
          check: { attr: 'str', difficulty: 72 },
          resultText: '你抡锤砸碎核心， Islands 的电网应声熄灭。',
          failText: '反弹的碎片划破小腿。',
          failEffects: [{ kind: 'damage', value: 20 }],
          next: 'extraction'
        }
      ]
    },
    {
      // —— 新增收尾：码头撤离前奏（让卷末副本有重玩收束）——
      id: 'extraction',
      zone: '侏罗纪·码头',
      title: '码头 · 撤离',
      text: '登陆艇的引擎在脚下轰鸣。兽群的嘶鸣被海风扯碎，而身后的小岛正一寸寸沉入火海——但你得先挡住最后扑来的那头。',
      choices: [
        {
          label: '跃上艇首抢占射界（敏捷）',
          check: { attr: 'agi', difficulty: 66 },
          delegatable: true,
          resultText: '你翻上艇首，在兽群扑到前把这艘船变成了移动的火力点。',
          failText: '你慢了半步，被兽群撞得踉跄，艇身晃得差点翻。',
          failEffects: [{ kind: 'damage', value: 18 }]
        },
        {
          label: '以缆绳迟滞追兵（智力）',
          check: { attr: 'int', difficulty: 60 },
          resultText: '你砍断码头缆绳，把追兵连同栈桥一起留在了岸上。',
          failText: '缆绳崩断，追兵已扑到艇边。',
          failEffects: [{ kind: 'damage', value: 12 }]
        },
        {
          label: '静伏等兽群放弃（精神）',
          check: { attr: 'spi', difficulty: 58 },
          delegatable: true,
          resultText: '你贴着艇舱一动不动，等兽群确认你已离港、转身退回林中。',
          failText: '你屏息太久，兽群还是朝艇边嗅了最后一口。',
          failEffects: [{ kind: 'damage', value: 6 }],
          effects: [{ kind: 'message', text: '你等到了兽群放弃追击（危险度下降，未恢复任何生命）' }],
          dangerDelta: -10
        }
      ]
    }
  ],
  successText: '登陆艇驶离火海。主神：「副本完成。结算开始。」',
  reward: { points: 850, branch: 1 },
  exploreLimit: 4
})

// 副本六：神鬼传奇（The Mummy）。亡灵古城 + 不朽祭司 Boss 战斗
SCENARIOS.push({
  id: 'mummy',
  title: '神鬼传奇 · 亡灵古城',
  theme: '撒哈拉 · 守墓人苏醒',
  bg: '/assets/bg/mummy.png',
  intro:
    '主神：「副本载入：神鬼传奇。主线任务：取走黄金面具并生还。支线任务：解除亡灵诅咒。失败——抹杀。」',
  natives: [
    {
      id: 'mummy',
      name: '不朽祭司 · 伊莫顿',
      kind: 'threat',
      desc: '被诅咒缠绕的守墓人，可唤起黄沙与亡灵军团。',
      canRecruit: false,
      threat: 94,
      image: '/assets/npcs/mummy.png'
    },
    {
      id: 'idol',
      name: '黄金面具',
      kind: 'neutral',
      desc: '古城深处的镇墓圣物，触碰即触发守墓人。',
      canRecruit: false,
      threat: 0
    }
  ],
  mainTask: '取走黄金面具并生还',
  sideTask: '解除亡灵诅咒',
  encounters: [
    {
      id: 'dunes',
      zone: '神鬼·风沙城门',
      title: '风沙下的城门',
      text: '黄沙漫过半截城门，碑文用早已死去的文字警告来者。沙粒在风中凝成模糊的人形。',
      story: 'mummy_tomb',
      choices: [
        {
          label: '寻缝隙潜入（敏捷）',
          check: { attr: 'agi', difficulty: 62 },
          resultText: '你从塌方的石缝钻入，避开了沙傀儡的巡线。',
          failText: '沙粒灌入靴中，你踉跄着暴露了行踪。',
          failEffects: [{ kind: 'damage', value: 14 }],
          next: 'hall'
        },
        {
          label: '破门而入（力量）',
          check: { attr: 'str', difficulty: 58 },
          resultText: '你撞碎石门，堂而皇之地踏入墓道。',
          failText: '门后机关弹出，利刺擦过肋间。',
          failEffects: [{ kind: 'damage', value: 20 }],
          next: 'hall'
        }
      ]
    },
    {
      id: 'hall',
      zone: '神鬼·陪葬大厅',
      title: '陪葬大厅',
      text: '四壁皆是闭眼的俑像，中央祭坛上静卧着黄金面具。空气里浮动着低语。',
      choices: [
        {
          label: '念诵镇魂咒解除诅咒（支线）',
          check: { attr: 'spi', difficulty: 66 },
          resultText: '你以心神共鸣镇住俑像，诅咒如潮水退去。主神：支线剧情 +1。',
          failText: '咒文走调，俑像的眼缝渗出黑沙。',
          failEffects: [{ kind: 'damage', value: 16 }],
          effects: [
            { kind: 'branch', value: 1 },
            { kind: 'message', text: '支线任务完成：解除亡灵诅咒（支线剧情+1）' }
          ],
          next: 'fork'
        },
        {
          label: '径直取走面具',
          resultText: '你抓起面具，整座大厅的俑像同时转头。',
          effects: [{ kind: 'damage', value: 6 }],
          next: 'fork'
        }
      ]
    },
    {
      // —— 二向互斥分叉：墓道深处 / 地表遗迹（requires+closes，mirror re2）——
      id: 'fork',
      zone: '神鬼·岔口',
      title: '二向岔口',
      text:
        '黄金面具在手，前路分两股：左侧墓道深处沉睡着历代守墓人的陪葬军，沙傀儡成群，却藏着镇压伊莫顿的圣物；右侧地表遗迹直通守墓人厅，路近，却把背后交给敞开的沙漠。主神：「路线互斥。你选一条，另一条随你身后合拢。」',
      choices: [
        {
          label: '互斥 · 探墓道深处（远，有圣物）',
          resultText: '你提灯钻进墓道深处，沙傀儡的行列在灯下现出轮廓。',
          effects: [{ kind: 'flag', flag: 'mummy_tomb' }],
          next: 'tomb'
        },
        {
          label: '互斥 · 走地表遗迹（近，暴露背后）',
          resultText: '你踏出墓道走向地表，敞开的沙漠在你背后铺成一片没有掩护的金黄。',
          effects: [{ kind: 'flag', flag: 'mummy_surface' }],
          next: 'surface'
        }
      ]
    },
    {
      // —— 互斥路线 A：墓道深处 ——
      id: 'tomb',
      zone: '神鬼·墓道深处',
      title: '墓道 · 深处',
      requires: ['mummy_tomb'],
      closes: ['surface'],
      next: 'mummy',  // 重温软锁兜底（A-11）：mummy 二向分叉汇流点
      text: '墓道深处的陪葬军缓缓睁眼，沙傀儡列成墙。但祭坛尽头，镇压伊莫顿的圣甲虫圣物还嵌在壁上——那是它最怕的东西。',
      choices: [
        {
          label: '取走圣甲虫圣物（智力）',
          check: { attr: 'int', difficulty: 66 },
          delegatable: true,
          resultText: '你撬下圣物，它在新月形的冷光里嗡鸣——伊莫顿的弱点，到手了。',
          failText: '圣物嵌得太死，你只撬下一片碎甲。',
          failEffects: [{ kind: 'damage', value: 14 }],
          next: 'mummy'
        },
        {
          label: '以灯火逼退沙傀儡（精神）',
          check: { attr: 'spi', difficulty: 62 },
          delegatable: true,
          resultText: '你举灯压住俑像的视线，沙傀儡的行列在你面前退开一条路。',
          failText: '灯火晃了一下，俑像的眼缝渗出黑沙。',
          failEffects: [{ kind: 'damage', value: 10 }],
          next: 'mummy'
        },
        {
          label: '静伏等傀儡换巡（精神）',
          check: { attr: 'spi', difficulty: 58 },
          delegatable: true,
          resultText: '你贴着墓壁一动不动，等陪葬军的行列错开那一瞬。',
          failText: '你屏息太久，换巡的俑像还是转了头。',
          failEffects: [{ kind: 'damage', value: 6 }],
          effects: [{ kind: 'message', text: '你等到了傀儡换巡的空隙（危险度下降，未恢复任何生命）' }],
          dangerDelta: -12,
          next: 'mummy'
        }
      ]
    },
    {
      // —— 互斥路线 B：地表遗迹 ——
      id: 'surface',
      zone: '神鬼·地表遗迹',
      title: '地表 · 遗迹',
      requires: ['mummy_surface'],
      closes: ['tomb'],
      next: 'mummy',  // 重温软锁兜底（A-11）：mummy 二向分叉汇流点
      text: '地表的断柱间，风沙凝成模糊的人形。路近，却也意味着伊莫顿一旦苏醒，你背后没有任何遮挡。',
      choices: [
        {
          label: '借断柱掩护疾行（敏捷）',
          check: { attr: 'agi', difficulty: 66 },
          delegatable: true,
          resultText: '你借着断柱一路翻滚，在沙傀儡合围前钻进守墓人厅。',
          failText: '断柱太滑，你摔在热沙里，被沙傀儡擦伤。',
          failEffects: [{ kind: 'damage', value: 18 }],
          next: 'mummy'
        },
        {
          label: '以砂暴掩眼（智力）',
          check: { attr: 'int', difficulty: 62 },
          resultText: '你引动一小股砂暴，迷了沙傀儡的"眼"。',
          failText: '砂暴方向算错，反倒把沙傀儡引到了你脚边。',
          failEffects: [{ kind: 'damage', value: 12 }],
          next: 'mummy'
        },
        {
          label: '静伏等沙暴平息（精神）',
          check: { attr: 'spi', difficulty: 56 },
          delegatable: true,
          resultText: '你伏在断柱后，等沙暴把沙傀儡的视线彻底糊住。',
          failText: '你伏得太久，沙傀儡还是循着气味摸了过来。',
          failEffects: [{ kind: 'damage', value: 6 }],
          effects: [{ kind: 'message', text: '你等到了沙暴遮眼的空隙（危险度下降，未恢复任何生命）' }],
          dangerDelta: -10,
          next: 'mummy'
        }
      ]
    },
    {
      id: 'mummy',
      zone: '神鬼·守墓人厅',
      title: '守墓人苏醒',
      text: '黄金面具离手的刹那，沙粒聚成一道高大人形——不朽祭司伊莫顿睁开了空洞的眼窝。',
        npcRef: 'mummy',
        combat: 'mummy',
        combatNext: 'vault',
        choices: [
        {
          label: '先诵完那段镇魂圣言（精神）',
          check: { attr: 'spi', difficulty: 70 },
          resultText: '你把夺来的咒文一字不落地诵完，守墓人的沙躯崩解了一寸又一寸。',
          failText: '咒文被它的低语盖过，反噬的黄沙割破你的皮肤。',
          failEffects: [{ kind: 'damage', value: 22 }],
          prep: {
            success: { label: '圣言镇魂', note: '它的躯壳正在剥落', enemyHpMul: 0.76, enemyAtkMul: 0.9 },
            fail: { label: '咒文反噬', note: '你满身血口上阵', enemyAtkMul: 1.15 }
          }
        },
        {
          label: '把燃料罐滚进沙躯的必经之路（智力）',
          check: { attr: 'int', difficulty: 72 },
          resultText: '你把整排燃料罐踢向大厅中央——沙最怕的从来不是刀。',
          failText: '火势反卷回来，你被燎伤，罐子也全炸在了自己这侧。',
          failEffects: [{ kind: 'damage', value: 24 }],
          prep: {
            success: { label: '火焚沙躯', note: '大厅中央尽是燃料罐', barrels: 3, enemyHpMul: 0.88 },
            fail: { label: '引火自焚', note: '你先被自己的火燎了一遍', enemyAtkMul: 1.12 }
          }
        },
        {
          label: '砸碎供台的圣甲虫瓮，抢在它召唤前（力量）',
          check: { attr: 'str', difficulty: 68 },
          resultText: '你抡起石烛台把虫瓮一个个砸烂——它的援兵在爬出来前就死了。',
          failText: '瓮太厚，你只砸开一个，黑压压的虫群已经涌出来了。',
          failEffects: [{ kind: 'damage', value: 16 }],
          prep: {
            success: { label: '断其虫援', note: '召唤已被掐断', firstStrike: true, playerShield: 14 },
            fail: { label: '虫群涌出', note: '圣甲虫尸群加入战场', reinforce: true }
          }
        }
      ]
    },
    {
      // —— 新增收尾：圣甲虫宝库（卷末副本重玩收束）——
      id: 'vault',
      zone: '神鬼·圣甲虫宝库',
      title: '宝库 · 圣甲虫',
      text: '守墓人溃散，祭坛后的宝库轰然洞开。成排的圣甲虫瓮在幽光里轻颤——它们既是伊莫顿的援兵，也是镇压它的圣物。你只有片刻，去取走真正能用的那一只。',
      choices: [
        {
          label: '辨认真假圣物（智力）',
          check: { attr: 'int', difficulty: 66 },
          delegatable: true,
          resultText: '你一眼认出嵌着圣甲的瓮，把它扣进背包——伊莫顿的弱点，又多一枚。',
          failText: '你抓错了瓮，黑沙从指缝漏下，圣甲虫爬了满手。',
          failEffects: [{ kind: 'damage', value: 14 }],
          next: 'exit'
        },
        {
          label: '以灯火压住瓮群（精神）',
          check: { attr: 'spi', difficulty: 62 },
          delegatable: true,
          resultText: '你举灯压住瓮群的躁动，从容取走最亮的那一只。',
          failText: '灯火一晃，瓮群齐声嗡鸣，你只得空手退开。',
          failEffects: [{ kind: 'damage', value: 10 }],
          next: 'exit'
        },
        {
          label: '静伏等瓮群沉睡（精神）',
          check: { attr: 'spi', difficulty: 58 },
          delegatable: true,
          resultText: '你贴着库壁一动不动，等圣甲虫的嗡鸣沉成一片死寂。',
          failText: '你伏得太久，瓮群还是朝你爬了过来。',
          failEffects: [{ kind: 'damage', value: 6 }],
          effects: [{ kind: 'message', text: '你等到了瓮群沉睡的空隙（危险度下降，未恢复任何生命）' }],
          dangerDelta: -10,
          next: 'exit'
        }
      ]
    },
    {
      // 第一卷卷末钩子（P-09）：主神首次让玩家察觉「轮回者不止你们这一队」。
      // 纪律：不点名任何队伍，只留一层朦胧感知；语气与报数一致，附注即撤回。
      id: 'exit',
      zone: '神鬼·逃离古城',
      title: '逃离古城',
      text: '守墓人溃散，城门在风沙中轰然闭合。你抱着面具冲向骆驼与晨光。\n沙丘背面有一串脚印，被风填了一半——不是你们踩出来的，也不像这座城里任何一双鞋的形状。',
      choices: [
        {
          label: '跃上骆驼狂奔（敏捷）',
          check: { attr: 'agi', difficulty: 64 },
          resultText: '你伏低身形，骆驼载着你冲出沙暴。回望时，那串脚印已经没了。',
          failText: '骆驼受惊尥蹶，你摔在热沙里。',
          failEffects: [{ kind: 'damage', value: 16 }],
          effects: [
            {
              kind: 'message',
              text: '主神：「附注：本坐标在你之前，另有编队登记过通过记录。附注结束，该信息不计入本次结算。」'
            }
          ]
        },
        {
          label: '以面具之光开路（精神）',
          check: { attr: 'spi', difficulty: 68 },
          resultText: '面具泛起幽光，沙暴竟为你让开一线——光扫过沙脊时，那串脚印又亮了一瞬。',
          failText: '幽光反噬，灼热灼烧视网膜。',
          failEffects: [{ kind: 'damage', value: 18 }],
          effects: [
            {
              kind: 'message',
              text: '主神：「附注：本坐标在你之前，另有编队登记过通过记录。附注结束，该信息不计入本次结算。」'
            }
          ]
        },
        {
          label: '蹲下看清那串脚印，再走（精神）',
          check: { attr: 'spi', difficulty: 52 },
          delegatable: true,
          resultText: '你蹲下去，指腹压进沙里。脚印很新，步幅均匀得不像逃命——有人是走着离开这座城的。',
          failText: '风一卷，脚印散成平沙。多站的那几秒只换来满口沙子。',
          failEffects: [{ kind: 'damage', value: 6 }],
          effects: [
            { kind: 'message', text: '你把这串脚印记了下来（危险度下降，未恢复任何生命）' },
            {
              kind: 'message',
              text: '主神：「附注：本坐标在你之前，另有编队登记过通过记录。查询该编队的权限，你尚未持有。附注结束。」'
            }
          ],
          dangerDelta: -12
        }
      ]
    }
  ],
  successText:
    '晨光刺破沙暴。主神：「副本完成。结算开始。」\n主神：「附注：本坐标的通过记录，你不是第一条。」',
  reward: { points: 900, branch: 2 },
  exploreLimit: 4
})

// 副本十一：变形金刚（Transformers）。铸造/复制/火种源母题 —— 楚轩身份兜底揭示（C6）+ 接纳/质问抉择（R2）+ 恶魔队团战
// 段落 1（降落·无任务）/ 2（铸造痕迹）/ 3（情报·火种源坐标）/ 4（三向互斥分叉）/ 5（照面·不开打）/ 6（火种源共鸣=C6 + R2）/ 7（正战·vs 恶魔队）
// 立绘约束：demon/clone 立绘尚未产出（NEEDS_ART A-06），段落 5/6 统一用「楚轩立绘 + 红染文案」过渡，不引用不存在的 portrait id。
SCENARIOS.push({
  id: 'transformers',
  title: '变形金刚 · 火种源',
  theme: '铸造之城 · 复制与共鸣',
  bg: '/assets/bg/transformers_city.png',  // [QA-14 闭环] 美术 transformers_city.png 已落盘，接回专属底图，消除「赛博坦废墟作战背景却是主神空间光球」
  intro:
    '主神：「副本载入：变形金刚。主线任务——（沉默数秒）……去见一见你们自己。失败——抹杀。」',
  natives: [
    {
      id: 'demon_mirror',
      name: '复制体 · 楚轩',
      kind: 'threat',
      desc: '恶魔队的镜像。与你身旁的楚轩分毫不差，只是眼底多了一层无机质的红。',
      canRecruit: false,
      threat: 88
    },
    {
      id: 'demon_vanguard',
      name: '恶魔队前锋',
      kind: 'threat',
      desc: '中洲队的黑暗镜像，每一个名字都对应着你队伍里的一张脸。',
      canRecruit: false,
      threat: 80
    }
  ],
  mainTask: '去见一见你们自己',
  sideTask: '探明火种源的真相',
  encounters: [
    {
      // —— 段落 1：降落 · 无任务。主神首次不给主线目标 ——
      id: 'arrive',
      zone: '变形金刚·铸造之城',
      title: '降临 · 无任务',
      story: 'transformers_spark',
      text: '巨大的金属都市在脚下延展，每一栋建筑都像被某种意志捏合而成。主神没有像往常那样抛出「生存至某时」「摧毁某物」——它只是把你们放下来，然后沉默。',
      choices: [
        {
          label: '在街头辨认城市的铸造痕迹（智力）',
          check: { attr: 'int', difficulty: 60 },
          resultText: '你蹲下身，指腹拂过墙根的合模线——这不是生长出来的城市，是被「造」出来的。',
          failText: '金属反光刺得你眼花，你只看出一片冰冷的几何。',
          failEffects: [{ kind: 'damage', value: 8 }],
          next: 'ruins'
        },
        {
          label: '贴着建筑摸清结构走向（敏捷）',
          check: { attr: 'agi', difficulty: 58 },
          resultText: '你沿着悬空步道疾走，把整片城区的脉络记进脑中。',
          failText: '步道突然翻转，你险些摔进下方的熔炉光里。',
          failEffects: [{ kind: 'damage', value: 12 }],
          next: 'ruins'
        }
      ]
    },
    {
      // —— 段落 2：城市废墟 · 铸造痕迹（int/spi 检定）——
      id: 'ruins',
      zone: '变形金刚·铸造废墟',
      title: '废墟 · 铸造痕迹',
      text: '城区的边缘是成片的废墟，断裂的机械残骸里嵌着某种暗红的结晶——像血液，又像火种余烬。空气里飘着「被造之物」独有的、没有生气的秩序感。',
      choices: [
        {
          label: '解析结晶的铸造纹路（智力）',
          check: { attr: 'int', difficulty: 62 },
          delegatable: true,
          resultText: '你认出这些纹路是同一套模具反复压印的结果——这座城在批量生产「生命」。',
          failText: '纹路太过规整，反而让人头晕，你什么也没读出。',
          failEffects: [{ kind: 'damage', value: 10 }],
          next: 'foundry'
        },
        {
          label: '以心神感知残骸的死寂（精神）',
          check: { attr: 'spi', difficulty: 60 },
          delegatable: true,
          resultText: '你闭上眼，感到这片废墟里没有一丝活物的哀鸣——只有被关停的「意志」残留。',
          failText: '死寂反而刺痛神魂，你慌忙睁眼。',
          failEffects: [{ kind: 'damage', value: 8 }],
          effects: [{ kind: 'message', text: '你感知到了废墟的死寂（危险度下降，未恢复任何生命）' }],
          dangerDelta: -12,
          next: 'foundry'
        }
      ]
    },
    {
      // —— 段落 3 前序：铸造厂 · 熔炉（含降压）——
      id: 'foundry',
      zone: '变形金刚·核心熔炉',
      title: '熔炉 · 造物之心',
      text: '城市的心脏是一座永不熄灭的熔炉，暗红结晶在炉膛里沸腾。在这里，「生命」被一只看不见的手成批浇铸、冷却、唤醒——你第一次如此清晰地意识到：这座城里的一切，包括可能的「人」，都是产物。',
      choices: [
        {
          label: '记录熔炉的铸造节律（智力）',
          check: { attr: 'int', difficulty: 64 },
          delegatable: true,
          resultText: '你数清了炉膛的呼吸——每隔一刻钟，一批新的「造物」被推上传输带。',
          failText: '节律太快，你的笔尖跟不上，只记下一片乱码。',
          failEffects: [{ kind: 'damage', value: 10 }],
          next: 'intel'
        },
        {
          label: '在熔炉阴影里静待规律（精神）',
          check: { attr: 'spi', difficulty: 58 },
          delegatable: true,
          resultText: '你贴着滚烫的炉壁一动不动，等熔炉的躁动沉成可预测的脉动。',
          failText: '热浪反扑，你被燎得连连后退。',
          failEffects: [{ kind: 'damage', value: 6 }],
          effects: [{ kind: 'message', text: '你摸清了熔炉的脉动（危险度下降，未恢复任何生命）' }],
          dangerDelta: -10,
          next: 'intel'
        }
      ]
    },
    {
      // —— 段落 3：情报点 · 火种源坐标（检定 + award）——
      id: 'intel',
      zone: '变形金刚·情报中枢',
      title: '情报 · 火种源坐标',
      text: '废墟深处有一座半毁的情报塔，残存的终端还亮着。屏幕上滚动着一行坐标——标注为「火种源（The Spark）」，旁边一行小字：「一切造物的起点，也是一切复制的镜子。」',
      choices: [
        {
          label: '破译坐标的加密层（智力）',
          check: { attr: 'int', difficulty: 66 },
          delegatable: true,
          resultText: '你撬开最后一道锁，火种源的精确坐标跳了出来——它就在城区正下方的圣殿里。主神记录：支线剧情 +1。',
          failText: '加密层在你指尖炸开乱码，坐标只露出半截。',
          failEffects: [{ kind: 'damage', value: 12 }],
          effects: [{ kind: 'branch', value: 1 }, { kind: 'message', text: '支线任务完成：锁定火种源坐标（支线剧情+1）' }],
          next: 'fork'
        },
        {
          label: '以心神共鸣读取坐标残影（精神）',
          check: { attr: 'spi', difficulty: 60 },
          delegatable: true,
          resultText: '你不去破译，而是让心神贴上去——坐标的「形状」直接映进脑海。主神记录：支线剧情 +1。',
          failText: '残影太碎，你只抓住一缕冰凉的触感。',
          failEffects: [{ kind: 'damage', value: 8 }],
          effects: [{ kind: 'branch', value: 1 }, { kind: 'message', text: '支线任务完成：感应火种源（支线剧情+1）' }],
          next: 'fork'
        }
      ]
    },
    {
      // —— 段落 4：三向互斥分叉（requires + closes）——
      id: 'fork',
      zone: '变形金刚·血色岔口',
      title: '三向岔口',
      text: '通往火种源的路分三股：左侧直插圣殿、最快也最险；正中绕去恶魔队据点、先解决「自己人」；右侧分头行动、声东击西。主神：「路线互斥。你选一条，另两条随你身后合拢。」',
      choices: [
        {
          label: '互斥 · 火种源优先（直取圣殿）',
          resultText: '你把坐标刻进掌心，沿最宽的熔金大道直插圣殿。',
          effects: [{ kind: 'flag', flag: 'tf_spark' }],
          next: 'spark_path'
        },
        {
          label: '互斥 · 恶魔队优先（正面遭遇）',
          resultText: '你转向恶魔队据点——有些「自己」，得先面对面。',
          effects: [{ kind: 'flag', flag: 'tf_demon' }],
          next: 'demon_path'
        },
        {
          label: '互斥 · 分头行动（声东击西）',
          resultText: '你拆成两股，一股佯攻、一股摸向圣殿。',
          effects: [{ kind: 'flag', flag: 'tf_split' }],
          next: 'split_path'
        }
      ]
    },
    {
      // —— 互斥路线 A：火种源优先 ——
      id: 'spark_path',
      zone: '变形金刚·圣殿',
      title: '圣殿 · 火种源',
      requires: ['tf_spark'],
      closes: ['demon_path', 'split_path'],
      next: 'standoff',  // 重温软锁兜底（A-11）：transformers 三向分叉汇流点
      text: '圣殿的穹顶由无数面镜子拼成，中央悬浮着一团暗红的火——火种源。它安静地燃烧着，像在等谁伸手。',
      choices: [
        {
          label: '靠近火种源，读取它的记忆（精神）',
          check: { attr: 'spi', difficulty: 64 },
          delegatable: true,
          resultText: '你把手悬在火光之上，无数个「自己」的轮廓在火种里一闪而过。',
          failText: '火光太烫，你缩回了手，只来得及瞥见一个模糊的倒影。',
          failEffects: [{ kind: 'damage', value: 12 }],
          next: 'standoff'
        },
        {
          label: '以体质扛住火种源的牵引（体质）',
          check: { attr: 'vit', difficulty: 60 },
          resultText: '你没有伸手，只是站着，让火种源的引力在你身周绕开。',
          failText: '引力扯得你踉跄，你差点一头撞进火里。',
          failEffects: [{ kind: 'damage', value: 16 }],
          next: 'standoff'
        }
      ]
    },
    {
      // —— 互斥路线 B：恶魔队优先 ——
      id: 'demon_path',
      zone: '变形金刚·恶魔据点',
      title: '据点 · 黑暗镜像',
      requires: ['tf_demon'],
      closes: ['spark_path', 'split_path'],
      next: 'standoff',  // 重温软锁兜底（A-11）：transformers 三向分叉汇流点
      text: '恶魔队的据点像中洲队营地的负片——同样的配置，同样的脸，只是每个人的眼底都覆着一层无机质的红。他们还没发现你。',
      choices: [
        {
          label: '潜行标记他们的布防（敏捷）',
          check: { attr: 'agi', difficulty: 66 },
          delegatable: true,
          resultText: '你贴着阴影走完一圈，把每一处火力点刻进记忆。',
          failText: '脚下金属一响，你被迫提前撤回暗处。',
          failEffects: [{ kind: 'damage', value: 14 }],
          next: 'standoff'
        },
        {
          label: '以心神锁定那个楚轩的气息（精神）',
          check: { attr: 'spi', difficulty: 62 },
          delegatable: true,
          resultText: '你在人群里准确攫住了他——和身旁的楚轩一模一样，连呼吸的间隙都重合。',
          failText: '气息太杂，你只确认「有一个楚轩」，却没看清差别。',
          failEffects: [{ kind: 'damage', value: 8 }],
          effects: [{ kind: 'message', text: '你锁定了黑暗镜像的气息（危险度下降，未恢复任何生命）' }],
          dangerDelta: -12,
          next: 'standoff'
        }
      ]
    },
    {
      // —— 互斥路线 C：分头行动 ——
      id: 'split_path',
      zone: '变形金刚·声东击西',
      title: '分头 · 虚实之间',
      requires: ['tf_split'],
      closes: ['spark_path', 'demon_path'],
      next: 'standoff',  // 重温软锁兜底（A-11）：transformers 三向分叉汇流点
      text: '你分出一股佯攻恶魔队据点，自己则借着混乱摸向圣殿。两线同时推进，每一秒都在用「暴露」换「速度」。',
      choices: [
        {
          label: '佯攻诱出主力（智力）',
          check: { attr: 'int', difficulty: 64 },
          delegatable: true,
          resultText: '你算准了他们的反应链，佯攻把恶魔队的主力全引去了东翼。',
          failText: '诱饵太拙，主力只分出一成兵力。',
          failEffects: [{ kind: 'damage', value: 12 }],
          next: 'standoff'
        },
        {
          label: '趁乱直插圣殿（敏捷）',
          check: { attr: 'agi', difficulty: 68 },
          delegatable: true,
          resultText: '你踩着混乱的缝隙一路狂奔，把据点的视线甩在身后。',
          failText: '你撞上了回防的小队，被迫绕了远路。',
          failEffects: [{ kind: 'damage', value: 18 }],
          next: 'standoff'
        }
      ]
    },
    {
      // —— 段落 5：照面 · 不开打（对话，非战斗）；复制体楚轩与楚轩同框 ——
      id: 'standoff',
      zone: '变形金刚·对峙·恶魔',
      title: '照面 · 黑暗镜像',
      text: '无论你从哪条路汇来，此刻都站在了同一道镜厅前。恶魔队的人影自镜后走出——每一张脸，都对应着你队伍里的一个名字。',
      dialogue: [
        { speaker: '复制体楚轩', portrait: '/assets/avatars/chu_combat.png', emotion: 'calm', text: '（与你身旁的楚轩分毫不差，只是眼底多了一层无机质的红）效率最大化的最优解，从来只有一种。你们迟早会明白这一点。', side: 'right' },
        { speaker: '你', portrait: '/assets/avatars/player_combat.png', emotion: 'combat', text: '（……那是楚轩的脸。可楚轩就站在我身边。两张脸，连呼吸的间隙都重合。）', side: 'left' },
        { speaker: '楚轩', portrait: '/assets/avatars/chu.png', emotion: 'neutral', text: '（只是偏头看了镜中那一个一眼，像在看一份无关紧要的样本）他们复制了形，没复制到「为什么」。先走吧，火种源在等你。', side: 'left' }
      ],
      choices: [
        {
          label: '把镜中的脸记进心底，握紧武器',
          check: { attr: 'spi', difficulty: 60 },
          delegatable: true,
          resultText: '你没有当场撕破什么，只是把那张脸牢牢钉进记忆——有些答案，要在火种源前才揭得开。',
          failText: '你的手背了一瞬，被镜中的「楚轩」尽收眼底。',
          failEffects: [{ kind: 'damage', value: 6 }],
          next: 'resonance'
        },
        {
          label: '沉默列阵，等他们先动',
          resultText: '你不接话，把身后的同伴拢成一道墙——对质留给火种源前的那一刻。',
          next: 'resonance'
        }
      ]
    },
    {
      // —— 段落 6：火种源共鸣（= P-04 C6）+ R2 接纳/质问抉择；由 transformers_resonance.ink 演出 ——
      id: 'resonance',
      zone: '变形金刚·火种源前',
      title: '共鸣 · 重复实例',
      story: 'transformers_resonance',
      text: '圣殿中央，火种源仍在安静燃烧。楚轩走到你身侧，两人离火光只有一步之遥——然后，整座圣殿的镜子同时亮起。',
      // 剧情节点无选项：必须显式 next，否则 advanceAfterStory(undefined) 会直接 finishSurvive，
      // 把 prep → teamwar（恶魔队正战）整段跳过，并在临时终点上误发结局（A-10）。
      next: 'prep',
      choices: []
    },
    {
      // —— 段落 7 前序：战前整备（含降压）——
      id: 'prep',
      zone: '变形金刚·决战前夜',
      title: '整备 · 决战前',
      text: '恶魔队已在城心列阵。火种源的回响还在耳膜里震动，但战场不会等你消化真相——你只剩片刻，把呼吸调回战斗的节律。',
      choices: [
        {
          label: '复盘镜像队的战术习惯（智力）',
          check: { attr: 'int', difficulty: 64 },
          delegatable: true,
          resultText: '你把他们和中洲队的打法逐条比对——习惯几乎一致，破绽也在同一处。',
          failText: '你比对得太急，漏看了最关键的一条。',
          failEffects: [{ kind: 'damage', value: 12 }],
          next: 'teamwar'
        },
        {
          label: '静坐调息，把真相按回心底（精神）',
          check: { attr: 'spi', difficulty: 60 },
          delegatable: true,
          resultText: '你闭上眼，让火种源的回响沉成底气——无论楚轩是谁，他仍是并肩的那一个。',
          failText: '真相太重，你一时静不下来。',
          failEffects: [{ kind: 'damage', value: 8 }],
          effects: [{ kind: 'message', text: '你把真相按回了心底（危险度下降，未恢复任何生命）' }],
          dangerDelta: -10,
          next: 'teamwar'
        }
      ]
    },
    {
      // —— 段落 7：正战 · 恶魔队团战（teamBattleVs: 'demon'）——
      id: 'teamwar',
      zone: '变形金刚·团战·恶魔',
      title: '团战 · 恶魔队',
      text: '镜像的阵营在城心展开——每一个名字都对应着你队伍里的一张脸。这一战，败者抹杀；而胜者，只会确认一个早已写在火种源里的答案。',
      dialogue: [
        { speaker: '复制体楚轩', portrait: '/assets/avatars/chu_combat.png', emotion: 'calm', text: '（眼底的红从未褪去）最优解只有一种。你们赢过我们，也只是赢了一个「还没想明白」的自己。', side: 'right' },
        { speaker: '你', portrait: '/assets/avatars/player_combat.png', emotion: 'combat', text: '（那就用这场团战，让你们明白——我们早就想明白了。）', side: 'left' }
      ],
      teamBattleVs: 'demon',
      choices: []
    }
  ],
  successText:
    '镜像的阵营在火光里溃散。主神：「副本完成。结算开始。」——而火种源的回响仍在告诉你：你见过的那个「自己」，从来不是幻觉。',
  reward: { points: 1200, branch: 2 },
  exploreLimit: 6
})

// 副本十二：龙珠（Dragon Ball）。许愿之地 · 恶魔队内部场景 —— 楚轩来源披露（第一跳：造物主=主神实例化工业）+ 接纳/质问抉择（R3）+ 造物级单体Boss战棋
// 段落 1（降临·恶魔队内部）/ 2（档案层·原始记录）/ 3（龙珠散落·搜集）/ 4（三向互斥分叉）/ 5（照面·造物级Boss，先见来源）/ 6（许愿装置·提问，边界演出见 dbz_origin.ink）/ 7（来源披露=R3 + 第一跳，dbz_origin.ink）/ 8（战前整备）/ 9（造物级Boss战棋）/ 10（逃离·生还）
// 约束（W-11）：非团战（teamBattleVs 留空）；Boss 为造物级单体（不进 squad、不可收编）；许愿仅限提问（边界须正面演出）；造物主口径只答第一跳（第二跳留阶段14-17）；exploreLimit 6（触顶）。
// 立绘/单位约束：demon/clone 立绘（NEEDS_ART A-06）尚未产出，段落5/6 用「楚轩立绘 + 红染文案」过渡；Boss 战棋单位暂复用 nemesis（engine 待补 dbz_boss 造物级单体，见交付说明），不引用不存在的 portrait id。
SCENARIOS.push({
  id: 'dbz',
  title: '龙珠 · 许愿之地',
  theme: '恶魔队内部 · 许愿与造物',
  bg: '/assets/bg/dbz_facility.png', // [A-08 已交付] dbz 设施背景；美术落库后接线，替代原默认底色 #1a1218
  intro:
    '主神：「副本载入：龙珠。主线任务——（停顿）向许愿装置追问一件事的来历，然后活着出来。失败——抹杀。」',
  natives: [
    {
      id: 'wishborn',
      name: '许愿造物 · 无档案体',
      kind: 'threat',
      desc: '由许愿直接生成的生命体，没有来历，没有档案——它存在的本身，就是「复制体是谁造的」这一问句的半句答案。',
      canRecruit: false,
      threat: 84
    },
    {
      id: 'demon_phantom',
      name: '恶魔队内部镜像',
      kind: 'threat',
      desc: '恶魔队设施里游荡的影子，每一张脸都对应着你队伍里的一个名字。它们不主动出手，只是提醒你：这条产线从不只输出一个。',
      canRecruit: false,
      threat: 70
    }
  ],
  mainTask: '向许愿装置追问复制体的来历，生还撤离',
  sideTask: '集齐散落龙珠 / 追索原始许愿记录',
  encounters: [
    {
      // —— 段落 1：降临 · 恶魔队内部。主神不给「摧毁某物」，只给「追问 + 生还」 ——
      id: 'arrive',
      zone: '龙珠·恶魔队设施',
      title: '降临 · 内部设施',
      text: '传送的余韵还没散，你已经站在了一座「不属于任何电影」的设施里。墙上是恶魔队徽记的负片，走廊尽头悬浮着七颗泛光的球——龙珠。它们的光很安静，安静得像在等一个被允许提问的人。',
      choices: [
        {
          label: '辨认设施里的「产线」痕迹（智力）',
          check: { attr: 'int', difficulty: 60 },
          resultText: '你蹲下身，指腹拂过墙根的合模线——和变形金刚那座城一样，这里也在批量制造「生命」。',
          failText: '光太杂，你只看出一片冰冷的几何。',
          failEffects: [{ kind: 'damage', value: 8 }],
          next: 'archive'
        },
        {
          label: '贴着墙影摸清巡逻节律（敏捷）',
          check: { attr: 'agi', difficulty: 58 },
          resultText: '你沿着悬空步道疾走，把设施的脉络记进脑中。',
          failText: '步道突然翻转，你险些摔进下方的光井。',
          failEffects: [{ kind: 'damage', value: 12 }],
          next: 'archive'
        }
      ]
    },
    {
      // —— 段落 2：档案层 · 原始许愿记录（追索 chu 的原始许愿，sideTask）——
      id: 'archive',
      zone: '龙珠·档案层',
      title: '档案层 · 原始记录',
      text: '设施的核心是一座庞大的档案层，无数卷轴在虚空中缓缓翻动。其中一卷标着「实例化记录 · 中洲队 · 楚轩」——它记载的不是战斗，而是一句被反复归档的「愿」。',
      choices: [
        {
          label: '破译实例化记录的时间戳（智力）',
          check: { attr: 'int', difficulty: 62 },
          delegatable: true,
          resultText: '你撬开最后一道锁，记录显示：这具「楚轩」的模板，在某一刻被一次性地、成批地实例化过。主神记录：支线剧情 +1。',
          failText: '时间戳在你指尖炸开乱码，只露出半截。',
          failEffects: [{ kind: 'damage', value: 10 }],
          effects: [{ kind: 'branch', value: 1 }, { kind: 'message', text: '支线任务完成：追索原始许愿记录（支线剧情+1）' }],
          next: 'scatter'
        },
        {
          label: '以心神共鸣读取记录的「愿」（精神）',
          check: { attr: 'spi', difficulty: 60 },
          delegatable: true,
          resultText: '你不去破译，而是让心神贴上去——那句被归档的「愿」直接映进脑海。主神记录：支线剧情 +1。',
          failText: '残影太碎，你只抓住一缕冰凉的触感。',
          failEffects: [{ kind: 'damage', value: 8 }],
          effects: [{ kind: 'branch', value: 1 }, { kind: 'message', text: '支线任务完成：感应原始许愿（支线剧情+1）' }],
          next: 'scatter'
        }
      ]
    },
    {
      // —— 段落 3：龙珠散落 · 搜集（sideTask: 集齐龙珠，检定 + award）——
      id: 'scatter',
      zone: '龙珠·散落回廊',
      title: '散落 · 集齐龙珠',
      text: '七颗龙珠散落在设施的回廊里，每一颗都被一道细小的力场锁着。集齐它们，许愿装置才会回应——而你要问的那件事，正是它唯一愿意回答的。',
      choices: [
        {
          label: '循着龙珠的引力逐一收拢（智力）',
          check: { attr: 'int', difficulty: 64 },
          delegatable: true,
          resultText: '你顺着引力把六颗先收进纳戒，第七颗在掌心微微发烫。主神记录：支线剧情 +1。',
          failText: '引力互相干扰，你只拢到三颗，其余滚进了暗处。',
          failEffects: [{ kind: 'damage', value: 10 }],
          effects: [{ kind: 'branch', value: 1 }, { kind: 'message', text: '支线任务完成：集齐龙珠（支线剧情+1）' }],
          next: 'fork'
        },
        {
          label: '以心神安抚龙珠的躁动（精神）',
          check: { attr: 'spi', difficulty: 58 },
          delegatable: true,
          resultText: '你不去抓，而是让心神贴上去——七颗龙珠的躁动沉成一片温顺的光。主神记录：支线剧情 +1。',
          failText: '龙珠太烫，你缩回了手，只握住两颗。',
          failEffects: [{ kind: 'damage', value: 6 }],
          effects: [{ kind: 'branch', value: 1 }, { kind: 'message', text: '支线任务完成：感应龙珠（支线剧情+1）。躁动沉成温顺的光，回廊里的压迫也松了一线（危险度下降，未恢复任何生命）' }],
          dangerDelta: -10,
          next: 'fork'
        }
      ]
    },
    {
      // —— 段落 4：三向互斥分叉（requires + closes）——
      id: 'fork',
      zone: '龙珠·血色岔口',
      title: '三向岔口',
      text: '通往许愿装置厅的路分三股：左翼直插装置厅、最快也最险；正中绕去档案深掘层、把「愿」的底稿翻透；右翼分头行动、声东击西。主神：「路线互斥。你选一条，另两条随你身后合拢。」',
      choices: [
        {
          label: '互斥 · 许愿装置优先（直取装置厅）',
          resultText: '你把龙珠的引力刻进掌心，沿最宽的回廊直插装置厅。',
          effects: [{ kind: 'flag', flag: 'dbz_wish' }],
          next: 'wish_path'
        },
        {
          label: '互斥 · 档案深掘优先（翻透底稿）',
          resultText: '你转向档案深掘层——有些「愿」，得看清它写在哪一层。',
          effects: [{ kind: 'flag', flag: 'dbz_dig' }],
          next: 'dig_path'
        },
        {
          label: '互斥 · 分头行动（声东击西）',
          resultText: '你拆成两股，一股佯攻、一股摸向装置厅。',
          effects: [{ kind: 'flag', flag: 'dbz_split' }],
          next: 'split_path'
        }
      ]
    },
    {
      // —— 互斥路线 A：许愿装置优先（装置交互 flavor + 降压）——
      id: 'wish_path',
      zone: '龙珠·装置厅',
      title: '装置厅 · 许愿台',
      requires: ['dbz_wish'],
      closes: ['dig_path', 'split_path'],
      next: 'standoff',  // 重温软锁兜底（A-11）：dbz 三向分叉汇流点
      text: '装置厅中央悬浮着许愿装置，七颗龙珠的引力在它表面汇成一圈光环。它等着你开口——但你记得主神只授权了「一个提问」。',
      choices: [
        {
          label: '把手悬在光环上，感受它的边界（精神）',
          check: { attr: 'spi', difficulty: 62 },
          delegatable: true,
          resultText: '你感到装置的力量被一道更厚的墙隔着——它能在气泡内改写现实，却探不出去半分。',
          failText: '光环太烫，你缩回了手，只来得及瞥见一道被挡回的波纹。',
          failEffects: [{ kind: 'damage', value: 10 }],
          next: 'standoff'
        },
        {
          label: '以体质扛住装置的牵引（体质）',
          check: { attr: 'vit', difficulty: 58 },
          resultText: '你没有伸手，只是站着，让装置的引力在你身周绕开。',
          failText: '引力扯得你踉跄，你差点一头撞进光里。',
          failEffects: [{ kind: 'damage', value: 14 }],
          effects: [{ kind: 'message', text: '你扛住了装置的牵引（危险度下降，未恢复任何生命）' }],
          dangerDelta: -12,
          next: 'standoff'
        }
      ]
    },
    {
      // —— 互斥路线 B：档案深掘优先（找到原始许愿底稿）——
      id: 'dig_path',
      zone: '龙珠·档案深掘层',
      title: '深掘 · 愿的底稿',
      requires: ['dbz_dig'],
      closes: ['wish_path', 'split_path'],
      next: 'standoff',  // 重温软锁兜底（A-11）：dbz 三向分叉汇流点
      text: '档案深掘层里，那句被反复归档的「愿」摊开了它的底稿——署名栏是空的，只有一行小字：「执行：实例化工业 · 主神」。',
      choices: [
        {
          label: '抄录底稿的署名栏（智力）',
          check: { attr: 'int', difficulty: 64 },
          delegatable: true,
          resultText: '你把那行小字刻进记忆——执行者写得很清楚，它只是「执行」。',
          failText: '墨迹在你指尖化开，你只抄下「执行」二字。',
          failEffects: [{ kind: 'damage', value: 12 }],
          next: 'standoff'
        },
        {
          label: '以心神锁定底稿的「执行者」气息（精神）',
          check: { attr: 'spi', difficulty: 60 },
          delegatable: true,
          resultText: '你在字里行间准确攫住了那道气息——和变形金刚熔炉里闻到的是同一个来源。',
          failText: '气息太杂，你只确认「有一个执行者」，却没看清名字。',
          failEffects: [{ kind: 'damage', value: 8 }],
          effects: [{ kind: 'message', text: '你锁定了执行者的气息（危险度下降，未恢复任何生命）' }],
          dangerDelta: -10,
          next: 'standoff'
        }
      ]
    },
    {
      // —— 互斥路线 C：分头行动 ——
      id: 'split_path',
      zone: '龙珠·声东击西',
      title: '分头 · 虚实之间',
      requires: ['dbz_split'],
      closes: ['wish_path', 'dig_path'],
      next: 'standoff',  // 重温软锁兜底（A-11）：dbz 三向分叉汇流点
      text: '你分出一股佯攻档案层，自己则借着混乱摸向装置厅。两线同时推进，每一秒都在用「暴露」换「速度」。',
      choices: [
        {
          label: '佯攻诱出内部守备（智力）',
          check: { attr: 'int', difficulty: 64 },
          delegatable: true,
          resultText: '你算准了他们的反应链，佯攻把守备全引去了西翼。',
          failText: '诱饵太拙，守备只分出一成兵力。',
          failEffects: [{ kind: 'damage', value: 12 }],
          next: 'standoff'
        },
        {
          label: '趁乱直插装置厅（敏捷）',
          check: { attr: 'agi', difficulty: 66 },
          delegatable: true,
          resultText: '你踩着混乱的缝隙一路狂奔，把守备的视线甩在身后。',
          failText: '你撞上了回防的小队，被迫绕了远路。',
          failEffects: [{ kind: 'damage', value: 18 }],
          next: 'standoff'
        }
      ]
    },
    {
      // —— 段落 5：照面 · 造物级Boss（先看见来源；单体，不可收编）——
      id: 'standoff',
      zone: '龙珠·造物之前',
      title: '照面 · 无档案体',
      text: '无论你从哪条路汇来，此刻都站在了同一道厅前。厅中央立着一具生命体——它由许愿直接生成，没有来历，没有档案，连「为什么存在」都答不上来。它就是答案的半句：复制体不是被谁恨出来的，是被某种产能顺手造出来的。',
      dialogue: [
        { speaker: '许愿造物', portrait: '/assets/avatars/player_combat.png', emotion: 'combat', text: '（眼底无机质的红，和恶魔队那一个同源）我没有名字。我被造出来，是为了挡在「答案」前面。', side: 'right' },
        { speaker: '楚轩', portrait: '/assets/avatars/chu.png', emotion: 'neutral', text: '（只是偏头看了它一眼，像在看一份无关紧要的样本）它和我们是同一条产线的成品，只是投放去向不同。先走吧，答案在装置里。', side: 'left' }
      ],
      choices: [
        {
          label: '把「无档案体」的脸记进心底，握紧武器',
          check: { attr: 'spi', difficulty: 60 },
          delegatable: true,
          resultText: '你没有当场撕破什么，只是把那张没有来历的脸牢牢钉进记忆——有些答案，要在许愿装置前才揭得开。',
          failText: '你的手背了一瞬，被它尽收眼底。',
          failEffects: [{ kind: 'damage', value: 6 }],
          next: 'origin'
        },
        {
          label: '沉默列阵，等它先动',
          resultText: '你不接话，把身后的同伴拢成一道墙——对质留给许愿装置前的那一刻。',
          effects: [{ kind: 'message', text: '你把呼吸按在墙后，紧绷的神经松了一线（危险度下降，未恢复任何生命）' }],
          dangerDelta: -10,
          next: 'origin'
        }
      ]
    },
    {
      // —— 段落 6：来源披露（第一跳）+ 许愿边界演出 + R3 接纳/质问抉择；由 dbz_origin.ink 演出 ——
      // requires: chuTruthKnown 保证「来源披露」只发生在 transformers 身份揭示之后（最小路径顺序不可倒置，W-11）。
      // flag 引用统一走 story.ts 的 CHU_CLUE_FLAGS 常量（固化约定 6），不再另起字符串字面量。
      // 剧情节点无选项：必须显式 next，否则 advanceAfterStory(undefined) 会直接 finishSurvive，把 prep → boss 整段跳过（A-10 同类教训）。
      id: 'origin',
      zone: '龙珠·许愿装置前',
      title: '许愿 · 来源披露',
      requires: [CHU_CLUE_FLAGS.truthKnown],
      story: 'dbz_origin',
      text: '七颗龙珠在装置表面汇成一圈光环。你问出了那句话——「复制体，是谁许的愿、造出来的」。光环沉默了半秒，然后，开始回答。',
      next: 'prep',
      choices: []
    },
    {
      // —— 段落 7 前序：战前整备（含降压）——
      id: 'prep',
      zone: '龙珠·决战前夜',
      title: '整备 · 决战前',
      text: '无档案体已在厅心列阵。许愿装置的回响还在耳膜里震动，但战场不会等你消化真相——你只剩片刻，把呼吸调回战斗的节律。',
      choices: [
        {
          label: '复盘无档案体的行动习惯（智力）',
          check: { attr: 'int', difficulty: 64 },
          delegatable: true,
          resultText: '你把它和楚轩、和恶魔队那一个逐条比对——习惯几乎一致，破绽也在同一处。',
          failText: '你比对得太急，漏看了最关键的一条。',
          failEffects: [{ kind: 'damage', value: 12 }],
          next: 'boss'
        },
        {
          label: '静坐调息，把真相按回心底（精神）',
          check: { attr: 'spi', difficulty: 60 },
          delegatable: true,
          resultText: '你闭上眼，让装置的回响沉成底气——无论楚轩是谁造的，他仍是并肩的那一个。',
          failText: '真相太重，你一时静不下来。',
          failEffects: [{ kind: 'damage', value: 8 }],
          effects: [{ kind: 'message', text: '你把真相按回了心底（危险度下降，未恢复任何生命）' }],
          dangerDelta: -10,
          next: 'boss'
        }
      ]
    },
    {
      // —— 段落 8：造物级单体Boss战棋（非团战，teamBattleVs 留空；W-11 裁定1）——
      // 本作战棋单位注册在 engine 的 combatGame.ts，编剧权限内无法新增 dbz_boss 单体；
      // 暂复用 nemesis 为占位（追踪者=生物兵器，最贴近「被造之物」语义），待数值/工程补 dedicated 单体。
      id: 'boss',
      zone: '龙珠·造物之战',
      title: '战棋 · 无档案体',
      text: '无档案体踏前一步——它存在的意义，就是挡在答案前面。打赢它，你打的不是敌人，是「复制体是被顺手造出来的」这件事实本身。',
      combat: 'nemesis',
      combatNext: 'exit',
      choices: []
    },
    {
      // —— 段落 9：逃离 · 生还（末节点，必须有出口；选项无 next → finishSurvive，A-13/A-15 教训）——
      id: 'exit',
      zone: '龙珠·逃离设施',
      title: '逃离 · 生还',
      text: '无档案体溃散成一片没有来历的光。七颗龙珠的引力在你掌心慢慢冷却。主神：「副本完成。结算开始。」——而那个答案，已经钉进了你心里：是你身旁的那个楚轩，从来不是幻觉，也不是例外。',
      choices: [
        {
          label: '握紧答案，转身撤离（精神）',
          check: { attr: 'spi', difficulty: 62 },
          resultText: '你没有回头。有些答案，带了就是带了。',
          failText: '你最后回望了一眼装置厅，光环的余温灼了视网膜一下。',
          failEffects: [{ kind: 'damage', value: 10 }]
        },
        {
          label: '把龙珠的引力按回纳戒（智力）',
          check: { attr: 'int', difficulty: 60 },
          resultText: '你把七颗龙珠收进纳戒——它们在本作的力量体系之外，结算后不会留下任何可复用的东西。',
          failText: '引力反卷，你只来得及收进五颗。',
          failEffects: [{ kind: 'damage', value: 8 }]
        }
      ]
    }
  ],
  successText:
    '七颗龙珠的引力在你掌心冷却。主神：「副本完成。结算开始。」——答案已经给了：是你身旁的那个楚轩，从来不是幻觉，也不是例外；他只是产能。',
  reward: { points: 1200, branch: 2 },
  exploreLimit: 6
})

// 副本十三：蜀山（修真界）。洪荒圣人棋局「棋盘之一」——第二跳真相披露（许愿权限是圣人落子时留下的工具，主神只是执行者）
// 段落 1（降临·仙山悬浮）/ 2（探查棋盘痕迹）/ 3（造物级单体Boss战棋·棋局守卫）/ 4（第二跳·shushan_secondleap.ink）/ 5（战前整备）/ 6（天神队再遇·团战末节点）
// 约束（W-16 / ACT3_MIN_PATH）：teamBattleVs:'tianshen'（团战 vs 天神队，似 lotr）；Boss 为造物级单体（棋局守卫，不进 squad、不可收编）；
//   副本形态参考 dbz 非团战主线（强制战棋）+ lotr 团战末节点；exploreLimit 5（触顶 ≤6）。
// 立绘/单位约束：Boss 战棋单位暂复用 nemesis（engine 待补 shushan_guard 造物级单体，见交付说明 A-13），不引用不存在的 portrait id；
//   天神队再遇对话走 TIANSHEN_REUNION_TALK（dialogues.ts，team 立绘借 lordgod）。
SCENARIOS.push({
  id: 'shushan',
  title: '蜀山 · 修真界',
  theme: '洪荒圣人棋局 · 棋盘之一',
  // 背景图美术已交付（NEEDS_ART A-11）：shushan_bg.png 已落 public/assets/bg/，裸键 'shushan_bg' 会被渲染层原样拼成 url(shushan_bg) → 相对路径 404，故接线绝对路径。
  bg: '/assets/bg/shushan_bg.png',
  intro:
    '主神：「副本载入：蜀山。主线任务——（停顿）去看一眼你脚下的那一格。然后，活着回来。失败——抹杀。」',
  natives: [
    {
      id: 'chess_guard',
      name: '棋局守卫 · 落子所化',
      kind: 'threat',
      desc: '由某一枚落子的余势凝成的守卫，没有姓名，只有职守：挡在「棋盘被看清」之前。它和复制体同源——都是被顺手浇出来的东西。',
      canRecruit: false,
      threat: 88
    }
  ],
  mainTask: '看清棋盘真相，生还撤离',
  sideTask: '读出盘面落子的痕迹',
  encounters: [
    {
      // —— 段落 1：降临 · 仙山悬浮（主神不给摧毁目标，只给「去看一眼」）——
      id: 'arrive',
      zone: '蜀山·悬浮仙山',
      title: '降临 · 仙山',
      text: '传送落定，你站在一座悬浮的仙山之巅。云海在脚下铺开，剑冢、碑林、飞升台的微光在远处明灭——美得像一座被遗忘了用途的博物馆。主神没有说要毁掉什么，只说「去看一眼你脚下的那一格」。',
      choices: [
        {
          label: '俯瞰整座仙山的地脉走向（智力）',
          check: { attr: 'int', difficulty: 60 },
          resultText: '你站在山脊，把仙山的结构在脑中拼成一张图——它太规整了，规整得像被谁按某种格线摆过。',
          failText: '云太厚，你只看见一片朦胧的银。',
          failEffects: [{ kind: 'damage', value: 8 }],
          next: 'trace'
        },
        {
          label: '以心神感知山体的「呼吸」（精神）',
          check: { attr: 'spi', difficulty: 58 },
          delegatable: true,
          resultText: '你闭上眼，让心神贴上山体——它确实在「呼吸」，节律和一颗巨大棋盘上的某枚子一模一样。',
          failText: '心神刚触到山体，就被一道极淡的棋路凉意弹回。',
          failEffects: [{ kind: 'damage', value: 6 }],
          next: 'trace'
        }
      ]
    },
    {
      // —— 段落 2：探查棋盘痕迹（int/agi 检定，sideTask）——
      id: 'trace',
      zone: '蜀山·碑林',
      title: '探查 · 棋痕',
      text: '碑林的石碑上，有一道极浅的刻痕，横贯所有碑面，像有人用同一支笔一口气写过去。你蹲下身——那笔迹的起笔、收笔、连笔的迟疑处，你似乎在哪里见过。',
      choices: [
        {
          label: '比对刻痕与已知权限印记（智力）',
          check: { attr: 'int', difficulty: 64 },
          delegatable: true,
          resultText: '你把它和龙珠那座设施里许愿装置的权限印记叠在一起——起笔、收笔、连笔的迟疑，一模一样。同一只手。主神记录：支线剧情 +1。',
          failText: '刻痕太浅，你只看出「有一道痕」，认不出笔迹。',
          failEffects: [{ kind: 'damage', value: 10 }],
          effects: [{ kind: 'branch', value: 1 }, { kind: 'message', text: '支线任务完成：读出盘面落子痕迹（支线剧情+1）' }],
          next: 'guard'
        },
        {
          label: '以敏捷循着刻痕追踪它的去向（敏捷）',
          check: { attr: 'agi', difficulty: 62 },
          delegatable: true,
          resultText: '你顺着刻痕一路小跑，它穿过碑林、没入山腹，最终指向山巅正中那块会发光的地格。',
          failText: '刻痕在山腹处断了，你追丢了一截。',
          failEffects: [{ kind: 'damage', value: 8 }],
          next: 'guard'
        }
      ]
    },
    {
      // —— 段落 3：造物级单体Boss战棋（非收编；W-16 裁定：造物级单体，似 dbz）——
      // 本作战棋单位注册在 engine 的 combatGame.ts，编剧权限内无法新增 shushan_guard 单体；
      // 暂复用 nemesis 为占位（追踪者=生物兵器，最贴近「被造之物」语义），待数值/工程补 dedicated 单体（A-13）。
      id: 'guard',
      zone: '蜀山·棋格之上',
      title: '战棋 · 棋局守卫',
      text: '山巅正中的地格亮了起来。落子所化的守卫从光里起身——它没有脸，只有职守：挡在「棋盘被看清」之前。打赢它，你打的不是敌人，是「这盘棋被人摆过」这件事实本身。',
      combat: 'nemesis',
      combatNext: 'leap',
      choices: []
    },
    {
      // —— 段落 4：第二跳真相披露（shushan_secondleap.ink）；剧情节点无选项，必须显式 next ——
      // secondLeapKnown 由 ink 内部 setFlag 置位（不在此处 requires，避免先于演出被门控）；
      // 与 dbz 第一跳顺序一致：先见来源（guard），再揭归属（leap）。
      id: 'leap',
      zone: '蜀山·棋盘之上',
      title: '第二跳 · 许愿权限的归属',
      story: 'shushan_secondleap',
      text: '守卫溃散的那一格底下，露出整盘棋的轮廓。你终于看清：落子的那只手，不在盘上。',
      next: 'prep',
      choices: []
    },
    {
      // —— 段落 5：战前整备（含降压）——
      id: 'prep',
      zone: '蜀山·决战前夜',
      title: '整备 · 天神将至',
      text: '棋盘收束的余韵还在指尖。楚轩在你身后半步，视线落在盘外——他说过，要处理的不是主神。你忽然懂了他没说出口的那半句：落子的人，手上还有很多次。而这一次的「很多次」里，有一支队伍，正从盘对面走回来。',
      choices: [
        {
          label: '复盘天神队的战法习惯（智力）',
          check: { attr: 'int', difficulty: 64 },
          delegatable: true,
          resultText: '你把宋天、罗应龙、亚当的打法逐条拆开——他们强在「理解」，弱在从没被逼到过自己的绝境。',
          failText: '你拆得太急，漏看了最关键的一条。',
          failEffects: [{ kind: 'damage', value: 12 }],
          next: 'teamwar'
        },
        {
          label: '静坐调息，把真相按回心底（精神）',
          check: { attr: 'spi', difficulty: 60 },
          delegatable: true,
          resultText: '你闭上眼，让棋盘的凉意沉成底气——无论执棋者是谁，这一战是你自己的。',
          failText: '真相太重，你一时静不下来。',
          failEffects: [{ kind: 'damage', value: 8 }],
          effects: [{ kind: 'message', text: '你把真相按回了心底（危险度下降，未恢复任何生命）' }],
          dangerDelta: -10,
          next: 'teamwar'
        }
      ]
    },
    {
      // —— 段落 6：天神队再遇 · 团战末节点（teamBattleVs:'tianshen'，似 lotr.teamwar）——
      // 你曾在末日裂隙亲手打散过他们一次；此处他们被「重新落下」，档案完好。团战胜则 finishSurvive → mission_clear 判定。
      id: 'teamwar',
      zone: '蜀山·棋盘对面',
      title: '团战 · 天神队再临',
      text: '盘对面的五枚子被重新落下。宋天在最前面，身后亚当、罗应龙环峙——你抹掉过他们那一次，落子的人手上还有很多次。这一战，败者抹杀；但在此之前，他们想让你先看清：你究竟是在和一支队伍打，还是在和这盘棋打。',
      dialogue: TIANSHEN_REUNION_TALK,
      teamBattleVs: 'tianshen',
      choices: []
    }
  ],
  successText:
    '天神队的光散回盘面。楚轩在你身后，没有回头看那盘棋：「处理执行层，期望收益接近零。真正要处理的，在盘外。」——而盘外的那只手，你已经看见了轮廓。',
  reward: { points: 1300, branch: 2 },
  exploreLimit: 5
})

// 副本十四：最终战（洪荒圣人层）。盒子宇宙结构揭示 → 圣人棋局收束 → 盒子真相闭合，触发五主结局分叉
// 三幕（上/中/下）压进同一副本（ACT3_MIN_PATH：final 单 scenario，truthStages [15,16,17]），无 teamBattleVs、无 combat（纯叙事 + 抉择）
// 约束（W-16 / §1.10）：① 末节点 throne 无 next → finishSurvive → mission_clear 触发五结局（引擎按 MAIN_ENDINGS 裁决序）；
//   ② 不定义数值、不引入第六种力量/第六个结局；③ 执棋者资格（box_breaker）条件依赖 chuTruthKnown + 接纳/质问表态（已在 transformers/dbz 落位），本副本只交付叙事时刻。
SCENARIOS.push({
  id: 'final',
  title: '最终战 · 洪荒圣人层',
  theme: '盒子里的棋盘 · 执棋者资格',
  // 背景图美术已交付（NEEDS_ART A-12）：final_bg.png 已落 public/assets/bg/，裸键 'final_bg' 会被渲染层原样拼成 url(final_bg) → 相对路径 404，故接线绝对路径。
  bg: '/assets/bg/final_bg.png',
  intro:
    '主神：「副本载入：最终战。主线任务——看清你站在哪只盒子里，然后决定要不要接过落子的资格。失败——（停顿）你不会失败。你会『理解』，然后离开，或者留下。结算开始。」',
  natives: [
    {
      id: 'chess_handler',
      name: '执棋者投影 · 无实体',
      kind: 'threat',
      desc: '洪荒圣人落子时留下的「资格」本身，没有形体，只是一道等你接或不接的光。它不是敌人，是选项。',
      canRecruit: false,
      threat: 0
    }
  ],
  mainTask: '看清盒子结构，做出执棋者抉择',
  sideTask: '闭合真相链（圣人棋局收束）',
  encounters: [
    {
      // —— 上幕：盒子宇宙结构揭示（final_rift.ink）——
      id: 'rift',
      zone: '最终战·嵌套之盒',
      title: '上幕 · 盒子之外还有盒子',
      story: 'final_rift',
      text: '你站到了棋盘的「外面」。从这里看回去，主神空间、所有副本、你走过的每一个死地，都是一只盒子里的内容——而那只盒子，外面还套着一只。',
      next: 'converge',
      choices: []
    },
    {
      // —— 中幕：圣人棋局收束（final_closure.ink）——
      id: 'converge',
      zone: '最终战·棋局收束',
      title: '中幕 · 圣人棋局',
      story: 'final_closure',
      text: '落子的那只手，是洪荒圣人。他落子时，把「改写现实」的权限留在了盘面，当成一个工具——主神，只是被留在盘边的一支笔。',
      next: 'throne',
      choices: []
    },
    {
      // —— 下幕：执棋者资格抉择（末节点，无 next → finishSurvive → mission_clear 五结局分叉）——
      id: 'throne',
      zone: '最终战·执棋者之座',
      title: '下幕 · 执棋者资格',
      text: '一道光停在面前——那是落子时留下的「资格」。楚轩在你身后的站位，和你在 dbz 那座设施里见过的他，是同一个。你终于可以问他，也可以不问；可以接下这资格，也可以转身离开。',
      choices: [
        {
          // P-21（A-49 内容侧）：终局抉择是「表态」而非能力测试——final.intro 明言「你不会失败。你会理解」。
          // 故去掉 spi 检定，使无论成败都落定 throneClaimed（与 X-15/A-47 协同：门槛判定归 engine，本处只负责抉择留痕）。
          label: '与楚轩并肩，接过执棋者资格',
          resultText: '你没有独自接。你伸手时，楚轩的站位没有动——他仍是那个并肩的。资格落进你掌心，像一把刚铸好的钥匙。',
          effects: [{ kind: 'flag', flag: 'throneClaimed' }]
        },
        {
          label: '独自接过资格，把队伍留在盒内',
          resultText: '你接下了。有些门只能从外面推开，而门外已经没有别人了——你选择自己走。',
          effects: [{ kind: 'flag', flag: 'throneAlone' }]
        },
        {
          label: '把资格留在盘上，转身离开',
          resultText: '你没有接。钥匙留在原处，光慢慢暗下去——你选择不留在这张表上，也不去另一张。',
          effects: [{ kind: 'flag', flag: 'throneRefused' }]
        }
      ]
    }
  ],
  successText:
    '盒子之外的盒子，你看见了轮廓。执棋者资格在你掌心发着微光——或者，留在了原处。主神：「副本完成。结算开始。」',
  reward: { points: 1500, branch: 3 },
  exploreLimit: 5
})

// —— 规则系 side-content 副本（P-25/P-26/P-27，2026-08-13 用户拍板「全要」）——
// 不入 MISSION_ORDER、不走 recruitOnClear 收编链、不置真相链 flag；
// 通过下方 SIDE_SCENARIOS 常量作为独立访问入口（引擎侧后续接线读取）。
// 纯属性检定 + 剧情流，零 combat/combatNext/teamBattleVs；母题仅手法、零署名作品实体。
SCENARIOS.push({
  id: 'maze',
  title: '密室 · 规则空间',
  theme: '扭曲几何 · 无实体敌人',
  // 美术未交付前走绝对路径（禁裸键，守 P-12 修复）；资产到货后由美术落 public/assets/bg/。
  bg: '/assets/bg/maze_bg.png',
  intro:
    '主神：「副本载入：密室。主线任务：在不触发空间规则的前提下，找到真正的出口。这里没有怪物——只有被改写的几何。失败——抹杀。」',
  natives: [
    {
      id: 'rule_weave',
      name: '空间规则 · 无形编织',
      kind: 'threat',
      desc: '不是敌人，是这间密室本身的运行逻辑：门会指错方向，墙会重排，脚步会被计数。',
      canRecruit: false,
      threat: 70
    }
  ],
  mainTask: '识破空间规则并找到真出口',
  sideTask: '不触发任何一条空间禁令（支线+1）',
  encounters: [
    {
      id: 'arrive',
      zone: '密室·入口厅',
      title: '降临 · 六面皆墙',
      text:
        '你落在一间纯白的六边形厅里。三道门分别标着「上」「回」「出」，可你分明是从「出」那道门进来的。地面在缓慢旋转，墙上的箭头每隔几息就翻转一次。',
      choices: [
        {
          label: '记录箭头翻转的节律（智力）',
          check: { attr: 'int', difficulty: 58 },
          resultText: '你数清了翻转的周期：每七息一次。只要踩在节律的空档里走，墙就不会重排。',
          failText: '你数到一半，墙突然错动，撞得你肩胛生疼。',
          failEffects: [{ kind: 'damage', value: 10 }],
          next: 'junction'
        },
        {
          label: '直接推门试探（敏捷）',
          check: { attr: 'agi', difficulty: 62 },
          resultText: '你闪身挤过一道正在合拢的门，抢在规则反应前钻了进去。',
          failText: '门在你面前猛地合拢，夹住了衣角，你狼狈地扯开。',
          failEffects: [{ kind: 'damage', value: 14 }],
          dangerDelta: 6,
          next: 'junction'
        },
        {
          label: '闭眼凭记忆描摹厅的几何（精神）',
          check: { attr: 'spi', difficulty: 56 },
          delegatable: true,
          resultText: '你闭眼在脑中重建了厅的结构——标「出」的门其实是入口，真正的「出」藏在旋转的规律里。',
          failText: '你越想越乱，分不清哪道门是来时的。',
          failEffects: [{ kind: 'damage', value: 8 }],
          effects: [{ kind: 'message', text: '你记下了厅的几何（危险度下降，未恢复任何生命）' }],
          dangerDelta: -10,
          next: 'junction'
        }
      ]
    },
    {
      id: 'junction',
      zone: '密室·错向岔口',
      title: '岔口 · 门会指错路',
      text:
        '前方裂成两条走廊。左侧的牌写着「离出口近」，右侧写着「离出口远」——可你分明看见右侧的尽头透出光。规则在骗你：标牌与真实方向相反。',
      choices: [
        {
          label: '反着牌示走右侧（智力）',
          check: { attr: 'int', difficulty: 60 },
          resultText: '你笃定标牌在说谎，走向右侧的光。光是真的出口气息。',
          failText: '你犹豫了一瞬，规则趁机把光挪到了别处。',
          failEffects: [{ kind: 'damage', value: 12 }],
          next: 'chamber'
        },
        {
          label: '不信任何标牌，沿墙面触觉寻路（敏捷）',
          check: { attr: 'agi', difficulty: 64 },
          delegatable: true,
          resultText: '你一寸寸摸着墙面凸起前行，绕开了所有会指错的牌。',
          failText: '一处凸起突然缩回，你踉跄撞上翻板。',
          failEffects: [{ kind: 'damage', value: 16 }],
          next: 'chamber'
        },
        {
          label: '原地静听空间运转的声响（精神）',
          check: { attr: 'spi', difficulty: 54 },
          resultText: '你屏息听出机关藏在牌后的齿轮声——哪边齿轮响，哪边是陷阱。',
          failText: '齿轮声混进了你的心跳，你什么也没听清。',
          failEffects: [{ kind: 'damage', value: 8 }],
          effects: [{ kind: 'message', text: '你听出了机关的方位（危险度下降，未恢复任何生命）' }],
          dangerDelta: -10,
          next: 'chamber'
        }
      ]
    },
    {
      id: 'chamber',
      zone: '密室·计数之室',
      title: '计数之室 · 脚步即禁忌',
      text:
        '这间厅的地砖按某种序列明灭。墙上的规则残句写着：「第七步之后，地面将不再承托。」——你每踏一步，明灭的砖就少一块。',
      choices: [
        {
          label: '探查地砖序列的规律（探查）',
          explore: true,
          resultText: '你蹲下细看，序列原来是斐波那契式增长——第七块之后确实是空。你记下了安全落点。',
          effects: [{ kind: 'message', text: '你摸清了地砖序列（危险度上升，未恢复任何生命）' }],
          dangerDelta: 10,
          next: 'reasoning'
        },
        {
          label: '按记下的落点轻跃而过（敏捷）',
          check: { attr: 'agi', difficulty: 66 },
          resultText: '你踩着安全落点连跃七步，稳稳落在对岸。',
          failText: '你数错了一拍，脚下一空，慌忙扒住边缘。',
          failEffects: [{ kind: 'damage', value: 18 }],
          next: 'reasoning'
        },
        {
          label: '用随身物抛投测距，省下自己的脚步（智力）',
          check: { attr: 'int', difficulty: 58 },
          resultText: '你掷出零件探路，让器物替你「踩」满禁忌的步数，自己一步未踏。',
          failText: '零件滚进了暗格，你不得不亲自补上那一步。',
          failEffects: [{ kind: 'damage', value: 10 }],
          next: 'reasoning'
        }
      ]
    },
    {
      id: 'reasoning',
      zone: '密室·中央核心',
      title: '核心 · 规则的破绽',
      text:
        '厅中央悬浮着一枚缓缓自转的棱镜，它把「出口」的影像投在四面墙上，每一面都不一样。你意识到：真出口只有一个，而棱镜在循环掩饰它。',
      choices: [
        {
          label: '盯住棱镜自转中恒定不变的那一面（智力）',
          check: { attr: 'int', difficulty: 62 },
          resultText: '你捕捉到棱镜唯一不随周期翻转的面——那才是真出口的投影。',
          failText: '投影晃花了眼，你扑向了一处假门。',
          failEffects: [{ kind: 'damage', value: 12 }],
          next: 'exit'
        },
        {
          label: '以身体挡光，逼棱镜现出唯一阴影（精神）',
          check: { attr: 'spi', difficulty: 58 },
          delegatable: true,
          resultText: '你站进光路，墙上的假门尽数熄灭，只余真出口的轮廓浮起。',
          failText: '光影交错，你没挡准角度，假门依旧明灭。',
          failEffects: [{ kind: 'damage', value: 10 }],
          next: 'exit'
        },
        {
          label: '拆解棱镜的支撑结构（力量）',
          check: { attr: 'str', difficulty: 60 },
          resultText: '你劈断棱镜的悬索，它坠地碎裂，所有假门同时消失——真门显露。',
          failText: '悬索韧如钢索，反震震麻了你的虎口。',
          failEffects: [{ kind: 'damage', value: 14 }],
          next: 'exit'
        }
      ]
    },
    {
      id: 'exit',
      zone: '密室·真出口',
      title: '真出口',
      text:
        '你面前只剩一道门，门后没有标牌，只有安静的光。你终于读懂这间密室的全部规则——它从一开始，就只考验你相不相信自己看到的。',
      choices: [
        {
          label: '头也不回地推门离去（支线：全程未触发禁令）',
          resultText: '你没有回头去看那些仍在翻转的墙。主神提示：支线剧情 +1。',
          effects: [
            { kind: 'branch', value: 1 },
            { kind: 'message', text: '支线任务完成：全程未触发空间禁令（支线剧情+1）' }
          ]
        },
        {
          label: '最后回头确认规则的闭环',
          resultText: '你回望一眼，确认这间密室自此对你再无秘密。',
          effects: [{ kind: 'message', text: '你彻底读懂了规则空间' }]
        }
      ]
    }
  ],
  successText:
    '光在身后合拢。主神：「副本完成。你证明了——最坚固的墙，是让你怀疑自己眼睛的那一道。结算开始。」',
  reward: { points: 700, branch: 1 },
  exploreLimit: 6
})

SCENARIOS.push({
  id: 'traiter',
  title: '信任 · 崩塌之室',
  theme: '信息不对等 · 无实体敌人',
  bg: '/assets/bg/traiter_bg.png',
  intro:
    '主神：「副本载入：信任。主线任务：在这间密室里，活到对面的人开口说出真相。这里没有怪物——只有会骗你的人。失败——抹杀。」',
  natives: [
    {
      id: 'silent_partner',
      name: '沉默的同行者',
      kind: 'threat',
      desc: '与你一同被投入此室的某人。你不知道 ta 拿了多少情报，也不知道 ta 会不会在最后一刻把你推出去。',
      canRecruit: false,
      threat: 65
    }
  ],
  mainTask: '逼出同行者藏匿的真相',
  sideTask: '在未崩塌前达成一次真实协作（支线+1）',
  encounters: [
    {
      id: 'arrive',
      zone: '信任·封闭前厅',
      title: '降临 · 两个人，一扇门',
      text:
        '门在你身后焊死。同行者抱着膝盖坐在角落，眼神在你和墙上的倒计时之间来回。墙上只有一行字：「两人中，只有肯先交出一半情报的，能活。」——可你凭什么信 ta 会交真的？',
      choices: [
        {
          label: '主动抛出一段无关痛痒的情报试探（智力）',
          check: { attr: 'int', difficulty: 58 },
          resultText: '你丢出一段半真半假的话，观察 ta 的微表情——ta 接住了饵，回了一段你能核验的细节。',
          failText: '你抛出的饵太明显，ta 只是冷笑，一言不发。',
          failEffects: [{ kind: 'damage', value: 8 }],
          next: 'observe'
        },
        {
          label: '抢先控制房间里唯一的出口阀（敏捷）',
          check: { attr: 'agi', difficulty: 62 },
          resultText: '你抢在 ta 之前按住阀门，把「谁先开门」的主动权攥在手里。',
          failText: 'ta 比你快了半步，阀门落进 ta 掌心。',
          failEffects: [{ kind: 'damage', value: 12 }],
          dangerDelta: 6,
          next: 'observe'
        },
        {
          label: '直视 ta 的眼睛，逼 ta 先开口（精神）',
          check: { attr: 'spi', difficulty: 56 },
          delegatable: true,
          resultText: '你盯住 ta 不躲，沉默里先溃败的是 ta——ta 漏出了一句关键坐标。',
          failText: '对视变成僵持，你先移开了视线。',
          failEffects: [{ kind: 'damage', value: 8 }],
          effects: [{ kind: 'message', text: '你从对视里抠出了一句真话（危险度下降，未恢复任何生命）' }],
          dangerDelta: -10,
          next: 'observe'
        }
      ]
    },
    {
      id: 'observe',
      zone: '信任·猜忌升温',
      title: '升温 · 每一句话都是筹码',
      text:
        '倒计时走了一半。你们各自攥着情报，谁都不肯先亮底牌。墙上又浮出一行：「谎话会让门更重。」——你开始分不清 ta 哪句是真。',
      choices: [
        {
          label: '设局验证 ta 上一段话的真伪（探查）',
          explore: true,
          resultText: '你绕着 ta 的话布了个小事实验证——ta 没慌，说明那段是真的。你记下了可用的信息。',
          effects: [{ kind: 'message', text: '你验证了同行者的部分真话（危险度上升，未恢复任何生命）' }],
          dangerDelta: 10,
          next: 'test'
        },
        {
          label: '用已知的细节反将一军（智力）',
          check: { attr: 'int', difficulty: 60 },
          resultText: '你抛出 ta 自己漏出的坐标反推，逼 ta 承认隐瞒了出口的方位。',
          failText: '你推错了方向，反而暴露了自己也在藏。',
          failEffects: [{ kind: 'damage', value: 12 }],
          next: 'test'
        },
        {
          label: '主动坦白你握有的底牌，换取对等（精神）',
          check: { attr: 'spi', difficulty: 54 },
          resultText: '你先亮出一张无关紧要却真实的牌——ta 愣了愣，竟也回了一张。猜忌裂开一道缝。',
          failText: '你的坦白被 ta 当成陷阱，ta 退得更远。',
          failEffects: [{ kind: 'damage', value: 8 }],
          effects: [{ kind: 'message', text: '你以坦白换得一丝对等（危险度下降，未恢复任何生命）' }],
          dangerDelta: -10,
          next: 'test'
        }
      ]
    },
    {
      id: 'test',
      zone: '信任·背叛的临界点',
      title: '临界 · 推 ta 一把，还是拉 ta 一把',
      text:
        '墙上的门开始下沉，重量肉眼可见地增加。只剩最后一次选择：你可以把 ta 推出去替你挡门，也可以与 ta 合力顶住。',
      choices: [
        {
          label: '算准 ta 的体重与门的角度，将其推作支撑（智力）',
          check: { attr: 'int', difficulty: 64 },
          resultText: '你精准地把 ta 卡进门缝的受力点——不是出卖，是让两个人都不被压扁的算法。',
          failText: '你算偏了，ta 被门夹住，惨叫一声。',
          failEffects: [{ kind: 'damage', value: 18 }],
          next: 'fallout'
        },
        {
          label: '与 ta 背靠背顶住门（力量）',
          check: { attr: 'str', difficulty: 60 },
          resultText: '你抵住门的一侧，朝 ta 伸出手——ta 竟没有犹豫，握住。',
          failText: '你力竭，门又沉了一寸，硌伤了肩膀。',
          failEffects: [{ kind: 'damage', value: 14 }],
          next: 'fallout'
        },
        {
          label: '在推力到来前先喊出协作口令（精神）',
          check: { attr: 'spi', difficulty: 58 },
          delegatable: true,
          resultText: '你抢在门崩落前喊出节奏，ta 跟上你的拍子——两人第一次真正同步。',
          failText: '你的口令慢了半拍，ta 没接上。',
          failEffects: [{ kind: 'damage', value: 10 }],
          next: 'fallout'
        }
      ]
    },
    {
      id: 'fallout',
      zone: '信任·真相的出口',
      title: '出口 · 谁先说',
      text:
        '门被顶住了，露出一道缝。缝后是没有标牌的真出口。此刻谁先说出自己全部的情报，谁就把自己交了出去——但只有合起来的情报，才指得清门后的路。',
      choices: [
        {
          label: '先交出自已的全部情报（意志）',
          check: { attr: 'spi', difficulty: 60, will: true },
          resultText: '你闭上眼，把底牌全摊开。ta 沉默三息，也摊开了——两幅拼图终于合上。',
          failText: '你张了口却临阵缩回，信任的缝又闭紧了。',
          failEffects: [{ kind: 'damage', value: 12 }],
          next: 'exit'
        },
        {
          label: '用拼图逻辑逼 ta 先补全缺口（智力）',
          check: { attr: 'int', difficulty: 62 },
          resultText: '你点出 ta 那段情报正好补上你缺的角落，ta 无从抵赖，补全了路径。',
          failText: '你的逻辑链断了，ta 抓住破绽反咬一口。',
          failEffects: [{ kind: 'damage', value: 14 }],
          next: 'exit'
        },
        {
          label: '沉默地把手按在门上，等 ta 决定（精神）',
          check: { attr: 'spi', difficulty: 56 },
          delegatable: true,
          resultText: '你不逼 ta，只是把掌心贴在门上。ta 终于开口，说出了最后的真相。',
          failText: '沉默太久，门后的光又暗了一截。',
          failEffects: [{ kind: 'damage', value: 8 }],
          next: 'exit'
        }
      ]
    },
    {
      id: 'exit',
      zone: '信任·门后',
      title: '门后',
      text:
        '情报合拢的那一刻，门自己开了。你忽然懂了这间密室要考的：不是谁更会骗，而是谁敢先信一次。同行者站在光里，第一次没有躲你的目光。',
      choices: [
        {
          label: '与同行者一同迈出门（支线：未崩塌前达成真实协作）',
          resultText: '你们并肩跨过门槛。主神提示：支线剧情 +1。',
          effects: [
            { kind: 'branch', value: 1 },
            { kind: 'message', text: '支线任务完成：崩塌前达成真实协作（支线剧情+1）' }
          ]
        },
        {
          label: '最后确认 ta 没有在门外埋第二手',
          resultText: '你回头扫了一眼，确认这间密室再无暗手。',
          effects: [{ kind: 'message', text: '你确认了协作的干净落点' }]
        }
      ]
    }
  ],
  successText:
    '光在身后合拢。主神：「副本完成。你证明了——最险的赌注，是把后背交给另一个人。结算开始。」',
  reward: { points: 700, branch: 1 },
  exploreLimit: 6
})

SCENARIOS.push({
  id: 'cognito',
  title: '禁阅 · 认知之蚀',
  theme: '信息即污染 · 都市怪谈',
  bg: '/assets/bg/cognito_bg.png',
  intro:
    '主神：「副本载入：禁阅。主线任务：在认知被污染前，合上那份手稿并走出房间。这里的敌人是「知道得太多」这件事本身。失败——抹杀。」',
  natives: [
    {
      id: 'forbidden_script',
      name: '被禁阅的手稿',
      kind: 'threat',
      desc: '一份没有作者、纸页会随阅读者理解而改写的手稿。读得越懂，越难停手。',
      canRecruit: false,
      threat: 72
    }
  ],
  mainTask: '在读透前合上手稿并离室',
  sideTask: '保留一段未被改写的清醒记忆（支线+1）',
  encounters: [
    {
      id: 'arrive',
      zone: '禁阅·尘封书房',
      title: '降临 · 摊开的手稿',
      text:
        '你落在一间布满灰尘的书房。正中的桌上，一份手稿自己摊开着，第一行字像活物般钻进视线：「读完此页者，将看见墙后的墙。」你还没决定要不要读，它已经开始往你脑子里爬。',
      choices: [
        {
          label: '只扫一眼封面与落款（智力）',
          check: { attr: 'int', difficulty: 58 },
          resultText: '你克制住深读，只记下封面纹样与一行伪托的落款——足以识别它的类型，又不至于被吸入。',
          failText: '你多瞟了一眼正文，一个词卡在了喉咙里，挥之不去。',
          failEffects: [{ kind: 'damage', value: 10 }],
          next: 'read'
        },
        {
          label: '用布遮住大半，只留指尖能触到的边角（敏捷）',
          check: { attr: 'agi', difficulty: 62 },
          resultText: '你扯过绒布压住手稿大半，只敢碰未被字爬满的留白。',
          failText: '布角滑落，整页文字扑面而来。',
          failEffects: [{ kind: 'damage', value: 14 }],
          dangerDelta: 6,
          next: 'read'
        },
        {
          label: '闭眼凭气息判断手稿的「年龄」（精神）',
          check: { attr: 'spi', difficulty: 54 },
          delegatable: true,
          resultText: '你闭眼闻出纸张的陈腐里掺着不属于这个时代的墨——它比这间房更老，也更正。',
          failText: '墨味混进灰尘，你什么也没分辨出。',
          failEffects: [{ kind: 'damage', value: 8 }],
          effects: [{ kind: 'message', text: '你凭气息估出了手稿的来历（危险度下降，未恢复任何生命）' }],
          dangerDelta: -10,
          next: 'read'
        }
      ]
    },
    {
      id: 'read',
      zone: '禁阅·被字爬满的桌',
      title: '阅读 · 最危险的动词',
      text:
        '你终究还是读了。每一个词都像在重写你对「门」「墙」「出口」的理解。墙开始在你眼里多出夹层，你明知道不该信，却越来越想读完最后一段。',
      choices: [
        {
          label: '逐句核验手稿的内在逻辑（探查）',
          explore: true,
          resultText: '你强迫自己用逻辑标尺量每一句——它在你脑中建起的「墙后之墙」露出破绽：那只是文字的诱饵。',
          effects: [{ kind: 'message', text: '你以逻辑锚定了手稿的诱饵（危险度上升，未恢复任何生命）' }],
          dangerDelta: 10,
          next: 'symptom'
        },
        {
          label: '读到一半强行合页（意志）',
          check: { attr: 'spi', difficulty: 60, will: true },
          resultText: '你掐着自己的手腕逼自己停读，把页子拍合——指节掐出了血，但视线没再被吸住。',
          failText: '你合到一半又忍不住掀开，最后一段爬进了脑子。',
          failEffects: [{ kind: 'damage', value: 16 }],
          next: 'symptom'
        },
        {
          label: '把读到的「墙后之墙」画在桌上反推（智力）',
          check: { attr: 'int', difficulty: 62 },
          resultText: '你用笔把幻觉中的夹层描成草图，落笔的瞬间它从「真实」退回到「被描述的物体」。',
          failText: '你画到一半，草图自己改了形，反而加深了错觉。',
          failEffects: [{ kind: 'damage', value: 14 }],
          next: 'symptom'
        }
      ]
    },
    {
      id: 'symptom',
      zone: '禁阅·认知的裂缝',
      title: '症状 · 墙在重组',
      text:
        '你看见的房间开始分层：真实的书房、手稿描绘的「夹层」、以及一层你分不清真假的「第三墙」。每多信一层，离出口就远一分。',
      choices: [
        {
          label: '用触觉确认哪面墙是实体（敏捷）',
          check: { attr: 'agi', difficulty: 64 },
          resultText: '你一路摸墙，敲出唯一回响结实的那面——那是真出口所在的实墙。',
          failText: '你摸错了墙，指尖穿进一层虚像，吓出一身冷汗。',
          failEffects: [{ kind: 'damage', value: 18 }],
          next: 'resist'
        },
        {
          label: '默数房间里真实器物的数量锚定现实（精神）',
          check: { attr: 'spi', difficulty: 56 },
          delegatable: true,
          resultText: '你出声数着桌、灯、门——具体的名词像铆钉，把飘散的认知钉回原处。',
          failText: '数到第三件，名字就变成了手稿里的词。',
          failEffects: [{ kind: 'damage', value: 10 }],
          effects: [{ kind: 'message', text: '你以具名之物锚定了现实（危险度下降，未恢复任何生命）' }],
          dangerDelta: -10,
          next: 'resist'
        },
        {
          label: '撕下一段手稿对照现实（智力）',
          check: { attr: 'int', difficulty: 60 },
          resultText: '你扯下手稿一角，把它描述的「夹层」与现实书房叠比，差异一目了然。',
          failText: '撕下的纸竟在手中化成了字，重新爬上你的手背。',
          failEffects: [{ kind: 'damage', value: 12 }],
          next: 'resist'
        }
      ]
    },
    {
      id: 'resist',
      zone: '禁阅·对抗之蚀',
      title: '对抗 · 别成为手稿的读者',
      text:
        '手稿最后的诱惑在你耳边低语：读完就能「看见一切」。你知道那「一切」是陷阱——一旦信了，你就成了它的一部分，再走不出这间房。',
      choices: [
        {
          label: '以意志掐灭「想读完」的欲望（意志）',
          check: { attr: 'spi', difficulty: 62, will: true },
          resultText: '你承认那欲望存在，却不让它落子。低语退潮，房间的夹层一层层剥落。',
          failText: '你与那欲望缠斗太久，它趁机又往你脑子里种了一句话。',
          failEffects: [{ kind: 'damage', value: 16 }],
          next: 'exit'
        },
        {
          label: '把注意力锁死在出口的实墙上（精神）',
          check: { attr: 'spi', difficulty: 58 },
          resultText: '你逼自己只盯着那面敲实的墙，任凭低语在耳边喧哗却入不了心。',
          failText: '低语钻了空子，你分了神。',
          failEffects: [{ kind: 'damage', value: 10 }],
          next: 'exit'
        },
        {
          label: '用随身火折焚去手稿残页（力量）',
          check: { attr: 'str', difficulty: 60 },
          resultText: '你点燃残页，火舌卷过，手稿的「声音」随灰烬哑去。',
          failText: '火苗舔到桌面，你慌忙拍灭，指尖烫出水泡。',
          failEffects: [{ kind: 'damage', value: 14 }],
          next: 'exit'
        }
      ]
    },
    {
      id: 'exit',
      zone: '禁阅·合拢的门',
      title: '出门',
      text:
        '你终于能分清哪道门是真的。身后，那份手稿安静地合着，仿佛什么都没发生——可「知道得太多」这件事，已经永远留下了细小的痕。',
      choices: [
        {
          label: '带着一段未被改写的清醒记忆离开（支线：保留清醒）',
          resultText: '你护住脑中那块没被手稿碰过的记忆，推门而出。主神提示：支线剧情 +1。',
          effects: [
            { kind: 'branch', value: 1 },
            { kind: 'message', text: '支线任务完成：保留一段未被改写的清醒记忆（支线剧情+1）' }
          ]
        },
        {
          label: '最后回望手稿，确认它不会再爬出来',
          resultText: '你回头盯了它一眼，确认它只是纸了。',
          effects: [{ kind: 'message', text: '你确认了手稿已退回为「物」' }]
        }
      ]
    }
  ],
  successText:
    '门在身后合拢。主神：「副本完成。你证明了——有些知识，知道本身就是伤口。结算开始。」',
  reward: { points: 700, branch: 1 },
  exploreLimit: 6
})

// 规则系 side-content 独立访问入口：引擎侧接线读取此常量即可在「主神空间·广场/公告板」外挂入口，
// 不污染 MISSION_ORDER 主线指派、不触发收编链与真相链。
export const SIDE_SCENARIOS = ['maze', 'traiter', 'cognito']

// 主神指派顺序：轮回者不能自由翻菜单，副本由主神按此序逐个投放。
// 完成一个后自动推进到下一个；已通关的可在公告板重温；未解锁的保持神秘。
export const MISSION_ORDER: string[] = [
  're',
  'juon',
  'death',
  'alien',
  'jurassic',
  'mummy',
  're2',
  'alien2',
  'starship',
  'lotr',
  'transformers',
  'dbz',
  'shushan',
  'final'
]

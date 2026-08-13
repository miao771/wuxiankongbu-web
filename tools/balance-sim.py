#!/usr/bin/env python3
"""
无限恐怖 · 主神空间 —— 数值平衡模拟器
镜像 src/data/balance.ts 与 src/game/combat.ts 的核心数值，模拟大量玩家（不同属性档位）
在副本 Boss 战斗 / 团战 / 副本检定链中的胜率/存活率曲线，输出 balance_report.png。

用法：
  python tools/balance-sim.py            # 生成 tools/balance_report.png
  python tools/balance-sim.py --quick    # 减少模拟次数，快速预览

说明：
  - 战斗逻辑为 TS 版卡牌战斗的忠实复刻（贪婪 AI：集火最低血敌人、残血优先防御/治疗）。
  - 基因锁绝境突破在战斗模拟中省略（不影响基础属性曲线，仅影响极端残血翻盘）。
"""
import argparse
import random
import sys
from dataclasses import dataclass, field

# —— 镜像 balance.ts ——
STARTING_HP = 100


def card_power(base: int, attr_val: int) -> int:
    return base + attr_val // 6


@dataclass
class Card:
    name: str
    cost: int
    power: int
    attr: str
    effect: str  # damage | heal | shield | dodge | gene | draw


# 代表性卡组：基础卡 + 已兑换技能（爆炸拳/高爆装置），随属性成长放大
DECK_TMPL = [
    Card("奋力一击", 1, 14, "str", "damage"),
    Card("奋力一击", 1, 14, "str", "damage"),
    Card("凝神戒备", 1, 18, "", "shield"),
    Card("集中精神", 0, 1, "", "gene"),
    Card("爆炸拳", 2, 30, "str", "damage"),
    Card("高爆装置", 2, 38, "int", "damage"),
    Card("内力回春", 1, 22, "", "heal"),
]


@dataclass
class Enemy:
    name: str
    hp: int
    atk: int
    defense: int


# 镜像 combat.ts COMBAT_ENEMIES + 团战镜像公式
def single_enemies(attrs: dict) -> dict:
    return {
        "Kayako": Enemy("Kayako", 165, 25, 8),
        "Alien": Enemy("Alien", 205, 30, 12),
        "Tyrant": Enemy("Tyrant", 300, 38, 16),
    }


def demon_mirror(attrs: dict) -> Enemy:
    total = sum(attrs.values())
    hp = round(70 + total * 0.18)
    atk = 8 + round(attrs["str"] * 0.13)
    defense = 3 + round(attrs["vit"] * 0.04)
    return Enemy("Demon", hp, atk, defense)


def make_player(attrs: dict):
    # 玩家 maxHp 随总属性温和成长（体现训练 / 血统带来的耐打度）
    max_hp = 100 + sum(attrs.values()) // 20
    return {
        "hp": max_hp,
        "maxHp": max_hp,
        "atk": 10 + attrs["str"] // 4,
        "def": 6 + attrs["vit"] // 6,
        "shield": 0,
    }


def shuffle(x):
    x = x[:]
    random.shuffle(x)
    return x


def draw_cards(deck, discard, hand, n):
    for _ in range(n):
        if not deck:
            deck.extend(shuffle(discard))
            discard.clear()
        if not deck:
            break
        hand.append(deck.pop(0))


def apply_card(card, player, target, deck, discard, hand):
    if card.effect == "damage":
        dmg = card_power(card.power, player.get(card.attr, 0)) + player["atk"]
        dealt = max(1, dmg - target.defense)
        target.hp = max(0, target.hp - dealt)
    elif card.effect == "heal":
        player["hp"] = min(player["maxHp"], player["hp"] + card.power)
    elif card.effect == "shield":
        player["shield"] += card.power
    elif card.effect == "dodge":
        player["shield"] = 999
    elif card.effect == "gene":
        # 简化为：回能体现在外部循环里通过 energy+=1，这里不单独处理
        pass
    elif card.effect == "draw":
        draw_cards(deck, discard, hand, 1)


def build_sim_deck(tier: int):
    """模拟真实进度：低档位玩家只有基础卡组，高档位才兑换出强力卡。"""
    basic = [
        Card("奋力一击", 1, 14, "str", "damage"),
        Card("奋力一击", 1, 14, "str", "damage"),
        Card("凝神戒备", 1, 18, "", "shield"),
        Card("集中精神", 0, 1, "", "gene"),
    ]
    if tier >= 35:  # 中高阶玩家已兑换技能/道具
        basic += [
            Card("爆炸拳", 2, 30, "str", "damage"),
            Card("高爆装置", 2, 38, "int", "damage"),
            Card("内力回春", 1, 22, "", "heal"),
        ]
    return basic


def run_combat(attrs, enemies, deck):
    """返回 'win' 或 'lose'。enemies 为 list[Enemy]（浅拷贝战斗）。"""
    player = make_player(attrs)
    foes = [Enemy(e.name, e.hp, e.atk, e.defense) for e in enemies]
    deck = shuffle([c for c in deck])
    discard = []
    hand = []
    draw_cards(deck, discard, hand, 5)
    energy = 3
    turn = 0
    while True:
        turn += 1
        if turn > 60:
            return "lose"  # 超时判负，防止死循环
        # 玩家回合：贪婪出牌
        while energy > 0 and hand:
            affordable = [c for c in hand if c.cost <= energy]
            if not affordable:
                break
            # 残血优先防御/治疗
            if player["hp"] < player["maxHp"] * 0.35:
                def_cards = [c for c in affordable if c.effect in ("heal", "shield", "dodge")]
                if def_cards:
                    card = def_cards[0]
                else:
                    card = max(affordable, key=lambda c: card_power(c.power, player.get(c.attr, 0)) + player["atk"])
            else:
                card = max(affordable, key=lambda c: card_power(c.power, player.get(c.attr, 0)) + player["atk"])
            energy -= card.cost
            hand.remove(card)
            discard.append(card)
            alive = [f for f in foes if f.hp > 0]
            if alive:
                target = min(alive, key=lambda f: f.hp)
                apply_card(card, player, target, deck, discard, hand)
            if all(f.hp <= 0 for f in foes):
                return "win"
        # 敌方回合
        for f in [x for x in foes if x.hp > 0]:
            raw = f.atk + random.randint(0, 5)
            dealt = max(1, raw - player["def"] // 3)
            if player["shield"] > 0:
                through = max(0, dealt - player["shield"])
                player["shield"] = max(0, player["shield"] - dealt)
                dealt = through
            player["hp"] = max(0, player["hp"] - dealt)
            if player["hp"] <= 0:
                return "lose"
        # 新一轮
        energy = 3
        draw_cards(deck, discard, hand, 2)


def simulate(fights: int, fn) -> float:
    wins = sum(1 for _ in range(fights) if fn() == "win")
    return wins / fights


def attr_check_success(attr: int, difficulty: int) -> bool:
    score = attr * 2 + random.randint(1, 100)
    return score >= difficulty


def scenario_survive(attrs: dict, difficulties, fail_dmg) -> bool:
    hp = STARTING_HP
    for d, fd in zip(difficulties, fail_dmg):
        # 取与难度最接近的属性作为主属性（简化为所有属性平行）
        a = sum(attrs.values()) // len(attrs)
        if not attr_check_success(a, d):
            hp -= fd
        if hp <= 0:
            return False
    return True


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--quick", action="store_true", help="快速预览（减少次数）")
    args = ap.parse_args()
    N = 400 if args.quick else 1200
    ND = 600 if args.quick else 800
    NS = 1000 if args.quick else 2000

    tiers = list(range(12, 98, 6))
    enemies = single_enemies({})

    print("> 模拟副本 Boss 战斗胜率（每档 %d 次）..." % N)
    curves = {name: [] for name in enemies}
    for tier in tiers:
        attrs = {k: tier for k in ["str", "int", "agi", "vit", "spi", "mag"]}
        deck = build_sim_deck(tier)
        for name, e in enemies.items():
            wr = simulate(N, lambda e=e, attrs=attrs, deck=deck: run_combat(attrs, [e], deck))
            curves[name].append(wr)

    print("> 模拟团战（恶魔镜像 x3，每档 %d 次）..." % ND)
    demon_wr = []
    for tier in tiers:
        attrs = {k: tier for k in ["str", "int", "agi", "vit", "spi", "mag"]}
        foes = [demon_mirror(attrs) for _ in range(3)]
        deck = build_sim_deck(tier)
        demon_wr.append(simulate(ND, lambda foes=foes, attrs=attrs, deck=deck: run_combat(attrs, foes, deck)))

    print("> 模拟副本检定链存活率（每档 %d 次）..." % NS)
    # 代表性副本链：5 个遭遇，难度递增，失败扣血
    diffs = [55, 60, 65, 70, 78]
    fdmg = [14, 16, 18, 22, 26]
    survival = []
    for tier in tiers:
        attrs = {k: tier for k in ["str", "int", "agi", "vit", "spi", "mag"]}
        rate = sum(1 for _ in range(NS) if scenario_survive(attrs, diffs, fdmg)) / NS
        survival.append(rate)

    # —— 出图 ——
    try:
        import matplotlib
        matplotlib.use("Agg")
        import matplotlib.pyplot as plt
    except Exception as ex:  # noqa
        print("! 无法导入 matplotlib，仅输出文本结论：", ex, file=sys.stderr)
        dump_text(tiers, curves, demon_wr, survival, enemies)
        return

    fig, axes = plt.subplots(1, 2, figsize=(13, 5))
    ax = axes[0]
    colors = {"Kayako": "#8b1a1a", "Alien": "#2e7d32", "Tyrant": "#6a1b9a"}
    for name, wr in curves.items():
        ax.plot(tiers, wr, marker="o", label=name, color=colors.get(name))
    ax.axhline(0.5, color="#888", ls="--", lw=1)
    ax.set_title("Boss Win-Rate vs Attribute Tier")
    ax.set_xlabel("Six attributes (uniform tier)")
    ax.set_ylabel("Win rate")
    ax.set_ylim(-0.05, 1.05)
    ax.legend()
    ax.grid(alpha=0.3)

    ax2 = axes[1]
    ax2.plot(tiers, survival, marker="s", color="#c62828", label="Scenario chain survive")
    ax2.plot(tiers, demon_wr, marker="^", color="#1565c0", label="Team battle (demon x3) win")
    ax2.axhline(0.5, color="#888", ls="--", lw=1)
    ax2.set_title("Survival / Team-battle Win vs Attribute Tier")
    ax2.set_xlabel("Six attributes (uniform tier)")
    ax2.set_ylabel("Win rate")
    ax2.set_ylim(-0.05, 1.05)
    ax2.legend()
    ax2.grid(alpha=0.3)

    fig.tight_layout()
    out = "tools/balance_report.png"
    fig.savefig(out, dpi=120)
    print("saved:", out)

    # 文本结论
    print("tiers       :", tiers)
    print("demon_x3_wr :", [round(w, 3) for w in demon_wr])
    dump_text(tiers, curves, demon_wr, survival, enemies)


def dump_text(tiers, curves, demon_wr, survival, enemies):
    print("\n===== Balance summary =====")
    for name, wr in curves.items():
        # 找到胜率越过 0.5 的档位
        cross = next((t for t, w in zip(tiers, wr) if w >= 0.5), None)
        note = f"crosses 50% at attr {cross}" if cross else "below 50% all tiers (too hard)"
        print(f"[{name}] end win-rate {wr[-1]*100:.0f}% -- {note}")
    dc = next((t for t, w in zip(tiers, demon_wr) if w >= 0.5), None)
    print(f"[TeamBattle] end win-rate {demon_wr[-1]*100:.0f}% -- {('crosses 50% at attr '+str(dc)) if dc else 'too hard across all tiers'}")
    sc = next((t for t, w in zip(tiers, survival) if w >= 0.5), None)
    print(f"[ScenarioChain] end survival {survival[-1]*100:.0f}% -- {('crosses 50% at attr '+str(sc)) if sc else 'too lethal early'}")


if __name__ == "__main__":
    main()

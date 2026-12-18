# Emberfall Duels

[![make.fun · best-card-game-20261218-0000](https://make.fun/badge/best-card-game-20261218-0000.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![rank](https://make.fun/badge/best-card-game-20261218-0000/GAOBEIYANG/makefun-card-game/rank.svg)](https://make.fun/bounty/best-card-game-20261218-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)
[![reward](https://make.fun/badge/best-card-game-20261218-0000/GAOBEIYANG/makefun-card-game/reward.svg)](https://make.fun/bounty/best-card-game-20261218-0000?utm_source=github&utm_medium=readme&utm_campaign=best-card-game-20261218-0000)

An original card battler that plays offline in a desktop browser. You are the
Ember Adept; across the smouldering table sits the Ashen Warlock. Both heroes
start at 30 life, mana grows by one each turn, and the first hero to 0 life
loses.

## How to play

Open `game/index.html` in a desktop browser — no build step, no network.

- Click a glowing card in your hand to play it (minions land on your board,
  spells resolve at once).
- Click one of your ready minions, then click an enemy minion or the Warlock
  himself to attack. **Guard** minions must be attacked first; **Rush**
  minions can attack the turn they are played.
- Battlecries and spells burn, mend, draw, and rain embers on the enemy board.
- Run out of deck and fatigue starts burning you every draw.
- Keys: `Enter` start / rematch, `E` end turn, `R` restart, `Esc` cancel an
  attack. `?seed=N` shuffles deterministically.

18 distinct cards (Cinder Imp to Magma Titan, Spark Bolt to Supernova), a
greedy AI opponent that plays its biggest cards first, trades small minions,
and respects your Guards. Title screen, full table with both hands, life
totals and mana crystals, and win/loss screens with match stats.

## Entry program

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
to the output directory and writes `dossier.json` with the vendored make.fun
library in `vendor/makefun-game.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

---

Built for [make.fun](https://make.fun/r/pm5fx8q7) — join with my referral link.

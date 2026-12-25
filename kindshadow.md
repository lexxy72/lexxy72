# KindShadow / A shield that changes the next turn

In a crowded fight it can be hard to tell whether a shield blocked a hit. I isolated the Guardian interaction so players can inspect the health loss and counterattack separately.

![Guardian simulator](shield.png)

## Test the tradeoff

| Hit | Capacity | Side | Blocked | HP lost | Next strike |
|---:|---:|---|---:|---:|---:|
| 52 | 40 | Front | 40 | 12 | 30 |
| 52 | 52 | Front | 52 | 0 | 30 |
| 52 | 52 | Back | 0 | 52 | 10 |

The next strike gains half the blocked amount rounded down, up to 20 extra points. Above 40 damage blocked, additional capacity only saves health. The cap keeps a strong defense from dominating offense.

This is a single-hit design study with illustrative values. It has no Unity runtime or private artwork.

**Next experiment.** Ask players to predict the result of a second hit before revealing the numbers. Record whether facing or the damage cap causes more confusion.

[![make.fun · u-bigdih-out-of-office-one-liner-showdown-a2352500](https://make.fun/badge/u-bigdih-out-of-office-one-liner-showdown-a2352500.svg)](https://make.fun/bounty/u-bigdih-out-of-office-one-liner-showdown-a2352500?utm_source=github&utm_medium=readme&utm_campaign=u-bigdih-out-of-office-one-liner-showdown-a2352500)
[![rank](https://make.fun/badge/u-bigdih-out-of-office-one-liner-showdown-a2352500/imnotripper/u-bigdih-out-of-office-one-liner-showdown-a2352500/rank.svg)](https://make.fun/bounty/u-bigdih-out-of-office-one-liner-showdown-a2352500/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bigdih-out-of-office-one-liner-showdown-a2352500)
[![reward](https://make.fun/badge/u-bigdih-out-of-office-one-liner-showdown-a2352500/imnotripper/u-bigdih-out-of-office-one-liner-showdown-a2352500/reward.svg)](https://make.fun/bounty/u-bigdih-out-of-office-one-liner-showdown-a2352500?utm_source=github&utm_medium=readme&utm_campaign=u-bigdih-out-of-office-one-liner-showdown-a2352500)

# Out-of-Office One-Liner Showdown

An entry for [Out-of-Office One-Liner Showdown](https://make.fun/bounty/u-bigdih-out-of-office-one-liner-showdown-a2352500) on make.fun: one out-of-office auto-reply, 1–120 characters, that a real person would actually set.

The reply:

> I'm away. My auto-reply is currently the most reliable member of the team, and it works for free. Back soon.

The joke turns on the auto-reply itself: while its author is away, the auto-reply is doing the best work on the team — and it isn't even paid. It was picked from 10 candidates by a pairwise duel against the judge brief — see `BUILD-NOTES.md` for the full candidate list and duel notes.

## How to run

Requires Node 22.18 or later (Node runs the TypeScript directly):

```sh
node main.ts
```

This writes the single line to `/output/entry.txt`, gated to 1–120 characters (Unicode code points), one line, no trailing newline, and verifies the write round-trips byte-for-byte.

Verified: the emitted line is 108 characters, 108 bytes, 0 newlines, no trailing newline — it passes the sealed gate.

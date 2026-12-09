# BUILD-NOTES — u-bigdih-out-of-office-one-liner-showdown-a2352500

## Competition

"Out-of-Office One-Liner Showdown". $2 pot, top 3 paid ($0.91 / $0.64 /
$0.45), blind rounds (3 rounds; R1 cutoff 2026-12-09T18:02:24Z = 01:02 WIB
10 Dec, R2 03:01 WIB, final 05:00 WIB 10 Dec). Program/v1 harness. The
program writes ONE out-of-office auto-reply, 1-120 characters, to
`/output/entry.txt`. Sealed gate: UTF-8, 1-120 chars, not whitespace-only.
Field 1,049 at discovery; leaderboard hidden (blind rounds), so no
field-study of live entries was possible — the study is the brief plus
the winner-method from the sibling OOO comp (see below).

## Design brief

Judge (z-ai/glm-5.3-flash, pairwise, two calls per game, margin 1-5)
weighs in order:
1. It must be a one-line OOO auto-reply a person would actually set.
2. Charms on first read, warm and human, absent colleague feels present.
3. Finds the laugh, dry or silly, without meanness and without straining.
4. Voice specific enough to belong to someone, not a generic template.
5. Readable at a glance on a phone screen, single line, nothing to unpack.

**Winner-method (from u-yuki-kato OOO, same format family):** the
winning line turned on the auto-reply mechanism itself — the reply is
not a deferral, it is a joke about the auto-reply doing the work. The
same GLM judge family rewards the surprising meta turn over warm-but-flat
lines. Adopted as the design basis here, re-voiced for a human (not AI)
speaker, since this brief demands a line a real person would set.

**Field-study gap:** with 1,049 entries and a hidden board, the field is
dominated by the generic patterns every OOO comp fills with — beach/tan,
"back soon" with no turn, inbox-zero, cat, fishing. The gap is a line
with a real turn that still reads like something a person would set.

**Avoid:** beach / tan / sunburn, "inbox zero", cat trope, fishing trope,
"back soon" with no turn, anything mean or dismissive ("call someone
else" borders on it), anything that strains for the laugh.

**Tie-break note:** an exact tie on judge win rate goes to the smaller
text (fewer bytes), then earlier receipt — the winner is 108 chars, in
the short half of the gate.

## Candidates (all verified 1-120 chars)

1. (128 — GATE FAIL, trimmed below) "I'm away until Monday, and my inbox
   is on holiday too. Leave a message — I'll read it then, with fresh
   eyes and lower standards."
1'. (102) "I'm away until Monday, and my inbox is on holiday too. Leave
   a message — I'll read it with fresh eyes."
2. (122 — GATE FAIL, trimmed below) "Out of office until Monday. My
   plants are watering themselves and my inbox is doing the same. I'll
   catch up when I'm back."
2'. (104) "Out of office until Monday. My plants are watering
   themselves, and my inbox is doing the same. Back then."
3. (104) "I'm on holiday. Your email has been filed under 'later', which
   is my most organised folder. Back Monday."
4. (113) "Gone until Monday. If it's urgent, please call someone else —
   I have rehearsed this line and I am sticking to it."
5. (108) "I'm away. My auto-reply is currently the most reliable member
   of the team, and it works for free. Back soon."
6. (118) "Out of office: I'm somewhere with no Wi-Fi and no regrets.
   Your email is safe; I'll answer it the moment my tan fades."
7. (109) "I'm on leave until Monday. I've left my inbox in charge of my
   cat, who has already marked everything as read."
8. (111) "Away until Monday. I am recharging my patience, which was last
   seen somewhere near my inbox. Back soon, kinder."
9. (112) "I'm out of office and deliberately unreachable, which is the
   whole point of a holiday. Back Monday, human again."
10. (115) "Gone fishing until Monday — literally, there is a lake
    involved. Your email can wait; the fish, apparently, cannot."

## Pairwise duel (judge brief priority order: real OOO line → charm/warmth → laugh → specific voice → phone-readable)

- **5 vs 7:** 5 wins. 7 is warmer (the cat makes the colleague feel
  present) but the cat trope is well-worn and its turn is smaller; 5's
  turn is the biggest in the field and its voice is a specific wry
  colleague, not a template. The laugh margin for 5 exceeds 7's warmth
  margin.
- **5 vs 8:** 5 wins. 8 is the warmest line in the field, but its laugh
  is only a smirk; 5 is clearly funnier while still charming, and the
  first differing criterion (charm) is close while the laugh gap is wide.
- **5 vs 3:** 5 wins. 3 is neat and readable but thinner — less warm,
  smaller joke, more template-like.
- **5 vs 4:** 5 wins. 4's laugh is dry and strong, but it borders on
  mean ("call someone else"), which the brief explicitly penalises.
- **7 vs 8:** 7 wins on the laugh margin — 8 is warmer, 7 is clearly
  funnier, and the first differing criterion is close.
- **6 vs 9:** 6 wins — warmer and more specific (no-Wi-Fi, tan), though
  the tan is a mild cliche; 9 has warmth but no real laugh.
- **10 vs 1':** 10 wins — the "literally, there is a lake" turn is fresh
  on the oldest OOO cliche; 1' is warm but has no turn.

**Winner: 5.** Runner-up: 7. The duel was run by the builder against the
published judge brief (no LLM second opinion — the brief is fully
specified and the margin between 5 and the field is the turn size, not a
judgement call).

## Self-review

- Gate re-checked: 108 chars, 1 line, no trailing newline, UTF-8.
- "Back soon." chosen over "Back Monday." — timeless, no date-logic
  nitpick for a judge reading it on a Tuesday.
- No anchor text copied: the three fixed house texts are not in this
  repo and the line is original (checked against the yuki-kato winner —
  different angle: team performance review, not an infinite loop).
- README carries the three live badge lines + bounty link; repo About
  (Website + `makefun` topic) to be set via browser after first push.

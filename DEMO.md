# Angle Ledger — demo script and storyboard

Target: **2:45**, hard limit 3:00. Public YouTube, English synthetic narration
(approved), burned-in captions, project visibly functioning throughout.
No slide-only or voiceover-only segments: every line plays over the live app.

**Honesty rule for recording:** if the build on screen still uses synthetic
sample data, the narration must say so (line 2 covers it) and the sample pill
must stay visible in frame. Only remove that line after real GRID aggregates
replace `data.mjs` and the labels come off. Never narrate sample numbers as
real scouting claims.

## Script (read verbatim, ~390 words ≈ 2:45 at 145 wpm)

| Time | On screen | Narration |
| --- | --- | --- |
| 0:00–0:12 | Hero, slow scroll to board | "Coaches drown in percentages. Seventy percent of what? Eight rounds, or eighty? Angle Ledger answers one question: which opponent habit is actually real?" |
| 0:12–0:25 | Cursor rests on the synthetic-data pill and hero note | "Full honesty up front: this demo runs on clearly labelled synthetic sample data. The pipeline is built to swap in aggregate GRID results, and nothing here pretends to be real match evidence." |
| 0:25–0:45 | Pick opponent, map, Defense; board re-renders | "Pick an opponent, a map, and a side. The board ranks repeatable early-round Operator setups on an original schematic. No copied game artwork, and every point carries its hard count: rounds with the event, over rounds observed." |
| 0:45–1:10 | Click the top heat point; receipt panel | "Click a point and you get the receipt. Count, denominator, rate, and a ninety-five percent Wilson interval, so a hot streak on eight rounds looks exactly as uncertain as it is. Trend, recent versus earlier, last seen. Nothing hidden." |
| 1:10–1:30 | Zoom receipt score + evidence state | "The predictability score combines concentration, sample size, recency, and stability. It is a ranking aid, not a win probability. Below twelve observed rounds, the board downgrades the claim to thin sample automatically." |
| 1:30–1:50 | Toggle Utility layer; board note changes | "Switch to utility, and the board is explicit: these are cast origins, not landing locations. We only claim what the data can prove." |
| 1:50–2:10 | Anti-strat card in receipt | "Every tendency ends with one anti-strat card: a practical coaching prompt tied to zone and timing. Not a guaranteed counter. A starting point for the next practice block." |
| 2:10–2:30 | Copy coach summary, paste into a text editor; print preview | "One click copies a coach summary, data notice included, and the print view turns the board into a one-page report for the desk." |
| 2:30–2:45 | Methodology section, end on hero | "Transparent scoring, no black box. Scout the habit. See the evidence. That is Angle Ledger." |

## Storyboard / shot list

1. **Cold open (0:00)** — full hero, 1280×720 capture, cursor parked.
   Title card is the page itself; no separate intro slide.
2. **Honesty beat (0:12)** — do not crop the header; sample pill in frame.
3. **Filter beat (0:25)** — change each select once, let board settle ~1s
   between changes so re-renders read clearly.
4. **Receipt beat (0:45)** — click top heat point, then a thin-sample point
   to show the downgrade state change.
5. **Score beat (1:10)** — hover/zoom receipt grid; captions carry numbers.
6. **Utility beat (1:30)** — toggle layer, point cursor at the board note
   "cast origins, not landing locations".
7. **Anti-strat beat (1:50)** — scroll receipt card fully into frame.
8. **Export beat (2:10)** — copy summary, paste visibly; open print preview,
   cancel. Both must actually work on camera.
9. **Close (2:30)** — methodology grid, scroll back to hero, hold 2s.

## Recording checklist

- [ ] Fresh browser profile, 100% zoom, notifications off, bookmarks bar hidden
- [ ] `npm start`, board loads with zero console errors
- [ ] Synthetic narration generated, loudness normalized, captions burned in
- [ ] Every narration claim matches what is on screen at that second
- [ ] Sample-data line kept unless real GRID aggregates are live
- [ ] Export 1080p, check captions legible on a phone-sized preview
- [ ] Upload unlisted first, watch end to end, then set public
- [ ] Duration verified ≤ 3:00 before linking in the submission

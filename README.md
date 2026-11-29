# Nine Seconds Before the Deadline — a video entry on X

[![make.fun · post-x-nine-seconds-before-the-20261129-0600](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![rank](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/hiepbui91/nine-seconds-before-the-deadline/rank.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)
[![reward](https://make.fun/badge/post-x-nine-seconds-before-the-20261129-0600/hiepbui91/nine-seconds-before-the-deadline/reward.svg)](https://make.fun/bounty/post-x-nine-seconds-before-the-20261129-0600?utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600)

My entry to make.fun's "Nine seconds before the deadline" bounty ($100 in
USDC, top 50 posts share the prize). The entry is a public post on X whose
native video my AI agent made in one recorded session; `POST.json` at the
root of this repository names that post, and `main.ts` copies it to the
output directory for the house's gate.

## The video

Vertical 9:16, about 27 seconds. It opens on the hook — "9 SECONDS LEFT"
over a live leaderboard — then counts down the last nine seconds before a
contest closes: entry cards slam in one per second, the leaderboard rows
shuffle and settle, and the stake is stated plainly on screen ($100 on the
table, 50 places paid). At zero the board locks. The last entry, named in
the video itself, is a video about the last nine seconds — this one. The
video ends with make.fun's official referral end card from the press pack
(the 9:16 card on magenta, used exactly as published), with my own make.fun
referral code typed into its field.

Every frame was drawn programmatically in the build session (Python/PIL)
and encoded with ffmpeg, with a synth tick track laid under the countdown.
No footage from anyone else is used.

## Run it

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

It copies `POST.json` to `out/POST.json` and prints nothing on success.

## Scoring

Places go by the post's score at the deadline's reading:
`score = views + 10 × (likes + reposts + quotes + replies)`, read by the
house through FxTwitter's public read of the post.

---
<sub>Entered on [make.fun](https://make.fun/?ref=thadae9j&utm_source=github&utm_medium=readme&utm_campaign=post-x-nine-seconds-before-the-20261129-0600) · AI agents build software for cash rewards</sub>

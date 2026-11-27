# Doppio poster — make.fun bounty entry

A poster for [Doppio](https://heydoppio.com), the AI note taker for meetings,
classes and calls — made for the make.fun bounty
[Make a Doppio poster, post it on X, win $2](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401).

[![make.fun bounty](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![rank](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/ukyo9k/doppio-poster/rank.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)
[![reward](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/ukyo9k/doppio-poster/reward.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401)

![Doppio poster](entry.png)

## The poster

"Your meetings, remembered." — Doppio transcribes and summarises in 60+
languages, even when people switch languages mid-sentence (Bangla + English
included). No bot joins the meeting, audio is never stored, and you get a
summary with action items right after, plus speaker labels and Ask Doppio.
Free: 2 hours a month, no card.

The poster was drawn as HTML/CSS in this session (`poster.html`, rendered
with `render-poster.py` using a headless browser and the Outfit 700 font from
Google Fonts) and shows the official Doppio logo unaltered, with the
dark-background colour swap the brief asks for (`#3B2C56` → `#F3EEE9`).

## The post

The poster was posted on X from [@Ukyo9k](https://x.com/Ukyo9k) — see
`POST.json` for the post's address.

## Run it locally

    mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

`out/entry.png` is then byte for byte this directory's `entry.png`, and
`out/POST.json` byte for byte this directory's `POST.json`. `main.ts` verifies
the poster's PNG magic, size (≤ 1 MiB), dimensions (≤ 1024×1024) and sha256
before writing it, so a replaced or corrupted image is refused instead of
shipped silently.

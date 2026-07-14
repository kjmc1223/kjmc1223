# 🔮 Saju Pals

**Your birthday has a personality. Meet it.**

Saju Pals is a free, playful web app that turns your birthday into a Korean
saju (Four Pillars / 사주) reading — no birth time needed. It reads your
**Day Master** (the element of the day you were born) and matches you with one
of 10 adorable characters, written for a US audience with Co-Star-style wit.

## ✨ Features

- 🎂 **Birthday only** — Year, Month, and Day pillars; the hour pillar is
  intentionally skipped so nobody has to call their mom to ask what time they were born
- 🧸 **10 cute characters** — one per Day Master (Yang/Yin × Wood/Fire/Earth/Metal/Water),
  each with hand-drawn inline SVG art, strengths, flaws, and a witty bio
- 🏛️ Three-pillar chart with hanja, element mix bars, compatibility "squad,"
  and your zodiac-animal sidekick
- 📤 One-tap share (Web Share API, clipboard fallback)
- 🔒 100% client-side — no accounts, no analytics, no data leaves the browser

## 💸 Zero running cost

This is a fully static site: plain HTML/CSS/JS, no build step, no server, no
database, no external APIs, no CDN dependencies. Host it anywhere for free.

### Deploy free with GitHub Pages

1. Push this repository to GitHub
2. Repo **Settings → Pages → Source**: select your branch, root (`/`) folder
3. Done — the app is live at `https://<username>.github.io/<repo>/`

### Run locally

Just open `index.html` in a browser. That's it.

## 🧮 How the math works

- **Day pillar** — Julian Day Number → sexagenary cycle (`(JDN + 49) % 60`),
  verified against known anchors (1949-10-01 = 甲子, 2000-01-01 = 戊午)
- **Year pillar** — the saju year begins at Ipchun (입춘, ~Feb 4), computed with
  the classic solar-term approximation formula (day-accurate for 1900–2099)
- **Month pillar** — solar-term (절기) month boundaries + the "Five Tigers" stem rule

## 🇰🇷 참고 (한국어)

- 완전 무료 운영: 정적 사이트라 서버비/API비 0원, GitHub Pages 무료 배포
- 생년월일만으로 연주·월주·일주 계산 (시주 제외), 일간 기준 캐릭터 10종
- 미국 사용자 대상 영문 카피 (Co-Star / The Pattern 스타일 참고)

---

*For entertainment purposes only — not a substitute for professional advice (or free will).*

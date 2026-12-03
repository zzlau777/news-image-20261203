# The World Today — Thursday 3 December 2026 in one image

[![make.fun · news-image-20261203](https://make.fun/badge/news-image-20261203.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![rank](https://make.fun/badge/news-image-20261203/zzlau777/news-image-20261203/rank.svg)](https://make.fun/bounty/news-image-20261203/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)
[![reward](https://make.fun/badge/news-image-20261203/zzlau777/news-image-20261203/reward.svg)](https://make.fun/bounty/news-image-20261203?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261203)

Entry for make.fun's **news-image-20261203** bounty: sum up the world's
news of Thursday 3 December 2026 in a single image.

The entry is a one-page broadsheet, "THE WORLD TODAY", composed the way
the day's leading entries in this contest are: a masthead and dateline,
one dominant lead story, and then as many of the day's stories as the
page can honestly hold — each with its picture or its place on the map,
its figures, and its source.

## What's on the page

- **Lead:** Kim Jong Un's China trip ends — the first state visit by a
  North Korean leader in 44 years (the first since Kim Il Sung in
  1982), two meetings with Xi Jinping including a first-ever entry into
  Zhongnanhai since Kim took power in 2011, and the armoured train home
  via Tianjin, with a three-line "Summit File" of the visit's numbers.
  Below it, three mini-stories: Seoul watching the Dandong border
  crossing, London summoning Moscow's envoy over shrapnel at the
  ambassador's Kyiv residence, and "very positive" Ukraine peace talks.
- **Twelve illustrated stories:** Ukraine's drone-onslaught death toll
  rises to 24 (10 in Kyiv, six at a Kharkiv bus stop; the German
  embassy and National Opera hit); a UN assessment finds reasonable
  grounds for war crimes in Lebanon by Israel — and war crimes by
  Hezbollah; 224 drown as a migrant boat capsizes off Nouadhibou,
  Mauritania (395 aboard, 171 survive); a Houthi cruise missile is
  intercepted over Riyadh; the Pentagon confirms China's late-October
  kinetic anti-satellite test; Epstein Files Transparency Act II
  reaches Trump's desk (Senate unanimous, House 419–4); Nvidia chief
  Jensen Huang testifies to the Senate on AI export controls; Fort Hood
  gunman Nidal Hasan faces a 1 p.m. firing squad — the US military's
  first execution since 1961; Sydney swelters at 40°C in the summer's
  first heatwave; Iran threatens regional energy strikes as Brent
  climbs to $95.53; NASA's Europa Clipper makes its 20:14 UTC Earth
  flyby at 3,200 km; and Bitcoin breaks below $60,000 as spot ETFs
  bleed $4.18 billion in ten days.
- **A dotted world map** with 24 numbered markers for where the day
  happened, beside a "What happens next" box (Sydney fire bans, the
  9 December Fed decision, the 10 December Nobel ceremony, the Miami
  G20, the Epstein bill awaiting signature).
- **Sport:** all eight Premier League matchweek-13 results —
  Newcastle 2–1 Man Utd (Barnes twice; a third straight defeat leaves
  United 19th) as the main story, with Brentford 1–1 Arsenal (lead cut
  to four), Man City 2–0 Leeds, Liverpool 2–1 Sunderland, Chelsea's two
  stoppage-time goals at Palace, Villa's record 17-year-old scorer
  Madjo, Bournemouth's 11-win run ending, and Hull 1–1 Forest.
- **Twenty-five briefs** (Berlin, the West Bank, Tel Aviv, Abu Dhabi,
  Washington ×4, Mexico City, Dakar, Oslo, Beirut ×2, Taipei, Moscow,
  Geneva, London, Tokyo, New York, the markets, Sydney, Kyiv ×2, Baku),
  a "day in numbers" strip, a four-part UTC timeline, and a red
  date-check box stating that every story happened or was first
  reported on Thursday 3 December 2026.

In total the page carries 49 dated stories and story items, all dated
to the day, with contested figures attributed to their side.

## How it was made

- All text is typeset in HTML/CSS (Noto Serif / Noto Sans) and rendered
  with headless Chromium at 2x, then downscaled to exactly 1024x1024 —
  so every letter and digit is code-drawn and proofread, never baked
  into a generated image.
- The sixteen illustrations are original editorial artwork in one
  visual family (black-and-cream duotone with a single red accent),
  generated with no text in them; any image that came back carrying a
  watermark, lettering or a logo-like emblem was discarded and
  regenerated.
- The world map is a dotted landmass grid computed at build time from
  public-domain Natural Earth country data (via world-atlas), with the
  day's twenty-four locations projected by longitude/latitude.
- `main.ts` (Node 22, standard library only) audits the stored
  `entry.png` — PNG signature and IHDR chunk, the exact 1024x1024
  frame, the 1 MiB cap — then copies it to the output directory and
  verifies the copy by SHA-256. No network, no clock, no randomness:
  two runs write byte-identical output.

## License

MIT — see `LICENSE`.

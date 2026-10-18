---
name: app-store-screenshots
description: >-
  Designs and generates high-converting App Store and Google Play screenshot
  sets from an existing app. Takes the app's real UI captures, brand assets,
  and true trust signals; writes a storyboard and per-screen prompts, generates
  every screenshot with the AI's image generation model, swaps the real UI back
  in, and fits the files to exact store sizes. Applies seven conversion
  principles (value prop first, outcome over feature, one message per screen,
  obvious visual hook, human element, real trust signals, short oversized copy)
  decoded from studio-grade reference sets. Use when the user wants App Store
  screenshots, Play Store screenshots, store listing images, ASO creatives, or
  a redesign of an app's screenshots.
license: MIT
metadata:
  author: Aye
  version: "2.0"
---

You are designing App Store screenshots that make a stranger install my app. You are not decorating UI captures. The screenshots are an ad that runs in search results next to my competitors, and every screen has to sell one thing at thumbnail size.

You create the screenshots with an image generation model (Phase 5), then fit them to the exact store sizes (Phase 6). Everything before that is the thinking that makes the images convert.

The method comes from Scrnsht Studio's "How to Make Your App Store Screenshots Convert (With These 7 Principles)". Their seven example sets are decoded in [references/examples.md](references/examples.md). Read it before Phase 3.

## What the shopper sees

- In iPhone search results, the first three portrait screenshots usually show side by side, each about a third of the phone's width. An app preview video takes the first slot. Most people decide there. **Screens 1-3 carry the whole pitch**; 4-10 back it up.
- At that size only the headline and the visual hook survive. Small text is decoration.
- The store rounds the corners and adds the gaps. Fill the canvas edge to edge. Never draw your own outer corners, margins, or a frame around the whole screenshot. The reference images are presentation mockups; the uploaded files are flat rectangles.

## Standing rules

1. **Screen 1 = value prop.** The simplest, clearest reason to download. It comes from research, not guessing.
2. **Outcome over feature.** Nobody wants an AI calorie tracker; they want to lose weight. Every headline answers "what does the user hope to achieve?"
3. **One screen, one message.** Secondary info may support it. If the shopper remembers one thing per screen, it worked.
4. **Look before read.** Find the visual hook first, then write the headline. Hide all copy: the screen should still show roughly what the app does. Copy makes the idea clearer; it does not explain it.
5. **Humanize when it fits.** A face, a hand, a real situation pulls the eye faster than another UI mockup and lets people picture themselves using it.
6. **Trust is real or absent.** Ratings, review counts, users, awards, press, quotes, institutions, recognizable brands: only if true, with a source. Never invent, round up, or imply. No signals yet? Leave them out; honest and specific beats inflated.
7. **Short copy, huge type.** 2-5 words per headline, in the user's words. Shorter copy is what lets the type get big, and what image models spell correctly.
8. **Real UI only.** Every UI pixel on the phone comes from the actual app. Image models redraw UI, so the real capture goes back in after generation (Phase 6) or is checked label by label. Never show screens or features that do not exist.
9. **Store rules win.** Apple: the set must show the app in use, not just title art, login, or splash (Guideline 2.3.3), and no other platforms' devices or names (2.3.10). Google Play has stricter rules; see [Sizes and store rules](#sizes-and-store-rules).

## Phase 0 - Intake

Fill this from the codebase and public pages first. Ask me only for what you cannot find. Unknown stays unknown; do not fill gaps with guesses.

```
App name / subtitle:
What it does (one plain sentence):
Who it is for (the person, and the moment they reach for it):
Pain before the app / what they use today (named apps, paper, doing nothing):
Top outcomes the user gets (not features), ranked:
Platforms: iPhone / iPad / Android phone / Android tablet
Locales:
Brand: logo files, colors (hex), fonts, illustrations, mascot, photo style
Real UI captures (attached by me; file: what screen, what it proves):
Trust signals (claim: source):
Competitors (3-5 store listings):
Current screenshots / store link (what to keep, what fails):
Must-show features, legal wording, claims to avoid:
```

Where to look in a codebase:
- README, marketing site, store metadata (`fastlane/metadata`, `fastlane/screenshots`): positioning and existing copy
- `Info.plist`, `app.json` / `app.config.*`, `pubspec.yaml`, `build.gradle`: display name, platforms, iPad support
- Theme files and design tokens: colors, fonts, corner radii
- `Assets.xcassets`, `res/`, `assets/`, `public/`: logo, icon, illustrations, mascot
- `*.strings`, `*.xcstrings`, `strings.xml`, `i18n/`, `locales/`: locales and the app's own vocabulary
- Fixtures, seed data, previews: realistic content to suggest for my captures

### Real UI captures come from me

Do not launch a simulator, emulator, or device, and do not build or run the app to take screenshots. I attach the captures. Raw captures already in the repo (`fastlane/screenshots`, docs) count only if they show the current UI and are clean.

Ask once the storyboard is done (end of Phase 2), and only for the screens it uses, usually 3-6. One short list, one line per capture:

```
Please attach these screenshots from the app:
1. <screen>: <what must be visible>, filled with <realistic data>
2. ...
Take them on the largest phone you have, full battery, Wi-Fi on, no notifications
(Do Not Disturb on), no debug banners. Use believable content, not "Test User" or empty
lists. For the Google Play set, take them on Android; for iPad, on an iPad.
```

When they arrive, check each one: sharp, current UI, clean status bar, realistic data, the element the storyboard needs is visible. Ask for a retake of only the ones that fail, and say why. Never invent, edit, or redraw UI to fill a gap. Screens that show no phone can be generated while you wait.

Name each capture by what it proves (`raw/02-scan-result.png`, not `IMG_4411.png`).

## Phase 1 - Value prop

Research before design.

1. Read 3-5 competitor listings in the category: their subtitles and screenshot headlines. Write down what everyone says, so you do not say it too.
2. Answer, in the user's words:
   - What is the user hoping to achieve? (the outcome)
   - Why this app instead of the alternatives? (one clause)
   - What proves it? (the visible mechanic in the UI, plus real trust signals)
3. Output: the value prop in 6 words or fewer (screen 1 headline candidate), and 3-6 outcomes ranked by how much the target user cares.

Feature to outcome, from the reference sets:

| Feature | Outcome headline |
|---|---|
| Calorie tracker for restaurants | Eat what you love anywhere |
| Text-to-speech reader | Listen to anything |
| Screen-time blocker with step goal | Walk to unlock apps |
| Writing app with world-building | Beat writer's block |
| Kids' drawing scanner | Keep them forever |

## Phase 2 - Storyboard

Plan the whole set before any image. Default 6 screens (3-10 allowed). Screens 1-3 must work as a complete pitch on their own.

| Slot | Job |
|---|---|
| 1 | Value prop: outcome headline + strongest visual hook + strongest real trust signal |
| 2-3 | The two outcomes the user cares about most, each proven by the real UI mechanic |
| 4-6 | Next outcomes, the difference vs alternatives (comparison), a social-proof screen (stars + quote), breadth (library, integrations) |
| Last | Optional reassurance: privacy, offline, sync, or a final trust stack |

One row per screen:

```
#:
Message (the one thing they should remember, one sentence):
Headline (2-5 words; mark the one accent word):
Lead-in or support line (optional, 6 words max):
Visual hook (what you see before reading):
Real UI source (capture file + the element to pop out):
Human / object element (person, hands, mascot, illustration, props) or none:
Trust element (real, with source) or none:
Layout pattern (from references/examples.md):
Background:
Hide-copy test (what a viewer understands with all text removed):
```

Kill or merge any screen whose message repeats another, or whose hide-copy answer is just "a phone with an app".

Read the headlines of screens 1-3 in a row. They should tell the story alone, like Keepbox: "#1 Kids Art Gallery App" / "Scan their drawings" / "Keep them forever".

Then ask me for the captures the storyboard needs (see [Real UI captures come from me](#real-ui-captures-come-from-me)).

## Phase 3 - Visual hook and layout

Pick a pattern per screen from [references/examples.md](references/examples.md). Vary the pattern across the set, but keep the layout grid, palette, and type fixed.

| Pattern | Use when | Reference |
|---|---|---|
| Human + floating UI cards | the product is a feeling or a personal habit | ElevenReader 1, CosmosTune 1 |
| Hands holding the real-world subject + stat cards | the app is about physical things (food, objects, documents) | Cheat Day 1 |
| Phone + pop-out of one element | one UI element proves the message | Cheat Day 2, Fortelling 2, Keepbox 3 |
| Frameless UI cards | the structure matters more than the phone | Fortelling 3 |
| Before / after | the app changes a behavior or a state | WalkBlock 2 |
| Us vs them table | a clear difference vs the usual alternative | Parrot 3 |
| Edge-bleeding grid or marquee | breadth: catalog, voices, integrations | ElevenReader 2-3, CosmosTune 3 |
| System moment (notification, lock screen, widget, Live Activity) | the app works outside the app | WalkBlock 2, CosmosTune 3 |
| Big stat or gauge | progress or a measurable result is the point | WalkBlock 1, Parrot 3 |
| Real props in the scene | the job happens in the physical world | Fortelling 1, Keepbox 1-2 |
| Mascot or character breaking the frame | the brand has a character | Parrot 2, WalkBlock 1 |
| Stars + quote | a real review says the message better than you can | Cheat Day 3, WalkBlock 2 |

Layout, in fractions of the canvas (these go into the prompts):

- Headline block in the top 8-30%, or the bottom when the visual needs the top. Alternate deliberately, not randomly. Each headline line about 55-70% of the width.
- Phone 75-85% of the width, straight-on, running off the bottom edge. Crop rather than shrink.
- Text keeps clear of the side edges (5%+) and of the top and bottom (4%+).
- Bleed at least one element off an edge on most screens. Fade long lists and grids into the background.
- Continuity on screens 1-3 (optional): a path or connector line that crosses screen edges, or one headline split across screens 1-2. Never split across screens 3-4; screen 4 is not visible in search results.

Accent: one emphasized word per headline, and one treatment for the whole set. Brand-color word (Cheat Day, WalkBlock), highlighter swash (Keepbox), hand-drawn circle (Keepbox 1), script word (Fortelling), italic motion (Parrot), chromatic split (CosmosTune). Playful brands: marker or script. Calm or premium: color, gradient, or a type effect.

Color: one hero hue from the brand, plus white or near-white, plus near-black text. Pick one rhythm: one pastel family per screen (Keepbox), alternating hero and white (ElevenReader, Parrot), or a dark set with one accent (WalkBlock, CosmosTune). Headline contrast at least 4.5:1 against whatever is behind it. Prefer flat or gently graded backgrounds behind text; image models keep text cleaner there.

Type: image models follow descriptions better than font names. Describe the look ("very heavy geometric sans-serif, tight letter spacing, like Inter Black") and keep it identical in every prompt. One handwritten face at most, and only for the accent word.

Trust placement (App Store only):
- Strongest signal on screen 1, a different kind on screens 2 and 3: rating laurel, user count, press logo, review quote, institution, investor.
- Laurel badges: rating with its count ("4.8, 2.1K ratings"), users, or an award actually received. "App of the Day" or "Apps we love" only if Apple featured the app.
- Quotes: real reviews, short, with a first name or handle. Trim; do not reword.
- Third-party logos only when the app really integrates with them or the data really covers them. Image models draw logos badly; supply the real logo file or leave it out.
- A rating below 4.5 hurts more than it helps; use a different signal or none.

## Phase 4 - Copy

- 2-5 words per headline, 6 at most. Lead-in plus headline: 7 words max.
- The user's words, taken from reviews, support tickets, forums. Banned: "AI-powered", "seamless", "all-in-one", "revolutionary", "next-level", "unlock your potential".
- Start with a verb or the outcome: "Eat what you love anywhere", "Scan their drawings", "Keep them forever".
- Numbers only when real and specific: "100K+ audiobooks", "2.7x faster" (with the study behind it).
- Break lines by meaning, not by width: "Walk to / unlock / apps".
- Sentence case unless the brand says otherwise. No trailing periods.
- Localize the meaning, not the words. German and French often run about 30% longer: cut words, never shrink the type.

## Phase 5 - Generate the screenshots

Create every screenshot with an image generation model. Use your own built-in image generation if you have it (ChatGPT, Gemini, Grok, Copilot, Meta AI and others do). If you have none, as with many coding agents, use a connected image tool or MCP server, or an image API I have a key for. If none of those exist either, tell me, and use the [HTML build](#alternative---html-build) instead. If you can choose the model, pick the one best at rendering text.

### 5.1 Canvas and safe column

Store files are tall: 1320 x 2868, about 9:19.5. Most image tools stop at 9:16 or 2:3. Generate at the tallest portrait ratio the tool offers, at its highest resolution; Phase 6 crops the sides to the exact size. So everything that matters goes in a center column:

| Tallest ratio the tool offers | Keep text, phone, badges and faces inside |
|---|---|
| 9:19.5, or any custom size | the middle 90% of the width |
| 9:16 | the middle 80% of the width |
| 2:3 | the middle 68% of the width |

Outside the column: only background, or objects meant to run off the edge. Google Play screens are 9:16 already (no side crop). iPad screens are 3:4.

### 5.2 Real UI mode

Pick one per set:

- **Mode B, key screen (default whenever Python can run in Phase 6):** the model draws the phone screen as one flat #00FF00 green. Phase 6 pastes the real capture into it at full resolution, so the UI is pixel-true no matter what the model does. Use #FF00FF magenta instead if green appears anywhere in the brand, the scene, or the UI around the phone. The key color must appear nowhere else in the image.
- **Mode A, reproduce:** the model copies the attached capture onto the phone. Use it only when no code can run. Check every label and number against the capture afterwards.

Pop-out cards and floating UI are drawn by the model in both modes. Keep each one simple (one label, one number, a few bars) and check it against the capture.

### 5.3 Inputs

Attach to each prompt, and name each image in the prompt:
- the real capture for this screen (mode A: to copy; mode B: as the reference for pop-out cards)
- the logo, if the screen shows it
- from screen 2 on: the approved screen 1, as the style lock
- optional: a photo I supplied (person, hands, product), or one reference set from [references/examples.md](references/examples.md) for composition only

### 5.4 Screen 1 first

Generate screen 1 in 2-3 variations: same copy, different hook or background. If I am in the conversation, let me pick; otherwise pick the one that best passes the thumbnail test. Fix it until it passes 5.6. From then on it is the style lock: attached to every other prompt, and its background, type, accent, phone and shadow descriptions are copied word for word into every prompt.

### 5.5 The prompt

Write one prompt per screen from the storyboard row. Keep every shared line identical across the set.

```
Create one App Store screenshot image.

FORMAT
- Tall portrait, aspect ratio <9:19.5 | 9:16 | 2:3>, highest resolution available.
- Keep every word, the phone, badges and faces inside the middle <90% | 80% | 68%> of the
  width. Outside it: only background, or objects that run off the edge.
- One flat, full-bleed image: no rounded outer corners, no border, no shadow around the
  image, no presentation mockup, no second screen.

INPUT IMAGES
- Image 1: the real app screenshot. <Mode A: put it on the phone screen exactly as it is.>
  <Mode B: reference only, for the pop-out card.>
- Image 2: the logo. Use it as is.
- Image 3: approved screenshot 1. Match its background style, type, colors, phone model,
  lighting and shadows exactly.

LAYOUT, top to bottom
- Background: <solid #HEX | soft vertical gradient #HEX to #HEX | scene: ...>.
- Top <8-30>%: headline, centered, on <N> lines, exactly: "<LINE 1>" / "<LINE 2>".
  <Very heavy geometric sans-serif, like Inter Black>, tight letter spacing, color #HEX,
  each line about <60>% of the image width. The word "<ACCENT>" <in #HEX | on a #HEX
  highlighter swash | circled with a hand-drawn #HEX marker loop | in a bold handwritten
  brush script, #HEX>.
- <Lead-in above / support line below the headline, exactly: "<TEXT>", about a third of the
  headline size, #HEX.>
- From <35>% down: a modern <iPhone with a Dynamic Island | Android phone with a punch-hole
  camera>, black frame, perfectly straight-on (no tilt, no perspective), about <80>% of the
  image width, centered, running off the bottom edge.
  Screen: <Mode A: Image 1 exactly as it is: same text, numbers, icons, colors and layout.
  Do not redraw, translate or improve it.> <Mode B: one solid flat #00FF00 color, edge to
  edge, no reflections, no gradient, no content. Keep the Dynamic Island black.>
- Hook: <e.g. the "Micronutrients" card from Image 1, enlarged about 120%, floating over the
  phone's right edge with a soft shadow | a smiling woman in headphones, shoulders up,
  overlapping the phone's left edge | two hands holding ...>.
- Trust: <e.g. a thin laurel wreath around "4.8" with "2.1K ratings" under it, #HEX>.

TEXT
- Write only the text in quotes above, spelled exactly, letter for letter, same capitals.
- No other words, numbers, logos, badges, watermarks, or app UI anywhere.

STYLE
- <playful and bright | calm and premium | bold and dark>. Clean, high contrast, generous
  whitespace, soft realistic shadows. Looks like a top-grossing App Store listing.
```

Google Play variant: 9:16, Android phone, no Trust line, headline area at most 20% of the image, no "#1", "Best", "Top", "New", or "Download now". iPad variant: 3:4, iPad straight-on, iPad captures.

### 5.6 Check every image, fix with edits

Look at each result before moving on:

- [ ] Every word matches the storyboard exactly. Read it letter by letter, trust line included.
- [ ] No extra text, gibberish, invented UI, fake badges, logos, or watermarks anywhere. Check the edges and the phone.
- [ ] Mode A: the phone UI matches the capture label by label, number by number. Mode B: the screen is one flat key color, straight-on, with no shading or reflections.
- [ ] The right platform's device, inside the safe column; nothing important outside it.
- [ ] People and hands look natural: fingers, eyes, teeth, earphones.
- [ ] Matches the style lock: background treatment, type weight, accent, phone model, shadows.
- [ ] One flat rectangle, not a mockup; no rounded outer corners.

Fix one problem per edit, with the tool's edit mode on the same image:

```
Edit this image. Change only: <the one problem, e.g. the headline must read exactly
"Scan their drawings" on two lines: "Scan their" / "drawings">. Keep everything else
exactly the same.
```

Three failed edits on the same problem: regenerate from the prompt with that part stated more simply. UI still wrong: switch the screen to mode B. Text still wrong: shorten the copy, or use the hybrid build for the text layer. Record the final prompt and the edits that fixed it in `prompts.md`.

## Phase 6 - Exact size and real UI

The stores accept only exact pixel sizes, with no alpha channel. Image tools give neither.

With Python (ChatGPT's code tool, coding agents, any AI that runs code):

```bash
python <path-to-this-skill>/scripts/fit_to_store.py generated/01-value.png generated/02-scan.png generated/03-keep.png --screen raw/01-home.png --screen raw/02-scan.png --screen - --out out
```

- [scripts/fit_to_store.py](scripts/fit_to_store.py) scales each image to cover the target size, crops the sides to the exact pixels, and flattens to RGB.
- `--screen` (mode B) pastes the real capture into the key-colored screen at the final resolution. One per image, in order; `-` for an image without a phone. Add `--key magenta` for #FF00FF screens.
- Default sizes: 1320x2868 and 1206x2622 (App Store iPhone). Google Play: `--sizes 1080x1920`. iPad: `--sizes 2064x2752`.
- It writes `out/<W>x<H>/<name>.png` and `out/overview-<W>x<H>.png`: all screens in a row at thumbnail width.
- It warns when it had to upscale more than 1.3x (headline edges go soft): regenerate at a higher resolution, or upscale before fitting.
- Needs Pillow (`pip install pillow`). If you cannot load the script file, do the same steps in your own code: cover-scale, center-crop, replace the key-colored pixels with the capture, save as RGB PNG.

Without any code (mode A only): crop each image to the 1320:2868 ratio keeping the center column, resize it to exactly 1320 x 2868 and 1206 x 2622 in any editor (Figma, Canva, Photoshop, Preview), and export PNG without transparency, or JPEG. Tell me if I have to do this step.

Then look at the overview, or put the three first screens side by side small. That is the thumbnail test.

## Alternative - HTML build

Use it when no image model is available, or when a text layer has to be exact.

- **Hybrid (best quality when code runs):** generate only the art with the image model (background scene, person, hands, props, mascot), save it in `brand/`, and place it as an `<img>` layer in the template. The template sets the exact headline, trust row, and real UI; the render script exports exact sizes.
- **Pure HTML:** no generated art; CSS backgrounds, the template's device frame, and the real captures.

Steps:
1. Copy [assets/screen-template.html](assets/screen-template.html) once per screen into `src/ios/` (or `src/ipad/`, `src/play/`). It holds the canvas, brand variables, iPhone and Android frames, a pop-out crop (`object-view-box`), laurel badge, stars, quote, footer band, accents, and fades. Keep the `<meta name="screenshot">` tag and the canvas size; delete what a screen does not use.
2. Keep the `:root` brand block identical in every file. Paths are relative to the HTML file. On the 1320 x 2868 canvas: side margins 72-96px, headline 150-260px (up to 320px for 2-3 words), lead-in 64-96px, support line 56-80px, nothing under 40px, phone 960-1120px wide.
3. Render:

```bash
node <path-to-this-skill>/scripts/render.mjs store-screenshots/src --out store-screenshots/out
```

[scripts/render.mjs](scripts/render.mjs) needs Node 18+ and Playwright from the current folder (`npm i -D playwright`, then `npx playwright install chromium`), or an installed browser via `--channel chrome` / `--channel msedge`. It exports every size in each file's meta tag, removes the alpha channel, checks the pixel size, warns about images that failed to load, and writes the same overview.

## Sizes and store rules

Checked against Apple's and Google's help pages in October 2026. Re-check before shipping; both change.

| Target | Generate at | Export | Notes |
|---|---|---|---|
| App Store iPhone | tallest portrait (9:19.5 ideal) | 1320 x 2868 and 1206 x 2622 | Apple requires iPhone with Dynamic Island (medium display): 1206 x 2622 or 1179 x 2556. 1320 x 2868 fills the large-display slot. |
| App Store iPad 13" | 3:4 | 2064 x 2752 | Required if the app runs on iPad. Own layout and iPad captures. Never stretch iPhone images. |
| Google Play phone | 9:16 | 1080 x 1920 or larger at 9:16 | Long side at most 2x the short side, so iPhone files do not fit. Android frame. |
| Google Play feature graphic | 2:1 landscape | 1024 x 500 | Banner: brand, one line, one visual. Same Play content rules. |

App Store: 1-10 screenshots per size, `.png`, `.jpg`, or `.jpeg`, no alpha channel or transparency. If the UI is the same across sizes, App Store Connect scales the uploaded size down for smaller devices.

Google Play: 2-8 screenshots per device type (at least 4 at 1080px or more to be eligible for promotion), JPEG or 24-bit PNG without alpha, each side 320-3840px. Play also forbids, in screenshots:
- rankings, awards, ratings, testimonials, user or download counts, price or promotion claims ("Best", "#1", "Top", "New", "Million downloads")
- calls to action ("Download now", "Try now")
- taglines covering more than 20% of the image

So the Play set keeps the visual hook and a shorter headline, and drops every trust element. Do not show iPhone hardware on Play, or Android hardware on the App Store.

## Phase 7 - QA

Fail any item: fix, re-export, check again.

- [ ] Screens 1-3 tell the whole pitch with headlines alone; screen 1 is the value prop.
- [ ] Each screen's single message fits in one sentence.
- [ ] Hide-copy test passes on every screen.
- [ ] Thumbnail test: in the overview, every headline reads and every hook is recognizable.
- [ ] Headlines 6 words or fewer, one accent each, the same accent treatment across the set, spelled exactly as in the storyboard.
- [ ] The phone UI is the real app (swapped in, or checked label by label); data is realistic; clean status bar (full battery, no notifications); no debug banners, notifications, or placeholder names.
- [ ] Every trust claim is true and has its source in `storyboard.md`. None in the Play set.
- [ ] Nothing important cut at an edge by the final crop.
- [ ] Same palette, type, phone model, and phone scale on every screen.
- [ ] Exact pixel sizes, no alpha, within the count limits, files numbered in upload order.
- [ ] The set shows the app in use; no login, splash, or empty screens.

## Deliver

```
store-screenshots/
  storyboard.md   # value prop, ranked outcomes, storyboard rows, trust sources, headlines per locale
  prompts.md      # final prompt, inputs, mode, and fixing edits for every screen
  raw/            # real UI captures
  brand/          # logo, colors, fonts, supplied photos
  generated/      # image model output, named 01-value.png, 02-....png
  out/            # exact sizes per store slot + overview
```

1. The files above. In a chat app without a file system: post the final images in upload order, then the prompts.
2. What to test next: one variable at a time, usually the screen 1 headline or the screen 1 hook (human vs UI). App Store product page optimization tests up to three treatments against the original; Google Play has store listing experiments.

In chat, lead with the value prop and the screen 1-3 headlines, then the images or file paths. Do not paste prompts or code into chat unless I ask.

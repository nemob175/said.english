# Project Rules & AI Studio Instructions

Read this file first before making any changes to the **Political & Economic Terminology** course (`دورة المصطلحات السياسية والاقتصادية`) or generating audio files.

---

## 1. CRITICAL: Audio Generation & Quota-Saving Rule

> **NEVER generate one TTS API call per term!**

The old scripts (`scripts/generate_pol_econ_unit2_audio.mjs` through `unit5_audio.mjs`) mistakenly made **2 API calls per term** (6 readings + 6 dialogues = **12 calls per unit**), which quickly exhausts the **Free Tier daily limit of 10 requests/day per TTS model** (`gemini-3.8-flash-tts` and `gemini-3.8-flash-lite-tts`).

### Required Approach for All New Units (Unit 6+) and Regenerations
1. **Generate in 1–2 API calls total per unit — NOT per term:**
   - **Preferred (2 calls/unit):**
     - Call 1 (`gemini-3.8-flash-lite-tts`, voice `Charon`, `en-US`): ONE combined English reading containing all 6 terms verbatim with clear silence markers/pauses between them (e.g., `... ... ...`).
     - Call 2 (`gemini-3.8-flash-tts`, speakers `HostM: Puck`, `HostF: Kore`): ONE combined multi-speaker dialogue covering all 6 terms sequentially (Egyptian Arabic + crisp English pronunciation).
   - **Ultra-saving option (1 call/unit):** Put both the verbatim reading and explanation for all 6 terms inside a single `gemini-3.8-flash-tts` request (only 1 API call for the entire unit).
2. **Slice and time locally using `ffmpeg` / `ffprobe`:**
   - Detect term boundaries using `ffmpeg -af silencedetect` (or proportional weighted timing verified against silence gaps).
   - Insert soft transition chimes (`public/media/quran-podcasts/transition-chime.mp3` / `transition-module.mp3`) and repeat-after-me silence gaps locally with `ffmpeg`.
   - Export ONE combined mono MP3 per unit (`public/media/political-economy/unitN-full.mp3`, `24kHz`, `64kbps`, mono).
3. **Never waste quota on retries when a 429 is a daily limit:**
   - If the error message says `requests per day on Free Tier` or `Retry in Xh`, **STOP immediately** — do not retry in a loop.
   - Report the exact model and reset time clearly to the user.
4. **Always cache intermediate WAV files** so partial progress is never lost, and never duplicate requests for clips that already succeeded.
5. **Never expose `GEMINI_API_KEY` in client code** — all `@google/genai` calls stay in server routes or CLI scripts (`scripts/`).

---

## 2. Course Structure & UX Rules

- **Course Overview (`/courses/political-economy`):**
  - Must display **unit cards ONLY**.
  - Each unit's index, audio player, verbatim sheet text, explanations, derivatives, press templates, and quiz live **inside the unit detail view**.
- **Panoramic 3D Viewer:**
  - Enabled **ONLY for Unit 1** (`supportsPanorama: true`).
  - **Deferred for Units 2, 3, 4, 5, and future units** (`supportsPanorama: false`) unless the user explicitly asks to enable it.
- **Verbatim Adherence to Source Glossary Sheets:**
  - Always read the photographed source sheet directly with `view_file` before writing any unit.
  - Commit **verbatim** to the sheet's exact English term, English definition, and Arabic label as the **primary/opening text** in both the audio reading and the term cards, then continue with Egyptian Arabic / simple English explanations, key phrases, derivatives, connected speech, press tips, and repeat practice.
- **Do NOT generate images** unless the user explicitly requests image generation.
- **Do NOT restyle unrelated pages** or modify Unit 1.
- **Reply language:** Respond concisely in plain Arabic.

---

## 3. Source Glossary Sheet Paths

- **Page 1 (Terms 6–17):** `/public/assets/aistudio/IMG_____________________2_51f1678c.jpg`
- **Page 2 (Terms 18–35):** `/public/assets/aistudio/IMG20261225140137_7f265159.jpg`

---

## 4. Current Course Status (5 Units / 29 Terms)

| Unit | Terms | Source | Audio File | Panorama | Status |
| --- | --- | --- | --- | --- | --- |
| Unit 1 (`unit1`) | 1–5 | Original set | `unit1-full.mp3` | Enabled (`true`) | Complete |
| Unit 2 (`unit2`) | 6–11 | Page 1 | `unit2-full.mp3` | Deferred (`false`) | Complete |
| Unit 3 (`unit3`) | 12–17 | Page 1 | `unit3-full.mp3` | Deferred (`false`) | Complete |
| Unit 4 (`unit4`) | 18–23 | Page 2 | `unit4-full.mp3` | Deferred (`false`) | Complete |
| Unit 5 (`unit5`) | 24–29 | Page 2 | `unit5-full.mp3` | Deferred (`false`) | **Partial** — missing dialogue for term 29 (`transparency`) only |

### Pending Task on Unit 5
- Terms 24–28 (`fiscal-deficit`, `remittances`, `aid-conditionality`, `public-private-partnership`, `procurement`) have complete reading + dialogue audio.
- Term 29 (`transparency`) currently has its **English verbatim reading only** inside `public/media/political-economy/unit5-full.mp3` (`514.13s`, `3.92 MB`). Its dialogue hit the Free Tier daily limit (10 req/day on both `gemini-3.8-flash-tts` and `gemini-3.8-flash-lite-tts`).
- Once quota resets (or billing is upgraded in **Settings > Secrets**), generate **only** the missing `transparency` dialogue (1 API call), splice it into `unit5-full.mp3`, update `src/data/politicalEconomyUnit5Timings.json`, and re-sync `pe5-ls-6` in `src/data/quizzesData.ts`.

### Remaining Terms on Page 2 for Unit 6 (Terms 30–35)
1. **30.** `Anti-corruption safeguards`
2. **31.** `Borders & security arrangements`
3. **32.** `Ceasefire monitoring mission`
4. **33.** `Technocratic government`
5. **34.** `Infrastructure rehabilitation`
6. **35.** `Early recovery`

---

## 5. Technical Checklist When Adding a New Unit (`unitN`)

1. Transcribe the 6 terms **verbatim** from the source image.
2. Create `scripts/generate_pol_econ_unitN_audio.mjs` using **1–2 TTS API calls total** (see Section 1) and output:
   - `public/media/political-economy/unitN-full.mp3`
   - `src/data/politicalEconomyUnitNTimings.json`
3. Create `src/data/politicalEconomyUnitNData.ts` importing `./politicalEconomyUnitNTimings.json`.
4. Update `src/lib/router.ts`: add `'unitN'` and all 6 term slugs to `VALID_POL_ECON_TERMS`, plus `unitN` document title.
5. Update `src/App.tsx`: update course card unit/term counts and ranges, and add `'unitN'` to `isUnit`.
6. Update `src/components/PoliticalEconomyCourseView.tsx`: import unit data, add `'unitN'` to `PolEconUnitId`, `POL_ECON_UNITS` (`supportsPanorama: false`), `UNITN_TERM_IDS`, `resolveUnitFromSlug`, `isTermSlug`, overview counts/grid, and upcoming unit note.
7. Update `src/data/quizzesData.ts` using the **exact `QuestionBank` schema**:
   - Keys MUST be `{ tf, mc, match, listen }` (NOT `mcq` or `order`).
   - Question `type` values MUST be `'true-false'`, `'multiple-choice'`, `'matching'`, `'listening'`.
   - Sync `clipStart` / `clipEnd` for `peN-ls-1`..`peN-ls-6` from `politicalEconomyUnitNTimings.json`.
8. Verify with `compile_applet` and `lint_applet` (`tsc --noEmit`) together before replying.

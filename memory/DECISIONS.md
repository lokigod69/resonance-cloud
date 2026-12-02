# Decisions
Newest first. Never delete a decision — mark it `⚠️ superseded → [[#the newer one]]` instead.
Wrong turns are part of the memory.

## 2026-11-07 — Codex handles reviews

The owner ended Claude/Fable reviews during Cebuano B1 authoring. Use separate Codex writers and reviewers for curriculum, including final checks on the corrected lesson files. Existing approved outlines and completed historical review records can still be used.

## 2026-11-07 — Use Lingwave: Language Practice in App Store Connect

Apple reported that Lingwave was already in use. The owner delegated the listing-name choice. Use **Lingwave: Language Practice** for the existing app record and **Lingwave** for the installed app. Add each internal-only release explicitly to **Lingwave Owner** so the owner receives the intended build.

## 2026-11-07 — Preserve the challenge in Korean B2 personal study

The early pattern card precedes the build, challenge and final steer. Model the first learner response there and reserve later turns for their reveal. In the offline reader, identify the second participant in P6 relays and any change of speaker in P7 groups. Show the fresh situation and optional self-check after the conversation. Keep the lesson-level human and recording approvals separate from automated checks and independent editorial reads.

## 2026-11-06 — Expose Korean for testing; resume guided text separately from audio

The owner wants to test Korean directly. Include it in onboarding, Today, Library, generation and Speak pickers; preserve separate mode-specific input capabilities. Its 100 A1 and 100 A2 lessons and twelve explanation editions already exist. Resume B1/B2 text authoring and review only. Count a repaired path once. Keep intermediate drafts offline until their own acceptance and integration work is complete. The October stop remains in force for curriculum audio; no replacement TTS provider was selected.

## 2026-09-26 — Speak runs on Groq openai/gpt-oss-120b; storage deletion only inside the owner's own folder
**Status:** active; agent decisions under the owner's standing authorization (push after checks), each independently reviewed.
**Decision:** Groq shut down `llama-3.3-70b-versatile` on 2026-08-16; Speak's tutor and corrections use Groq's named replacement `openai/gpt-oss-120b` with `reasoning_effort: low` (cheaper; replies verified with real calls). Worker retries fall back to `openai/gpt-4.1-mini` after `x-ai/grok-4.1-fast` left OpenRouter. Any automated file deletion (account deletion, storage-cleanup sweep) may only remove objects under the owning user's folder, never a path merely named in a word's URL; the landing showcase decks and `guided-today/` are protected; the sweep stays in preview until the owner OKs the counts.
**Why:** a URL column can hold any https URL, so URL-derived deletion is a cross-user attack; and provider models retire silently — check provider catalogs when touching model ids (`openrouter.ai/api/v1/models`, Groq `/v1/models`).

## 2026-09-25 — Agents push after checks; one shared rules file; one implementer at a time
**Status:** active; owner decisions during the agent-hygiene workstream (project audit 2026-09-25).
**Decision:** Agents commit and push their task's files to `main` once checks pass, unless the owner says to hold. Migrations, any production data write or deletion, and paid runs beyond an approved budget still need explicit OK in the current conversation. `orchestrator/AGENTS.md` is the single rules file for Claude and Codex; the root `CLAUDE.md` imports it. One agent implements in the checkout at a time, with an `In flight:` claim line on `protocol/BOARD.md`. The workspace root is versioned in a local-only git repository. Codex worktree/branch/PR workflow skills do not apply (project rule only, no global Codex change). Safety additions for the Speak content boundary and card image rules were deferred ("neither for now").
**Supersedes:** the owner-only commit/push call in the July protocol. The standing decisions "Russian tier expansion" and "pause video generation, preserve decks" were dropped from PROTOCOL as settled: Russian A1+A2 ship, the video lane stays off (`VIDEO_LANE_ENABLED = false`), and data writes are approval-gated anyway. Plan: `investigations/project-audit-2026-09-25/IMPLEMENTATION_PLAN.md`.

## 2026-09-07 — Owner-selected café reference and native-script guided recall
**Status:** active; owner explicitly selected the reference, delegated implementation and authorized native input after visual repair.
**Decision:** Use one dark plane with separate proportional glass word pieces, clean gem progress and an L-to-wave success mark. Real HTML owns all text and actions. Keep a stable reading column, wrap long text, preserve independent versus assisted outcomes, and judge actual screenshots against the selected reference. Use nine small transparent assets with reduced-motion and missing-art fallbacks; preserve all waves and lesson identities.
**Input policy:** Use the device's native target keyboard with quiet guidance and contextual Script Lab access. Suppress grading during composition, including WebKit229/default-form and trophy-blur paths. Add NFC equivalence only; authored accepted variants remain authoritative, with no transliteration/typo/whitespace expansion and no Study Type rollout change.
**Supersedes:** The previous visual implementation and the deferral of guided native-script input. Twelve-base editions/catalog decisions remain active; native editorial review, videos and physical iPhone validation remain deferred. See [[notes/today-visual-input-round3-2026-09-07]].

## 2026-09-07 — Twelve base editions, restrained Ribbon current art, additive catalog repair
**Visual/input status:** ⚠️ superseded → [[#2026-09-07 — Owner-selected café reference and native-script guided recall]]. Base editions and catalog repair remain active.
**Status:** active; owner delegated selection, generation, implementation and scoped release.
**Decision:** Support the twelve current language identities as interface and explanation bases without changing target beta rollout. Publish static, validated guided editions; never translate a lesson during study. Preserve authored target phrases, recordings and per-card meaning provenance. Select B Ribbon current with A spacing; six small transparent WebPs add feedback and progress character while real text and reduced-motion controls remain usable without images. Keep waves unchanged. Repair the missing Guided baseline only through proven history equivalence and additive catalog SQL; never reset production decks.
**Quality boundary:** Machine-authored editions receive structural, protected-example, integration and sampled semantic checks, not a claim of native proofreading. The first deficient batch was quarantined. Videos, native-script typing and native editorial review are deferred by owner. Full Supabase scratch replay is separate from a live reset.
**Supersedes:** The earlier Today decision's French explanation fallback is replaced by complete French editions. Other practice, completion and phrase-retention rules remain active. See [[notes/base-languages-brand-2026-09-07]].

## 2026-09-07 — Guided Today favors explicit practice, truthful completion and phrase retention
**Status:** active; owner delegated product/design judgment and scoped release.
**Decision:** Refine the existing Cosmos course, keep waves unchanged. Direct lesson opening, local resume, visible correction and explicit assisted/no-microphone outcomes take priority over extra ceremony. Keep one useful core phrase to a stable account deck with its registered recording; never imply automatic import or a speech pass. Device-local guided progress remains explicit. Unsupported explanation languages use the authored edition consistently, with disclosure; French UI does not imply a French lesson corpus. Six exact existing trophy repetitions are retained pending coordinated editorial/audio review; validators must inspect the full corpus. Relevant cultural scenes merit a small verified video/caption pilot with delayed recall, not wholesale paid regeneration or arbitrary distracting details. See [[notes/today-guided-2026-09-07]].

## 2026-09-07 — Speak/Lens refinements retain providers and teaching levels; verify real layout and separate live gates
**Status:** active — owner-authorized release after scoped verification; details in notes/speak-lens.md.
**Decision:** Keep the explicit Grok Live and async Groq → Mistral/Gemini models, existing eight-language beta, and approved visual direction. Compact shared prompts without weakening level-specific base/target mix or provider audio rules. Bound provider/body waits and optional telemetry, keep recent audio/correction payloads bounded, and preserve authoritative conversation state across reconnects. Use real Cosmos/layout/assets in browser fixtures; simulated camera/audio tests do not certify physical iPhone or live model quality. No paid batches, database migrations or billing-policy redesign in this pass.
**Why:** Conflicting greeting/scenario instructions and stale async state caused more concrete problems than the number of prompt files. Model changes would need measured quality, latency and cost evidence. Root and independent reviews found real keyboard, modal, camera and language-switch failures; the final tests cover their behavior.
**Deferred:** Stable Lens deck identity and per-row mixed-save receipts need an RPC/migration review. Live minting still spends a new 10-minute block before a possible socket failure; disclose it on reconnect until a reservation/refund design is agreed. Supabase gates/refunds are not all inside a hard handler deadline.
**Historical clarification:** Lens is already in the six-tab navigation introduced by a1068fc9 (2026-07-11), superseding the July 6 home-tile-only placement. July 28 plan allowances supersede the early 30/day proposal. Do not revert current navigation from the older note.

## 2026-09-04 — Hero order lesson → recall → stream → speak; pt/it/pl recordings switched on; a paused stream freezes drift, never the ride
**Status:** active — LOG 2026-09-04, uncommitted
**Decision:** (1) When nothing is owed (no lesson, nothing due) and a word is on the water, the hero card recommends catching it ("New words are drifting in · Catch the nearest"); Speak follows. `stream` may upgrade an already committed speak/discover hero because the library lands asynchronously and all three are "nothing owed" heroes. (2) Portuguese, Italian and Polish thematic recordings (present in `static_tts_playback` since the batch, never wired) now play everywhere the voice-profile table is consulted — the Word Stream, Library imports, Surf. Russian/Japanese have no recordings and keep the browser voice. (3) Pausing the stream (sheet open) freezes stream time only; the rAF keeps sampling the wave clock so words behind the sheet ride the swell — "never fight the wave" applies to the stream too. (4) Kept words store an absolute thumbnail URL (the iOS bundle strips /curriculum). (5) No UTC-midnight timer in the stream: rollover is detected on wake-up, the same rule as the visit (§4).
**Why:** The owner asked for the stream card and did not want it hidden behind Speak; the recordings were a sunk cost sitting unused while the sheet promised "hear it"; a frozen label on a moving sea is the one thing the wave rule forbids; bare paths already bite Library imports on device.
**Rejected:** A focus trap on the sheets (parity with the sibling; Escape + initial focus shipped instead); reordering `compute_word_states` so stream words come first (core SRS RPC — owner call, plan §6).

## 2026-09-03 — The home sea carries NEW words (Word Stream); due recall lives in the card + sheet queue; the daily number is a goal, not a gate
**Status:** active — LOG 2026-09-03 (night), uncommitted; spec `docs/Product/FABLE_WORD_STREAM_PLAN.md`
**Decision:** (1) Whenever the active language has thematic-library vocabulary the learner does not hold, the First Light sea renders the Word Stream instead of due/rest buoys; recall keeps its hero-card priority and runs its chained sheet queue over the due pool without buoys. (2) Kept words go into ONE per-language stream deck (`decks.source_kind='stream'`, `deck_type='card_text'`, created by the `submit_word_stream_save` RPC with per-word `word_slug` dedupe and thematic provenance under `metadata.curriculum`) so they enter the SRS as `new` words under the existing daily cap — today's catch is tomorrow's recall. (3) `profiles.new_words_per_day` is displayed as the daily catch goal; reaching it changes the marker's colour and copy but never blocks a keep — the SRS cap already meters new-word study. (4) The pool order is seeded per (user, language, UTC day); the cursor persisted is the renderer's ring index, and passed words are skipped live rather than removed from the order, so a reload within the day resumes where it left off. (5) Anything that only needs a thematic-library language CODE imports `data/staticCategoryLanguages.ts`, never `data/categories.ts`, and that module is pinned to its own chunk in vite.config.ts.
**Why:** The owner's "missing link": the home showed words he already knew and gave no reason to open the app; the wave metaphor wants things to arrive. Replacing retrieval with discovery on the first screen is a real trade (retrieval is what teaches), so retrieval stays one tap away in the card and the catch feeds it. A hard daily gate would fight the SRS cap that already exists and would turn curiosity into a quota. The chunk rule exists because the home was silently paying 199 kB gzip for a 12-entry table — rolldown folds a light module back into the heavy chunk unless told not to.
**Rejected:** Mixing due buoys and stream words on one mobile sea (five slots; both would be unreadable); a hard stop at the daily number; using `append_imageless_cards` to avoid a migration (no dedupe, no tts/metadata passthrough, origin whitelist); pearls granting +1 credit in v1 (touches the owner-locked credit economy — documented as a safe RPC shape for later).

## 2026-08-28 — Vendor snapshot dir carries a build-compat package.json; api/-touching deploys get an endpoint smoke probe
**Status:** active — LOG 2026-08-28, commit `f235f39b`
**Decision:** (1) `src/vendor/analyticsos/package.json` (`{"type":"commonjs"}`) is a **permanent build-compat boundary marker**, not snapshot content — any Analytics OS regeneration must preserve or re-create it (contract note in NOTES_FOR_ANALYTICS_OS.md). Without it, api/ (CommonJS) requiring the vendor under frontend's `"type":"module"` root crashes every importing function at cold start (ERR_REQUIRE_ESM). (2) **Verification rule:** after any deploy touching api/ or its imports, smoke-probe each touched endpoint unauthenticated on the deployment and expect its handler response (401/400/405) — a 500 means a module-load crash the tsc/eslint/build gates structurally cannot catch. Preview deploys for this run as `vercel deploy --archive=tgz` from `orchestrator/` (project root is `frontend`; plain deploy dies at the 15k-file cap).
**Why:** The 08-03 analytics commit took down Lens, Speak, Live, checkout, Stripe webhooks, delete-account, and the deletion-sweep cron for 25 days; every local gate was green the whole time. The failure existed only in Vercel's per-file Node compilation, so only a runtime probe can see this class.
**Rejected:** Flipping `api/package.json` to `"type":"module"` (would change the module format of all 16 functions to fix one import — untestable blast radius); hand-copying the needed vendor functions into api/_shared (forbidden divergence from the portfolio snapshot); dynamic `import()` in analytics.ts (TS lowers it to require() under CommonJS — same crash).

## 2026-07-29 — One predicate decides Stripe access, and admin stays on laqy69@gmail.com
**Status:** active — LOG 2026-07-29, commit `e7f606e3`
**Decision:** (1) **`isBillingAllowedForCheckout` in `api/_shared/billingAccess.ts` is the single answer to "may this user reach Stripe"** — env switches (`STRIPE_BILLING_ENABLED` / `STRIPE_BILLING_SANDBOX_ENABLED`) → `app_metadata.{is_test_user,stripe_tester}` → an `admin_roles` probe. `/api/entitlements` derives `billing_available` from it instead of `profiles.role`, so the /plans Subscribe buttons can never promise what the checkout endpoint would refuse. Accepted consequence: a `profiles.role='admin'` user with no `admin_roles` row loses the button — their checkout would have 403'd anyway, so a dead button is removed, not access. (2) **Admin stays on `laqy69@gmail.com`**; Robert's daily account `cryptobonobo@proton.me` remains a normal learner, which is also the realistic non-admin test surface. (3) **Admin grants are RPC-only, by design** — `phase1f_protect_admin_roles` rejects manual `admin_roles` writes (including the ones cascaded by a `profiles.role` update trigger), and `admin_set_user_role` requires an already-authenticated admin caller, so the Supabase SQL editor cannot mint admins. Do not work around it.
**Why:** Robert reported /plans showing no Subscribe buttons on the deployed build. The buttons were correctly hidden — he was signed in as cryptobonobo — but the investigation found three different notions of billing eligibility across entitlements, checkout, and the frontend `billingFlags` helper, meaning a beta tester flagged the intended way (app_metadata) could never see a button that checkout would have honoured. The mismatch was latent because every account tested so far was an admin in both tables.
**Rejected:** Flipping `STRIPE_BILLING_SANDBOX_ENABLED=true` in Vercel to make the buttons appear for everyone (would expose sandbox checkout to any signed-in beta user and needs remembering to switch off); bypassing the admin-roles trigger with `set_config('app.allow_admin_role_update')` from the SQL editor (defeats an intentional audited-command control for a problem that logging into the right account solves).

## 2026-07-28 — PRICES LOCKED (Robert): Standard $7.99/mo · $2.99/wk, Premium $14.99/mo · $4.99/wk; implementation GO
**Status:** active — supersedes the proposal's $5.99/$1.99 Standard
**Decision:** Standard = **$7.99/month or $2.99/week** (raised from the proposal because Stripe's ~$0.30 + ~3% fixed fee plus taxes guts a $1.99 weekly charge); Premium = **$14.99/month or $4.99/week** (as proposed). Grants as proposed: Standard 100 credits/mo + 60 async Speak min + 100 Lens; Premium 300 credits (songs enabled) + 240 async min + 60 Grok Live min (post-logging) + 300 Lens; Free 10 signup credits + 1 trial Speak min + 3 Lens scans; weekly grants = ¼ monthly; no rollover. Music cost anchor is $0.054 (Robert always buys with top-up bonus). Robert's GO: implement ledger, minute metering, Live logging, Stripe — everything.
**Why:** Fixed payment fees dominate at low weekly prices; $2.99/wk keeps the casual tier viable. Cost math otherwise per the 2026-07-27 research (LOG entry).
**Rejected:** $1.99/wk (fee-eaten), $5.99/mo (same logic, and the owner wants headroom without touching Premium).

## 2026-07-27 — Pricing directives (Robert, voice feedback on the Codex tier proposal): 3x-cost pricing, weekly tier, no rollover
**Status:** active — the pricing conversation's frame; concrete prices pend the cost research (same session)
**Decision:** (1) **Pricing method:** measure real provider cost per feature (±20% precision is enough), price the subscription at roughly **3x cost**, rounded up to a friendly number. Growth beats margin — never lose money per user, but don't optimize for profit at beta. (2) **Tier structure:** two paid tiers — a cheaper low-credit tier for casual (5-min/day) learners and a higher-credit tier — **plus a weekly subscription option**. (3) **No rollover:** subscription credit/minute grants expire at renewal (purchased top-ups keep Codex's non-expiring rule). (4) **Robert's cost anchors:** Suno music via kie.ai = 12 credits ≈ **$0.054/call** (one call returns 2 songs); premium image (GPT-image-2 via kie.ai) ≈ **$0.03**; turbo image (seedream-class) ≈ **$0.002**; Whisper transcription negligible; misc LLM prompt calls minor. Speak is the open cost: **xAI Grok is the expensive path** — needs per-minute research before its allowance is set; cheaper voice models can carry a larger minute budget on top. (5) **Lens is near-free** (Gemini 2.5 Flash): generous allowance (~100/month), text-card import/creation effectively unmetered. (6) **Simplify generation UX for standard users** — standard card / premium card / music / Speak; the creative/mnemonic/infographic image options remain as power-user extras, not the default flow. (7) Long-term cost lever noted: self-host an open-source image model on rented GPU once volume justifies it.
**Why:** Robert's read of the Codex proposal (investigations/CODEX_TIER_DESIGN_2026_07_27.md): its structure (credits = creation wallet, allowances for Speak/Lens, quotas as rails) is accepted; its TBD prices should be resolved by the simple 3x-cost rule rather than a margin-modeling exercise, because the beta's goal is usage, not revenue.
**Rejected:** Precise gross-margin modeling before beta (over-engineering at this scale); making every action one fungible coin (Codex's argument accepted); rollover of subscription grants.

## 2026-07-27 — Beta product decisions (Robert, one session): 8 languages, one canonical target language, classic skin retired, signup credits
**Status:** active — LOG 2026-07-27; implementation same session (uncommitted)
**Decision:** (1) The invite-only beta offers exactly 8 target languages — en/de/es/fr/it/pt/**Bisaya**/id (`BETA_TARGET_LANGUAGES` in lib/languages.ts is the single swap point; pickers filter, registries/resolvers never trim). ko/ru/ja/pl and the four shells wait. (2) **One canonical target language per user**: onboarding asks it, `profiles.target_language` stores it (migration 20260727090000), `LanguageProvider.setActiveLanguage` fans every choice out to the guided + Library stores (`lib/targetLanguage.ts`, which also owns the only Bisaya↔Cebuano bridge). Today/Library pickers are full language switches, not local overrides. (3) **Classic skin is retired** (`CLASSIC_SKIN_RETIRED` flag pins glassy; stored choices preserved; deletion is a later deliberate batch). (4) **Signup grants 10 credits** (handle_new_user; invite codes become top-ups, not the entry ticket) and the invite step left onboarding — redemption lives in the global dialog. (5) SRS recall is the measured loop; guided Today is progression. (6) Typed recall is a mode among modes → hidden for non-Latin scripts (`isLatinScriptLanguage`); per-script input is post-beta. (7) Subscription/tier design (Speak minutes, Live caps, songs-as-premium, credits-vs-quotas unification) is the NEXT session's dedicated conversation — Codex draft in `investigations/CODEX_TIER_DESIGN_2026_07_27.md`.
**Why:** Prod queries settled the facts: `base_language` default 'English' is live (onboarding was dead code — the newest account has it plus 0 credits), `enforcement_enabled` is **true** (rate limits ON, downgrading the audit's worst money finding), and the 2026-07-26 audit showed the confusion is wiring, not feature count. Robert's directive: simplify to one comprehensible flow, free things stay free, launch soon, add premium back later.
**Rejected:** 5-language beta (German-family testers need en; Robert wants 8 and the guided material covers it); building non-Latin input before TestFlight (gate instead); enforcing invite-only in product code (TestFlight is the gate; web signup stays open for now — flagged as an open question).

## 2026-07-16 — CSS convention: -webkit-backdrop-filter FIRST, standard backdrop-filter LAST in every pair
**Status:** active — LOG 2026-07-16, commit `e7b2c98e`
**Decision:** Every paired blur declaration in source CSS writes the `-webkit-` prefixed property first and the standard property last. Never reintroduce standard-first order.
**Why:** The production CSS minifier dedupes the alias pair keeping only the LAST declaration, and current desktop Chrome no longer implements `-webkit-backdrop-filter` — standard-first order shipped webkit-only blur and killed frosted glass app-wide in production while dev (unminified) looked fine. Webkit-first order makes the minifier keep BOTH properties (verified in dist: 59+59).
**Rejected:** `!important` on the declarations (Codex's proposal — nothing actually fights the cascade; it was a minifier/browser-support issue) and dropping the webkit twin entirely (old iOS Safari still reads it).

## 2026-07-16 — Library (/categories) follows the app-wide active language
**Status:** active — LOG 2026-07-16, commit `e7b2c98e`
**Decision:** `readStaticLibraryTargetLanguage` precedence is route query → app-wide active language (skipped when it has no static pack) → stored Library key (last resort). The Library's in-page selector is a session-only override and does not fight global state.
**Why:** The stored-key-first order let an old Library pick (German) permanently shadow the learner's current study language (Korean) on every nav entry; owner-reported. Active language changes must be reflected everywhere without ceremony.
**Rejected:** Making the in-page selector write the global active language (would make Library browsing mutate app-wide study state, e.g. for Tier-0 languages with no packs).

## 2026-07-16 — Russian A2 voice-gender plan (inverted Polish §5.3: the plan dictates the future TTS roster)
**Status:** active — tmp\A2_RUSSIAN_VOICE_GENDER_PLAN.md, LOG 2026-07-16
**Decision:** Russian A2 narrator gender is pinned per path BEFORE authoring: odd paths FEMALE, even paths MALE (P3/P9 female past -ла, P10 male Я приехал callback — mirrors the Polish anchors). Canonical learner text agrees with the path gender; a `genderForms {voiced, other}` scaffold declaration generates swapped-gender accepted answers; recall/speakRequired/trophies never gendered; бы banned outright. The eventual ElevenLabs roster must supply ≥2 female + ≥2 male Russian voices mapped odd-F/even-M; Russian A1 (gender-free) rotates unconstrained.
**Why:** Russian past tense and short adjectives agree with the speaker; with no TTS roster existing yet, fixing gender content-first keeps authoring unblocked and turns the owner's later voice purchase into a constrained pick instead of a content rewrite. Russian futures carry no gender, so unlike Polish no future-tense workaround is needed.
**Rejected:** Waiting for the owner's voice picks before authoring (blocks the frontier on a paid decision), and gender-neutral-only A2 content (impossible: past tense is the A2 curriculum).

## 2026-07-13 - Imported-deck thematic audio is a read-only session fallback
**Status:** active - LOG 2026-07-13 (4)
**Decision:** Wave Rider reads curriculum metadata at session start and attaches existing static thematic playback to the in-memory session deck only. Existing `tts_audio_url` wins; unavailable static audio falls through to browser speech.
**Why:** Existing imports retain stable concept ids and the static assets already exist, so playback recovers without a migration, write permissions, or changes to user data.
**Rejected:** A session-side database backfill and treating a missing lookup as fatal.

## 2026-07-13 — Wave Rider: surf concept, SRS-feeding, packs unrecorded, programmatic art
**Status:** active — LOG 2026-07-13 (2), design doc `docs/Product/FABLE_WAVE_RIDER_PLAN.md`
**Decision:** (1) The El Taxico-inspired lane game is a **surf** game ('Wave Rider', id `surf`), not a car/taxi clone — waves/tide are Lingwave's brand language and the owner floated surfing himself. (2) `study_mode='surf'` **feeds SRS** (a genuine 1-of-3 recall test, same standing as slicer); only the old 'runner' stays excluded. (3) **Pack sessions record nothing** — concept ids aren't `words` rows, and recall_attempts.word_id is an FK; packs are pure arcade. (4) **v1 art is programmatic** (canvas textures, palette-lerped ocean, orb rider) + a headless-Chrome-rendered tile icon — no Blender/Asset Forge round-trip until the game earns it. (5) SFX come from the ElevenLabs sound-generation API as static files in `public/games/surf/sfx/` with a never-throwing silent fallback (batch currently blocked: key lacks the `sound_generation` permission — owner-side toggle).
**Why:** Brand fit + differentiation over imitation; SRS integration is the game's actual product value; FK integrity; the deleted runner died partly of asset weight and scope — smallest bug-free v1 first.
**Rejected:** Taxi/road clone (pure copy); excluding surf from SRS like runner (it IS review); recording pack attempts via a synthetic table (schema churn for v1); bundling multi-MB art in src/ (runner's mistake); WebAudio-synth SFX like slicer (files sound better and already have a proven batch pattern).

## 2026-07-11 — Cleanup endgame: `_archive` deleted after clean adversarial review; guided-TTS SQL kept as future-feature raw material; `refactor` branch dropped
**Status:** active — LOG 2026-07-11 (5)
**Decision:** (1) Owner closed the decide-list: worktrees, orphaned branches, `ltx-worker\.venv`, `orchestrator-origin-main-check`, and `_archive\` itself are gone; `content\`/`curriculum\`/`brand\` media stay on disk and stay un-pushed. The archive-first safety net was deliberately retired only AFTER a Codex adversarial review of all 4 cleanup commits came back clean (1 LOW: stale `/games` returnTo fallbacks → fixed to `/dashboard`). (2) `20260517010000_guided_tts_v1.sql` + the 4 April root SQL drafts were rescued to `frontend/supabase/rescued-drafts/` first — the April drafts are probably applied prod schema (typed study mode + costs dashboard work live), and guided_tts_v1 is owner-designated raw material for a future guided-path listen-to-phrases audio feature (plan-first with owner; no implementation without go-ahead). (3) `refactor` local branch dropped, not reconciled: both "ahead" commits (`e816565a`, `c45dbd43`) are ancestors of main; only origin/refactor was stale.
**Why:** Review-then-delete converts "probably safe" into verified-safe before losing the only copies; the SQL files were the single genuinely irreplaceable content in `_archive`.
**Rejected:** Deleting `_archive` before the review (no recovery path); putting rescued drafts back into `supabase/migrations/` (the CLI would try to re-apply them); pushing or deleting origin/refactor (owner said no pushes today).

## 2026-07-11 — Repo-wide cleanup: archive-first, DAW deleted, video + TTS tooling kept
**Status:** active — commits `c16e83d7`/`be208ef6`/`8a1c20a8`/`9067e188`, report `investigations/CLEANUP_PASS_2026_07_11_REPORT.md`
**Decision:** Pre-TestFlight cleanup ran under an archive-first policy: un-versioned material moves to `D:\CODING\ResonanceTEST\_archive\` with manifests (never deleted); tracked deletions go through `git rm` in small revertable commits. The legacy local-DAW backend (src/app.py + routers + state/presets/voices/csv_import + start*.bat) was DELETED as provably undeployed dead code; the video pipeline was NOT touched (owner keep-decision; Codex classification confirms the boundary — partial deletion would break `_ensure_engines_loaded()`). Static/guided TTS tooling KEPT despite being classified one-off, because Russian Tier 2 static TTS is a pending owner-run batch. Completed setc image-batch script/test families archived out. Unpushed branch work was pushed/bundled BEFORE any worktree/branch removal.
**Why:** Owner mandate "clean for TestFlight, keep the video pipeline, don't lose anything important"; archive-first makes every step reversible without owner pre-approval of each item.
**Rejected:** Deleting `content\`/`curriculum\` media (expensive-to-regenerate, owner call); restoring dead ConfirmStep.tsx to keep a stale contract test green (test repointed at the live wizard pages instead); archiving guided_tts services (future batches need them).

## 2026-07-10 — SRS grading is never input-gated; swipe-to-grade is the flagship gesture
**Status:** active — committed `526dfbaa`
**Decision:** Grading in the SRS flashcard loop advances state in the same tick as the input — decorative feedback (pulse, direction-aware exits) plays over the transition and never disables buttons or keys. The only input filter is a 260ms repeat guard (must outlast the 220ms card-exit so held keys/ghost taps can't grade a still-hidden card) plus `e.repeat`/focused-control checks on the 1/2 keys. Swipe-to-grade (`SwipeGradeCard.tsx`) commits via Apple momentum projection (d=0.998, threshold `min(42% width, 200px)`, velocity sign wins over position) with release-velocity handoff into every spring; buttons/keyboard remain the accessible path; right = remembered, left = review later, matching the button layout.
**Why:** The 280ms lockout was pure latency in the highest-frequency loop in the app (hundreds of taps/session); apple-design §1/§3 — decoration must never gate input. Physics per the apple-design skill; Codex adversarial review found no blockers and drove the guard/keyboard/aria hardening.
**Rejected:** keeping the per-card ring glow (cannot ride the outgoing card once advance is immediate — replaced by direction-aware exits); rubber-banding during the drag (the whole axis is meaningful input, no boundary to resist); gating swipe on reveal (buttons already allow pre-reveal grading; consistency wins); delaying SessionComplete so the last fling finishes (immediacy over ceremony).

## 2026-07-08 — Both skins ship for beta; glassy is the default for new users/devices (owner delegated the call to Fable)
**Status:** active — committed `a2ee4e16`
**Decision:** The skin switcher stays (both classic and glassy selectable in ProfileModal); `migrateSkinId`'s no-stored-value fallback flips classic→glassy so new users and wiped devices land on glassy, matching the v1-done definition ("beta in the glassy skin"). Unrecognized legacy values still resolve to classic. `profiles.skin` is now restored when localStorage is empty (same pattern/rationale as the theme-restore decision below). PG/classic page-pair consolidation stays parked until beta testers reveal a preference.
**Why:** Glassy-only's real payoff is deleting the classic page variants — a large refactor with real risk mid-beta-push and zero user-visible gain; the switcher itself costs nothing and produces preference data. Owner leaned "leave both" and delegated; this keeps both while aligning the default with the beta definition.
**Rejected:** Hiding the switcher for beta (removes the cheap preference signal for no QA gain — both skins still ship in the bundle either way); deleting classic now (risk without payoff before feedback).

## 2026-07-08 — iOS bundle stays fat (~600 MB) for the private TestFlight; curriculum slimming is a fast-follow, not half-wired now
**Status:** active — deliberate deferral
**Decision:** `webDir: dist` bundles all of `public/` (curriculum 460 MB tracked + guided 71 MB + ~65 MB misc) into the IPA. Ship the private beta that way — TestFlight's limit is 4 GB and installs are WiFi. Before any wider beta: add a native-only `publicAssetUrl()` (web keeps relative paths), funnel the DB-persisted relative `thumbnail_url` values (written by `curriculumDeckBridge` into card rows, rendered in ~35 files) through one resolver, then strip `dist/curriculum` in `build:ios` (→ ~135 MB).
**Why:** Stripping without the DB-path resolver breaks every curriculum-imported deck thumbnail on native; wiring only the 6 code-side builders would be a half-measure that forces network loads for still-bundled assets. Shipping beats elegant size optimization for a July beta ([[STATE]] v1-done).
**Rejected:** `server.url` remote-loading the live site (Apple review risk, forfeits bundling); stripping + wrapping only the code-built paths tonight (breaks DB-sourced thumbnails — the language-expansion rule "never half-wire" applies).

## 2026-07-08 — Theme restore comes from profiles.theme only when localStorage is empty; local always wins
**Status:** active — committed `c4ede7a9`
**Decision:** `ThemeProvider` restores the theme from Supabase `profiles.theme` (on mount and on SIGNED_IN) only when `resonance-theme` is absent from localStorage; a present local value always wins, and a successful restore writes back to localStorage. Fixes the one-way sync where `setTheme` wrote to the profile but nothing ever read it (owner's "purple header turned blue" after clearing site data).
**Why:** localStorage is the declared primary store and the most recent explicit choice on the device; the profile is the cross-device/recovery backup. Restoring only into the empty case can never fight a fresh local pick.
**Rejected:** Server-wins on every load (would clobber a newer local choice made while offline/logged-out); making the branded cosmos palette a selectable/default theme (a real design decision the owner hasn't made — cosmos stays a scoped marketing island).

## 2026-07-08 — Speak: mute is a device preference that silences autoplay only; explicit taps always play
**Status:** active — committed `c4ede7a9`
**Decision:** `muted` lives in `useVoiceTutor` (localStorage `speak-tutor-muted`), survives new chat and tutor changes, gates only the two autoplay sites (first greeting, post-reply) with no tap-to-hear fallback while muted; explicit replay taps and "Tap to hear" still play; turning mute ON stops in-flight audio (`stopAllAudio`) and switches listenMode off so the user isn't left with hidden text AND no audio. Grok live realtime is out of scope. Surfaced twice: icon-only Volume2/VolumeX in the conversation header + a written-out "Sound" row in the settings sheet.
**Why:** The owner's ask was "maybe I just want to read it" — a reading mode, not an audio kill-switch; an explicit tap is an unambiguous request to hear. Mute-implies-listen-off prevents a see-nothing-hear-nothing dead state.
**Rejected:** Gating inside `playAudio` itself (would break explicit replays); resetting mute per conversation (it's a device/session preference, like theme).

## 2026-07-08 — Casting screen: Live door is the hero; tutors collapse under it (organic first-visit only)
**Status:** active — implemented in working tree, uncommitted
**Decision:** LiveDoorCard renders as a centered max-w-xl vertical hero (Premium badge kept, deliberately NO quota/limits copy — testers are unlimited on purpose until public use); CharacterGrid sits under a "Browse tutors & voices" accordion (CSS grid-rows 0fr↔1fr animation, reduced-motion guarded) that defaults collapsed only when the Live door is visible and arrival was organic, and defaults expanded for fil / voice-change / the explicit "Choose a different tutor" path; a manual toggle overrides the default for the rest of the visit. Header hover across the app gained the fixed-color brand ramp hairline (gold→vermillion→magenta→plum→white per LingwaveWaves' pinned palette) rather than theme vars.
**Why:** Owner's re-test verdict: live conversation should be the big obvious center; premium separation by presentation, not by quota threats. The expanded-when-no-door rule keeps fil/ceb and recast flows from landing on a collapsed empty screen. Fixed brand colors because the hairline must match the logo PNG, which no theme recolors.
**Rejected:** Quota copy on the door (explicitly deferred); collapsing for the "change tutor" path (user's stated intent there IS the grid).

## 2026-07-07 — Lens confidence is never displayed as a positive signal; the scan is cropped to the reticle
**Status:** active — implemented in working tree (2G hardening pass), uncommitted
**Decision:** Gemini's self-reported confidence stays in the API contract but is UI-internal except for `low`, which renders as an actionable caution pointing at the alternates. The always-on high/medium/low chip is deleted (i18n keys removed in en/de/fr). Complementary input-side fix: `frameToCanvas` crops the scan payload to the reticle circle + 35% context margin (cover-math mapping to intrinsic video pixels; full-frame fallback), the reticle grew to `min(74vw, 23rem)`, and the prompt now carries explicit framing ("subject is the item nearest the center") and calibration rules ("never high when several objects could plausibly be the subject"). The frozen preview stays full-frame.
**Why:** Live QA showed wrong answers ("nightstand", "suit") labeled high-confidence — an uncalibrated self-report shown as a trust marker is worse than no marker in a vocabulary app, and the failure mode that matters (confident-and-wrong) is eliminated by construction when only low can surface. The wrong answers were also partly an input problem: the model saw the whole room while the user aimed at one object.
**Rejected:** Calibrating the self-report (logprobs/multi-pass — high effort, still a soft signal displayed as fact); keeping a "medium" caution (medium is also the server's fallback default — it would spam); cropping hard to the circle with no margin (kills object edges and menu/text scans).

## 2026-07-07 — Lens photo-on-card declined at MVP; "frames never stored" stands
**Status:** decided (owner asked for preparation only; revisit on real user demand)
**Decision:** The captured Lens frame is NOT persisted as the saved card's image. The prepared plan (Opus feasibility study, this session) is on record: it would need a new private bucket + RLS migration, `submit_lens_save` accepting per-item `thumbnail_url`, client upload before the RPC (ProfileModal avatar pattern), delete-account wiring, and — the real cost — reworking the `deck_type`-vs-`thumbnail_url` gating split across DeckView/StudyCanvas and both skins. It also reverses the master plan's "frames never stored" privacy pillar and the planned App Store label ("processed, not stored").
**Why:** A cosmetic card-back photo (often blurry/cluttered at 1024px) is not worth spending the headline privacy promise plus a storage/deletion compliance surface. Most of the memory-anchor value is available for free: the frozen frame is already on screen at save time.
**Rejected (for now):** Client upload into the `videos` bucket (locked to service-role by `20260611120000`, and mixes user media with pipeline media).

## 2026-07-06 — Language additions follow the tier model; Tier 0 is the default landing point
**Status:** active — encoded in `docs/Product/FABLE_LANGUAGE_ARCHITECTURE.md` + `.claude/skills/add-target-language`
**Decision:** A new target language ships at Tier 0 (wizard-only: one `LANGUAGES` entry + langName keys + flag maps) by default; every higher tier (1 categories, 2 curated TTS, 3 Speak, 4 script pack, 5 guided) is a separately approved step, and paid asset batches (ElevenLabs/Mistral) always need explicit owner approval. Base-locale additions gate on `check-i18n-coverage.ts` `requiredLocales`; RTL base locales are blocked pending a layout pass. Russian shipped 2026-07-06 at Tier 0 + Cyrillic script pack as the system's proof.
**Why:** The investigation showed surfaces degrade gracefully at lower tiers but fail non-gracefully when half-wired (voice-chat 400s, silent thematic cards, invisible landing chips) — so tiers must be all-or-nothing per surface, and the skills enforce that.
**Rejected:** “Add everything everywhere” single-pass language additions; optimistic wiring of Speak/guided/category lists ahead of their content.

## 2026-07-06 — Lens beta exposure, placement, and quota (owner answers, Phase 2A kickoff)
**Status:** ⚠️ placement superseded by six-tab navigation a1068fc9 (2026-07-11); quota superseded by the 2026-07-28 tier decision. Exposure remains on; see 2026-09-07 clarification above.
**Decision:** `VISUAL_LENS_ENABLED` ships ON for the first TestFlight testers (Lens is visible from day one). Placement stays a dashboard/home tile — owner leans against giving Lens a bottom-nav slot; revisit only if dogfooding demands it (any nav change still needs explicit owner approval). Free quota starts at 30 scans/day ("at least 30 is okay at the beginning"); can be raised later, cost permits. Working name Lens proceeds; final copy sign-off remains open until the 2F gate.
**Why:** Owner wants testers exercising the wow feature immediately, and prefers home-surface discovery over fighting the hard six-slot nav grid during beta.
**Rejected:** Flag-off-for-beta (Fable's earlier fewer-visible-systems recommendation — owner overrode); immediate tab promotion.

## 2026-07-06 — Lens mixed save counts stay count-based unless per-row identity is known
**Status:** active — implemented in working tree, uncommitted
**Decision:** Phase 2D does not infer per-item save outcomes from `submit_lens_save` count-only responses. If all submitted items insert, rows are marked saved. If all submitted items skip, rows are marked already present. If inserts and skips are mixed, Lens shows the accurate aggregate line (`saved`, `already known`) and leaves ambiguous rows unmutated; only pre-save `existingWordHints` can mark known duplicates ahead of the RPC. The visual prompt also treats target-language text as reading/meaning mode rather than re-translation.
**Why:** The RPC intentionally returns counts, not item IDs. Marking every submitted row saved after a partial skip made the recap false; count-based messaging preserves truth without changing the schema or RPC contract.

## 2026-07-06 — Lens saves use a dedicated RPC and normalized word_slug idempotency
**Status:** active — implemented in working tree, uncommitted
**Decision:** `submit_lens_save` is a new `security definer` RPC instead of mutating imageless import contracts. It owns the find-or-create for `Lens — {Language}` `card_text` decks, writes Lens lexical fields directly to `words`, stores transliteration only in `words.metadata`, and dedupes inside the Lens deck with normalized `lower(btrim(word))` `word_slug` plus fallback matching for older/null-slug rows.
**Why:** Existing imageless RPCs do not support `origin='lens'`, rich fields, find-or-create, or idempotent duplicate handling. The current import path also does not reliably populate `word_slug`, so Lens makes the normalized key explicit while preserving compatibility with existing rows by checking `lower(btrim(word))`.

## 2026-07-06 — Lens Phase 2B keeps scan text transient and normalizes at API boundary
**Status:** active — implemented in working tree, uncommitted
**Decision:** `/api/visual-scan` owns all provider parsing and clamps Gemini output to the existing client contract before the browser sees it: snake_case lexical fields, `kind`, `safety`, max 8 text/menu items, max 2 alternates, confidence coercion, and no lexical items when `safety` is set. Usage events record feature/model/tokens/cost/count metadata only; image bytes are never logged or stored. OpenRouter vision exists only as a same-interface stub for later failover.
**Why:** The camera frame is private and intentionally one-shot; putting normalization server-side keeps client UI stable, avoids leaking provider drift into Phase 2A code, and gives quota/metering one controlled boundary.

## 2026-07-06 — Lens (camera vocabulary) is capture-first, one vision call, existing deck rails
**Status:** proposed — Phase Zero + master plan done, implementation not started; see `docs/Product/FABLE_VISUAL_LENS_MASTER_PLAN.md`
**Decision:** The camera feature ("Lens", flag `VISUAL_LENS_ENABLED`, route `/lens` via dashboard tile) is a deliberate shutter-tap → single Gemini-Flash multimodal call (object/OCR/menu in one structured lexical response) → result sheet → save into an auto "Lens — {language}" `card_text` deck through ONE new RPC `submit_lens_save` (atomic find-or-create, in-RPC dedupe, origin `lens`, rich fields into existing `words` columns, transliteration into `metadata`). New quota action `visual_scan`; frames never stored; browser TTS tap-to-speak only; no new tables.
**Why:** Web-in-Capacitor reality kills on-device CV (no Apple Vision; TF.js = MBs for 80 classes); one vision call is cheaper (<$0.001/scan), calmer UX, and handles lexical correctness in-prompt. Import-into-the-learning-loop is the differentiator (sibling of Speak's extract-words), not recognition itself.
**Rejected:** Continuous scanning/auto-speak (cost, chaos, privacy); fal.ai (not in stack, no fit); the GPT prompt's 11-table `visual_*` schema (decks/words/quota/usage-events already cover it); reusing `append_imageless_cards` for saves (origin whitelist, `{word,translation,ipa,is_phrase}`-only items, no find-or-create/dedupe — proven too narrow by Codex adversarial review); bottom-nav tab at MVP (hard 6-slot grid + beta minimalism; owner decides promotion later).

## 2026-07-06 — Writing systems are a registry-driven data module ("Script Lab") at /alphabet
**Status:** active — Korean/Hangul shipped as the reference implementation
**Decision:** Non-Roman writing systems get one generic module: user-facing "Alphabet" at `/alphabet(/:scriptId)` (both skins), discovered via a registry-gated tile in the Study hub. Everything language-specific is data (`src/data/scripts/*.ts` conforming to `lib/scriptlab/types.ts`) + one registry entry; UI components never know a script. Audio is spec-first (`{itemId, text}` — letter names like 기역, never bare jamo) resolving manifest asset → browser speechSynthesis; no paid TTS in any client path. Content localization is `LocalizedText{en,de,fr}` in the data (enforced by `test:script-lab`, stricter than check:i18n's warn-only fr). Progress is localStorage-only. New scripts follow `.claude/skills/add-script-lab-language/SKILL.md`.
**Why:** Korean learners had no way to learn to read — the app felt broken for every non-Roman language; a one-off Hangul page would have made Russian/Arabic/Kana each a new project instead of a data pack. The static-TTS house pattern (batch → asset → browser fallback) already proved the audio shape.
**Rejected:** Guided Today submodule (Korean isn't a `GuidedTargetLanguage`; 2.8 MB guided-chunk hazard); `/study/script` submode (not an SRS session; shouldn't inherit deck/queue semantics); onboarding prerequisite (max friction, unproven engagement); primary-nav item (`MobileBottomNav` is a hard 6-slot grid); runtime paid TTS (cost/latency/offline); per-symbol Supabase progress (SRS belongs to the deck engine if ever needed). **Known blocker:** abjads (Arabic/Hebrew) need `direction:'rtl'` + contextual letterforms in the type contract before data authoring.
## 2026-07-06 — Runner game discontinued: frontend deleted, historical data guards kept
**Status:** active (uncommitted)
**Decision:** The runner game is removed from the frontend entirely — registry entry, `/games/runner` route, `ComingSoonOverlay`/`ComingSoonPlaceholder`, the whole `src/games/runner/` tree (~110 files incl. audio/art assets), and all `games.runner.*` i18n keys. The `study_mode='runner'` exclusion guards in `useStudyStreak.ts`, `dailyHabits.ts`, and the SQL migrations STAY — historical `recall_attempts` rows with that mode exist and must keep being excluded from SRS/streak math. Slicer is unaffected and is now the only game.
**Why:** Owner discontinued the game (2026-07-06); a permanent "Coming soon" tile erodes trust in a beta.
**Rejected:** Flag-gating it off (dead weight in the bundle and registry for a feature with no revival plan); deleting the data guards (would corrupt streak/SRS math for any account that played it).

## 2026-07-06 — Add-language lives in the dashboard language dropdown; lands on the empty dashboard
**Status:** active (uncommitted)
**Decision:** `LanguageCluster` gains a "+ Add language" row exposing not-yet-owned `WIZARD_LANGUAGES`. Selecting one persists to per-user localStorage (`lingwave_added_languages_<userId>`), is unioned into `availableLanguages`, and the dashboard shows that language's first-run/empty state (HomeWelcomeCard doors lead onward). On the Decks page the same affordance routes to `/generate` preselected instead. Language availability itself remains deck-derived — localStorage only bridges the gap until the first deck exists.
**Why:** Owner had no way to start a new language from the home screen; the deck-derived list made deckless languages unreachable. The first-run empty state already existed and communicates "start here" better than teleporting into the wizard.
**Rejected:** A profile-table column for added languages (schema change for what is transient UI state); navigating straight to /generate from the dashboard (owner explicitly described landing on an empty home).

## 2026-07-06 — Level-song request keeps user in the library with durable confirmation
**Status:** active (uncommitted)
**Decision:** After submitting a level song, the user stays on the level page: the generate button flips to a disabled "Song requested" state with a "Go to Music" link; toasts globally move above the mobile bottom nav (`--mobile-bottom-nav-space`) and use `--surface-glass-strong` (the previous `--bg-card` var was undefined — toasts were transparent, the root cause of "nothing happened").
**Why:** Owner wanted to keep exploring the library while songs generate; auto-navigation to /music would interrupt that. The invisible-toast bug meant existing feedback never showed on mobile.
**Rejected:** Auto-navigate to /music (owner listed it as acceptable but preferred staying); toast-with-action-button (ToastProvider API is string-only — bigger change than the value delivered).

## 2026-07-06 — Speak hides providers behind curated tutors; test complexity behind admin role
**Status:** partially active — phase 0 (admin gating) and phase 1 (palette re-skin) landed; **provider consolidation (phases 2–4) ON HOLD by owner**: Grok realtime is materially more expensive than Voxtral/Gemini, so the provider distinction is cost-relevant and must not be flattened away without a pricing/quota model. Owner decides the consolidation shape.
**Decision:** Normal learners never see provider names (Grok/Voxtral/Gemini) or the full voice matrix. Target flow: language → 4–6 curated tutor cards per language (provider bound internally, realtime shown as an "Instant" badge) → 4-level picker. Test-lab affordances gate on `profile.role === 'admin'` via `frontend/src/lib/speakCuration.ts` (theatrical accents already gated). Provider code is never deleted, only curated/hidden.
**Why:** Choice overload (59 voices, 10 modes, 27 accents, 3 wizards) is the single biggest test-lab signal in the app; provider vocabulary is engineering taxonomy, not learner value. Role-gating keeps the full matrix for admins/testing.
**Rejected:** Exposing "quality modes" as provider aliases (still engineering taxonomy); deleting advanced provider code (loses admin/testing capability).

## 2026-07-06 — Beta ships glassy-only for testers; study surfaces adopt deck-glass reference
**Status:** proposed (needs owner sign-off) — from `docs/Product/FABLE_TESTFLIGHT_FEATURE_STRATEGY.md`
**Decision:** TestFlight testers get the glassy skin only (classic stays behind the SkinProvider toggle for admins); deck-card glass (`.theme-card`/`.pg-glass`) becomes the single card chrome for Study via a shared `StudyCardFrame`; guided path is emphasized before free generation; depth-first languages (badge guided-ready ones) over breadth.
**Why:** Halves the coherence surface (7 duplicated page pairs), and the glassy skin is where the new brand language lives.

## 2026-07-06 — Video is deprecated user-facing; backend pipeline stays
**Status:** active
**Decision:** Stop exposing video generation/playback prominently to normal users; keep the entire backend video pipeline (`cloud_engines/video_engine`, `assembly_engine`, `bookend_engine`, `src/services/suno_bakein.py`, video paths in `src/pipeline.py` / orchestration) intact.
**Why:** Existing generations, storage artifacts, legacy decks, admin/support, and possible future internal workflows still depend on the pipeline; ripping it out is high-risk, hiding UI is cheap and reversible. Corroborated by `docs/Infrastructure/LTX_VIDEO_FEATURE_DISABLE_PLAN.md` and the video engine being code-frozen since 2026-04-30.
**Rejected:** Deleting video code outright (breaks legacy content, unrecoverable); keeping video UI as-is (conflicts with card-first product direction for beta).

## 2026-07-06 — Cleanup passes are evidence-first and delegated
**Status:** active
**Decision:** Broad repo scanning/inventory for cleanup work is delegated to Codex/subagents; Fable reviews the packet, personally inspects decision-critical files, and only lands small, rollback-friendly, evidence-backed patches. Phase 1A/1B migrations and RPCs are not rerun or rewritten without a concrete bug.
**Why:** Token efficiency and safety — the repo is too large to re-read every pass, and the stabilization layer is load-bearing for auth/credits.

## ~2026-05/06 — Product pivot to card-first guided learning (reconstructed from git history)
**Status:** active ⚠️ rationale inferred
**Decision:** Product centers on guided daily lessons (Today mission), SRS image/audio cards, and music (level-song / song-only) rather than per-word AI videos.
**Why (inferred):** Commit themes moved wholesale from video generation (frozen April) to curriculum images, guided TTS, study modes, and music features; video cost/latency vs. learning value presumably lost.

## ~2026-04 — Cloud-first runtime: Railway job runner + in-process engine dispatch
**Status:** active ⚠️ reconstructed
**Decision:** Production generation runs as one process (`start_cloud.py` → `job_runner.py`) with `DISPATCH_MODE=direct` in-process engine calls (`src/cloud_dispatcher.py`); the local multi-server DAW (FastAPI routers, per-engine HTTP ports 8080–8086) is legacy/local-only, gated by `STORAGE_MODE != "cloud"` in `src/app.py`.
**Why (inferred):** Single deployable container on Railway; avoids orchestrating six local HTTP servers in the cloud.

## ~2026-03→06 — Phase 1 stabilization (A/B done; C–H documented)
**Status:** active — do not rework without a concrete bug
**Decision:** Role/credit hardening, RPC-only invite redemption, atomic `submit_generation` and `request_word_retry` RPCs, worker `pre_bootstrap`; further hardening phases (paid-API auth/rate-limits, quotas, storage cleanup, migration drift) documented under `docs/Stabilization/` with a final closeout report.
**Why:** Close direct-mutation and cost-abuse holes before beta.

## 2026-07-12 — Wizard offers every content-bearing language; Polish registered wizard-only
**Status:** active
**Decision:** The home "+ Add language" wizard now includes every language with real content (Polish, Portuguese) plus the Speak-only trio (Dutch, Hindi, Arabic) — 15 total. Polish deliberately does NOT get `isSpeak` (api/ has no 'pl' LANGUAGE_CONFIG; Speak degrades to its language grid). Polish rides the fallback font stack, not the Bebas display stack (Latin-Extended coverage guarantee, same reasoning as Cyrillic).
**Why:** Owner: the guided/Today offering and home must agree; a language with a full A1 course that can't be added from home is a product bug, not a tier choice.
**Rejected:** Flipping `isSpeak` alongside (half-wires Tier 3 → voice-chat 400s); adding landing chips (marketing surface, owner's call).

## 2026-07-12 — New guided languages author the bright vibe only; per-language data modules
**Status:** active
**Decision:** All new guided-lesson content is authored as `vibeVariants: { bright }` only (`fallbackVibeId` covers the rest) — matching Cebuano/Indonesian/Polish precedent and the owner's intent to discontinue vibes as *content* variants (English keeps its authored wistful/sharp; they stay dormant). New guided languages live in per-language modules under `src/data/guided/` (first: `koreanA1.ts`) with type-only imports from `guidedLessons.ts` — the 65k-line monolith stops growing; the dynamic-import chunk boundary is unchanged.
**Why:** 3× authoring cost for variants nobody differentiates; review confirmed only English ever got them. Module seam needed before 5+ more languages land.
**Rejected:** Deleting English wistful/sharp content now (works, no cost to keep); splitting the existing monolith retroactively (churn without need).

## 2026-07-12 — guided-transcribe accepts all guided speak locales
**Status:** active
**Decision:** `api/guided-transcribe.ts` accepts every `GUIDED_TARGET_LANGUAGE_SPEAK_LOCALES` value (incl. ko-KR) via a hand-synced locale→Whisper-hint map; Cebuano (ceb-PH) sends no hint (not Whisper-supported, auto-detect).
**Why:** The client always sends the lesson locale; the old en-US/en-GB gate + hardcoded 'en' Whisper hint silently broke the speak step for 8 of 9 guided languages.
**Rejected:** Importing the locale list from src/ (api/ can't import src/); dropping the language param client-side (loses the accuracy of a correct hint).

## 2026-07-12 — Guided TTS batch architecture (owner voice brief + Fable calls)
- **Model `eleven_multilingual_v2`, not Flash v2.5** — owner: quality beats speed, credits ample (~294k). Consequence: `language_code` must NOT be sent (v2 rejects it; only Turbo/Flash v2.5 enforce language) — provider now gates it. v3 skipped as drama-delivery overkill.
- **One generation per text; diversity via per-path voice rotation** — owner explicitly rejected per-phrase multi-voice ("each should only get one generation"). A path (10 lessons) keeps one voice; the next path switches ("per ten lessons… then bomb — different voice"). Implemented as 91 `scope_path_id` bright profiles so the existing resolver does the work (specificity 12 > vibe-level 8 > static-thematic 0); zero schema/code changes to resolution.
- **Indonesian rotates Gavrila only** — raw Blasto is ~16 dB quiet and the guided pipeline has no gain post-processing (the static pipeline shipped a +8 dB boosted copy instead). Adding Blasto means re-importing a boosted copy first.
- **Guardrails moved from EXPECTED_SCOPES literals to the batch runner** — per-language expected-count entries would be copies of the same dry-run they check (circular). The runner does dry-run + checks + commit in one process: profile-pattern match, 8k/language + 60k/batch char caps, missing_voice_profile=0.
- **English bright regenerated on v2 with rotation; wistful/sharp clips left as old flash-v2.5 audio** — vibes are discontinuation-bound and only English has them; stale audio for changed wistful/sharp texts accepted, non-English users always resolve to bright.
- **Locale-fallback contract narrowed** — the review's 5,115 missing-`en` (English course) + 1,846 missing-`de` (German course) occurrences are intentional target-equals-base fallback, NOT authoring debt.
- **ID P8 checkout teaches the loanword** — "check-out" is the standard Indonesian hotel term; pure-Indonesian "keluar dari hotel" mistranslates the intent. The anti-English-leakage test now exempts exactly that lesson; trophy is `sekarang` (fresh token), `keluar` stays as related vocab.
- **English vibe distinctness is a hard content invariant** — the review's A1-simplifications collapsed 10 wistful/sharp variants into bright-duplicates; distinctness (hedge-strip Levenshtein < 0.85) was restored by rewriting the vibe variants, never bright (bright = the recorded TTS baseline).

## 2026-07-12 (night) — Guided TTS rerun-safety policy (post-adversarial-review, Fable)
- **Storage paths include `provider_voice_id`** (`inventory.storage_path()`), mirroring `cache_key`. A profile key reseeded onto a different voice must land new clips on new objects — old asset rows keep pointing at valid bytes. Applies to newly generated clips only; existing rows keep their stored paths; cache keys unchanged so idempotency is intact. **Rejected:** guarding the seed script against voice changes (blocks legitimate roster evolution) — the storage layer is the right place for immutability.
- **A paid clip is never demoted to failed.** `generate.py` marks assets failed only for synth/upload/ready-upsert errors; usage-upsert failures are counted separately (`usage_failures`, run status still `failed`) and self-heal on rerun via the ready branch at zero spend. **Rejected:** retrying usage inline (masks the systemic error; rerun already heals).
- **Provider 200s are validated** (non-empty + audio/octet-stream content-type, retryable) — a proxy error page must not become a permanently-skipped "ready" asset.
- **Verify scripts are gates, not printers** — exit 1 on failed assets / missing URLs / BAD spot-checks / zero-row languages. A green exit code is the certification.
- **Accepted trade-off:** timeout-retry can double-spend one clip if ElevenLabs completed before the response died. Cost ≈ a few chars; availability wins. Revisit only if ElevenLabs exposes request idempotency keys.

## 2026-07-12 (night) — A2 design: proposals, not decisions
`docs/Product/FABLE_A2_LEARNING_PATH_DESIGN.md` §9 lists 6 owner decisions (spine themes, pilot es-vs-pl, bright-only, A2 badge, Korean-waits-for-A1, TTS cadence). Nothing there is decided until the owner reviews — recorded here so a future session doesn't mistake the doc's recommendations for settled policy. One design call that IS settled (verified, zero-risk): A2 rides the existing 6-step engine and the inert `level` field widens to `'A1' | 'A2'`; new step types stay out of scope for v1.

## 2026-07-12 (late night) — A2 decisions ANSWERED by owner + pilot-session policy
- **All 6 §9 decisions settled (owner, voice):** spine themes approved WITH the condition of institute grounding ("researched, not vibes"); pilot = **Spanish**; **bright-only** for all A2; **A2 directory badge yes**; **Korean A2 waits** for Korean A1; **TTS per phase** after that phase's sign-off. The grounding condition became doc §2.1 (per-path mapping to CEFR-CV 2020, PCIC A1–A2, Cambridge A2 Key, Goethe A2 Wortliste, Waystage 1990) and §5 rule 8 (A2 vocabulary must be inventory-anchored, per-language source named). Standing consequence: paths 5/9 stay inside fixed politeness formulas / one repair exchange — full complaint rhetoric is B1.
- **Trophy uniqueness is cross-corpus and outranks reviewer suggestions** — Codex proposed trophy `nada`; it already exists as a Spanish A1 trophy, so learner-produced `debo` was used instead. Content reviews of new lessons must check candidate trophies against the language's full guided corpus, not just the new path.
- **typeRecall never blanks an object pronoun** — two pilot lessons drilled `la` in isolation with pronoun-contrast choices (La/Lo/Le/Se); that is the paradigm-drilling §5.1 forbids even when the phrase itself is a legal fixed chunk. Recast to content-word blanks. Checklist item for every future A2 language.
- **A2 voice rotation continues past A1** (`--level a2` in the seeder): A2 P1 picks up where A1 P10 left off (Spanish → Veronica), so adjacent A1/A2 paths never repeat a voice. **Rejected:** restarting the roster at A2 P1 (learner flowing A1 P10 → A2 P1 would hear the A1 pattern again).
- **Path labels derive level from metadata, not literals** — `guidedPathLabels.ts` hardcoded "A1" three times and would have mislabeled every A2 path; using `path.level` doubles as the §9.4 badge. No UI helper hardcodes a curriculum level again.

## 2026-07-13 — Guided speak tokens are single words; A2 batch conventions
- **speakTarget required/optional tokens must be SINGLE words.** `checkGuidedSpeechAnswer` compares whitespace-split transcript tokens; a multi-word "token" ('he pagado', 'a las cinco') can never match, silently making the speak step unpassable except by an exact full-transcript match. Found in the Codex P2–P4 draft (builder derived tokens from lessonItems). Standing checklist item for ALL guided content in every language; the A2 compact builder now takes an explicit `speakRequired: [w1,w2,w3]` and derives optionals from the phrase.
- **Draft guided paths stay un-integrated until the review gate.** New A2 paths are authored as exports in the per-language module but NOT spread into `GUIDED_LESSONS`/path options until adversarial review + owner spot-check + TTS — main auto-deploys, and §5's "audio never precedes review" implies "exposure never precedes review" too. Mechanical quality is guarded pre-integration by `scripts/validate-guided-draft-spanish-a2.ts`.
- **Chunks never carry bare articles/prepositions as their own chunk** — they become junk TTS clips and noisy build chips; split at natural phrase boundaries (3–6 chunks). Also: no chunk text may duplicate a distractor chip (build-step ambiguity).
- **Codex content batches: draft-then-arbiter, not spec-perfection.** Codex's compact-builder invention was kept (denser than the P1 pilot pattern, same output shape) after Fable hardening — the working split is Codex drafts to spec / Fable reviews every lesson + validator, with review findings folded back into the spec as binding conventions for later batches.

## 2026-07-15 — Korean A2 contract + pipeline-as-skill
- **Korean A2 register: 해요체 in ALL 10 paths, including the friend paths (P4/P8/P10).** Unlike German/Romance there is no informal split — A1 taught only 요-form and adults naturally keep it with new friends; 반말 is out of scope for the guided tier. Reviewers proposing 반말 for friend paths are wrong by contract. Fixed formal chunks allowed: 안녕하세요, 죄송합니다, 감사합니다, 알겠습니다, 죄송하지만.
- **Korean A2 tense devices:** past = -았/었어요 whitelist (gender-free, unlike Romance — no être-class ban needed); future = -(으)ㄹ 거예요 (the werden/will analog IS allowed in Korean because it is TOPIK-1-canonical); -(으)ㄹ게요 and -(으)ㄹ까요 as fixed A2 patterns; numbers always Hangul words (digits banned in target text, matching A1).
- **The guided-content pipeline lives as a skill now** (`orchestrator/.claude/skills/author-guided-tier`), not just in NEXT_STEP prose. New tripwires accrete INTO THE SKILL at the end of each run (Iron habit): this run added resolution-in-caption (sceneCaption must be the two-turn PROMPT, never the resolution), no proper-name/particle-attached trophies, no synonym fallbackChoices.
- **Codex job registry is disposable; disk is truth.** Companion-runtime restarts orphan running jobs from the registry while the codex process finishes anyway — completion is verified by target-file exports + mtime quiescence (+ pid), never by registry status alone.

## 2026-07-16 — Japanese guided design: wakachigaki + CJK speech scoring
Japanese A1 target text uses wakachigaki (single ASCII spaces at word boundaries, particles attached to hosts, punctuation attached) — this makes ja mechanically identical to spaced languages for the entire chunk/build/recall machinery (BuildPhraseStep joins chips with ' '). ASR-side, ja-JP transcripts arrive unspaced, so guidedSpeechCheck.ts scores CJK targets (Han/Hiragana/Katakana — Hangul deliberately excluded) space-insensitively with substring required-token matching. Orthography: survival-kanji + kana, Hepburn readings in item glosses, kana variants in acceptedAnswers everywhere. Alternative rejected: kana-only text (mismatches kanji-emitting ASR; less natural).

## 2026-07-16 — Russian A1 is 100% gender-free by design
Instead of importing Polish's voice-gender machinery into A1, the Russian A1 spec bans ALL speaker-gendered forms (past tense, short adjectives, gendered self-descriptions) — every beat recast neutrally (Извините за опоздание; Мне пора отдыхать; Я всё лучше понимаю русский). This defers the Polish-style per-path voice-gender plan to Russian A2, where past tense becomes unavoidable — that plan must exist BEFORE A2 authoring since no TTS roster exists yet (inverse of the Polish dependency: content spec will dictate the future roster's genders).

## 2026-07-16 — buildChips distractor convention ruled (arbiter precedent)
Build-step distractors that form grammatically valid but DIFFERENT-MEANING sentences are fine (the step is meaning-anchored by the base-language prompt); only same-meaning synonym substitutions are defects. Deliberately ungrammatical distractor chips are anti-pedagogical and banned. This rejected a 55-finding reviewer class in the ru A1 review — reviewers must be told this convention up front (ja review prompt got it as an addendum and the skill should carry it).

## 2026-07-16 — typeRecall may blank adjectives when they are the teaching point
Spec rule 8 amendment (both new A1 specs): adjective blanks allowed when the adjective IS the lesson's teaching point (открыта/острое/нужная class) — the noun/verb/adverb-only rule was over-literal and produced pedagogy-false review findings.

## 2026-07-16 — B1 tier design decisions (doc v2; owner sign-off pending on §8)
- **B1 lesson = four-turn episode with DELAYED complication.** them₁ → learner builds you₁ → only then them₂ lands (audio+reveal) → learner completes you₂ via multi-blank cloze → rolePlay speaks both turns cued by the them-lines. **Rejected:** v1's show-the-whole-episode-in-the-scene flow (Codex review: temporal inversion — revealing the complication and resolution before production kills the communicative need pushed output depends on).
- **Three licensed episode shapes, one engine** — Complication (transactional), Interested listener (narration/opinion: them₂ is a genuine follow-up, the learner's two turns form connected discourse), Negotiation (arrangements); assigned per path. **Rejected:** one them/you/them/you template for all 100 lessons (manufactured complications by lesson 47) and per-shape engine templates (breaks repeatability, multiplies engine work).
- **Grammar: explicit but embedded, no standalone grammar lessons.** Per-path staged anchor FAMILIES + an in-lesson pattern-spotlight step + anchor-forcing cloze blanks; spotlights stay reachable during production. Framing honesty ruled: "explicit beats implicit" is meta-analytic (Norris & Ortega); "embedded beats isolated" is our design choice, not a research result. **Rejected:** separate grammar-unit track (transfer risk, forks the product shape).
- **Cloze blank taxonomy, not one-size-fits-all:** form blanks (lemma-cued, ≤3 words, may sit at the clause-final slot so filling = the word-order decision), connector blanks, choice-chip blanks for closed classes (relative pronouns, als/wenn). **Rejected:** mandatory lemma-cued morphology blank in every lesson (doesn't fit syntactic anchors; v1's own example violated the Präteritum rail).
- **Engine keys B1 behavior on `lesson.level`, NOT `lesson.steps`** — authored steps arrays have never been read; activating them would put ~2,400 frozen data rows in the behavior path for zero benefit.
- **B1 keeps `typeRecall`** (single blank, unused by the B1 session flow) purely so segment reviews + checkpoints work unchanged; the path-checkpoint prompt gets a B1 before/blank/after rendering branch.
- **Phase-0 device gate:** cloze + rolePlay must be device-checked on 2–3 handwritten German lessons BEFORE any Codex batch — the mobile interaction contract shapes viable segment lengths, so content can't precede it.
- **German is the B1 pilot** (owner verifies natively); Spanish and the rest wait. Guided-progress persistence (localStorage-only at 300 lessons/language) escalated from out-of-scope to a named owner decision.

## 2026-07-16 — B1 §8 owner sign-off + Phase-0 build decisions
- **Owner signed off all six §8 decisions** (voice, 2026-07-16): spine/anchors, delayed-complication flow, embedded grammar ("okay better not" to standalone grammar lessons), German pilot + device gate, **progress persistence stays localStorage-only through the B1 era** (no users yet; Supabase-persisted progress explicitly deferred, owner open to it later), TTS cadence unchanged.
- **B1 matchPairs draws from `lessonItems`, not `phraseChunks`** — the design's step 2 anchors lexis from the WHOLE episode (6–8 items), and you₁'s chunks alone under-serve the complication vocabulary. A1/A2 keep chunk pairs (frozen behavior). Item-keyed `chunk`-surface audio falls back to browser speech until the B1 TTS batch covers those keys.
- **The pre-lesson surfaces must honor the delayed-production contract too:** TodayHero previews them₁ (not the corePhrase) and the B1 scene/hero resolve `situation` to the learner's base language (the legacy situation.de convention stays for A1/A2 — frozen behavior).
- **RolePlay aggregate status is never 'passed' until BOTH turns pass** (review HIGH: a single turn's 'passed' status unlocked the session footer). Per-turn 'passed' maps to 'idle' in the aggregate.
- **Cloze→type equivalence is summed per blank:** one Check press adds one attempt per unresolved blank it evaluates; fallback = any blank's chips used after a miss.
- **Rejected (review finding 8): gating segment-2 review / path check / trophy links on partial paths** — they land on graceful "unavailable" screens, the 3-lesson state is transient Phase-0 reality, and the consumers fill in when P1 completes. Owner informed instead.
- **Validator carries stage-gates, not just bans:** war/hatte + es gab legal from P1 L4, modal Präteritum from P1 L6, free in later paths; anchor-targeting blanks for closed-class paths (P2/P4/P7/P8) must match the class whitelist, not just the blank kind; pattern "drawn from the episode" = every token of ≥1 example inside one turn.


## 2026-07-17 — Japanese TTS batch + Japanese Library Tier 1 decisions
- **Owner approved the paid ja guided TTS batch via AskUserQuestion** (A1+A2 in one go, 8,320 chars, 897 clips). **ja A1+A2 ids are now TTS-FROZEN** — corePhrase/chunks/trophyWord text edits need a regeneration plan; both module headers say so.
- **ja roster order alternates F/M-leaning voices** (Akane/Koichi/Konoha/ishibashi) for variety only — ja content is gender-free by spec, so no roster constraint (unlike Russian). A2 profiles continue the rotation at offset 10 (seeder default) so adjacent A1/A2 paths never share a voice.
- **Russian TTS stays blocked by design, not by omission:** public.voices has zero ru rows; the seeder deliberately has NO russian entry and carries a comment pointing to tmp\A2_RUSSIAN_VOICE_GENDER_PLAN.md (>=2F+>=2M, odd-F/even-M). Never seed ru with a partial or unmapped roster.
- **Japanese Library orthography contract** (mirrors the guided-ja spec, judged per-word): natural everyday register a native would use on a picture card; kanji for core domestic animals/body/nature words, katakana for species and loanwords, kana where that is the norm; never romaji; nouns citation form, verbs dictionary form, adjectives plain form; feeling-states may be natural predicates (お腹がすいた).
- **Sense authority = category context + ko/ru, not de/fr:** the source data carries machine-translation sense errors (seal=Siegel, honey=Schatz, fine=gut...); ja follows the pictured concept and documents the divergence in reviewNote instead of copying the error.
- **Near-duplicate source pairs get deliberately differentiated ja terms** (mouse/rat, crocodile/alligator, tangerine/mandarin/satsuma, checkout/cash-register, bill/invoice, reservation/booking) even where everyday ja collapses them — the app dedupes identical terms per level, and a silent collapse would drop cards. Each such split carries needsReview + a note for native arbitration.
- **Library ja ships status experimental** (like ru/ko/ceb) and stays UNCOMMITTED until the in-flight Codex adversarial review of the 1,850 terms is arbitrated.

## 2026-09-03 — Platform hardening audit decisions
- **Audit method:** read-only auditors find, Fable re-verifies every Critical/High by hand and implements personally (no implementer subagents on money/auth/data paths). Reports are the record; the charter's §4 table is the disposition of every finding.
- **Direct client INSERT into `words` / `generation_jobs` is gone for good** (policies dropped + INSERT revoked from `authenticated`); every writer is a SECURITY DEFINER RPC or the service role. Any future feature that needs a new row type goes through an RPC, never a table grant.
- **Pricing/routing/path columns are worker-owned:** `decks.deck_type|user_id|target_language|source_kind|curriculum_*`, every `generation_jobs` column, and `words.word_slug|deck_id|generation_job_id|user_id|metadata|original_input|curriculum_entry_term|suno_*` reject non-trusted UPDATE. The runner re-reads them at bootstrap, so a user-writable copy is a price/path-traversal vector. Rejected alternative: fixing only the runner (would leave the job-row vector open).
- **vercel.json uses `rewrites`+`headers`, never the legacy `routes` key again** (it silently excludes headers). CSP ships report-only first and is enforced only after a quiet week on every surface. `X-Frame-Options: DENY` (the only same-origin iframe is in the unshipped landing experiment). HSTS with includeSubDomains — remove it if an HTTP-only subdomain ever appears.
- **Fail-closed where money moves, refund where the user got nothing:** Lens and Speak debits are refunded on ≥500 provider failures (422 "model refused" keeps the debit); the cron endpoint is 503 without `CRON_SECRET`; `hasActiveSubscription` and quota (under `API_QUOTA_REQUIRE_ENFORCED`) fail closed on missing config; a second checkout is blocked while a session is `checkout_completed`.
- **Cached profile opens the route gate** (stale-while-revalidate); a cold cache still gates so onboarding decisions are made on real data. Router transitions are OFF (`unstable_useTransitions={false}`) so the 300 ms-delayed loader gives feedback during chunk downloads — the app was designed around that loader.
- **Declined A-13** (auth before body in guided-transcribe): the contract test encodes body-before-auth deliberately and Content-Length bounds the cost.
- **Deferred to the owner, not silently chosen:** PKCE on web (breaks password-reset links opened on another device), signup credits before email confirmation, dropping `admin_pin`, Stripe dispute clawback, classic-skin deletion, LFS for `public/`.
- **The guided corpus split (D-01) is the next hardening session, not a side edit** — 29 importers over a 66k-line data module; the guided test chain (G3) must be green before touching it.

## 2026-09-06 — Home refinement decisions
- Retain the approved D-02 First Light visual direction and every wave-rendering file. Improve placement, semantic controls and task flow within it.
- Valid word/lang Generate links default to an explicit Standard picture-card review. Automatic paid generation is rejected: price and intent remain visible before submission. Rename/style/Premium are optional below the primary action.
- The picture door continues creating a separate word-named picture deck; disclose New deck in the review. In-place enrichment of the stream card would need a different server contract and is deferred.
- A ready stream can substitute for a slow guided mission after 800ms, and replace a temporary Preparing fallback. A stream commitment expires when no word is usable. Lesson/recall commitments otherwise stay stable.
- Desktop lanes use viewport-relative spread while sampling the unchanged wave at the displayed X. Phone world-lane math stays fixed. Hidden collision controls cannot be Next candidates.
- Both Home sheets share modal focus/inert/restore behavior and own Cosmos theme tokens in their body portals. The previous absence of a focus trap is superseded by this accessibility fix.
- First-run stream access, queue ordering, paid ru/ja voices, pearls/filter remain explicit product choices. Remote hardening setup stays unverified until evidence exists; source changes alone do not prove production configuration.

## 2026-09-07 — Reliability and accounting hardening
- Owner authorized direct implementation, SQL/config changes and commit/deploy for Lens identity/mixed receipts, Live reconnect billing and remaining hardening. Preserve waves and the unrelated WordTide diff. ⚠️ superseded 2026-09-26: the WordTide diff was preserved in `55e8729b` and the file removed in `5fe493c1`.
- Separate identities from display names: Lens deck identity is user/language scoped; UI reconciles exact client-ID save outcomes, never count-based guesses.
- Live retries reuse one stored encrypted credential/ten-minute reservation. No untrusted browser-connected attestation or refund. Refund abandoned no-secret blocks through authenticated maintenance. This does not create a trusted provider socket-duration ceiling.
- Refund exact generation operations and original credit buckets once. Worker failures carry operation fences; expired plan credits remain expired. Ambiguous old accounting is flagged for reconciliation rather than guessed.
- Stripe order and financial accounting are separate. Older invoice payments still enter the idempotent ledger; canceled/expired allowance is not resurrected and its refund cannot claw unrelated credits. Durable customer/checkout reservations survive lost responses. Keep old RPC signatures during rolling deployment.
- One server request clock begins before auth/body/quota; compensation has a short fresh signal under the final hard cap. One client deadline covers auth/fetch/body, without automatic spending retries. Use iOS15-safe signal checks.
- Canonical persona registry resolves Speak instructions on server. New clients send IDs; legacy tuples must match exactly. The unused custom-script roleplay network mode is rejected; Today guided roleplay remains unchanged.
- Guided data split is now implemented and semantically verified (2500 lessons/250 paths). This supersedes the September3 deferral. Authored source stays intact; generated runtime data must be regenerated and checked together.
- Compatible dependency updates resolve npm vulnerabilities. React Router7.18.3 removed unstable_useTransitions, so the unsupported BrowserRouter prop was removed; the complete Speak/Lens route fixture matrix passes. This supersedes the earlier explicit-prop instruction.
- Durable IndexedDB recall receipts precede network delivery. Account switches, deadlines and skewed device clocks must not strand the queue or duplicate a result.
- No automatic workspace deletion until a deck-level admission/deletion lease exists. No CAPTCHA dashboard-only activation without a working client integration. No blind repair of historical migration history and no automated Supabase invoice payment.

## 2026-09-07 — Honor the Today critic cap and preserve the unmet visual target

The owner requested fresh critics, an 8+ standard and at most three rounds.
The independent scores are 7.0, 7.6 and 7.8. Ship the verified improvements under
standing scoped release authorization, while recording that visual acceptance
is still open. Do not round up, replace a critic to obtain a pass, or silently
run a fourth round. Keep the remaining Trophy wording/wrapping/grouping and
small-phone overview spacing issues as the concrete next design scope. No new
raster assets are needed to solve these layout and clarity problems.

## 2026-10-03 — Expand B1 through reviewed staged episodes

- Start with English, Spanish and French and reuse the approved seven-step German B1 episode engine. The first concrete milestone is ten complete episodes per language plus the full 100-lesson progression/trophy allocation; later beats remain proposals. Do not present this as complete B1, B2 or C coverage.
- Keep drafts outside the active registry until runtime data, all twelve explanation editions, the additive phrase catalog and audio agree. Never rewrite applied September migrations or shipped lesson identities to make new content fit.
- Preserve Multilingual v2 and the existing voice rotation for the proposed batch. The v4 Creative promotion is for the web/mobile products, not a second API budget. The owner authorized at most 200,000 ElevenLabs credits; this is a ceiling, not a spending target. Voice multipliers and provider access remain unverified.
- HTTP 401 `missing_permissions` is not an invalid key. The saved key matches the owner's stated suffix and needs account/model/voice read scopes for the cost check. Keep secrets out of chat and committed artifacts.
- Audio planning must make no production writes, including generation-run ledger rows. Include vocabulary-item clips in the snapshot; they use chunk/item coordinates. Freeze source and snapshot hashes, reject missing surfaces, and test saved manifests against regenerated inventory. An eventual executor needs durable per-attempt budget reservations and no blind retry after an ambiguous charge.

## 2026-10-03 — Reuse entry docs for repository navigation

Keep working rules in AGENTS and the feature/skill/check map in frontend/README.md. Link to source constants for changing provider and locale facts; mark historical investigations where readers enter them. This reduces duplicate authority and wrong-directory searches observed in the session retrospective without adding another mandatory startup document. The workspace/app repository boundary and its ignore rules remain intentional.

## 2026-10-03 — Local v4 generation and separate promotional allowance

- Supersedes the earlier proposed Multilingual v2 choice and permission block: the owner enabled provider/history reads, requested v4, selected Serafina for English refreshes, and clarified 400,000 credits including the separate 200,000 web promotion. The API campaign has a durable 200,000 cap shared across manifests; useful reviewed content takes priority over exhausting credits.
- Generate individual API phrase files. Settle actual receipt charges, which can be discounted, while reserving a verified standard-price upper bound. Never fit a billing formula from a few samples, automatically retry an ambiguous request, or create another ledger to reset the cap. Local audio preparation does not approve production SQL or storage publication.
- New Spanish B1 uses verified es-ES Emilio. The legacy ID labelled Lia resolves to Colombian Marcela, so copying that label would mismatch the Spain content. Frozen text and existing recordings remain unchanged.
- The owner accepts later web-promotion compilations and careful cuts. Preserve exact text, original audio, history receipt and source coordinates; combine alignment with quiet waveform gaps and pause retention. Every cut still needs listening, including candidates with quiet boundaries. Uncertain timing stays flagged; no automatic replacement of lesson audio.

## 2026-10-03 — Italian/Portuguese staging and local receipt recovery

- Stage ten Italian and ten Brazilian Portuguese B1 episodes under Fable's own progression and exact arbitration. Italian keeps formal Lei and gender-neutral avere narration; Portuguese keeps você with gender-neutral learner production. Form cues must match a whole visible subject before the blank; hidden earlier answers cannot provide it. The remaining full-tier maps stay proposals.
- Fable distinguished Portuguese noun-trophy story-memory recalls from grammatical form blanks. The latter still require one valid grammatical answer. The current seven-step B1 flow omits recall; revisit its documented distractor caveats before activating that step rather than silently applying a different interpretation now.
- A progress reader interfered with saving one paid Spanish receipt under SQLite's default journal/zero timeout. Use WAL with FULL synchronization and a bounded busy timeout; close audit reads before hashing files. Recover a failed save through an exact, unique provider-history match and retained charge/audio evidence, then explicitly reconcile the existing ledger row. Never regenerate the phrase or reset the campaign to work around it.

## 2026-11-07 — Language selection and alphabet practice

- Expose all twelve released A1/A2 targets through the same Home, Library and Today choices. Show Media for the current target, including an empty collection when a learner switches to a new language. The enrolled languages and available choices share a click-operated menu.
- Offer script practice beside the next lesson. Learners can start with Hangul, hiragana or Cyrillic and return to their course whenever they choose. Bundle recorded symbols so these introductory exercises work on devices without a suitable speech voice.
- Only grade a match when both columns offer distinguishable choices in the learner's base language. Omit ambiguous pairs and move to the next exercise when fewer than two remain. Selectable path levels follow the runtime curriculum registry.

## 2026-11-07 — Recorded audio for alphabet examples and Hangul Build

- Ship local TTS Hub recordings for the Japanese and Russian example words and the Hangul blocks that need them. Reuse matching Korean recordings and keep human recordings for kana and Cyrillic letters. A learner can tap to hear the same clip on phones with different installed voices. Label the new voice as synthetic beside its playback control.
- Generate the exact set of recordings the interface can request and verify the decoded MP3s before release. Preserve the start and end of the signal so quiet final consonants survive trimming.

## 2026-11-07 — First internal iPhone release

- Package the released React app with all Script Lab recordings. Verify production auth access before building and compare the native copy and signed archive with the fresh iOS payload. The Mac owns signing and upload. Internal release completion requires Apple processing and access for the owner's tester group.

## 2026-11-07 — Signed-in iPhone and provider release gates

- Preserve the approved app design and existing fixed navigation; repair safe-area clearance, WebKit focus zoom and in-flight editing. Do not disable accessibility zoom or replace the app architecture to compensate for small text inputs.
- Include real signed-in shell fixtures in every iOS web build. Require native keyboard/layout evidence and separately report provider readiness. Signed-out launch, file integrity, mocked calls and worker liveness are insufficient evidence of a working full app.
- Fail immediately on deterministic provider auth/payment rejection and ambiguous timeout; do not hide it behind repeated calls. Keep infrastructure failures eligible for existing Lens refunds and log only sanitized status/classification. Credentials/billing recovery is operational work, not a reason to switch models or bypass auth.

## 2026-11-07 — Text-card pronunciation and successful edits

- Keep the existing device-speech fallback for Text cards and remove calls to the legacy audio route that never shipped. Restoring basic saves does not justify introducing a new paid pipeline or pretending a recording was regenerated.
- A headword edit invalidates its prior recording atomically. Every playback fallback must respect source-text identity, including case, while translation-only edits retain existing recordings. Home caches include content identity and keep the current sheet's recording until Next.

## 2026-12-02 — First illustrated Worlds release

- Enter from Today and open the course target’s book when available. Give every story its ending before optional recall. Load generated illustrations as static panels and keep narration off so reading carries no generation cost. The ten four-page originals have a separate editorial identity from October’s sixteen unpublished six-page books.

## 2026-12-02 — Adult Worlds editions

- Let learners choose After Hours from the bookshelf. Each romance ends in a line someone might use on a date. The original NUDECUDE photograph opens by deliberate choice on the third page and closes on navigation. The reader can complete the exercise with either illustration. The owner deferred saving story lines to Word Stream pending further review. The optional third-page presentation was superseded by the owner's correction below.

## 2026-12-02 — The portrait is the ending

- After Hours follows the sitter through the decision to pose and the making of her portrait. Turning the final page displays the credited nude study automatically. The adult shelf describes the ending, and the preceding page names the portrait on its page-turn button. Rewritten adult books get a fresh bookmark edition. Recall still follows the story.

## 2026-12-02 — A beginner entry in every After Hours language

- Give each language one four-page sitting at each level from A1 to B2. The photograph determines the events leading up to the final page. Use the learner’s base language to carry the A1 narrative so a first-time reader can work on a single greeting, color or direction. Offer three word choices immediately at A1, with free typing available. Offer recall from every adult page and return the reader to the same place.

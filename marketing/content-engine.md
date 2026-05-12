# Content Engine — The AI Flywheel

The asymmetric advantage at $500. The founder is an AI power user. This document is the operating system for producing 5–10 short-form videos per day across TikTok, Instagram Reels, YouTube Shorts, and Pinterest Idea Pins — at near-zero marginal cost.

---

## 1. Output targets

| Platform | Posts/day | Format | Purpose |
|---|---|---|---|
| TikTok | 3–5 | 7–15s vertical | Volume + algorithm signal + Shop traffic |
| Instagram Reels | 3–5 | repurposed from TikTok | Audience overlap, saves > views |
| YouTube Shorts | 3–5 | repurposed from TikTok | SEO long-tail, AdSense-eligible later |
| Pinterest Idea Pins | 1–2 | original or repurposed | Gift-search seasonality, evergreen |
| **Daily total** | **10–17 posts** | | |

**Rule:** never make a video for one platform. Every shoot generates ≥4 cuts.

---

## 2. Content pillar grid (5 × 5 = 25 evergreen concepts)

Each pillar gets 5 hook variants. Rotate. Re-shoot the winners with new hooks.

### Pillar A — Mechanism education
The science-but-not-medical hook. Builds authority.

1. "Why rosemary actually does something on the scalp" (ingredient, not claim)
2. "The difference between a face *oil* and a face *serum*" (educate the category)
3. "Castor oil is sticky on purpose — here's how to use it without the mess"
4. "What 'cold-pressed' means and why your $7 oil isn't"
5. "Jojoba is not an oil, it's a wax. That's why it doesn't clog pores."

### Pillar B — Ritual ASMR
The dropper, the amber bottle, the slow pour. Sirocco's visual signature.

1. Dropper pull → wrist swatch → glow
2. Pre-wash scalp massage (POV, no face)
3. Spoolie through brow + lash, vanity light
4. Three bottles on linen, hands lifting and pouring
5. "20-minute timer" overlay on Pinterest hair ritual

### Pillar C — Identity transformation
Sells "who you become," not "what it does."

1. "POV: you became the girl with the shiniest hair in the room"
2. "POV: your friends ask what filter you're using"
3. "How a $19 oil replaced my $80 [competitor]"
4. "Soft-girl energy starts at the dropper, not the makeup"
5. "Tell me you have dry ends without telling me you have dry ends"

### Pillar D — Founder story
The Moroccan ritual, the batch craft, the why.

1. "Why I made this — my grandmother's argan jar"
2. "Inside batch SS-260601 — 500 bottles, hand-labeled"
3. "Why I refuse to add fragrance at launch"
4. "What 'small batch' actually means (I show you)"
5. "Mistakes I made on batch 1 — and why batch 2 is different"

### Pillar E — Social proof
Customers, affiliates, comments-as-content.

1. UGC compilation set to a trending audio
2. "They said it wouldn't work" — reply-to-comment video
3. "Read your reviews" — founder reads top reviews on camera
4. Stitch a creator post with a behind-the-scenes follow-up
5. "5-star Etsy reviews this week" rotating text overlay

---

## 3. The hook factory

Hooks are 80% of short-form performance. Use Claude (or a similar model) to generate **50 hook variants per pillar per week**.

### Hook formulas (prompt these)

- **POV** — "POV: you found the bottle that fixed [problem without naming it as a medical thing]"
- **Specific number** — "The 20-minute ritual / The $14 duo / The 3-ingredient blend"
- **Authority subversion** — "Estheticians don't want you to know about this Moroccan ritual"
- **Personal stake** — "I tried [thing] for 14 days. Day 7 was the turning point."
- **Identity tell** — "Tell me you have [hair/skin type] without telling me"
- **Replacement frame** — "The $19 oil that replaced my $80 [adjacent category]"
- **Open loop** — "This is what I do *before* my hair routine starts"
- **Contrarian** — "Stop using argan oil on your face. Use this instead."
- **Visual reveal** — "Watch what happens at second 7" (then deliver at second 7)
- **Question** — "Why is no one talking about pre-wash hair oils?"

### Claude prompt template (paste-ready)

```
You are writing TikTok hooks for a botanical hair/face/body oil brand called Sirocco.
Compliance: NEVER use the words: growth, regrow, longer, thicker, anti-aging,
wrinkle, acne, scar, dark spot, treat, cure, heal, retinol, collagen, DHT,
follicle, lash serum, brow serum, hair loss, alopecia.

Acceptable: shine, glow, glossy, soft, dewy, glass-skin look, conditioned,
groomed, ritual, batch, cold-pressed, fragrance-free.

Product context: [paste H1 / H2 / H3 spec from research/hero_skus_h1_h2_h3.md]

Generate 50 hooks using these formulas: POV, specific number, authority
subversion, personal stake, identity tell, replacement frame, open loop,
contrarian, visual reveal, question. Each hook ≤ 9 words.
```

---

## 4. Production stack (zero-to-low marginal cost)

| Function | Tool | Cost | Notes |
|---|---|---|---|
| Hook generation | Claude (free or Pro) | $0–$20/mo | Use the prompt above |
| Voiceover | ElevenLabs free tier | $0 | 10k chars/mo free; use founder voice for trust content, AI voice for B-roll narration |
| B-roll video | Sora / Runway / Pika (whichever fits monthly budget) | $0–$20/mo | Ingredient close-ups, "before bed → morning" sequences, ritual shots |
| AI image | Midjourney / DALL-E / Flux | $10/mo | Pinterest Idea Pin covers, Etsy listing photo references |
| Editing | CapCut (free) | $0 | TikTok-native templates |
| Repurposing | Opus Clip / Descript free tier | $0 | Cut long-form founder content into 10+ short clips |
| Captions | CapCut auto-captions | $0 | Critical: 85% of TikTok beauty viewers watch with sound off until hook lands |
| Scheduling | Metricool / Later free tier | $0 | Cross-post Reels + Shorts from TikTok upload |

**Real founder content (phone, vanity, daylight) outperforms pure-AI content for trust pillars (D, E). Use AI for scale on pillars A, B, C.**

---

## 5. The compliance gate (non-negotiable)

Every caption, voiceover, and on-screen text passes through this gate **before publishing**.

### The Claude-powered review prompt

```
You are a compliance reviewer for Sirocco, a cosmetic botanical oil brand sold
on Etsy and TikTok Shop. Review the following caption/voiceover/on-screen text.

FORBIDDEN words/phrases (block these and any synonym):
growth, regrow, regrowth, longer, thicker, anti-aging, wrinkle, acne, scar,
dark spot, treat, treats, cure, cures, heal, heals, retinol alternative,
collagen booster, DHT blocker, follicle stimulator, lash serum, brow serum,
hair loss, alopecia, dandruff, eczema, psoriasis, sun protection, SPF,
brightening, lightening, fades, repairs damaged hair, prevents breakage,
prevents shedding, anti-inflammatory, detox, lymphatic, pain.

ACCEPTABLE language:
shine, healthy-looking shine, glow, glossy look, conditioned, conditioning,
softens, soft feel, smooths the appearance of, glass-skin look, dewy look,
fragrance-free, cold-pressed, small-batch, ritual, groomed brows,
glossy-looking lashes, supple-feeling skin, moisturizes, satin finish.

Input: [paste caption here]

Output exactly one of:
APPROVED — [paste caption unchanged]
REWRITE — [paste corrected caption that delivers the same emotional hook
using only ACCEPTABLE language]
```

**Run every script through this before recording.** This is the single biggest brand-life-extending habit.

---

## 6. Posting cadence

| Time (local) | Slot | Pillar mix |
|---|---|---|
| 7:00–9:00 AM | Morning ritual slot | B (ritual ASMR), C (identity) |
| 11:00 AM–1:00 PM | Lunch scroll | A (mechanism), D (founder) |
| 5:00–7:00 PM | Commute / evening | C (identity), E (social proof) |
| 9:00–11:00 PM | Bedtime "GRWB" slot | B (ritual ASMR), H2 ("Glass Skin" overnight) |

Friday 5–8 PM and Sunday 10 AM–noon are highest-conversion windows for beauty in 2025–2026. Schedule drops there (see `BILLIONAIRE_TEAM_REPORT.md` §7 Week 4).

---

## 7. Signal hunting (what to double down on)

The metric that predicts purchase intent on TikTok beauty content is **save rate** (saves ÷ views), not likes or follows.

Track in a simple sheet weekly:

| Post | Views | Save rate | Comment rate | Click-to-shop rate |
|---|---|---|---|---|
| (one row per post) | | (>1.5% = winner) | (>3% = winner) | (>0.8% = winner) |

**Action rule:** Any post with save rate >1.5% gets:
1. Re-shot with 3 new hook variants
2. Cross-posted to Reels + Shorts within 24 hours
3. Promoted with $20–$50 Spark Ads spend (whitelisted from the creator if affiliate-sourced)

---

## 8. Pinterest play (the sleeper)

Pinterest is the highest-converting platform for **gift-search** beauty buyers. Idea Pins built from TikTok B-roll cost nothing extra.

- 1 Idea Pin/day. Cover image is a still from the ritual ASMR pillar.
- Title format: "[Number] [Adjective] [Noun] for [Outcome]" e.g. "3-Step Glass Skin Ritual for Dewy Mornings"
- Description: include the hero SKU name and price point. Pinterest users search like Google.
- Reserve $20 of the budget for Promoted Pin on the top-performing Idea Pin.

---

## 9. KPI snapshot (weekly review)

| Metric | Target by Day 30 |
|---|---|
| Total posts shipped | 200–300 |
| Cumulative impressions across platforms | 5M+ |
| Save rate (avg across top 20% posts) | >2% |
| TikTok follower count | 5,000–25,000 |
| Top single video views | >100,000 |
| Compliance-gate rejection rate | tracked, target <30% (above means the hook factory needs sharper prompting) |

---

## 10. What to NOT do

- **Don't post without the compliance gate.** A claim takedown costs more than 60 days of content.
- **Don't outsource the founder pillar.** AI cannot replace a founder talking to camera. Save 1 hour/week of real face time.
- **Don't chase trending audios with the brand product.** Use trending audio for ritual ASMR only. Identity and mechanism pillars use original/quiet audio so the hook reads.
- **Don't go viral on the wrong SKU.** If a video on a non-hero SKU pops off, prepare a redirect: pin a comment + bio link to the closest hero SKU.

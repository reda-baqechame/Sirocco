# Funnel — Owned Channels, Bundles, Retention

Affiliates are the engine. Owned channels are the moat. By Day 30, ≥20% of revenue must come from owned sources (Shopify, email, SMS, subscription). This is what survives any TikTok Shop policy change.

---

## 1. The funnel shape

```
TikTok / Reels / Pinterest content
        ↓
Affiliate-driven TT Shop click  ────────→  H3 ($14 lash duo) purchase
        ↓                                          ↓
Shopify warm-traffic landing                  Klaviyo flow triggers
        ↓                                          ↓
Email + SMS capture (10% pop-up)         Bundle upsell (H1 + H2 + body) at $49
        ↓                                          ↓
Klaviyo nurture sequence                  "Monthly Ritual" subscription at $39/mo
        ↓                                          ↓
Repeat purchase  ←──────────────────────  Win-back flow
```

Every step is instrumented. The funnel exists in three places: TikTok Shop (H3 entry), Shopify (bundles + subscription), Etsy (search-demand customers). Email + SMS knit them together.

---

## 2. Entry product (the trojan horse)

**H3 — Lash Whisper Duo, $14.**

Why H3 is the doorway:
- Cheapest impulse purchase in the line.
- The seed product for affiliate-driven discovery (per `affiliate-playbook.md`).
- Buyer leaves with the email address — that's the asset.

Every H3 order triggers the email capture (Shopify) or the email request prompt (Etsy post-purchase message; Etsy doesn't allow direct marketing emails without consent — use the order confirmation message to invite signup at sirocco.com for "the ritual library").

---

## 3. AOV multipliers — bundles

### The Sirocco Ritual ($49)
- Contents: H1 Mermaid Pre-Wash + H2 Glass Skin + Lightweight Body Oil
- Standalone retail total: $19 + $24 + $18 = $61
- Bundle discount: ~20%
- Positioning: "Hair. Face. Body. One ritual."
- Target AOV lift: 40–60% per `ETSY_NATURAL_BEAUTY_INTELLIGENCE_REPORT.md`

### The Gift Apothecary ($24, exists in `final_7_products.md` as Discovery Trio at $19)
- Reposition the existing Discovery Trio as **the default gift**.
- Add: optional handwritten card (+$3, ~$0.50 marginal cost), gift-wrap upgrade (+$4, ~$0.75 marginal cost).
- Photography: include a "gifting" lifestyle shot per Etsy listing.

### The Glow Duo ($39)
- Contents: H2 Glass Skin + Pure Argan Oil
- Standalone: $24 + $15 = $39, sold as duo at $39 (no discount — pure positioning play)
- Target: face-oil shoppers who want a "morning + night" pair

---

## 4. Subscription — The Monthly Ritual ($39/month)

The compounding asset. Locks LTV. Smooths inventory planning.

- **Offer:** 1 hero SKU + 1 rotating 10 ml mini, shipped on Day 1 of each month.
- **Price:** $39/month. Free shipping. Cancel anytime.
- **Hero rotation:** Month 1 = H1, Month 2 = H2, Month 3 = Lightweight Body Oil, Month 4 = H1 again with a fresh 10 ml mini variant.
- **Marketing surface:** small "Subscribe & Save" toggle on every hero SKU product page. Klaviyo flow nudges 1-time buyers to subscribe after their second purchase.
- **Why this works:** beauty oils have a natural 30-day usage cycle. The subscription is calendar-matched. Cancellation rates in the beauty oil category typically settle around 8–12% monthly — that's a 9-month LTV.

---

## 5. Klaviyo flows (free tier supports up to 250 contacts; upgrade triggers at ~1,000)

### Flow 1 — Welcome series (3 emails, sent post-signup before first purchase)
1. **Hour 0:** "Welcome to Sirocco — 10% off your first ritual" + brand origin story + 1 ritual GIF
2. **Day 2:** "Which ritual is yours?" — quiz-style 3-button card (Hair / Face / Body). Routes to relevant hero SKU.
3. **Day 5:** "What 'small-batch' actually means" — founder voice, batch-number transparency, social proof block

### Flow 2 — Post-purchase (5 emails over 30 days, triggered on first order)
1. **Hour 1:** Order confirmation + "Your batch is SS-26[XXXX]" trust line
2. **Day 2:** "How to use your oil" — ritual GIF specific to the purchased SKU
3. **Day 7:** Bundle upsell — "Complete the ritual" (H1 + H2 + body)
4. **Day 14:** "Quick favor?" — review request (Etsy or Shopify, depending on origin)
5. **Day 28:** "Subscription saves 12%" — Monthly Ritual pitch

### Flow 3 — Browse abandonment (1 email + 1 SMS)
- **30 min after exit:** Email with the viewed SKU + "still thinking about it?"
- **24h after:** SMS with a 10% one-time code (only if email unopened)

### Flow 4 — Cart abandonment (2 emails)
- **1 hour:** "Your ritual is waiting" + cart preview
- **23 hour:** "Last call — your batch ships tomorrow" + scarcity line

### Flow 5 — Win-back (1 email, triggered at 45 days post-last-order)
- **Subject:** "Your hair misses you" (or "Your skin misses you," based on prior purchase category)
- **Body:** 15% off + reminder of the ritual benefit + new-batch announcement

---

## 6. SMS strategy (high-impact, low-frequency)

| Trigger | SMS |
|---|---|
| Post-signup welcome | "Welcome to Sirocco. Use SIROCCO10 for 10% off." (one-time) |
| Browse abandon (24h, email unopened) | "Still on your mind? Here's 10% off: [link]" |
| Drop announcement (T-minus-1h) | "Batch SS-26[XXXX] drops in 1 hour. 500 made." |
| Drop announcement (final 4h) | "Final 4 hours on Batch SS-26[XXXX]. [link]" |

**Rule:** never more than 2 SMS in any 7-day window. SMS fatigue kills LTV faster than email fatigue.

---

## 7. Retargeting (the $50 line in the budget)

Cold paid acquisition burns $500 in days. Retargeting on warm audiences is where this budget earns out.

| Audience | Platform | Budget | Asset |
|---|---|---|---|
| Video viewers >50% (last 14d) | TikTok | $20 | Top organic affiliate video (Spark Ad) |
| Site visitors (last 7d), no purchase | Meta (IG) | $15 | Bundle carousel ad |
| Abandoned cart (last 3d) | Meta (IG) | $15 | "Your ritual is waiting" static |

Stop these immediately if ROAS <2.0 after 72 hours. Re-allocate to whichever channel is producing.

---

## 8. Shopify configuration (the brand-owned home)

The Shopify theme is already scaffolded per `README.md`. To support the funnel:

- **Homepage:** Hero shot = H1 ritual video (8s loop). CTA = "Start the ritual" → hero SKU collection.
- **Hero SKU pages:** Bundle prompt above add-to-cart ("Complete the ritual — save $12"). Subscription toggle below price.
- **Cart drawer:** Free-shipping threshold at $39 (covers single hero SKU, drives bundle attach).
- **Post-purchase upsell:** One-click "Add a 10ml mini for $7" on the thank-you page.
- **Email capture:** 10% pop-up on first visit (delay 15s, dismissible). "Get the ritual guide" lead magnet.

---

## 9. Etsy → Shopify hand-off (legally and policy-safely)

Etsy doesn't allow you to email customers for marketing. To pull Etsy buyers into the owned funnel:
- Pack-in card in every order: **"Get the Sirocco ritual guide at sirocco.com"** with a QR code → Shopify landing page that captures email in exchange for the PDF.
- **Etsy thank-you message:** "Want batch-drop notifications? Join us at sirocco.com." No discount mentioned (Etsy disallows steering with discounts).
- Etsy customers who opt-in via Shopify land in the same Klaviyo flow as TikTok Shop buyers.

---

## 10. KPI snapshot (weekly review)

| Metric | Day 14 | Day 30 |
|---|---|---|
| Email list size | 300 | 3,000 |
| Welcome series open rate | >35% | >40% |
| Welcome → first purchase conversion | >5% | >8% |
| Post-purchase upsell take rate (bundle) | >3% | >7% |
| Subscription start rate (% of buyers who subscribe) | >2% | >5% |
| Owned-channel revenue share | 10% | **≥20%** |
| Repeat purchase rate (30-day) | tracked | >15% |
| Email-attributed revenue per recipient | $0.20 | $0.50 |

---

## 11. The Day-30 owned-asset moat

By Day 30, the brand should have:
- **3,000+ email subscribers** (worth ~$1.50 each in beauty = ~$4,500 of latent value)
- **150+ subscribers paying $39/mo** = ~$5,850/mo recurring
- **Shopify CVR ≥ 2.5%** with retargeting infrastructure live
- **Klaviyo flows producing ≥20% of monthly revenue** with zero ongoing variable cost

That is the asset that lets the brand survive any single-channel shock and compound past the 30/hr target into a sustainable run-rate.

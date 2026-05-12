# Inventory Burst Plan — Week 3 Manufacturing Ramp

The existing inventory plan in `research/final_7_products.md` (124 units total) is built for cautious validation. The 30 sales/hour target needs a deliberate ramp during Week 3 so that the Day 28–30 spike has stock to convert.

This plan supersedes the lean default ONLY if Week 1 + Week 2 signals trigger it. Otherwise the lean plan stands.

---

## 1. Trigger gates — when to execute the burst

Execute the Week-3 burst **only** if all three are true at end of Day 14:

| Gate | Threshold |
|---|---|
| TikTok views (rolling 7d) | ≥250,000 |
| Affiliate posts live | ≥10 |
| Cumulative sales | ≥75 |

If any gate misses: defer the burst. Reseed creators per `marketing/affiliate-playbook.md` §10. The brand survives a missed window; an inventory overbuy at $500 working capital does not.

---

## 2. Burst targets (Days 15–21)

| SKU | Burst units | Why this number |
|---|---|---|
| **H3 — Lash Whisper Duo** | **600–1,000** | The seed product. Highest expected velocity. Lowest unit cost. |
| **H1 — Mermaid Pre-Wash** | **300** | Hero pull. Affiliate winners may rotate from H3 to H1 by Day 18. |
| **H2 — Glass Skin Glow Oil** | **200** | Highest AOV per unit. Lowest velocity expected of the three. |
| Existing 7 SKUs (per `final_7_products.md`) | hold at 124 baseline + reorder by sell-through rule | Original plan remains valid for the apothecary spine. |
| **Burst total** | **1,100–1,500 units** | |

**Raw-material check (do this Day 14):**
- 600 H3 duos × 20 ml = 12 L total — needs ~8 L castor oil, ~3 L jojoba, ~1 L argan, vitamin E
- 300 H1 × 50 ml = 15 L — needs ~10 L jojoba/grapeseed, ~3 L argan, ~1.5 L castor, ~0.5 L rosemary EO
- 200 H2 × 30 ml = 6 L — needs ~4 L jojoba, ~1.5 L rosehip, ~0.5 L argan

Existing argan stock in `etsy-launch/argan-stock/` (3L confirmed per earlier docs) covers H1 but **not** the H2 + apothecary argan demand. Reorder raw argan + bottles by **end of Day 15** to keep the 7-day production window.

---

## 3. Packaging — the long-lead item

The packaging order is the riskiest dependency. Order on **Day 14**, not Day 15.

| Item | Qty | Source rule |
|---|---|---|
| 50 ml amber droppers (for H1) | 350 (with breakage buffer) | Same SKU as existing rosemary pre-wash bottle |
| 30 ml amber droppers (for H2) | 250 | Same SKU as existing rosehip face oil bottle |
| 10 ml tubes with spoolies (for H3) | 1,300 (2 per duo + 10% buffer) | Same SKU as existing brow/lash oil tube |
| Duo cartons (for H3) | 700 | New SKU — order Day 14 with rush shipping |
| Hero-family labels (`#2E2A28` espresso-noir color band) | 1,200 (printed sets) | Extends `design/labels/SIROCCO_LABEL_SYSTEM.md` |
| Oil-proof outer shippers | 1,500 | Standard SKU, locally sourced |
| Pack-in cards ("get the ritual guide at sirocco.com" + QR) | 1,500 | Print Day 14, deliver Day 17 |

---

## 4. Production schedule (Days 15–21)

| Day | Action |
|---|---|
| 14 | Confirm gates. Place raw oil + packaging + duo carton orders. Print labels and pack-in cards. |
| 15 | Receive partial raw materials. Begin H3 fill (highest volume, simplest formula). |
| 16 | Continue H3. Receive duo cartons. Begin labeling H3 stock. |
| 17 | Complete H3 fill (600 units). Begin H1 fill. |
| 18 | Complete H1 fill. Begin H2 fill. |
| 19 | Complete H2 fill. Quality check (leak test, label adhesion, dropper flow). |
| 20 | Final QC + batch-code stamping (`SS-26[XXXX]-MERMAID-01`, `SS-26[XXXX]-GLASS-01`, `SS-26[XXXX]-LASH-01`). |
| 21 | Stock locked. Burst inventory ready for Day 22–30 drop window. |

---

## 5. The batch-drop mechanic (the fallback that is also a feature)

If manufacturing lags or raw-material lead-time slips: do not apologize. **Use scarcity as the brand story.**

- Frame every Sirocco release as a **dated batch** with a fixed number of units (already established by the `SS-YYMMDD-PRODUCTNAME-01` code system in `design/labels/SIROCCO_LABEL_SYSTEM.md`).
- The drop language is: "Batch SS-26[XXXX] — only [N] made. When this batch is gone, the next ships in [date]."
- A sold-out batch is **not** a stockout. It's a content moment. UGC post-template: "ran out of Sirocco again — joining the next waitlist."
- Pre-order mechanic on Shopify (Shopify has native pre-order via apps; the Bold Subscriptions / Shopify Subscriptions free tier supports waitlist).

This means the burst plan in §2 is the *floor*, not the target. If we hit 1,500 units of stock, we frame it as "the largest batch we've ever made." If we hit 600 units, we frame it as "limited drop."

---

## 6. Fulfillment plan (the constraint nobody plans for)

At 30 sales/hour sustained, a solo founder cannot pack orders. Even during a 4-hour spike (120 orders), pack time is the bottleneck.

| Volume | Plan |
|---|---|
| 0–50 orders/day | Founder packs. ~3 min/order. |
| 50–150 orders/day | Founder + 1 temp packer ($15/hr × 4 hrs/day = $60/day). Reserve $80 of budget. |
| 150–500 orders/day (drop spike) | Hire a fulfillment service or local consolidator. ShipBob, ShipMonk, or a local 3PL — onboard *before* Week 4. |
| 500+ orders/day | The 3PL is mandatory. Negotiated rate ~$3–$4/order. |

**Onboarding a 3PL takes 5–10 business days.** Start the conversation on Day 14 — at the same time as the inventory burst gate decision. Even if you don't activate the 3PL, the relationship is the insurance.

---

## 7. Shipping economics

- Average order: 1 hero SKU (~150 g shipped) or 1 bundle (~400 g shipped)
- US domestic ground (USPS Ground Advantage): $4.50–$7.00 per order
- Free-shipping threshold on Shopify: $39 (matches the bundle and subscription pricing)
- Etsy ships at the buyer-pays default; the listing price includes a shipping subsidy buffer per `research/final_7_products.md`.

**Shipping subsidy ($1–$2 per order) is the largest hidden cost.** Already baked into the 60–75% gross margin model.

---

## 8. What we are NOT manufacturing

- No new SKUs beyond H1, H2, H3 during the burst.
- No fragrance variants. Fragrance-free at launch is the brand stance (per `final_7_products.md`).
- No oversized bottles (no 100 ml). Hero SKUs match the existing apothecary line bottle sizes.

---

## 9. Post-burst (Day 22+)

Once the burst inventory is staged:
- Stop ordering raw materials until 60% sell-through on hero SKUs.
- Track sell-through hourly during the Day 28–30 drop.
- Pre-announce **Batch 2** (`SS-26[XXXX+30]-...`) via email + SMS the moment Batch 1 hits 80% sold.
- Batch 2 production plan is drafted Day 25 based on Day 22–24 velocity.

---

## 10. The honest cost ceiling

The burst plan above can cost **$800–$1,500** in raw materials + packaging — more than the founder's $500 budget. This is intentional.

- The burst is funded by **revenue from Days 1–14** (target: $1,500–$2,500 GMV × ~65% gross margin × ~80% cash conversion = $750–$1,300 cash available).
- If Days 1–14 revenue undershoots, the gates in §1 won't trigger and the burst doesn't happen. **The cash discipline is built in.**
- The original 124-unit lean plan is the safety net.

This is what a billionaire team would call "self-funding the scale-up moment." The system is designed so that the only way to authorize the burst is to have already earned the cash to pay for it.

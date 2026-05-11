import fs from "node:fs/promises";
import path from "node:path";
import { SpreadsheetFile, Workbook } from "@oai/artifact-tool";

const outputDir = path.resolve("outputs/sirocco_etsy_launch");
await fs.mkdir(outputDir, { recursive: true });

const workbook = Workbook.create();
const dashboard = workbook.worksheets.add("Dashboard");
const assumptions = workbook.worksheets.add("Assumptions");
const skus = workbook.worksheets.add("SKU Economics");
const daily = workbook.worksheets.add("Daily Tracker");
const inventory = workbook.worksheets.add("Inventory");
const bundles = workbook.worksheets.add("Bundles");
const buy = workbook.worksheets.add("Buy List");
const compliance = workbook.worksheets.add("Compliance");

const titleFill = "#163D36";
const accentFill = "#CFAE70";
const lightFill = "#F6F2EA";

function title(sheet, range, text) {
  const r = sheet.getRange(range);
  r.merge();
  r.values = [[text]];
  r.format = { fill: titleFill, font: { bold: true, color: "#FFFFFF", size: 16 }, horizontalAlignment: "left" };
}

function header(range) {
  range.format = { fill: accentFill, font: { bold: true, color: "#1B1B1B" }, wrapText: true, horizontalAlignment: "center" };
}

function widths(sheet, values) {
  values.forEach((w, i) => {
    sheet.getRangeByIndexes(0, i, 1, 1).format.columnWidthPx = w;
  });
}

const skuRows = [
  ["Pure Argan Oil", 16.95, 19.95, "1 oz", 5, 5, 1.35, 1.55, 0.45, 0.75, "Fastest conversion of existing argan stock"],
  ["Rosemary Argan Hair Oil", 16.95, 21.95, "2 oz", 5, 5, 2.15, 1.8, 0.45, 1.0, "Strong demand, crowded, no growth claims"],
  ["Argan Black Seed Rosehip Face Oil", 19.95, 25.95, "1 oz", 5, 5, 3.25, 1.55, 0.45, 1.0, "Premium niche, fragrance-free"],
  ["Argan Camelina Body Oil", 14.95, 18.95, "2 oz", 3, 3, 2.05, 1.8, 0.45, 0.8, "Unscented first; stop if slow"],
  ["Argan Discovery Set", 14.95, 19.95, "3 x 2 dram", 5, 5, 1.1, 2.25, 0.75, 1.0, "Safety valve for trial buyers"],
];

title(assumptions, "A1:B1", "SIROCCO Corrected Argan-First Launch Assumptions");
assumptions.getRange("A3:B14").values = [
  ["Budget cap CAD", 300],
  ["Inventory buy cap CAD", 280],
  ["Cash buffer CAD", 20],
  ["Existing argan stock ml", 3000],
  ["Estimated first-batch argan used ml", 538.5],
  ["Etsy listing fee", 0.2],
  ["Etsy transaction fee", 0.065],
  ["Payment processing %", 0.03],
  ["Payment flat fee", 0.25],
  ["Margin safety buffer", 0.2],
  ["Bundle discount", 0.15],
  ["Launch date", new Date("2026-05-02T00:00:00")],
];
header(assumptions.getRange("A3:B3"));
assumptions.getRange("B3:B7").format.numberFormat = "#,##0.00";
assumptions.getRange("B8:B12").format.numberFormat = "0.0%";
assumptions.getRange("B14").setNumberFormat("yyyy-mm-dd");
assumptions.getRange("A16:B24").values = [
  ["Source", "Use"],
  ["Etsy rosemary argan market", "Demand/pricing pressure for hair oil"],
  ["Etsy pure argan market", "Crowding and commodity pricing risk"],
  ["Etsy rosehip/argan and rosehip markets", "Face oil pricing context"],
  ["Etsy body oil sample listing", "Discovery/sample-set demand proof"],
  ["Etsy Creativity Standards", "Handmade/original-photo requirements"],
  ["Etsy Cosmetics Ingredients Policy", "Ingredient and medical-claim risk"],
  ["Etsy reselling help", "Do not resell unchanged supplier goods"],
  ["Supplier documents", "SDS/COA/lot/invoice retention"],
];
header(assumptions.getRange("A16:B16"));

title(skus, "A1:R1", "SKU Unit Economics - Corrected Argan-First Launch");
skus.getRange("A3:R8").values = [
  ["SKU", "Launch Price", "Target Price", "Unit Size", "Visible Qty", "Pre-fill Qty", "Ingredient COGS", "Packaging COGS", "Label/Misc", "Labor", "Total COGS", "Etsy Fees", "20% Buffer", "Floor Price", "Net After Fees", "Profit/Unit", "Margin", "Launch Rule"],
  ...skuRows.map(r => [...r.slice(0, 10), null, null, null, null, null, null, null, r[10]]),
];
header(skus.getRange("A3:R3"));
skus.getRange("K4").formulas = [["=SUM(G4:J4)"]];
skus.getRange("K4:K8").fillDown();
skus.getRange("L4").formulas = [["=Assumptions!$B$8+(B4*Assumptions!$B$9)+(B4*Assumptions!$B$10)+Assumptions!$B$11"]];
skus.getRange("L4:L8").fillDown();
skus.getRange("M4").formulas = [["=K4*Assumptions!$B$12"]];
skus.getRange("M4:M8").fillDown();
skus.getRange("N4").formulas = [["=(K4*(1+Assumptions!$B$12)+Assumptions!$B$8+Assumptions!$B$11)/(1-Assumptions!$B$9-Assumptions!$B$10)"]];
skus.getRange("N4:N8").fillDown();
skus.getRange("O4").formulas = [["=B4-L4"]];
skus.getRange("O4:O8").fillDown();
skus.getRange("P4").formulas = [["=O4-K4"]];
skus.getRange("P4:P8").fillDown();
skus.getRange("Q4").formulas = [["=P4/B4"]];
skus.getRange("Q4:Q8").fillDown();
skus.getRange("B4:C8").format.numberFormat = "$#,##0.00";
skus.getRange("G4:P8").format.numberFormat = "$#,##0.00";
skus.getRange("Q4:Q8").format.numberFormat = "0.0%";

title(buy, "A1:F1", "Corrected Buy List and Spend Guardrails");
buy.getRange("A3:F18").values = [
  ["Category", "Item", "Target Qty", "Max Spend CAD", "Priority", "Rule"],
  ["Oil", "Castor oil", "16 oz", 12, 1, "Hair oil support"],
  ["Oil", "Jojoba oil", "250 ml / 8 oz", 22, 2, "Hair, face, body"],
  ["Oil", "Black seed / black cumin oil", "125 ml / 4 oz", 24, 3, "Face oil"],
  ["Oil", "Rosehip seed oil", "125 ml / 4 oz", 18, 4, "Face oil"],
  ["Oil", "Rosemary essential oil", "15 ml", 9, 5, "Use at 0.5%; save SDS/COA"],
  ["Oil", "Camelina seed oil", "16 oz", 18, 6, "Body oil; cut if budget breaks"],
  ["Oil", "Vitamin E / tocopherol", "2 oz / 60 g", 14, 7, "All blends"],
  ["Packaging", "1 oz amber dropper bottles", "24", 38, 8, "Pure argan and face oil"],
  ["Packaging", "2 oz amber dropper bottles", "24", 38, 9, "Hair and body oil"],
  ["Packaging", "2 dram amber vials", "30", 50, 10, "Discovery sets; cut first if over budget"],
  ["Packaging", "Oil-resistant labels", "1 pack", 15, 11, "Required"],
  ["Packaging", "Shrink bands / tamper seals", "1 pack", 8, 12, "Required trust signal"],
  ["Do not buy", "Batana / grapeseed / fragrance / mascara tubes", "0", 0, 99, "Not in first argan launch"],
  ["Buffer", "Do not spend", "Cash reserve", 20, 0, "Leave unspent"],
  ["Total planned max", "", "", null, "", "Formula excludes buffer"],
];
header(buy.getRange("A3:F3"));
buy.getRange("D4:D17").format.numberFormat = "$#,##0.00";
buy.getRange("D18").formulas = [["=SUM(D4:D16)"]];
buy.getRange("D18").format.numberFormat = "$#,##0.00";
buy.getRange("A20:B22").values = [["Check", "Result"], ["Under inventory cap?", null], ["Buffer remaining?", null]];
header(buy.getRange("A20:B20"));
buy.getRange("B21").formulas = [["=IF(D18<=Assumptions!$B$4,\"OK\",\"OVER CAP\")"]];
buy.getRange("B22").formulas = [["=Assumptions!$B$3-D18"]];
buy.getRange("B22").format.numberFormat = "$#,##0.00";

title(daily, "A1:K1", "30-Day Sell-Through Tracker - Corrected SKUs");
daily.getRange("A3:K3").values = [["Day", "Date", "Pure Argan", "Hair Oil", "Face Oil", "Body Oil", "Discovery Set", "Total Units", "Gross Sales", "Favorites", "Trigger / Notes"]];
for (let i = 0; i < 30; i++) {
  const row = 4 + i;
  const date = new Date("2026-05-02T00:00:00");
  date.setDate(date.getDate() + i);
  daily.getRange(`A${row}:K${row}`).values = [[i + 1, date, 0, 0, 0, 0, 0, null, null, 0, ""]];
  daily.getRange(`H${row}`).formulas = [[`=SUM(C${row}:G${row})`]];
  daily.getRange(`I${row}`).formulas = [[`=C${row}*'SKU Economics'!$B$4+D${row}*'SKU Economics'!$B$5+E${row}*'SKU Economics'!$B$6+F${row}*'SKU Economics'!$B$7+G${row}*'SKU Economics'!$B$8`]];
}
daily.getRange("K10").values = [["Day 7: revise first photo/title/tags for zero-sales SKUs with fewer than 5 favorites"]];
daily.getRange("K17").values = [["Day 14: launch bundles if total sell-through is below 25%"]];
daily.getRange("K24").values = [["Day 21: convert slow blends into discovery minis"]];
daily.getRange("K33").values = [["Day 30: clearance bundle for filled units only"]];
header(daily.getRange("A3:K3"));
daily.getRange("B4:B33").setNumberFormat("yyyy-mm-dd");
daily.getRange("I4:I33").format.numberFormat = "$#,##0.00";

title(inventory, "A1:I1", "Inventory Control - Corrected SKUs");
inventory.getRange("A3:I8").values = [
  ["SKU", "Visible Qty", "Pre-filled Units", "Sold Units", "Remaining Filled", "Raw Flexible Units", "Sell-Through", "Status", "Action"],
  ["Pure Argan Oil", 5, 5, null, null, 35, null, null, "Bundle if slow; do not discount first"],
  ["Rosemary Argan Hair Oil", 5, 5, null, null, 10, null, null, "Restock 2-3 after sale"],
  ["Argan Black Seed Rosehip Face Oil", 5, 5, null, null, 15, null, null, "Keep premium and fragrance-free"],
  ["Argan Camelina Body Oil", 3, 3, null, null, 7, null, null, "Stop filling if weak"],
  ["Argan Discovery Set", 5, 5, null, null, 35, null, null, "Use as safety valve"],
];
header(inventory.getRange("A3:I3"));
["C", "D", "E", "F", "G"].forEach((col, idx) => {
  const row = 4 + idx;
  inventory.getRange(`D${row}`).formulas = [[`=SUM('Daily Tracker'!${col}4:${col}33)`]];
});
inventory.getRange("E4").formulas = [["=MAX(C4-D4,0)"]];
inventory.getRange("E4:E8").fillDown();
inventory.getRange("G4").formulas = [["=IF(C4=0,0,D4/C4)"]];
inventory.getRange("G4:G8").fillDown();
inventory.getRange("H4").formulas = [["=IF(G4>=0.8,\"Restock\",IF(G4>=0.25,\"Watch\",\"Push\"))"]];
inventory.getRange("H4:H8").fillDown();
inventory.getRange("G4:G8").format.numberFormat = "0.0%";

title(bundles, "A1:H1", "Bundle Builder and Floor Check");
bundles.getRange("A3:H6").values = [
  ["Bundle", "Components", "Regular Value", "15% Bundle Price", "Floor Check", "Trigger Day", "Use When", "Notes"],
  ["Argan Hair Ritual", "Pure Argan + Rosemary Argan Hair Oil", null, null, null, 14, "Hair oil gets favorites but no checkout", "Hero should be hair oil"],
  ["Face Ritual", "Pure Argan + Face Oil", null, null, null, 14, "Face oil or pure argan is slow", "Keep fragrance-free premium angle"],
  ["Clearance Ritual", "Pure Argan + Hair Oil + Face Mini", 51.85, 39.95, null, 30, "Filled units remain", "No free shipping unless margin allows"],
];
header(bundles.getRange("A3:H3"));
bundles.getRange("C4").formulas = [["='SKU Economics'!B4+'SKU Economics'!B5"]];
bundles.getRange("C5").formulas = [["='SKU Economics'!B4+'SKU Economics'!B6"]];
bundles.getRange("D4").formulas = [["=C4*(1-Assumptions!$B$13)"]];
bundles.getRange("D5").formulas = [["=C5*(1-Assumptions!$B$13)"]];
bundles.getRange("E4").formulas = [["=IF(D4>=('SKU Economics'!N4+'SKU Economics'!N5),\"OK\",\"LOW\")"]];
bundles.getRange("E5").formulas = [["=IF(D5>=('SKU Economics'!N4+'SKU Economics'!N6),\"OK\",\"LOW\")"]];
bundles.getRange("E6").formulas = [["=IF(D6>=39.95,\"OK\",\"CHECK\")"]];
bundles.getRange("C4:D6").format.numberFormat = "$#,##0.00";

title(compliance, "A1:D1", "Compliance Checklist");
compliance.getRange("A3:D18").values = [
  ["Area", "Requirement", "Status", "Notes"],
  ["Claims", "No hair growth, acne, eczema, dark spots, or disease claims", "", ""],
  ["Ingredients", "Ingredient list matches actual formula", "", ""],
  ["Labels", "Net contents present and exact", "", ""],
  ["Labels", "External use only", "", ""],
  ["Labels", "Patch test before use", "", ""],
  ["Labels", "Business/contact info present", "", ""],
  ["Labels", "Batch/date code present", "", ""],
  ["Production", "Anhydrous only", "", ""],
  ["Production", "Tools sanitized", "", ""],
  ["Production", "No fragrance in face oil", "", ""],
  ["Etsy", "Original product photos only", "", ""],
  ["Etsy", "Hand-blended truthfully disclosed", "", ""],
  ["Supplier", "Invoice/SDS/COA/lot saved", "", ""],
  ["Canada", "Cosmetic notification reviewed if selling in Canada", "", ""],
  ["Pricing", "No discount below tracker floor price", "", ""],
];
header(compliance.getRange("A3:D3"));

title(dashboard, "A1:H1", "SIROCCO Corrected Argan-First Etsy Dashboard");
dashboard.getRange("A3:B12").values = [
  ["Metric", "Value"],
  ["Budget cap CAD", null],
  ["Planned max spend CAD", null],
  ["Cash buffer after planned max", null],
  ["First-batch argan used ml", null],
  ["Argan remaining flexible ml", null],
  ["Visible units at launch", null],
  ["Launch revenue if visible units sell", null],
  ["Units sold so far", null],
  ["Sell-through vs pre-filled", null],
];
header(dashboard.getRange("A3:B3"));
dashboard.getRange("B4").formulas = [["=Assumptions!B3"]];
dashboard.getRange("B5").formulas = [["='Buy List'!D18"]];
dashboard.getRange("B6").formulas = [["=Assumptions!B3-B5"]];
dashboard.getRange("B7").formulas = [["=Assumptions!B7"]];
dashboard.getRange("B8").formulas = [["=Assumptions!B6-Assumptions!B7"]];
dashboard.getRange("B9").formulas = [["=SUM('SKU Economics'!E4:E8)"]];
dashboard.getRange("B10").formulas = [["=SUMPRODUCT('SKU Economics'!B4:B8,'SKU Economics'!E4:E8)"]];
dashboard.getRange("B11").formulas = [["=SUM(Inventory!D4:D8)"]];
dashboard.getRange("B12").formulas = [["=B11/SUM('SKU Economics'!F4:F8)"]];
dashboard.getRange("B4:B6").format.numberFormat = "$#,##0.00";
dashboard.getRange("B7:B9").format.numberFormat = "#,##0.0";
dashboard.getRange("B10").format.numberFormat = "$#,##0.00";
dashboard.getRange("B12").format.numberFormat = "0.0%";

dashboard.getRange("D3:G8").values = [
  ["SKU", "Launch Price", "Profit/Unit", "Margin"],
  ["Pure Argan", null, null, null],
  ["Hair Oil", null, null, null],
  ["Face Oil", null, null, null],
  ["Body Oil", null, null, null],
  ["Discovery", null, null, null],
];
header(dashboard.getRange("D3:G3"));
dashboard.getRange("E4").formulas = [["='SKU Economics'!B4"]];
dashboard.getRange("E4:E8").fillDown();
dashboard.getRange("F4").formulas = [["='SKU Economics'!P4"]];
dashboard.getRange("F4:F8").fillDown();
dashboard.getRange("G4").formulas = [["='SKU Economics'!Q4"]];
dashboard.getRange("G4:G8").fillDown();
dashboard.getRange("E4:F8").format.numberFormat = "$#,##0.00";
dashboard.getRange("G4:G8").format.numberFormat = "0.0%";
dashboard.getRange("A15:B19").values = [
  ["Trigger", "Action"],
  ["Day 7", "Revise photo/title/tags for weak SKUs"],
  ["Day 14", "Launch 15% bundles if sell-through below 25%"],
  ["Day 21", "Convert slow blends into discovery minis"],
  ["Day 30", "Clearance bundle filled units only"],
];
header(dashboard.getRange("A15:B15"));

const chart = dashboard.charts.add("bar", dashboard.getRange("D3:F8"));
chart.title = "Launch Price and Profit by SKU";
chart.hasLegend = true;
chart.xAxis = { axisType: "textAxis" };
chart.yAxis = { numberFormatCode: "$#,##0" };
chart.setPosition("D11", "H25");

for (const sheet of [dashboard, assumptions, skus, daily, inventory, bundles, buy, compliance]) {
  sheet.showGridLines = false;
}
widths(dashboard, [200, 160, 25, 170, 120, 120, 100, 120]);
widths(assumptions, [270, 240]);
widths(skus, [210, 95, 95, 95, 85, 85, 100, 100, 90, 80, 95, 95, 95, 95, 100, 95, 80, 260]);
widths(daily, [55, 110, 95, 95, 95, 95, 110, 95, 100, 80, 420]);
widths(inventory, [230, 90, 110, 90, 115, 120, 90, 90, 300]);
widths(bundles, [160, 260, 120, 130, 100, 90, 250, 280]);
widths(buy, [110, 250, 130, 110, 80, 340]);
widths(compliance, [110, 420, 120, 260]);

dashboard.getRange("A3:B12").format = { fill: lightFill };
dashboard.getRange("A15:B19").format = { fill: lightFill, wrapText: true };
daily.getRange("K4:K33").format = { wrapText: true };
skus.getRange("R4:R8").format = { wrapText: true };
inventory.getRange("I4:I8").format = { wrapText: true };
compliance.getRange("A4:D18").format = { wrapText: true };

skus.freezePanes.freezeRows(3);
daily.freezePanes.freezeRows(3);
inventory.freezePanes.freezeRows(3);
buy.freezePanes.freezeRows(3);
compliance.freezePanes.freezeRows(3);

await workbook.render({ sheetName: "Dashboard", autoCrop: "all", scale: 1, format: "png" });
await workbook.render({ sheetName: "SKU Economics", autoCrop: "all", scale: 1, format: "png" });
await workbook.render({ sheetName: "Daily Tracker", range: "A1:K18", scale: 1, format: "png" });

const errors = await workbook.inspect({
  kind: "match",
  searchTerm: "#REF!|#DIV/0!|#VALUE!|#NAME\\?|#N/A",
  options: { useRegex: true, maxResults: 100 },
});
console.log(errors.ndjson);

const check = await workbook.inspect({
  kind: "table",
  range: "Dashboard!A1:H25",
  include: "values,formulas",
  tableMaxRows: 25,
  tableMaxCols: 8,
});
console.log(check.ndjson);

const xlsx = await SpreadsheetFile.exportXlsx(workbook);
await xlsx.save(path.join(outputDir, "SIROCCO_ETSY_30_DAY_TRACKER.xlsx"));

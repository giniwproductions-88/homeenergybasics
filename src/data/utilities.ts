// src/data/utilities.ts
// Utility / program-administrator data model — first-class entity.
// Mirrors incentives.ts conventions: status enum, ISODate stamps, sources
// array rendered on-page.
//
// DATE FIELDS (parity with incentives.ts, 2026-07-20):
//   lastVerified — last checked against primary sources. Playbook rule 1:
//     set only after a real verification pass with quoted source text.
//   lastUpdated  — last actual content change to this entity's data/page.
//   Records the edit, not a verification: moves whenever rendered content
//   changes, needs no source, and is independent of lastVerified.
//   Both monotonic — never move backward.
// Entries with lastVerified: "" are SCHEMA STUBS and must not ship until
// verified (shippedUtilities() gates on this).

import type { StateCode } from "./incentives";

type Digit = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9";
export type ISODate = `${number}-${Digit}${Digit}-${Digit}${Digit}`;

export type UtilitySlug =
  | "xcel-energy"
  | "efficiency-maine"
  | "duke-energy"
  | "tva-energyright"
  | "fpl"
  | "smud";

// "administrator" covers non-utility program operators (Efficiency Maine,
// Energy Trust of Oregon, Mass Save, Focus on Energy). Everything lives
// under /heat-pumps/utilities/ regardless of type — the type field exists
// so page copy can describe the entity honestly.
export type UtilityType =
  | "iou" // investor-owned utility
  | "municipal" // muni (SMUD)
  | "coop" // electric cooperative
  | "federal-power" // TVA
  | "administrator"; // statewide efficiency program administrator

export type UtilityStatus = "open" | "limited" | "paused";

export interface UtilitySource {
  label: string;
  url: string;
}

// One entry per state territory. This is the many-to-many join:
// a utility page renders one program section per territory, and each
// territory links back to that state's page.
export interface UtilityTerritory {
  state: StateCode;
  // Whether this territory has an active residential heat pump program.
  // Territories with no program still appear in the service-area list
  // (so a ND Xcel customer landing on the page gets a truthful answer)
  // but get no rebate section.
  hasHeatPumpProgram: boolean;
  // 1-sentence territory note for the service-area table, e.g.
  // "ASHP and dual-fuel rebates via CIP" or "No residential HP rebate".
  note: string;
  // Optional display override for the table's rebate column when a plain
  // Yes/No misleads (e.g. Wisconsin: "Via Focus on Energy").
  rebateLabel?: string;
}

export interface UtilityEntity {
  slug: UtilitySlug;
  name: string; // "Xcel Energy" — full name, used in h1/meta
  shortName: string; // "Xcel" — prose after first reference
  type: UtilityType;
  territories: UtilityTerritory[];
  status: UtilityStatus; // overall: open if any territory program open
  lastVerified: ISODate | ""; // rule-1 gated; "" = unshipped stub
  lastUpdated: ISODate | ""; // last content change; independent of lastVerified
  // 2-3 sentence hub-card summary. Same constraints as state summaries:
  // primary dollar amounts, primary program names, ~350 chars max.
  summary: string;
  sources: UtilitySource[]; // minimum 4, administrator pages first
}

export const utilities: Record<UtilitySlug, UtilityEntity> = {
  // ── PILOT 1 — shipped 2026-07-15 ─────────────────────────────────────
  "xcel-energy": {
    slug: "xcel-energy",
    name: "Xcel Energy",
    shortName: "Xcel",
    type: "iou",
    // Full 8-state territory. No cross-state fact transplants applies to
    // utilities too: MN Xcel rebates say nothing about WI Xcel rebates.
    // All 8 territories verified 2026-07-14 (operator pastes + fetched
    // official PDFs). See XCEL-RESEARCH-HANDOFF-2026-07-14.md for quotes
    // and full rate detail. Order here is canonical presentation order:
    // program states by rebate size, then non-program territories.
    territories: [
      { state: "CO", hasHeatPumpProgram: true, note: "$750–$1,500/heating ton by tier, or $4,000 or $7,500 in Mountain Energy Project towns; most payments paused until 2027; income-qualified support up to full cost" },
      { state: "MN", hasHeatPumpProgram: true, note: "$500–$2,000 for an air-source heat pump, by equipment and customer type; ground source $500 per heating ton" },
      { state: "NM", hasHeatPumpProgram: true, note: "Installer-quoted amounts; electric customers only" },
      { state: "WI", hasHeatPumpProgram: false, rebateLabel: "Via Focus on Energy", note: "No standalone Xcel rebate; statewide program applies" },
      { state: "ND", hasHeatPumpProgram: false, note: "Reduced electric heating rate covers heat pumps; no purchase rebate" },
      { state: "SD", hasHeatPumpProgram: false, note: "Reduced electric heating rate covers heat pumps; no purchase rebate" },
      { state: "TX", hasHeatPumpProgram: false, note: "Efficiency-services program and demand-response credits only" },
      { state: "MI", hasHeatPumpProgram: false, note: "Efficiency rebates route through statewide Efficiency United" },
    ],
    status: "open",
    lastVerified: "2026-07-14",
    lastUpdated: "2026-12-27",
    summary: "Xcel offers heat pump rebates in 3 of its 8 states: $500 to $2,000 for an air-source heat pump in Minnesota, $1,500 per heating ton in most of Colorado (with fuel-burning-system bonus; most payments paused until 2027), and unpublished installer-quoted amounts in New Mexico. Federal 25C/25D credits ended Dec 31, 2025.",
    sources: [
      { label: "Xcel Energy — MN 2025–2026 Rebate Summary", url: "https://xcelnew.my.salesforce.com/sfc/p/1U0000011ttV/a/R300000A6W2f/n3Pt0UyBVKUXs_OoLdTt0myfgOCAQ_NV3f0MMGXy5To" },
      { label: "Xcel Energy — Colorado Heat Pumps", url: "https://co.my.xcelenergy.com/s/residential/heating-cooling/heat-pumps" },
      { label: "Xcel Energy — 2026 Colorado Rebate Summary (effective October 1, 2026)", url: "https://xcelnew.my.salesforce.com/sfc/p/1U0000011ttV/a/R300000VaKHh/LOhy1LXjBUFmC3Wtx5nXUMWKdLrID1qbswR8JUCuM8Q" },
      { label: "Xcel Energy — Minnesota Heat Pumps", url: "https://mn.my.xcelenergy.com/s/residential/heating-cooling/heat-pumps" },
      { label: "Xcel Energy — New Mexico Heat Pumps", url: "https://nm.my.xcelenergy.com/s/residential/heating-cooling/heat-pumps" },
      { label: "Xcel Energy — North Dakota Home Rebates", url: "https://nd.my.xcelenergy.com/s/residential/home-rebates" },
      { label: "Xcel Energy — South Dakota Home Rebates", url: "https://sd.my.xcelenergy.com/s/residential/home-rebates" },
      { label: "Xcel Energy — Texas Home Rebates", url: "https://tx.my.xcelenergy.com/s/residential/home-rebates" },
      { label: "Xcel Energy — Michigan Home Rebates", url: "https://mi.my.xcelenergy.com/s/residential/home-rebates" },
      { label: "Efficiency United (Michigan statewide program; Xcel is a participating utility)", url: "https://eu.clearesult.com/" },
      { label: "Focus on Energy (Wisconsin statewide program)", url: "https://focusonenergy.com" },
    ],
  },

  // ── PILOT 3 — Efficiency Maine (administrator, single territory) ─────
  "efficiency-maine": {
    slug: "efficiency-maine",
    name: "Efficiency Maine",
    shortName: "Efficiency Maine",
    type: "administrator",
    // Statewide program administrator — one territory, all of Maine.
    // Verified 2026-07-16 at rule-1 depth: whole-home rebate matrix
    // (brochure rev 249, 6/24/2026 + live page fetch), HPWH claim form
    // rev 210 (4/22/2026), geothermal page (live fetch — 1/3 of cost up
    // to $3,000, NOT flat), LMI reservation request rev 1/1/2026
    // (low-income supplemental = $3,000 for one unit), loans PDF rev
    // 5-15-2025 (program active; rates verified 7/14 via operator paste).
    territories: [
      { state: "ME", hasHeatPumpProgram: true, note: "$1,000–$9,000 by income and system type; $500 whole-home bonus through Dec 2026" },
    ],
    status: "open",
    lastVerified: "2026-07-16",
    lastUpdated: "2026-09-16",
    summary: "Efficiency Maine, the state's independent efficiency program administrator, pays $1,000–$3,000 per outdoor unit or $3,000–$9,000 for ducted whole-home heat pumps by income tier, plus a $500 bonus through Dec 2026, $1,150 for heat pump water heaters, and Green Bank loans up to $25,000. Federal 25C/25D credits ended Dec 31, 2025.",
    sources: [
      { label: "Efficiency Maine — Whole-Home Heat Pump Rebates", url: "https://www.efficiencymaine.com/whole-home-heat-pump-rebates/" },
      { label: "Efficiency Maine — Heat Pump Rebate Brochure (PDF)", url: "https://www.efficiencymaine.com/docs/Heat-Pump-Rebate-Brochure.pdf" },
      { label: "Efficiency Maine — Heat Pump Water Heater Rebate (PDF)", url: "https://www.efficiencymaine.com/docs/HPWH_Rebate.pdf" },
      { label: "Efficiency Maine — Geothermal Heat Pump Rebates", url: "https://www.efficiencymaine.com/at-home/geothermal/" },
      { label: "Efficiency Maine — LMI Heat Pump Reservation Request (PDF)", url: "https://www.efficiencymaine.com/docs/LMI_Residential_HP_Reservation_Request.pdf" },
      { label: "Efficiency Maine — Home Energy Loans (PDF)", url: "https://www.efficiencymaine.com/docs/EMT-Home-Energy-Loans.pdf" },
      { label: "Maine DOER — Home Energy Rebates (HEAR)", url: "https://www.maine.gov/energy/initiatives/infrastructure/home-energy-rebates" },
    ],
  },

  // ── PILOT 4 — Duke Energy (six states, five programs) ────────────────
  "duke-energy": {
    slug: "duke-energy",
    name: "Duke Energy",
    shortName: "Duke",
    type: "iou",
    // All 6 territories verified 2026-07-20 at administrator depth via
    // operator browser pastes (duke-energy.com serves content by a
    // location cookie; each capture confirmed by the header's state
    // indicator). NC/SC/IN/KY run Smart $aver with per-state tables and
    // effective dates; FL runs the separate Home Energy Improvement
    // program (Home Energy Check prerequisite); OH has NO residential
    // heat pump rebates (post-deregulation menu carries
    // supplier-choice and renewable programs only — affirmative absence
    // captured 7/20).
    // NC and SC re-read 2026-12-25 from operator pastes. FL, IN, KY and OH dates unchanged.
    // SCRAPER NOTE: duke-energy.com bot-blocks fetchers AND cookie-gates
    // jurisdictions — mute-list candidate, human-verify browser cadence
    // like Xcel. Do not add to check-sources.mjs targets.
    // KY HPWH: category offered; amount not captured 7/20 — verify on
    // next Duke touch before quoting a KY HPWH figure anywhere.
    territories: [
      { state: "NC", hasHeatPumpProgram: true, note: "Smart $aver: $350–$900 heat pump replacement, up to $2,500 conversions; $500 HPWH" },
      { state: "SC", hasHeatPumpProgram: true, note: "Same Smart $aver tables as NC; some Greenwood customers aren't eligible" },
      { state: "IN", hasHeatPumpProgram: true, note: "Smart $aver: $400–$700 replacement, up to $3,000 dual-fuel conversion; $350 HPWH" },
      { state: "FL", hasHeatPumpProgram: true, note: "Home Energy Improvement: $500 heat pump, up to $1,000 strip-heat conversion; free Home Energy Check required" },
      { state: "KY", hasHeatPumpProgram: true, note: "Smart $aver: $300–$800 by efficiency tier and replacement timing" },
      { state: "OH", hasHeatPumpProgram: false, note: "No Duke heat pump rebate" },
    ],
    status: "open",
    lastVerified: "2026-07-20",
    lastUpdated: "2026-12-25",
    summary: "Duke Energy pays residential heat pump rebates in 5 of its 6 states: up to $2,500 for conversions in North Carolina and South Carolina, $3,000 in Indiana, $1,000 in Florida, and $800 in Kentucky, plus $350–$800 heat pump water heater rebates. Duke Energy Ohio has no residential heat pump rebate. Federal 25C/25D credits ended Dec 31, 2025.",
    sources: [
      { label: "Duke Energy — Smart $aver Home Improvement Rebates (NC, SC, IN, KY — content set by site location)", url: "https://www.duke-energy.com/home/products/smart-saver" },
      { label: "Duke Energy — Smart $aver Heat Pump Water Heater Rebate (content set by site location)", url: "https://www.duke-energy.com/home/products/smart-saver/heat-pump-water-heater" },
      { label: "Duke Energy Florida — Home Energy Improvement HVAC Replacement", url: "https://www.duke-energy.com/home/products/home-energy-improvement/hvac-replacement" },
      { label: "Duke Energy Florida — Home Energy Improvement Heat Pump Water Heater", url: "https://www.duke-energy.com/home/products/home-energy-improvement/heat-pump-water-heater" },
      { label: "NC DEQ — Energy Saver North Carolina Energy Efficiency Rebates (stacking rules)", url: "https://www.deq.nc.gov/energy-climate/state-energy-office/energy-saver-north-carolina/energy-efficiency-rebates" },
    ],
  },

  // ── PILOT 5 — TVA EnergyRight (federal power, seven states) ──────────
  "tva-energyright": {
    slug: "tva-energyright",
    name: "TVA EnergyRight",
    shortName: "TVA",
    type: "federal-power",
    // Verified 2026-07-20 at rule-1 depth: energyright.com heat-pump page
    // (modified 7/15/26), geothermal page (6/18/26), rebates index
    // (3/28/26), financing (7/13/26), Home Uplift (4/17/26) all fetched
    // live with quotes in session; entity facts (153 LPCs, seven states)
    // quoted from tva.com. The rebate menu is REGION-WIDE and identical in
    // every territory — one program, not seven — which is why the notes
    // repeat: the many-to-many join here carries coverage truth, not
    // program differentiation. Delivery is via local power companies;
    // financing and Home Uplift participation vary by LPC, not by state.
    // TVA pays $900 toward a heat pump water heater through a retail
    // coupon (read 2026-12-24).
    territories: [
      { state: "TN", hasHeatPumpProgram: true, note: "Full EnergyRight menu; TVA serves almost all of the state" },
      { state: "AL", hasHeatPumpProgram: true, note: "Full EnergyRight menu; partial TVA coverage — confirm your local power company is TVA-served" },
      { state: "GA", hasHeatPumpProgram: true, note: "Full EnergyRight menu; partial TVA coverage — confirm your local power company is TVA-served" },
      { state: "KY", hasHeatPumpProgram: true, note: "Full EnergyRight menu; partial TVA coverage — confirm your local power company is TVA-served" },
      { state: "MS", hasHeatPumpProgram: true, note: "Full EnergyRight menu; partial TVA coverage — confirm your local power company is TVA-served" },
      { state: "NC", hasHeatPumpProgram: true, note: "Full EnergyRight menu; partial TVA coverage — confirm your local power company is TVA-served" },
      { state: "VA", hasHeatPumpProgram: true, note: "Full EnergyRight menu; partial TVA coverage — confirm your local power company is TVA-served" },
    ],
    status: "open",
    lastVerified: "2026-12-24",
    lastUpdated: "2026-12-24",
    summary: "TVA EnergyRight pays $500–$800 for ducted heat pumps, $800 for mini splits, $1,500 for geothermal, and $900 off a heat pump water heater region-wide across all seven Valley states, delivered through 153 local power companies. $0-down financing to $20,000 and ~$10,000 average free upgrades via Home Uplift where the LPC participates. Federal 25C/25D credits ended Dec 31, 2025.",
    sources: [
      { label: "TVA EnergyRight — Heat Pump Rebate", url: "https://energyright.com/residential/rebates/heat-pump/" },
      { label: "TVA EnergyRight — Geothermal Heat Pump Rebate", url: "https://energyright.com/residential/rebates/geothermal-heat-pump/" },
      { label: "TVA EnergyRight — Heat Pump Water Heater Coupon", url: "https://energyright.com/residential/heat-pump-water-heater/" },
      { label: "TVA EnergyRight — All Residential Rebates", url: "https://energyright.com/residential/rebates/" },
      { label: "TVA EnergyRight — Financing", url: "https://energyright.com/residential/energy-upgrades-bill-assistance/financing/" },
      { label: "TVA EnergyRight — Home Uplift", url: "https://energyright.com/residential/energy-upgrades-bill-assistance/home-uplift/" },
      { label: "TVA — Public Power Partnerships (153 local power companies)", url: "https://www.tva.com/energy/public-power-partnerships" },
      { label: "Georgia Home Energy Rebates — HEAR Program Updates", url: "https://energyrebates.georgia.gov/hear-program-updates" },
    ],
  },

  // ── PILOT 6 — FPL (IOU, single territory) ────────────────────────────
  fpl: {
    slug: "fpl",
    name: "Florida Power & Light",
    shortName: "FPL",
    type: "iou",
    // Single-territory IOU: most of eastern/southern Florida plus the
    // Northwest Florida region (former Gulf Power). The $200 and $220
    // rebates match on both regional sites (read 2026-12-25). On Call
    // isn't listed on the Northwest site.
    // Verified at rule-1 depth (all fetched live with quotes in session):
    // Residential HVAC Program Standards PDF eff. 9/1/2025 ("$200 per
    // qualifying unit"; SEER2 one point above federal = 15.2 per live
    // page; excludes window units and single-zone mini splits; 2-year
    // re-rebate limit w/ disaster waiver); Ceiling Insulation Standards
    // PDF eff. 9/1/2025 ("$220 per installation"; R<8; an older FPL
    // guide said once per 20 years, and it isn't in the current
    // standards); On Call page (rate card $6 A/C Apr–Oct,
    // $2.75 heat Nov–Mar, $1.50 WH + $1.50 pool year-round; "maximum
    // annual savings is $91.75" — math re-derived exact); programs hub
    // enumerates full residential menu — no HPWH rebate
    // (affirmative absence, Duke-OH class). The contractor portal lists
    // two more programs: Low-Income Renter Pilot (up to $1,000 to the
    // landlord) and Residential Low Income (Community Energy Saver).
    // Company profile: ">6 million customer accounts... ~12 million people."
    // SCRAPER NOTE: fpl.com fetched clean (NOT Xcel-class) — ordinary
    // targets OK. NEVER target source.fpl.com / webdev.fpl.com /
    // www-lc.fpl.com — stale mirrors still serving the old $150 program.
    territories: [
      { state: "FL", hasHeatPumpProgram: true, note: "$200 instant HVAC rebate + $220 ceiling insulation statewide, including Northwest Florida" },
    ],
    status: "open",
    lastVerified: "2026-12-25",
    lastUpdated: "2026-12-25",
    summary: "Florida Power & Light pays a $200 instant rebate on qualifying heat pump and A/C replacements (SEER2 15.2+) and $220 for ceiling insulation, both as invoice credits through Participating Independent Contractors. On Call bill credits run up to $55.75 per year for a heat pump, or $91.75 with a conventional water heater and pool pump. A pilot for landlords of low-income renters pays up to $1,000, but we couldn't confirm it's open. No heat pump water heater rebate. Federal 25C/25D credits ended Dec 31, 2025.",
    sources: [
      { label: "FPL — Residential HVAC Program Standards (PDF, effective September 1, 2025)", url: "https://www.fpl.com/content/dam/fplgp/us/en/save/pdf/residential-air-conditioning-program-standards.pdf" },
      { label: "FPL — Air Conditioning Rebate", url: "https://www.fpl.com/save/programs/ac-rebate.html" },
      { label: "FPL — Residential Ceiling Insulation Program Standards (PDF, effective September 1, 2025)", url: "https://www.fpl.com/content/dam/fplgp/us/en/save/pdf/residential-ceiling-insulation-program-standards.pdf" },
      { label: "FPL — Ceiling Insulation Rebate", url: "https://www.fpl.com/save/resources/ceiling-insulation.html" },
      { label: "FPL — On Call Program", url: "https://www.fpl.com/save/programs/on-call-program.html" },
      { label: "FPL — On Call Terms and Conditions (PDF)", url: "https://www.fpl.com/content/dam/fplgp/us/en/save/pdf/ROC%20Terms%20and%20Conditions.pdf" },
      { label: "FPL — Northwest Florida Programs", url: "https://www.fpl.com/northwest/save/programs.html" },
      { label: "FPL — Low-Income Renter Pilot Program Standards (PDF)", url: "https://partner.fpl.com/content/dam/partner/us/en/images/contractor/pdfs/low-income-renter-pilot-program-standards.pdf" },
      { label: "FPL — Residential Low-Income Weatherization Program Standards (PDF)", url: "https://www.fpl.com/content/dam/fplgp/us/en/partner/pdf/residential-low-income-program-standards.pdf" },
      { label: "FPL — Community Energy Saver", url: "https://www.fpl.com/community/community-power-save.html" },
      { label: "Florida PSC — Order approving FPL's 2025 programs (PDF)", url: "https://www.psc.state.fl.us/library/FILINGS/2025/06985-2025/06985-2025.pdf" },
      { label: "Florida PSC — FPL program status, May 2026 (PDF)", url: "https://www.floridapsc.com/pscfiles/library/filings/2026/02858-2026/02858-2026.pdf" },
      { label: "FPL — Programs and Resources (residential menu)", url: "https://www.fpl.com/save/programs.html" },
      { label: "FPL — Company Profile", url: "https://www.fpl.com/about/company-profile.html" },
      { label: "City of Tallahassee — AC and Heat Pump Rebates (heating savings)", url: "https://www.talgov.com/you/you-products-home-hvac-rebates" },
    ],
  },
  smud: {
    slug: "smud",
    name: "SMUD",
    shortName: "SMUD",
    type: "municipal",
    // Single-territory municipal utility: ~900 sq mi, most of Sacramento
    // County + small adjoining portions of Placer and Yolo counties.
    // Verified 2026-12-24 at rule-1 depth (fetched smud.org program pages,
    // quotes in session). Amounts reflect the February 2026 increase.
    // No income tiers in SMUD's published residential rebate tables.
    territories: [
      { state: "CA", hasHeatPumpProgram: true, note: "$1,000–$3,000 heat pump HVAC and $1,000–$4,000 HPWH by conversion type; up to $5,500 in Go Electric rebates (up to $2,000 of it for a subpanel and circuits)" },
    ],
    status: "open",
    lastVerified: "2026-12-24",
    lastUpdated: "2026-12-25",
    summary: "SMUD, Sacramento's community-owned utility, pays $2,000–$3,000 for gas-to-electric heat pump HVAC conversions and $3,000–$4,000 for heat pump water heaters, plus up to $5,500 in Go Electric rebates (up to $2,000 of it for a subpanel and circuits). With induction, the total is up to ~$9,750 counting $2,000 for a subpanel and circuits, or up to ~$13,250 if you qualify for the full $5,500. Federal 25C/25D credits ended Dec 31, 2025.",
    sources: [
      { label: "SMUD — Heating and Cooling Rebates (heat pump HVAC)", url: "https://www.smud.org/rebates-and-savings/rebates-for-my-home/heating-and-cooling/heat-pump-hvac" },
      { label: "SMUD — Appliance Rebates (heat pump water heater, induction)", url: "https://www.smud.org/rebates-and-savings/rebates-for-my-home/appliances" },
      { label: "SMUD — Heat pump water heater rebates", url: "https://www.smud.org/rebates-and-savings/rebates-for-my-home/appliances/heat-pump-water-heater" },
      { label: "SMUD — Induction rebates", url: "https://www.smud.org/rebates-and-savings/rebates-for-my-home/appliances/induction-cooktop" },
      { label: "SMUD — Go Electric rebates", url: "https://www.smud.org/rebates-and-savings/rebates-for-my-home/go-electric-rebates" },
      { label: "Roseville Today — SMUD raises heat pump rebates (February 2026)", url: "https://rosevilletoday.com/news/sacramento/smud-increases-residential-heat-pump-rebates-federal-credits-expire/" },
      { label: "SMUD — Our service area", url: "https://www.smud.org/about-smud/company-info/our-service-area" },
      { label: "SMUD Contractor Network", url: "https://smudcontractornetwork.org/" },
    ],
  },
};

// Join helper: utilities serving a given state — used by state pages to
// render "Your utility" cross-links, and by the utilities hub.
export function utilitiesForState(state: StateCode): UtilityEntity[] {
  return Object.values(utilities).filter((u) =>
    u.territories.some((t) => t.state === state)
  );
}

// Only utilities with at least one verified, shipped page should surface
// in cross-links. Gate on lastVerified being set.
export function shippedUtilities(): UtilityEntity[] {
  return Object.values(utilities).filter((u) => u.lastVerified !== "");
}

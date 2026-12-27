// Missouri's rebate sheet. The fields are explained in types.ts.
//
// This came from the Missouri page as it stood on December 26, 2026. The rules
// for each co-op are worded from its quotes in _sources/MO/facts.json.
// Every amount has to be proven: node scripts/source-proof.mjs check MO
//
// The questions people ask, the costs, the sales tax week and the winter
// temperatures are in src/app/heat-pumps/states/mo/page.tsx.

import type { Group, Program, Question, Result, Row, StateSheet } from "./types";

const HEAT: Question = {
  q: "What heats your home now?",
  o: [
    ["g", "Gas, propane or oil"],
    ["e", "Electric furnace or baseboard"],
    ["h", "A heat pump"],
  ],
  hint: "heat",
};

/* ------------------------------ the co-ops ------------------------------ */

const NO_GAS = "Don’t want gas or propane? Open “Everything it pays for.”";
const MINI_SPLIT_BACKUP = "Ask whether a mini-split can have electric backup heat. Most of these co-ops say no.";
const DEADLINE = "Ask for the deadline. It’s often 90 days from purchase.";
// For co-ops that give the deadline only on one rebate's form.
const FORM_90_DAYS = "Apply within 90 days of buying a ducted heat pump. For anything else, ask for the deadline.";
const WITHIN_90_DAYS = "Apply within 90 days of purchase.";
const NEXT_YEAR = "Ask whether the amount still applies in 2027.";
const APPROVAL = "ask if you need approval before the work starts";
const OIL = "If you heat with oil, ask whether it can be the backup.";
const RECEIPT = "You may have to show a receipt for the new gas or propane.";
const SE_MA_NO = "It lists $300 for “existing” and $500 for “new,” so ask which one you’d get.";

// Rules that more than one co-op has. Each one is used only where that co-op's
// own saved words say it. See _sources/MO/facts.json.
const HSPF2 = "Ducted heat pumps need at least 8.1 HSPF2.";
const COLD_CLIMATE = "Ducted heat pumps need a cold climate rating of at least 8.1 HSPF2.";
const LAND = "Your home has to be on a permanent foundation on land you own.";
const USAGE = "You have to use at least 6,000 kWh a year.";
const MORE_USAGE = "You have to use more than 6,000 kWh a year.";
const DEALER = "A certified dealer has to install a ducted heat pump.";
// These come from the heat pump application, so they're only about that rebate.
const HOME_AND_USAGE = "For a ducted heat pump, your home has to be on a permanent foundation on land you own, and use more than 6,000 kWh a year.";
const DUCTED_HOME = "For a ducted heat pump, your home has to be on a permanent foundation on land you own.";
const DUCTED_USAGE = "For a ducted heat pump, you have to use more than 6,000 kWh a year.";
const CONTROL = "Its application says you agree to let the co-op control your heating and cooling equipment, now or later. Ask how often it does that.";
const ONE_A_YEAR = "For a ducted heat pump, its online application allows one rebate per home a year. Putting in more than one? Ask first.";
const FORM_REPLACES_MORE = "Its page lists new homes, and replacing electric heat, central air or an air-source heat pump. Its application also allows replacing gas, propane or oil heat, so ask first if that’s you.";
const HALF_COST = "No rebate can be more than half the total cost.";
const NO_ELECTRIC_TWO = "Its mini-splits can’t have electric backup heat. It pays for up to two outdoor units.";
const ALL_THREE = "Ducted heat pumps, mini-splits and geothermal can all replace gas, propane, oil or electric heat, or an older heat pump.";
const FUEL_BACKUP = "A ducted heat pump has to have gas, propane or oil backup heat.";
const LOOPS = "The $750 a ton for geothermal is for a system with new ground loops.";
const INSULATION = "For geothermal, your home needs at least R-38 insulation in the ceiling and R-13 in the walls.";
const REPLACES_GAS = "A heat pump water heater can replace a gas one.";
const OLD_TANK = "If a heat pump water heater replaces an old one, gas or electric, the old one’s efficiency rating has to be below 0.90.";
const WATER_HEATER = "The water heater rebate is for new homes, and for replacing a gas water heater or an electric one with an efficiency rating below 0.90.";

type CoopInput = Omit<Program, "amount"> & { any: Result; deadline?: string };

/** Fills in what every co-op's sheet has in common. */
function coop({ deadline = DEADLINE, ...input }: CoopInput): Program {
  return {
    amount: input.any.big,
    link: `Open ${input.name}’s page`,
    next: [
      input.phone
        ? `Call ${input.name} at ${input.phone} before you buy, and ${APPROVAL}.`
        : `Call ${input.name} before you buy, and ${APPROVAL}.`,
      deadline,
      NEXT_YEAR,
    ],
    rt: "Rules at this co-op",
    // The rows repeat the amount at the top of the sheet, so don't call them "else".
    ...(input.also?.some(([label]) => label === "Ducted heat pump") && { at: "Everything it pays for" }),
    ...input,
  };
}

/** The four rebates every co-op is compared on. */
function rates(ducted: string, miniSplit: string, geothermal: string, waterHeater: string): Row[] {
  return [
    ["Ducted heat pump", ducted],
    ["Ductless mini-split", miniSplit],
    ["Geothermal", geothermal],
    ["Heat pump water heater", waterHeater],
  ];
}

const say = (...sentences: string[]) => sentences.filter(Boolean).join(" ");

/** One rate per ton with the gas or propane backup you have, a higher one if you add it. */
function dualFuel(
  have: string,
  add: string,
  // first is said with every answer. The higher rate's condition is receipt where
  // that's the only rate shown, and topRate, which names it, where both are shown.
  // A home that already has gas or propane sees neither, only who the rate is for.
  {
    first = "",
    topRate = "",
    oil = OIL,
    receipt = RECEIPT,
    electric = "Electric backup heat doesn’t count.",
    higher = "homes that add gas or propane backup heat",
  } = {},
): Pick<Program, "ask" | "any" | "v"> {
  return {
    ask: HEAT,
    any: {
      big: `${have} or ${add} a ton`,
      what: "for a ducted heat pump. Your backup heat decides which one.",
      ...((first || topRate) && { watch: say(first, topRate) }),
    },
    v: {
      g: {
        big: `${have} a ton`,
        what: "if you keep your gas or propane furnace as backup heat.",
        note: `The ${add} a ton in the list is for ${higher}.`,
        watch: say(first, electric, oil),
      },
      e: {
        big: `${add} a ton`,
        what: "but only if you add gas or propane backup heat.",
        watch: say(first, electric, receipt, NO_GAS),
      },
      h: {
        big: `${have} or ${add} a ton`,
        what: `It’s ${have} a ton if your heat pump already has gas or propane backup, or ${add} a ton if you add it.`,
        watch: say(first, topRate, electric, NO_GAS),
      },
    },
  };
}

/** One rate per ton for a replacement and a higher one for a new system. Current heat doesn't change it. */
function replaceOrNew(replace: string, fresh: string, fuels: string): Pick<Program, "any" | "tl" | "tf"> {
  const Fresh = fresh.charAt(0).toUpperCase() + fresh.slice(1);
  return {
    tl: "Replacement or new system?",
    tf: "Ask the co-op which one yours counts as.",
    any: {
      big: `${replace} or ${fresh} a ton`,
      what: `for a ducted heat pump with ${fuels} backup heat.`,
      tiers: [
        ["Replacing a system", `${replace} a ton`],
        ["A new system", `${Fresh} a ton`],
      ],
      watch: say("Electric backup heat doesn’t count.", NO_GAS),
    },
  };
}

const coops: Program[] = [
  coop({
    id: "atchison-holt",
    name: "Atchison-Holt Electric",
    deadline: "Apply within 90 days of buying a ducted heat pump or a mini-split. For anything else, ask for the deadline.",
    status: "open",
    url: "https://ahec.coop/index.php/products-services/rebate-information/",
    applies: "you",
    form: ["https://ahec.coop/index.php/products-services/rebate-information/", "Open the rebate forms"],
    ask: HEAT,
    any: {
      big: "$150 a ton",
      what: "for a heat pump with a rating of at least 17.2 SEER2.",
      watch: "Ask what backup heat is allowed.",
    },
    v: {
      g: {
        big: "$150 a ton",
        what: "for a dual fuel heat pump, which keeps a furnace as backup heat. It needs a rating of at least 17.2 SEER2.",
        watch: "The backup heat has to be gas, propane or oil.",
      },
      e: {
        big: "$150 a ton",
        what: "for an air-source heat pump that replaces electric heat. It needs a rating of at least 17.2 SEER2.",
        watch: "Ask what backup heat is allowed.",
      },
      h: {
        big: "$150 a ton",
        what: "for an air-source heat pump that replaces an older heat pump. It needs a rating of at least 17.2 SEER2.",
        watch: "Ask what backup heat is allowed.",
      },
    },
    rules: [
      "The $150 a ton is the same for a dual fuel heat pump and an air-source heat pump. Its page lists the air-source one for new homes, and for replacing electric heat, central air or an air-source heat pump. The application also allows replacing gas, propane or oil heat, so ask first if that’s you.",
      "A dual fuel heat pump can replace gas, propane, oil or electric heat, or an older heat pump.",
      "Ducted heat pumps and mini-splits both need at least 17.2 SEER2.",
      DEALER,
      HOME_AND_USAGE,
      CONTROL,
    ],
    also: rates("$150 a ton", "$150 per ton", "$750 a ton new, $150 a ton for the indoor unit only", "Half the cost, up to $500"),
    alsoNote: [
      "Its mini-split rebate is for new homes, and for replacing electric heat, central air or an air-source heat pump.",
      "Its geothermal rebate is for new homes, and for replacing electric, natural gas or propane heat, central air or a dual fuel heat pump.",
      "Mini-splits and geothermal systems have to be rated ENERGY STAR Plus 2.",
      WATER_HEATER,
      MINI_SPLIT_BACKUP,
    ],
  }),
  coop({
    id: "black-river",
    name: "Black River Electric",
    deadline: FORM_90_DAYS,
    status: "open",
    url: "https://www.brec.coop/rebate-programs",
    applies: "you",
    form: ["https://claims.incentit.com/Site/PageOpen?uniqueIdentifier=AECI&siteIdentifier=db2df26f-923e-43a4-ae40-98f507286516&accountId=V005161&pageId=789&programFormId=2022", "Apply online"],
    ask: HEAT,
    any: {
      big: "$300 or $500 a ton",
      what: "for a ducted heat pump. Its page describes both amounts as needing new backup heat.",
      watch: "Ask which amount you’d get.",
    },
    v: {
      g: {
        big: "$300 or $500 a ton",
        what: "with gas or propane backup heat.",
        watch: `Its page describes both amounts as needing new backup heat, but its application has a choice for homes that already have a furnace. Ask which amount you’d get. ${OIL}`,
      },
      e: {
        big: "$300 or $500 a ton",
        what: "but only if you add gas or propane backup heat.",
        watch: `Electric backup heat doesn’t count. Ask which amount you’d get. ${NO_GAS}`,
      },
      h: {
        big: "$300 or $500 a ton",
        what: "with gas or propane backup heat.",
        watch: `Electric backup heat doesn’t count. Ask which amount you’d get. ${NO_GAS}`,
      },
    },
    rules: [
      COLD_CLIMATE,
      HOME_AND_USAGE,
      CONTROL,
      ONE_A_YEAR,
    ],
    also: rates("$300 or $500 a ton", "$150 per outdoor unit", "$750 a ton new, $400 a ton for the indoor unit only", "$750"),
    alsoNote: [
      "Its mini-splits have to be ENERGY STAR models without electric backup heat. It pays for up to two outdoor units.",
      "The water heater has to hold at least 40 gallons.",
    ],
  }),
  coop({
    id: "boone",
    name: "Boone Electric",
    status: "open",
    endsOn: "2027-12-31",
    url: "https://booneelectric.coop/energy-solutions/dual-fuel/",
    link: "Open Boone Electric’s dual fuel page",
    applies: "ask",
    form: "none",
    ...dualFuel("$300", "$500", {
      receipt: "",
      higher: "systems with new gas or propane backup heat",
    }),
    next: [
      `Call Boone Electric at 573-449-4181 before you buy, and ${APPROVAL}.`,
      "Ask if you can also get its own rebate, $300 per system for a new install.",
      DEADLINE,
      "Its rebates run through December 31, 2027.",
    ],
    phone: "573-449-4181",
    rules: [
      "The $300 or $500 a ton comes from AECI, the co-op’s power supplier. It’s for a new install or a replacement, and needs at least 8.1 HSPF2.",
      "Boone Electric’s own $300 per system is for a new install, and needs at least 7.5 HSPF2.",
      "Each one pays for up to two systems.",
      LAND,
      USAGE,
      "In its dual fuel program, the co-op puts a switch on the heat pump so it can turn it off and on at busy times. In return, you pay a lower rate to run the heat pump in the colder months. Ask if you have to join to get the rebate.",
      "Its thermostat rebate says you need the co-op’s written consent for backup heat, or you have to repay all your rebates. Ask about that before you claim both.",
    ],
    also: rates("$300 a ton with the gas or propane you have, $500 with new gas or propane backup", "None listed", "$750 a ton", "Half the cost, up to $750"),
    alsoNote: [
      "The rules for these other rebates are on its website under Take Control & Save.",
      "Geothermal has to meet Boone Electric’s installation requirements.",
      "The water heater rebate is for new homes, and for replacing a gas or electric water heater with an efficiency rating below 0.90. It has to be ENERGY STAR certified.",
    ],
  }),
  coop({
    id: "callaway",
    name: "Callaway Electric",
    deadline: FORM_90_DAYS,
    status: "open",
    url: "https://callawayelectric.com/rebates",
    applies: "you",
    form: ["https://claims.incentit.com/Site/PageOpen?uniqueIdentifier=AECI&siteIdentifier=c50588a3-f54f-4afc-9907-f6e7680654e8&accountId=V005029&pageId=1781&programFormId=2022", "Apply online"],
    ask: HEAT,
    any: {
      big: "$300 or $500 a ton",
      what: "for a dual fuel heat pump, which works with a furnace as backup heat. $300 is for replacing a dual fuel heat pump. $500 is for a new installation.",
      watch: `The backup can be gas or propane. ${OIL}`,
    },
    v: {
      g: {
        big: "$500 a ton",
        what: "for a new dual fuel installation, with a furnace as the backup heat.",
        watch: `The backup can be gas or propane. ${OIL}`,
      },
      e: {
        big: "$500 a ton",
        what: "for a new dual fuel installation, but only if you add a furnace as the backup heat.",
        watch: `The backup has to be gas or propane. Electric backup heat doesn’t count. Don’t want a furnace? Geothermal is under “Everything it pays for.”`,
      },
      h: {
        big: "$300 a ton",
        what: "to replace a dual fuel heat pump.",
        note: "The $500 a ton in the list is for a new dual fuel installation.",
        watch: "The backup can be gas or propane. If yours has electric backup heat, ask what you’d get.",
      },
    },
    rules: [
      "Its page lists new homes, and replacing electric heat, central air or a dual fuel heat pump. Its application also allows replacing gas, propane or oil heat, so ask first if that’s you.",
      COLD_CLIMATE,
      DEALER,
      HOME_AND_USAGE,
      CONTROL,
      ONE_A_YEAR,
    ],
    also: rates("$300 a ton to replace dual fuel, $500 a ton for a new installation", "Not eligible", "$850 a ton new, $150 a ton for the indoor unit only", "Not eligible"),
  }),
  coop({
    id: "central-missouri",
    name: "Central Missouri Electric",
    deadline: WITHIN_90_DAYS,
    status: "open",
    url: "https://www.cmecinc.com/rebates",
    applies: "you",
    form: ["https://claims.incentit.com/Site/PageOpen?uniqueIdentifier=AECI&siteIdentifier=0947d06f-18ec-49ae-b341-cf41160dd7d4&accountId=V005027&pageId=1767", "Apply online"],
    ...dualFuel("$300", "$500"),
    rules: [
      FORM_REPLACES_MORE,
      COLD_CLIMATE,
      "A certified dealer has to install it.",
      HALF_COST,
      USAGE,
      DUCTED_HOME,
      CONTROL,
      ONE_A_YEAR,
    ],
    also: rates("$300 a ton with the gas or propane you have, $500 if you add it", "$150 per outdoor unit", "$750 a ton new, $150 a ton for the indoor unit only", "Half the cost, up to $750"),
    alsoNote: [
      "Its mini-split rebate is for new homes, and for replacing electric heat, central air or an air-source heat pump. It needs at least 15.2 SEER2, can’t have electric backup heat, and pays for up to two outdoor units.",
      "Its geothermal rebate is for new homes, and for replacing electric, natural gas or propane heat, central air or a dual fuel heat pump. It stops at 5 tons. A new indoor unit has to beat the old one by at least 3 EER points.",
      `${WATER_HEATER} It has to hold at least 40 gallons.`,
    ],
  }),
  coop({
    id: "citizens",
    name: "Citizens Electric",
    deadline: "Apply within 60 days after the work is finished.",
    status: "open",
    phone: "877-876-3511",
    url: "https://www.cecmo.com/residential-rebates",
    applies: "either",
    form: ["https://directefficiency.com/cecmo-ducted-air-source-heat-pump-rebate/", "Apply online"],
    tl: "Which kind of heat pump?",
    tf: "Ask your contractor which one the quote is for.",
    any: {
      big: "$500 to $1,500",
      what: "per home, for a ducted heat pump. The kind you buy decides the amount.",
      tiers: [
        ["Cold climate model", "$1,500"],
        ["Dual fuel, with a new furnace", "$1,000"],
        ["At least 15.2 SEER2 and 8.1 HSPF2", "$750"],
        ["At least 16 SEER2, but under 8.1 HSPF2", "$500"],
      ],
      watch: "Adding to a heat pump you already have is listed only at $500. In a new home, only the $1,500 and $1,000 ones count.",
    },
    rules: [
      "The $1,500, $1,000 and $750 ones can replace gas, propane, oil or electric heat, or an older air-source heat pump.",
      "The $500 one is for a home with a furnace and central air, or for adding to a heat pump you already have. It has no HSPF2 minimum.",
      "It has to be a ducted split system that can heat the whole home. Packaged units don’t count, and neither does replacing geothermal.",
      "The cold climate model needs at least 15.2 SEER2 and 8.1 HSPF2, a COP of at least 1.75 at 5°F, and a place on the NEEP list of cold climate heat pumps (ashp.neep.org).",
      "The dual fuel one needs at least 15.2 SEER2 and 7.5 HSPF2, and a 90% AFUE furnace. Its page says the furnace has to be new, but also lists adding a heat pump to a furnace you have. If you’d keep yours, ask first.",
      "You need the paid invoice, a heat loss calculation such as a Manual J, and the system’s AHRI certificate, which your contractor should give you.",
      "It pays no more than 75% of the installed cost, and no more than $4,000 a year in total.",
      "The money is approved one calendar year at a time, and it’s first come, first served.",
      "Questions about the application? Call 833-801-3626.",
    ],
    also: rates("$500 to $1,500 per home", "None listed", "$750 a ton, up to $4,000 a year", "$800"),
    alsoNote: [
      "Geothermal needs at least 17.1 EER and 3.6 COP. A water-to-water system needs at least 16.1 EER and 3.1 COP.",
      "The water heater rebate is for replacing an electric tank, natural gas or propane water heater. The new one has to be ENERGY STAR certified, hold 40 to 80 gallons and have a UEF rating of at least 3.3.",
    ],
  }),
  coop({
    id: "consolidated",
    name: "Consolidated Electric",
    deadline: "Apply within 90 days of buying a mini-split. For geothermal, ask for the deadline.",
    status: "open",
    url: "https://consolidatedelectric.com/rebates",
    applies: "you",
    form: ["https://consolidatedelectric.com//downloads/rebate-ductless-mini-split", "Open the mini-split application (PDF)"],
    ask: HEAT,
    any: {
      big: "Mini-splits and geothermal only",
      what: "It lists no rebate for a ducted heat pump.",
    },
    v: {
      g: {
        big: "$150 per outdoor unit",
        what: "for a ductless mini-split. It pays for up to two outdoor units.",
        watch: "It lists no rebate for a ducted heat pump. Geothermal pays more: see “Everything it pays for.”",
      },
      e: {
        big: "$150 per outdoor unit",
        what: "for a ductless mini-split. It pays for up to two outdoor units.",
        watch: "The mini-split can’t have electric backup heat, so ask first if you’d keep your electric heat. It lists no rebate for a ducted heat pump. Geothermal pays more: see “Everything it pays for.”",
      },
      h: {
        big: "$150 per outdoor unit",
        what: "for a ductless mini-split. It pays for up to two outdoor units.",
        watch: "The mini-split can’t have electric backup heat. It lists no rebate for a ducted heat pump. Geothermal pays more: see “Everything it pays for.”",
      },
    },
    rules: [
      USAGE,
      "Its mini-splits need at least 15.2 SEER2 and ENERGY STAR certification, and can’t have electric backup heat. A certified dealer has to install them.",
      CONTROL,
    ],
    also: rates("None listed", "$150 per outdoor unit", "$750 a ton new, $400 a ton for the indoor unit only", "None listed"),
    alsoNote: [
      "Geothermal systems have to be rated ENERGY STAR Plus 2. For a new one, your home has to be on a permanent foundation on land you own.",
    ],
  }),
  coop({
    id: "crawford",
    name: "Crawford Electric",
    deadline: FORM_90_DAYS,
    status: "open",
    url: "https://crawfordelec.com/Rebates",
    applies: "you",
    form: ["https://claims.incentit.com/Site/PageOpen?uniqueIdentifier=AECI&siteIdentifier=1c26e052-77b2-47de-b450-cc93b67c342e&accountId=V003988&pageId=1625&programFormId=2022", "Apply online"],
    ...dualFuel("$500", "$700"),
    rules: [
      COLD_CLIMATE,
      HOME_AND_USAGE,
      CONTROL,
      ONE_A_YEAR,
    ],
    also: rates("$500 a ton with the gas or propane you have, $700 if you add it", "$150 per outdoor unit", "$750 a ton new, $400 a ton for the indoor unit only", "Half the cost, up to $750"),
    alsoNote: [NO_ELECTRIC_TWO, "The water heater has to hold at least 40 gallons."],
  }),
  coop({
    id: "cuivre-river",
    name: "Cuivre River Electric",
    deadline: FORM_90_DAYS,
    status: "open",
    url: "https://www.cuivre.com/rebates",
    applies: "you",
    form: ["https://claims.incentit.com/Site/PageOpen?uniqueIdentifier=AECI&siteIdentifier=ba03bcb8-9815-40f6-b3f7-cb0ac1cbb66c&accountId=V010610&pageId=1819", "Apply online"],
    ...dualFuel("$300", "$500", {
      topRate: "For $500 a ton, you have to prove the gas or propane is new.",
      receipt: "You have to prove the gas or propane is new.",
    }),
    rules: [
      HSPF2,
      HOME_AND_USAGE,
      CONTROL,
      ONE_A_YEAR,
    ],
    also: rates("$300 a ton with the gas or propane you have, $500 if you add it", "$150 per outdoor unit", "$750 a ton new, $150 a ton for the indoor unit only", "Half the cost, up to $750"),
    alsoNote: [
      "Geothermal needs at least 19.1 EER.",
      "The water heater has to hold at least 40 gallons. It can replace a gas one.",
      MINI_SPLIT_BACKUP,
    ],
  }),
  coop({
    id: "farmers",
    name: "Farmers’ Electric",
    deadline: "Apply within 90 days of purchase. Its page counts from installation, but its form counts from purchase.",
    status: "open",
    url: "https://fec-co.com/rebate-program",
    applies: "you",
    form: ["https://claims.incentit.com/Site/PageOpen?uniqueIdentifier=AECI&siteIdentifier=9ff01bf6-c0b4-4b9a-b0b5-d4a2cd5a02c8&accountId=V000339&pageId=1108&programFormId=2022", "Apply online"],
    ...dualFuel("$300", "$500"),
    rules: [
      FORM_REPLACES_MORE,
      "Ducted heat pumps need at least 17.2 SEER2, and a cold climate rating of at least 8.1 HSPF2.",
      MORE_USAGE,
      DUCTED_HOME,
      CONTROL,
      ONE_A_YEAR,
    ],
    also: rates("$300 a ton with the gas or propane you have, $500 if you add it", "$150 per outdoor unit", "$750 a ton in a new home or building, $150 a ton to replace other heating", "Half the cost, up to $750"),
    alsoNote: [
      "Its mini-split rebate is for new homes, and for replacing electric heat, an air conditioner or a dual fuel heat pump. It needs at least 15.2 SEER2 and a certified dealer, and it pays for up to two.",
      "The water heater rebate is for replacing a gas water heater or an electric one with an efficiency rating below 0.90. Building a new home? Ask what you’d get.",
      MINI_SPLIT_BACKUP,
    ],
  }),
  coop({
    id: "gascosage",
    name: "Gascosage Electric",
    deadline: WITHIN_90_DAYS,
    status: "open",
    url: "https://gascosage.coop/rebates",
    applies: "you",
    form: ["https://gascosage.coop/sites/default/files/documents/2025-ducted-dual-fuel-air-source-heat-pump-and-mini-split-july.pdf", "Open the application (PDF)"],
    ...dualFuel("$300", "$500"),
    rules: [
      "Ducted heat pumps and geothermal can both replace gas, propane, oil or electric heat, or an older heat pump.",
      COLD_CLIMATE,
      DEALER,
      LAND,
      MORE_USAGE,
      CONTROL,
    ],
    also: rates("$300 a ton with the gas or propane you have, $500 if you add it", "$150 per outdoor unit", "Up to $500 a ton", "Up to $750"),
    alsoNote: [
      "For geothermal, it may check that your home has R-38 insulation in the ceiling and R-13 in the walls.",
      OLD_TANK,
      MINI_SPLIT_BACKUP,
    ],
  }),
  coop({
    id: "grundy",
    name: "Grundy Electric",
    status: "call",
    url: "https://grundyec.com/rebates",
    applies: "you",
    form: ["https://grundyec.com/sites/default/files/2025_Ducted%20Dual%20Fuel%20Air%20Source%20Heat%20Pump%20and%20Mini-Split%20July%20%281%29.pdf", "Open the application (PDF)"],
    any: {
      big: "Call for the amount",
      what: "It has a heat pump rebate, but it requires an energy audit.",
      watch: "Call before you accept a bid.",
    },
    next: [
      "Call Grundy Electric before you accept a bid, and ask about the energy audit.",
      WITHIN_90_DAYS,
      "Ask: Is there money left? Does it matter how you heat now? Do you need approval before work starts?",
    ],
    rules: [
      FUEL_BACKUP,
      COLD_CLIMATE,
      DEALER,
      ALL_THREE,
      NO_ELECTRIC_TWO,
      USAGE,
      DUCTED_HOME,
      CONTROL,
    ],
    also: [["Heat pump water heater", "Half the cost, up to $500"]],
    alsoNote: [
      OLD_TANK,
    ],
  }),
  coop({
    id: "howard",
    name: "Howard Electric",
    deadline: WITHIN_90_DAYS,
    status: "open",
    url: "https://howardelectric.com/rebates-0",
    applies: "you",
    form: ["https://claims.incentit.com/Site/PageOpen?uniqueIdentifier=AECI&siteIdentifier=6d4d0f90-68d4-46cc-b02d-aa1ca9e9be91&accountId=V005022&pageId=1755&programFormId=2022", "Apply online"],
    ...dualFuel("$300", "$500"),
    rules: [
      COLD_CLIMATE,
      DEALER,
      HOME_AND_USAGE,
      CONTROL,
      ONE_A_YEAR,
    ],
    also: rates("$300 a ton with the gas or propane you have, $500 if you add it", "$150 per outdoor unit, plus $100 per ton (3-ton minimum)", "$800 a ton new, $450 a ton for the indoor unit only", "Half the cost, up to $750"),
    alsoNote: [
      "Its mini-splits need at least 15.2 SEER2 and a certified dealer, and can’t have electric backup heat. It pays for up to two outdoor units.",
      "Its water heater amount is listed for new homes. Ask what you’d get for a replacement.",
    ],
  }),
  coop({
    id: "howell-oregon",
    name: "Howell-Oregon Electric",
    deadline: FORM_90_DAYS,
    status: "open",
    url: "https://www.hoecoop.org/rebates",
    applies: "you",
    form: ["https://www.hoecoop.org/sites/default/files/2025%20Air%20Source%20Heat%20Pump%20and%20Mini-Split.pdf", "Open the application (PDF)"],
    ...replaceOrNew("$300", "$500", "gas or propane"),
    rules: [
      COLD_CLIMATE,
      DEALER,
      HOME_AND_USAGE,
      CONTROL,
    ],
    also: rates("$300 a ton to replace, $500 for a new system", "$150 per outdoor unit", "$350 a ton new, $150 a ton for the indoor unit only", "Half the cost, up to $750"),
    alsoNote: ["Its mini-splits need at least 15.2 SEER2 and can’t have electric backup heat. It pays for up to two outdoor units."],
  }),
  coop({
    id: "intercounty",
    name: "Intercounty Electric",
    status: "open",
    url: "https://ieca.coop/rebate-program",
    applies: "you",
    form: ["https://ieca.coop/sites/default/files/2025%20-%20Ducted%20Dual%20Fuel%20Air%20Source%20Heat%20Pump%20and%20Mini-Split%20July%20Fillable_0.pdf", "Open the application (PDF)"],
    ...dualFuel("$300", "$500", {
      topRate: "For $500 a ton, you need a receipt from your gas provider. Without one, you get $300 a ton.",
      receipt: "Without a receipt from your gas provider, you get $300 a ton.",
    }),
    next: [`Call Intercounty Electric before you buy, and ${APPROVAL}.`, "Apply within 60 days of installation or 90 days of purchase, whichever comes first. Its page gives one and its form gives the other.", NEXT_YEAR],
    rules: [
      COLD_CLIMATE,
      MORE_USAGE,
      DEALER,
      DUCTED_HOME,
      CONTROL,
    ],
    also: rates("$300 a ton with the gas or propane you have, $500 if you add it", "$150 per outdoor unit", "$750 a ton new, $150 a ton for the indoor unit only", "Half the cost, up to $750"),
    alsoNote: [
      "Its mini-splits need at least 15.2 SEER2 or 8.1 HSPF2, and can’t have electric backup heat. It pays for up to two outdoor units.",
      WATER_HEATER,
    ],
  }),
  coop({
    id: "laclede",
    name: "Laclede Electric",
    deadline: FORM_90_DAYS,
    status: "open",
    url: "https://lacledeelectric.com/rebate/",
    applies: "you",
    form: ["https://lacledeelectric.com/wp-content/uploads/2025/07/2025_Ducted-Dual-Fuel-Air-Source-Heat-Pump-and-Mini-Split-July.pdf", "Open the application (PDF)"],
    ...dualFuel("$300", "$500"),
    rules: [
      COLD_CLIMATE,
      DEALER,
      HOME_AND_USAGE,
      CONTROL,
    ],
    also: rates("$300 a ton with the gas or propane you have, $500 if you add it", "$300 per outdoor unit", "$750 a ton new, $400 a ton for the indoor unit only", "Half the cost, up to $750"),
    alsoNote: ["It pays for up to two outdoor mini-split units.", MINI_SPLIT_BACKUP],
  }),
  coop({
    id: "lewis-county",
    name: "Lewis County REC",
    deadline: WITHIN_90_DAYS,
    status: "open",
    url: "https://lewiscountyrec.org/program-rebates",
    applies: "you",
    form: ["https://lewiscountyrec.org/sites/default/files/2025%20Air%20Source%20Heat%20Pump.pdf", "Open the application (PDF)"],
    ask: HEAT,
    any: {
      big: "$200 a ton",
      what: "for a heat pump with electric backup heat.",
      watch: "There’s a separate dual fuel form, so ask what that pays too.",
    },
    v: {
      g: {
        big: "$200 a ton",
        what: "for a heat pump with electric backup heat.",
        watch: "Keeping gas or propane as the backup? There’s a separate dual fuel form, so ask what that pays.",
      },
      e: {
        big: "$200 a ton",
        what: "for a heat pump with electric backup heat.",
        watch: "There’s a separate dual fuel form, so ask what that pays too.",
      },
      h: {
        big: "$200 a ton",
        what: "for a heat pump with electric backup heat.",
        watch: "There’s a separate dual fuel form, so ask what that pays too.",
      },
    },
    rules: [
      "Its air-source heat pump and geothermal rebates both cover replacing gas, propane, oil or electric heat, or an older heat pump.",
      "Its air-source form asks for a rating of 17 SEER and a certified dealer.",
      MORE_USAGE,
      DUCTED_HOME,
      CONTROL,
    ],
    also: rates("$200 a ton", "Ask", "$200 a ton", "Not eligible"),
    alsoNote: ["Geothermal needs at least 20 EER.", "The form’s title includes mini-splits, so ask what you’d get for one."],
  }),
  coop({
    id: "macon",
    name: "Macon Electric",
    deadline: "For a ducted or geothermal heat pump, apply within 90 days of purchase. For anything else, ask for the deadline.",
    status: "open",
    url: "https://maconelectric.com/rebates",
    applies: "you",
    form: ["https://claims.incentit.com/Site/PageOpen?uniqueIdentifier=AECI&siteIdentifier=86ce47da-d98d-4d62-a620-f70b19363871&accountId=V007040&pageId=827", "Apply online"],
    ask: HEAT,
    any: {
      big: "$300 or $500 a ton",
      what: "for a ducted heat pump. $500 is for new homes only. $300 is for a replacement where you already have gas or propane backup.",
      watch: "The $500 a ton needs an invoice showing that new gas was brought to the site.",
    },
    v: {
      g: {
        big: "$300 a ton",
        what: "if you keep your gas or propane furnace as backup heat.",
        note: "The $500 a ton in the list is for new homes only.",
        watch: OIL,
      },
      e: {
        big: "$250 per outdoor unit",
        what: "for a ductless mini-split. It pays for up to two.",
        note: "The amounts in the list are for ducted heat pumps, in homes that are new or already have gas or propane backup heat.",
        watch: "The mini-split can’t have electric backup heat. Geothermal pays more: see “Everything it pays for.”",
      },
      h: {
        big: "$300 a ton",
        what: "if your home already has gas or propane backup heat.",
        note: "The $500 a ton in the list is for new homes only.",
        watch: "No gas or propane backup? Look at mini-splits and geothermal under “Everything it pays for.”",
      },
    },
    rules: [
      COLD_CLIMATE,
      HOME_AND_USAGE,
      CONTROL,
      ONE_A_YEAR,
    ],
    also: rates("$300 a ton to replace, $500 in a new home", "$250 per outdoor unit", "$750 a ton new, $400 a ton for the indoor unit only", "$1,050"),
    alsoNote: [
      LOOPS,
      WATER_HEATER,
      "Its mini-splits can’t have electric backup heat. It pays for up to two.",
    ],
  }),
  coop({
    id: "missouri-rural",
    name: "Missouri Rural Electric",
    deadline: FORM_90_DAYS,
    status: "open",
    url: "https://www.morec.org/rebates-products/",
    applies: "you",
    form: ["https://claims.incentit.com/Site/PageOpen?uniqueIdentifier=AECI&siteIdentifier=c9fabce4-7683-4c5c-bd5d-51b5cb2cd4d9&accountId=V023249&pageId=840", "Apply online"],
    ...dualFuel("$300", "$500"),
    rules: [
      HSPF2,
      "A mobile home needs a concrete or block foundation on land you own.",
      DUCTED_USAGE,
      CONTROL,
      ONE_A_YEAR,
    ],
    also: rates("$300 a ton with the gas or propane you have, $500 if you add it", "$250 per outdoor unit", "$750 a ton new, $400 a ton for the indoor unit only", "Half the cost, up to $1,050"),
    alsoNote: [
      "It pays $750 a ton for geothermal when new ground loops are put in, even if you’re replacing a system.",
      "It pays $400 a ton for a new geothermal indoor unit only if the old one is over 10 years old.",
      "For geothermal or a mini-split, your home needs at least R-38 insulation in the ceiling and R-13 in the walls.",
      "Its mini-splits need at least 15.2 SEER2 and can’t have electric backup heat. It pays for up to two outdoor units.",
    ],
  }),
  coop({
    id: "new-mac",
    name: "New-Mac Electric",
    deadline: WITHIN_90_DAYS,
    status: "open",
    url: "https://newmac.com/rebates",
    applies: "you",
    appliesNote: "The rebate comes as a credit on a later bill.",
    form: ["https://newmac.com/sites/default/files/2025_Ducted%20Dual%20Fuel%20Air%20Source%20Heat%20Pump%20and%20Mini-Split%20July%20(1).pdf", "Open the application (PDF)"],
    ...replaceOrNew("$150", "up to $500", "gas, propane or oil"),
    rules: [
      "A ducted heat pump can replace gas, propane, oil or electric heat, or an older heat pump.",
      `${HSPF2} Its form also asks for a cold climate rating and a certified dealer.`,
      "For a ducted heat pump or a water heater, you have to use more than 6,000 kWh a year.",
      DUCTED_HOME,
      CONTROL,
    ],
    also: rates("$150 a ton to replace, up to $500 for a new system", "$150 per ton", "Up to $300 a ton new, $150 a ton for the indoor unit only", "Half the cost, up to $750"),
    alsoNote: [
      `${INSULATION} A new indoor unit has to beat the old one by at least 3 EER points.`,
      `${REPLACES_GAS} Otherwise it’s for new homes, or for replacing one with an efficiency rating below 0.90. It has to hold at least 40 gallons, have a UEF rating of at least 2.2, and be ENERGY STAR rated.`,
      "Its mini-splits need at least 15.2 SEER2 and can’t have electric backup heat.",
    ],
  }),
  coop({
    id: "osage-valley",
    name: "Osage Valley Electric",
    deadline: WITHIN_90_DAYS,
    status: "open",
    url: "https://www.osagevalley.com/energy-center/rebates",
    applies: "you",
    form: ["https://claims.incentit.com/Site/PageOpen?uniqueIdentifier=AECI&siteIdentifier=d15aa44e-0d34-4f69-9339-be1a5be5a6e0&accountId=V021912&pageId=1411&programFormId=2022", "Apply online"],
    ...dualFuel("$300", "$500", {
      oil: "Oil can’t be the backup. It has to be propane or natural gas.",
      topRate: "For $500 a ton, it requires an extra invoice showing the gas is new.",
      receipt: "It requires an extra invoice showing the gas is new.",
      higher: "new homes, and for homes that add gas or propane backup heat",
    }),
    rules: [
      "The backup heat has to be propane or natural gas.",
      "A new home with gas or propane backup gets $500 a ton.",
      HSPF2,
      USAGE,
      DUCTED_HOME,
      CONTROL,
      ONE_A_YEAR,
    ],
    also: rates("$300 a ton with the gas or propane you have, $500 if you add it", "$150 per outdoor unit", "$750 a ton new, $150 a ton for the indoor unit only", "Half the cost, up to $750"),
    alsoNote: [
      "Its mini-splits need at least 17.2 SEER2 and can’t have electric backup heat.",
      "The water heater can be a new install, or replace an electric or gas tank. It has to be ENERGY STAR rated.",
    ],
  }),
  coop({
    id: "ozark-border",
    name: "Ozark Border Electric",
    deadline: WITHIN_90_DAYS,
    status: "open",
    url: "https://www.ozarkborder.org/rebate-info.php",
    applies: "you",
    form: ["https://www.ozarkborder.org/cmsAdmin/uploads/2/rebate-2025_ducted-dual-fuel-air-source-heat-pump-and-mini-split-july.pdf", "Open the application (PDF)"],
    ...replaceOrNew("$300", "$500", "gas, propane or oil"),
    rules: [
      COLD_CLIMATE,
      DEALER,
      "Its ducted, geothermal and water heater rebates can’t be more than half the total cost.",
      LAND,
      USAGE,
      CONTROL,
    ],
    also: rates("$300 a ton to replace, $500 for a new system", "$150 per outdoor unit", "$750 a ton new, $300 a ton for the indoor unit only", "Half the cost, up to $750"),
    alsoNote: [
      LOOPS,
      "The water heater rebate is for new installations, and for replacing one with an efficiency rating below 0.90.",
      NO_ELECTRIC_TWO,
    ],
  }),
  coop({
    id: "ozark",
    name: "Ozark Electric",
    deadline: FORM_90_DAYS,
    status: "open",
    url: "https://www.ozarkelectric.com/rebates",
    applies: "you",
    form: ["https://www.ozarkelectric.com/rebate-forms", "Open the rebate forms"],
    ...dualFuel("$300", "$500"),
    rules: [
      ALL_THREE,
      COLD_CLIMATE,
      DEALER,
      LAND,
      "For a ducted heat pump, a mini-split or geothermal, you have to use more than 6,000 kWh a year.",
      CONTROL,
    ],
    also: rates("$300 a ton with the gas or propane you have, $500 if you add it", "$150 per outdoor unit", "$750 a ton new, $150 a ton for the indoor unit only", "Up to $750"),
    alsoNote: [
      "Its mini-splits need at least 15.2 SEER2 and can’t have electric backup heat. It pays for up to two outdoor units.",
      OLD_TANK,
      "The water heater has to hold at least 40 gallons.",
    ],
  }),
  coop({
    id: "ralls-county",
    name: "Ralls County Electric",
    deadline: WITHIN_90_DAYS,
    status: "open",
    url: "https://rallscountyelectric.com/sites/default/files/files/documents/Rebate%20update-member%20version%206.2025%20PDF.pdf",
    applies: "you",
    form: ["https://rallscountyelectric.com/rebate-forms", "Open the rebate forms"],
    ...dualFuel("$300", "$500", { first: "These amounts come from its July 2025 list." }),
    rules: [
      ALL_THREE,
      COLD_CLIMATE,
      DEALER,
      MORE_USAGE,
      DUCTED_HOME,
      CONTROL,
    ],
    also: rates("$300 a ton with the gas or propane you have, $500 if you add it", "Up to $200 per outdoor unit", "$750 a ton new, $400 a ton for the indoor unit only", "Half the cost, up to $1,050"),
    alsoNote: [
      "Tell it before you install a geothermal system.",
      "Mini-splits and water heaters have to be ENERGY STAR certified.",
      "Its geothermal rebate can’t be more than half the cost.",
      OLD_TANK,
      NO_ELECTRIC_TWO,
    ],
  }),
  coop({
    id: "sac-osage",
    name: "Sac Osage Electric",
    status: "call",
    phone: "417-876-2721",
    url: "https://sacosage.com/heat-pump-rebate-program",
    applies: "you",
    form: ["https://sacosage.com/forms", "Open the rebate forms"],
    any: { big: "Call for the amount", what: "It has rebates for ducted heat pumps, mini-splits, geothermal and heat pump water heaters, but you have to call for the amounts." },
    next: [
      "Call Sac Osage Electric at 417-876-2721 before you buy.",
      FORM_90_DAYS,
      "Ask: Is there money left? Does it matter how you heat now? Do you need approval before work starts?",
    ],
    rules: [
      FUEL_BACKUP,
      COLD_CLIMATE,
      DEALER,
      ALL_THREE,
      NO_ELECTRIC_TWO,
      OLD_TANK,
      MORE_USAGE,
      DUCTED_HOME,
      CONTROL,
    ],
  }),
  coop({
    id: "se-ma-no",
    name: "Se-Ma-No Electric",
    deadline: FORM_90_DAYS,
    status: "open",
    url: "https://semano.com/rebates",
    applies: "you",
    form: ["https://semano.com/sites/default/files/2025_Ducted%20Dual%20Fuel%20Air%20Source%20Heat%20Pump%20and%20Mini-Split%20July.pdf", "Open the application (PDF)"],
    ask: HEAT,
    any: {
      big: "$300 or $500 a ton",
      what: "for a ducted heat pump with gas or propane backup heat.",
      watch: SE_MA_NO,
    },
    v: {
      g: {
        big: "$300 or $500 a ton",
        what: "with gas or propane backup heat.",
        watch: `${SE_MA_NO} Electric backup heat doesn’t count. If you heat with oil, ask whether it can be the backup.`,
      },
      e: {
        big: "$300 or $500 a ton",
        what: "but only if you add gas or propane backup heat.",
        watch: `${SE_MA_NO} Electric backup heat doesn’t count. ${NO_GAS}`,
      },
      h: {
        big: "$300 or $500 a ton",
        what: "with gas or propane backup heat.",
        watch: `${SE_MA_NO} Electric backup heat doesn’t count. ${NO_GAS}`,
      },
    },
    rules: [
      "Ducted heat pumps and geothermal can both replace gas, propane, oil or electric heat, or an older heat pump.",
      HSPF2,
      DEALER,
      "Your home has to be a permanent structure on a foundation, on land you own.",
      DUCTED_USAGE,
      CONTROL,
    ],
    also: rates("$300 or $500 a ton", "$150 per outdoor unit", "$750 a ton new, $150 a ton for the indoor unit only", "$750"),
    alsoNote: [
      "Its mini-splits need at least 15.2 SEER2, can’t have electric backup heat, and have to be installed by a certified dealer. It pays for up to two outdoor units.",
      INSULATION,
      OLD_TANK,
    ],
  }),
  coop({
    id: "southwest",
    name: "Southwest Electric",
    deadline: FORM_90_DAYS,
    status: "open",
    url: "https://www.swec.org/rebates-audits",
    applies: "you",
    form: ["https://irp.cdn-website.com/d1d32409/files/uploaded/2025+-+Ducted+Dual-Fuel+or+Mini-Split+HP.pdf", "Open the application (PDF)"],
    ...dualFuel("$300", "$500", {
      oil: "Oil can’t be the backup. It has to be a propane or natural gas furnace.",
      topRate: "For $500 a ton, you have to prove you switched from an electric furnace to gas or propane.",
      receipt: "You have to prove you switched from an electric furnace to gas or propane.",
    }),
    rules: [
      "The backup heat has to be a propane or natural gas furnace.",
      HSPF2,
      "Unless it says otherwise, a rebate can’t be more than half the total cost.",
      MORE_USAGE,
      DEALER,
      DUCTED_HOME,
      CONTROL,
    ],
    also: rates("$300 a ton with the gas or propane you have, $500 if you add it", "$150 per outdoor unit", "$750 a ton new, $200 a ton for the indoor unit only", "Half the cost, up to $750"),
    alsoNote: [
      "Its mini-splits can’t have electric backup heat.",
      `${LOOPS} ${INSULATION}`,
    ],
  }),
  coop({
    id: "three-rivers",
    name: "Three Rivers Electric",
    deadline: WITHIN_90_DAYS,
    status: "open",
    url: "https://threeriverselectric.com/other-rebates",
    applies: "you",
    form: ["https://claims.incentit.com/Site/PageOpen?uniqueIdentifier=AECI&siteIdentifier=0cdd8ee4-b373-4026-b80a-c3fb8fa57510&accountId=V009984&pageId=1793", "Apply online"],
    ...dualFuel("$300", "$500", {
      topRate: "For $500 a ton, you need a receipt from your gas provider. Without one, you get $300 a ton.",
      receipt: "Without a receipt from your gas provider, you get $300 a ton.",
    }),
    rules: [
      COLD_CLIMATE,
      "Its 2024 paper form asks for a certified dealer. Its online application doesn’t say, so ask before you hire anyone.",
      HOME_AND_USAGE,
      CONTROL,
      ONE_A_YEAR,
    ],
    also: rates("$300 a ton with the gas or propane you have, $500 if you add it", "$150 per outdoor unit", "$750 a ton new, $150 a ton for the indoor unit only", "Half the cost, up to $750"),
    alsoNote: [
      "Its mini-splits need at least 17.2 SEER2 and can’t have electric backup heat. It pays for up to two outdoor units.",
      "It has to approve the size of a geothermal system.",
    ],
  }),
  coop({
    id: "tri-county",
    name: "Tri-County Electric",
    status: "call",
    phone: "660-457-3733",
    url: "https://www.tricountyelectric.org/rebates-efficiency",
    applies: "you",
    form: ["https://www.tricountyelectric.org/sites/default/files/2026-07/2025_ducted-dual-fuel-air-source-heat-pump-and-mini-split-july_0.pdf", "Open the application (PDF)"],
    any: { big: "Call for the amount", what: "It has rebates for ducted heat pumps, mini-splits, geothermal and heat pump water heaters, but you have to call for the amounts." },
    next: [
      "Call Tri-County Electric at 660-457-3733 before you buy.",
      WITHIN_90_DAYS,
      "Ask: Is there money left? Does it matter how you heat now? Do you need approval before work starts?",
    ],
    rules: [
      FUEL_BACKUP,
      COLD_CLIMATE,
      DEALER,
      ALL_THREE,
      NO_ELECTRIC_TWO,
      OLD_TANK,
      MORE_USAGE,
      DUCTED_HOME,
      CONTROL,
    ],
  }),
  coop({
    id: "united",
    name: "United Electric",
    status: "open",
    url: "https://ueci.coop/rebate-program",
    applies: "ask",
    form: "none",
    ...dualFuel("$300", "$500"),
    rules: [
      COLD_CLIMATE,
    ],
    also: rates("$300 a ton with the gas or propane you have, $500 if you add it", "$150 per outdoor unit", "$750 a ton new, $150 a ton for the indoor unit only", "$750"),
    alsoNote: [
      "Geothermal needs a Manual J load calculation, which works out the right size.",
      NO_ELECTRIC_TWO,
    ],
  }),
  coop({
    id: "webster",
    name: "Webster Electric",
    deadline: FORM_90_DAYS,
    status: "open",
    url: "https://www.websterec.com/member-services/rebates/",
    applies: "you",
    form: ["https://www.websterec.com/wp-content/uploads/2025_Ducted-Dual-Fuel-Air-Source-Heat-Pump-and-Mini-Split-July-UPDATED-WITH-WEC-LOGO.pdf", "Open the application (PDF)"],
    ...dualFuel("$450", "$650", {
      topRate: "For $650 a ton, you have to prove the gas or propane is new.",
      receipt: "You have to prove the gas or propane is new.",
    }),
    rules: [
      COLD_CLIMATE,
      "A certified dealer has to install a ducted heat pump, a mini-split or a geothermal system.",
      "The $450 a ton also covers ducted mini-splits. They need gas, propane or oil backup heat too.",
      HOME_AND_USAGE,
      CONTROL,
    ],
    also: rates("$450 a ton with the gas or propane you have, $650 if you add it", "$300 per outdoor unit", "$750 a ton new, $300 a ton for the indoor unit only", "Half the cost, up to $750"),
    alsoNote: [
      "Its mini-split rebate is listed for replacing gas or propane heat. Its $750 geothermal rebate is listed for new homes and for replacing electric resistance heat. Ask first if your home is different.",
      "Its mini-splits need at least 15.2 SEER2 and ENERGY STAR certification, and can’t have electric backup heat. It pays for up to two outdoor units.",
      "Geothermal needs at least 19.1 EER.",
      "The water heater rebate is for new homes, and for replacing a gas or electric water heater. It has to be ENERGY STAR certified.",
    ],
  }),
  coop({
    id: "west-central",
    name: "West Central Electric",
    deadline: WITHIN_90_DAYS,
    status: "open",
    url: "https://westcentralelectric.coop/energy-saving-rebates",
    applies: "you",
    form: ["https://claims.incentit.com/Site/PageOpen?uniqueIdentifier=AECI&siteIdentifier=bd73700a-7b82-4273-875a-48b67af464be&accountId=V006709&pageId=1173&programFormId=2022", "Apply online"],
    ...dualFuel("$300", "$500", {
      topRate: "It lists $500 a ton for a new system. If you’re replacing one, ask which amount you’d get.",
      receipt: `This rate is listed for a new system. If you’re replacing one, ask which amount you’d get. ${RECEIPT}`,
      higher: "a new system with new gas or propane backup heat",
    }),
    rules: [
      "Ducted heat pumps and mini-splits can both replace gas, propane, oil or electric heat, or an older heat pump.",
      COLD_CLIMATE,
      DEALER,
      "Your home has to be a permanent structure on a solid foundation, on property you own.",
      HALF_COST,
      USAGE,
      CONTROL,
      ONE_A_YEAR,
    ],
    also: rates("$300 a ton with the gas or propane you have, $500 if you add it", "$150 per outdoor unit", "$750 a ton new, $150 a ton for the indoor unit only", "Half the cost, up to $750"),
    alsoNote: [
      "Its mini-splits need at least 15.2 SEER2 and can’t have electric backup heat. It pays for up to two outdoor units.",
      "A new geothermal indoor unit has to beat the old one by at least 3 EER points. Direct expansion (DX) systems don’t qualify.",
      WATER_HEATER,
    ],
  }),
  coop({
    id: "white-river",
    name: "White River Valley Electric",
    deadline: FORM_90_DAYS,
    status: "open",
    url: "https://www.whiteriver.org/member-center/rebates-audits/",
    applies: "you",
    appliesNote: "The rebate comes as a credit on your bill.",
    form: ["https://claims.incentit.com/Site/PageOpen?uniqueIdentifier=AECI&siteIdentifier=aa80fb05-9e31-4eec-8158-6f32581f95c4&accountId=V007092&pageId=1541&programFormId=2022", "Apply online"],
    ...dualFuel("$300", "$500"),
    rules: [
      COLD_CLIMATE,
      HOME_AND_USAGE,
      CONTROL,
      ONE_A_YEAR,
    ],
    also: rates("$300 a ton with the gas or propane you have, $500 if you add it", "$150 per outdoor unit", "$750 a ton new, $150 a ton for the indoor unit only", "Half the cost, up to $750"),
    alsoNote: [
      "A new geothermal system has to be approved before it’s installed, or the co-op can turn down the rebate.",
      "It pays for up to two mini-splits.",
      "The water heater has to hold at least 40 gallons.",
      MINI_SPLIT_BACKUP,
    ],
  }),
];

const coopGroup: Group = {
  id: "coop",
  name: "A rural electric co-op",
  status: "open",
  amount: "Often $300 or $500 a ton",
  sub: `${coops.length} co-ops inside`,
  pick: "Which co-op is yours?",
  opt: "Choose your co-op",
  items: coops,
  any: {
    big: "Often $300 or $500 a ton",
    what: "Most pay for a ducted heat pump only if gas or propane is the backup heat. Choose your co-op to see its amount.",
  },
  next: ["Co-op not here? Call the number on your electric bill and ask what it pays."],
  shared: {
    t: "Rules many co-ops share",
    list: [
      ["Deadline:", "most heat pump applications give you 90 days from purchase."],
      ["Backup heat:", "most pay $300 a ton for a ducted heat pump if you already have gas or propane backup heat, or $500 a ton if you add it. In this setup, called dual fuel, the heat pump works with a gas or propane furnace that takes over in the coldest weather."],
      ["Proof for the higher amount:", "several want an invoice or receipt showing the gas or propane is new."],
      ["Heat with electricity now?", "Several co-ops changed their rules in July 2025 and stopped paying for ducted heat pumps with electric backup heat. If you have an electric furnace or an older heat pump, ask what backup you’d need. A geothermal system or a ductless mini-split may be easier to get a rebate for, but most of these co-ops won’t pay for a mini-split that has electric backup heat."],
      ["Limits:", "some pay no more than half the cost of a heat pump, and many require you to use at least 6,000 kWh a year."],
      ["Your home:", "many pay only if it’s on a permanent foundation on land you own. If you have a mobile home or don’t own the land, ask first."],
      ["Control of your system:", "most heat pump applications say you agree to let the co-op control your heating and cooling equipment, now or later. Ask how often it does that before you sign."],
      ["Ducted heat pumps:", "most require at least 8.1 HSPF2."],
      ["Mini-splits:", "most pay for no more than two outdoor units. Many require at least 15.2 SEER2."],
      ["Geothermal:", "most of these co-ops pay $750 a ton for a new system. Many look for at least R-38 insulation in the ceiling and R-13 in the walls, and many require a Manual J load calculation. If you’re replacing only the indoor unit, some require a more efficient one."],
      ["Water heaters:", "many pay half the cost, up to the amount shown. Many cover replacing an old electric tank only if its efficiency rating is below 0.90. Some cover replacing a gas water heater, so ask if yours does."],
      ["Installer:", "many pay only if a certified dealer does the work, so ask before you hire anyone."],
      ["Before you buy:", "ask your co-op whether it matters how you heat now, and whether you need approval before the work starts, especially for geothermal. Most don’t give an end date, so ask whether these amounts still apply in 2027."],
    ],
  },
};

/* ------------------------------- Missouri ------------------------------- */

export const missouri: StateSheet = {
  code: "MO",
  lead: "Pick your electric company and your rebate sheet fills in. Anything left in yellow is what to find out before you come back.",
  start: [
    ["Open now", "Columbia, Springfield and many rural co-ops"],
    ["Closed", "Ameren Missouri and Evergy"],
    ["Not open yet", "State rebates called HEAR and HOMES"],
    ["Ended", "Federal tax credits"],
  ],
  groups: [
    {
      h: "Who sends your electric bill?",
      items: [
        {
          id: "ameren",
          name: "Ameren Missouri",
          status: "full",
          amount: "Full for 2026",
          sub: "Nothing approved for 2027",
          any: {
            big: "Nothing right now",
            what: "Ameren’s heat pump program, Pay As You Save (PAYS), is full for 2026 and isn’t taking new customers. No heat pump rebate is approved for 2027.",
            note: "Seen $2,000 from Ameren somewhere? That was its 2026 amount for replacing a heat pump or electric furnace, and the program is full.",
            watch: "Already have an Ameren project under way? Ask Ameren, in writing, how much you’ll get and the date your work has to be finished to get it.",
          },
          next: [
            "If you can wait, check with Ameren in 2027 before you buy.",
            "If your heating is failing, don’t wait for a rebate with no date.",
          ],
          hop: ["state", "See the state rebates that haven’t opened yet"],
          url: "https://www.ameren.com/efficiency/programs/PAYS",
          link: "Open Ameren’s program page",
          rt: "What could come next",
          rules: [
            "In September 2026, Ameren asked to continue PAYS and its other efficiency programs through 2028.",
            "The agreement state regulators approved in November 2026 extended only the programs that pay customers to cut their use at busy times.",
            "Ameren may propose other home programs later.",
            "Ameren Missouri serves about 1.3 million electric customers in central and eastern Missouri, including the St. Louis area.",
          ],
        },
        {
          id: "evergy",
          name: "Evergy",
          status: "closed",
          endsOn: "2026-12-31",
          amount: "Closed",
          sub: "No new sign-ups in Missouri",
          any: {
            big: "Nothing new right now",
            what: "Evergy’s Missouri program, FastTrack HVAC PAYS, has no new sign-ups. Contracts had to be signed by December 22, 2026, and the work had to be finished by December 31, 2026.",
            watch: "Evergy’s website shows heat pump amounts for Kansas customers. Those don’t apply to Missouri homes.",
          },
          next: [
            "Signed in time? Your rebate or financing depends on the work being finished by December 31, 2026.",
            "Call 816-652-1472 with questions about your contract.",
            "If you can wait, check with Evergy in 2027 before you buy.",
          ],
          phone: "816-652-1472",
          hop: ["state", "See the state rebates that haven’t opened yet"],
          url: "https://www.evergy.com/ways-to-save/programs-link/research-and-pilot-program/fasttrack-hvac-pays",
          link: "Open Evergy’s program page",
          rt: "What could come next",
          rules: [
            "We found no 2027 heat pump rebate posted for Evergy’s Missouri customers.",
            "State regulators have let it design new programs, but it still has to propose them.",
            "Evergy also has free weatherization for lower-income customers. See “My income is low. Is there more help?” further down this page.",
          ],
        },
        {
          id: "columbia",
          name: "City of Columbia",
          status: "open",
          amount: "$800–$2,400",
          sub: "Most if you replace an air conditioner and gas furnace",
          ask: {
            q: "What are you replacing?",
            o: [
              ["g", "Air conditioner and gas furnace"],
              ["p", "Air conditioner, with propane or oil heat"],
              ["e", "Heat pump or electric furnace"],
              ["n", "Heat only, no air conditioner"],
            ],
            hint: "old",
          },
          any: {
            big: "$800 to $2,400",
            what: "for an existing home. It depends on what you’re replacing and how efficient the new system is.",
          },
          v: {
            g: {
              big: "$2,000 or $2,400",
              what: "if you replace both with a qualifying heat pump. The new system can use gas or electric backup heat.",
              tiers: [
                ["SEER2 15.2 to 18.1", "$2,000"],
                ["SEER2 18.2 or higher", "$2,400"],
              ],
              watch: "$1,200 of this is for replacing the air conditioner. You won’t get that part if the old system has a heat pump or an electric furnace in it.",
            },
            p: {
              big: "$800 or $1,200",
              what: "to replace a system in an existing home with a heat pump.",
              tiers: [
                ["SEER2 15.2 to 18.1", "$800"],
                ["SEER2 18.2 or higher", "$1,200"],
              ],
              note: "You may get $1,200 more for replacing the air conditioner. The city’s pages don’t mention propane or oil, so ask before you buy.",
            },
            e: {
              big: "$800 or $1,200",
              what: "to replace a system in an existing home with a heat pump.",
              tiers: [
                ["SEER2 15.2 to 18.1", "$800"],
                ["SEER2 18.2 or higher", "$1,200"],
              ],
              most: "This is the most Columbia pays for a home like yours.",
              note: "The $2,400 in the list is for homes replacing an air conditioner and a gas furnace.",
            },
            n: {
              big: "$800 or $1,200",
              what: "to replace a system in an existing home with a heat pump.",
              tiers: [
                ["SEER2 15.2 to 18.1", "$800"],
                ["SEER2 18.2 or higher", "$1,200"],
              ],
              most: "This is the most Columbia pays for a home like yours.",
              note: "The $2,400 in the list is for homes replacing an air conditioner and a gas furnace.",
              watch: "If you only have baseboards, ask which rebates you can get.",
            },
          },
          next: [
            "Call 573-441-5528 before you buy. Ask if there’s money left, and if you need approval before the work starts, especially for geothermal.",
            "Apply within six months of installation, with your paid receipt and a copy of the final mechanical permit.",
          ],
          phone: "573-441-5528",
          url: "https://www.como.gov/utilities/columbia-power-partners/residential-programs-and-tools/air-conditioner-and-heat-pump-rebates/",
          applies: "you",
          form: ["https://webdocs.como.gov/utilities/electric-distribution/ac-heatpump-program-form/", "Open the application"],
          link: "Open Columbia’s rebate page",
          rules: [
            "The city can turn down a system that’s too big for the home.",
            "Part of the rebate for replacing an air conditioner and a gas furnace is what the city calls its electrification rebate. Each home can get only one of those, and the heat pump has to be at least 1.5 tons.",
            "Rebates are first come, first served while each year’s money lasts.",
          ],
          also: [
            ["Geothermal under 5 tons, replacing a system in an existing home", "$1,200"],
            ["Heat pump water heater, 40 gallons or larger, new or existing home", "$500"],
            ["New home, heat pump with gas backup", "$1,400"],
            ["New home, heat pump with electric backup", "$500"],
          ],
          drops: [
            {
              t: "Winter electric rate and loans",
              list: [
                ["Lower winter rate:", "Columbia has a discounted electric rate from October through May for homes that use a heat pump as their main heat. Your home has to meet insulation rules to get it, including R-50 in the ceiling."],
                ["Loans:", "single-family homes can borrow up to $15,000 at low interest, but get an energy assessment and loan approval before any work starts."],
              ],
            },
          ],
        },
        {
          id: "springfield",
          name: "City Utilities of Springfield",
          status: "open",
          amount: "$400–$500",
          sub: "For a ducted heat pump",
          any: {
            big: "$400 to $500",
            what: "for a ducted heat pump. The efficiency rating sets the amount.",
            tiers: [
              ["SEER2 15.2", "$400"],
              ["SEER2 16 to 17", "$450"],
              ["SEER2 18 or higher", "$500"],
            ],
            watch: "The form doesn’t say whether it matters how you heat now. If you’re replacing gas, propane or oil heat, call before you buy. Ductless mini-splits don’t qualify.",
          },
          next: [
            "Call 417-874-8200 before you buy, and ask if you need approval before the work starts, especially for geothermal.",
            "Have your contractor do a Manual J load calculation, which works out the right size, before the installation.",
            "Apply within 90 days of purchase.",
          ],
          phone: "417-874-8200",
          url: "https://www.cityutilities.net/DocumentCenter/View/251",
          applies: "you",
          appliesNote: "Your contractor has to fill in part of the form.",
          form: ["https://www.cityutilities.net/DocumentCenter/View/251", "Open the rebate form (PDF)"],
          link: "Open the rebate form (PDF)",
          rules: [
            "It also needs at least 11.7 EER2 and 7.8 HSPF2.",
            "It has to be 2 to 5 tons.",
            "If you’re replacing a system, the outdoor unit and the indoor coil both have to be replaced on the same date.",
            "Single-family homes, including new ones, can get up to two rebates for ducted heat pumps.",
            "It can’t replace a system City Utilities gave you a rebate for in the past 10 years.",
            "Rebates are first come, first served until the money runs out.",
          ],
          also: [
            ["Geothermal, 2 to 6 tons", "$1,025"],
            ["Heat pump water heater, ENERGY STAR certified, 80 gallons or less", "$300"],
          ],
          alsoNote: ["A single-family home can get one geothermal rebate. The efficiency it needs varies by type."],
        },
        {
          id: "independence",
          name: "Independence Power & Light",
          status: "call",
          amount: "$259–$701",
          sub: "Unconfirmed, from a 2010 document",
          any: {
            big: "$259 to $701",
            what: "for a heat pump, depending on its size and efficiency.",
            watch: "These amounts come from a 2010 document. Don’t count on them until the city confirms them.",
          },
          next: [
            "Call 816-325-7485 before you buy. Ask whether the amounts still apply, whether your model qualifies, whether you need approval before the work starts, and whether it matters that you’re replacing gas, propane or oil heat.",
            "Apply within one year of installation.",
          ],
          phone: "816-325-7485",
          url: "https://www.independencemo.gov/government/city-departments/power-and-light/customers/residential-programs",
          applies: "you",
          appliesNote: "Your dealer can fill in the equipment part.",
          form: ["https://www.independencemo.gov/sites/default/files/2023-08/Residential%20Heat%20Pump%20rebate.pdf", "Open the application (PDF)"],
          link: "Open Independence’s rebate page",
          rules: [
            "Heat pumps with electric backup and with gas, propane or oil backup can both qualify, in existing and new homes.",
            "The system has to include a new outdoor unit and a new matching indoor coil.",
            "The amounts are listed for equipment installed since September 1, 2010, and the heat pump form still uses efficiency ratings from that year.",
            "The rebate comes as a credit on your account.",
          ],
          also: [
            ["Heat pump water heater", "$300"],
            ["New ENERGY STAR home, claimed by the builder instead", "$600 to $800"],
          ],
          alsoNote: [
            "The $800 for a new home is for a heat pump with electric backup plus an electric water heater. A home that gets the builder’s money can’t get the city’s other heat pump or water heater rebates. These amounts use old efficiency ratings too, so confirm them.",
          ],
          drops: [
            { t: "Energy loans", list: ["The city also offers energy loans of up to $15,000, with no upper income limit."] },
          ],
        },
        {
          id: "liberty",
          name: "Liberty (Empire District)",
          status: "call",
          endsOn: "2026-12-31",
          amount: "Income-based",
          sub: "May include a free heat pump",
          any: {
            big: "Maybe a free heat pump",
            what: "for homes that meet Liberty’s income limits, in place of an electric furnace that’s at least 10 years old.",
            watch: "The list Liberty filed with the state in January 2025 covers these free upgrades through 2026. Ask whether they’re still running.",
          },
          next: [
            "Call the number on your Liberty bill before you count on it.",
            "Ask whether the free upgrades are still running, what the income limits are, whether there’s any other heat pump rebate for your home, and whether you need approval before the work starts.",
          ],
          url: "https://efis.psc.mo.gov/Document/Display/821743",
          applies: "ask",
          appliesNote: "Liberty planned to run this mainly through local income assistance agencies, so ask which one covers your area.",
          form: "none",
          link: "Open Liberty’s filing",
          rules: [
            "Owners and renters can both qualify.",
            "It’s for buildings with one to three units.",
            "The same list has smart thermostat offers.",
          ],
        },
        coopGroup,
        {
          id: "unsure",
          name: "Not sure, or not listed",
          status: "find",
          amount: "",
          sub: "What to find first",
          any: {
            big: "Check your electric bill",
            what: "The company’s name is on it. Your rebate comes from that company, even if a different one supplies your gas.",
          },
          next: [
            "Find a recent electric bill, or ask your landlord if you rent.",
            "See your company here? Tap its name.",
            "Not here? Call the number on the bill and ask if it pays for heat pumps.",
          ],
          rt: "What to ask when you call",
          rules: [
            "Is there a heat pump rebate, how much is it, and is there money left?",
            "Does it matter how I heat my home now?",
            "What backup heat is allowed?",
            "When does the program end, and what’s the deadline to apply?",
            "Do I need approval before the work starts? This matters most for geothermal.",
          ],
        },
      ],
    },
    {
      h: "From the state",
      items: [
        {
          id: "state",
          name: "HEAR and HOMES",
          status: "soon",
          amount: "Not open yet",
          sub: "2027 at the earliest",
          any: {
            big: "Nothing yet",
            what: "You can’t apply in Missouri yet. The state says 2027 at the earliest, and possibly as late as 2028.",
            tt: "The most they could pay under federal limits:",
            tiers: [
              ["HEAR, for a heat pump, depending on income", "Up to $8,000"],
              ["HOMES, depending on energy savings and income", "Up to $8,000"],
            ],
            info: true,
            watch: "HEAR won’t pay to replace gas, propane or oil heat. A home may keep that system and add a heat pump. Missouri can set stricter rules.",
          },
          next: [
            "Sign up for email updates on the state’s Home Energy Rebates page, or write to energy@dnr.mo.gov.",
            "If your heating is failing, don’t put off replacing it for a rebate with no opening date.",
          ],
          url: "https://dnr.mo.gov/energy/what-were-doing/inflation-reduction-act-home-energy-rebates-programs",
          link: "Open the state’s rebate page",
          rt: "Who could qualify",
          rules: [
            ["Income for HEAR:", "below 80% of your Area Median Income (AMI), it can cover up to the full cost, within the federal limits. From 80% to 150% AMI, it can cover up to half. Above 150% AMI, you don’t qualify."],
            ["Income for HOMES:", "it’s open to incomes above 80% AMI too."],
            ["If you heat with gas, propane or oil:", "federal rules changed on May 29, 2026. HEAR won’t pay to replace that heat, or a gas or propane water heater. A home may keep the system it has and add a heat pump. This rule applies only to HEAR, not HOMES."],
            "If your home needs insulation or air sealing, HEAR needs that work done first.",
            "New homes can still qualify for HEAR.",
            "HEAR and HOMES can’t both pay for the same upgrade.",
            "Missouri has to follow these rules before it opens the program. It can also set stricter ones, and it says its own rules aren’t final.",
          ],
          drops: [
            {
              t: "The most HEAR can pay",
              rows: [
                ["Heat pump (heating and cooling)", "$8,000"],
                ["Heat pump water heater", "$1,750"],
                ["Electrical panel upgrade", "$4,000"],
                ["Insulation, air sealing, ventilation", "$1,600"],
                ["Electric wiring", "$2,500"],
                ["Most a household can get in total", "$14,000"],
              ],
              notes: [
                "These are federal limits. HEAR, which the U.S. Department of Energy now calls High-Efficiency Electric Home Rebates, helps low- and middle-income homes pay for heat pumps and related work.",
              ],
            },
            {
              t: "What HOMES could pay",
              rows: [
                ["Saves 20% to 34%, income at 80% AMI or above", "Up to $2,000 (half the cost at most)"],
                ["Saves 35% or more, income at 80% AMI or above", "Up to $4,000 (half the cost at most)"],
                ["Saves 20% to 34%, income below 80% AMI", "Up to $4,000 (80% of the cost at most)"],
                ["Saves 35% or more, income below 80% AMI", "Up to $8,000 (80% of the cost at most)"],
              ],
              notes: [
                "HOMES pays for energy savings across the whole house. These are the standard federal amounts for savings estimated before the work starts.",
                "Missouri has asked to pay more than this. Its 2024 application proposed up to $8,495 for savings of at least 20% and up to $16,990 for at least 35%. Federal law lets a state raise the amounts only for homes below 80% AMI, and only with federal approval. That isn’t final, so don’t plan around it yet.",
              ],
            },
            {
              t: "Who runs them and where they stand",
              list: [
                "The Missouri Department of Natural Resources is in charge.",
                "Missouri applied for the money in November 2024. In August 2026 it picked a contractor, BDO Government Services, to run the rebates. It was still waiting for federal approval and funding.",
                "Missouri expects about $75 million for HEAR and $76 million for HOMES, over $151 million in all. The money will only reach a limited number of homes.",
              ],
            },
          ],
        },
      ],
    },
  ],
  hints: {
    heat: [
      ["Gas:", "the furnace or boiler itself burns gas. A gas bill alone doesn’t prove it, because the gas could be for a water heater or stove."],
      ["Propane or oil:", "a tank in the yard or basement feeds the furnace or boiler."],
      ["Heat pump:", "the outdoor unit runs in winter too. Choose this even if a furnace takes over on the coldest days. A geothermal system is a heat pump too."],
      ["Electric furnace or baseboard:", "nothing burns fuel to heat the home, and your electric bill jumps in winter."],
      "Still not sure? Ask the contractor who quotes your job.",
    ],
    old: [
      ["Air conditioner:", "an outdoor unit that only runs in warm weather."],
      ["Heat pump:", "an outdoor unit that runs in winter too. Choose this even if a furnace takes over on the coldest days."],
      ["Gas furnace:", "the furnace itself burns gas. With propane or oil, a tank in the yard or basement feeds it."],
      ["Electric furnace:", "it blows warm air through ducts, but nothing burns fuel."],
      "Still not sure? Ask the contractor who quotes your job.",
    ],
  },
  ready: [
    "Your company’s name, from your electric bill",
    "What heats your home now, and about how old it is",
    "Your contractor’s quote, with the model, the size in tons, and the SEER2 and HSPF2 ratings",
    "Whether you’ll keep gas or propane as backup heat",
    "To apply, you’ll usually need the invoice and the equipment’s AHRI certificate, which shows its efficiency",
  ],
};

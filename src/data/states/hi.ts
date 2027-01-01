// Hawaii's rebate sheet. The fields are explained in types.ts.
//
// Hawaii Energy's amounts come from its 2026-27 forms and rebate pages, saved on
// December 29, 2026. KIUC's come from its cooling and water heating pages and its
// split A/C form. Each rule is worded from its quote in _sources/HI/facts.json.
// Every amount has to be proven: node scripts/source-proof.mjs check HI
//
// The questions people ask, the costs, the electric rates and the temperatures
// are in src/app/heat-pumps/states/hi/page.tsx.

import type { Program, StateSheet } from "./types";

const HE_PHONE = "877-231-8222";
const KIUC_PHONE = "808-246-4300";
const HE_COOLING = "https://hawaiienergy.com/for-homes/rebates/hvac/";
const HE_WATER = "https://hawaiienergy.com/for-homes/rebates/water-heating/";
const KIUC_COOLING = "https://kiuc.coop/cooling";
const KIUC_WATER = "https://kiuc.coop/solar-water-heating-programs";
const EHALE_PAGE = "https://energy.hawaii.gov/ehale-rebates/";
const GEMS_PAGE = "https://gems.hawaii.gov/residential-energy-efficiency-applications/";

const HE_WHO = "you have a home electric account on Oahu, Maui, Molokai, Lanai or Hawaii Island. Kauai homes can’t use Hawaii Energy’s rebates.";
const HE_FUNDS = "the program year ends June 30, 2027, or sooner if the money runs out. It’s first come, first served.";
const HE_MONTH = "your contractor’s application, with the invoice, has to reach Hawaii Energy within 30 days of the purchase.";
const HE_BOTH = "Hawaii Energy says its water heater rebate can’t be combined with any of its other rebates. Ask if you can get both before you count on them.";
const HE_RENT = "if you buy the equipment as a tenant, the owner has to sign the waiver on the back of the form.";

const heMini: Program = {
  id: "he-mini-split",
  name: "Hawaii Energy: mini-split",
  status: "open",
  endsOn: "2027-06-30",
  amount: "$400–$550",
  sub: "For each unit, by size and SEER2",
  ask: {
    q: "What size is the unit?",
    o: [
      ["s", "8,000 to 13,999 BTU"],
      ["m", "14,000 to 19,999 BTU"],
      ["l", "20,000 to 29,999 BTU"],
      ["x", "30,000 to 64,999 BTU"],
      ["n", "Smaller or larger than these"],
    ],
    hint: "btu",
  },
  any: {
    big: "$400 to $550",
    what: "off each mini-split that qualifies. The size and the SEER2 rating decide the amount.",
    tt: "The six amounts on the 2026–27 form:",
    tiers: [
      ["8,000 to 19,999 BTU, at least 17.2 SEER2", "$450"],
      ["14,000 to 19,999 BTU, 15.3 to 17.1 SEER2", "$400"],
      ["20,000 to 29,999 BTU, at least 17.2 SEER2", "$500"],
      ["20,000 to 29,999 BTU, 15.3 to 17.1 SEER2", "$450"],
      ["30,000 to 44,999 BTU, at least 17.2 SEER2", "$550"],
      ["45,000 to 64,999 BTU, at least 17.4 SEER2", "$550"],
    ],
    info: true,
    watch: "Only a contractor in Hawaii Energy’s program can give you this rebate, because it comes off their invoice.",
  },
  v: {
    s: {
      big: "$450",
      what: "off each unit this size, if it’s rated at least 17.2 SEER2.",
      note: "The $550 in the list is for units of 30,000 BTU or more.",
      watch: "At this size, a unit rated below 17.2 SEER2 gets nothing. Check the rating before you sign.",
    },
    m: {
      big: "$400 or $450",
      what: "off each unit this size.",
      tiers: [
        ["SEER2 15.3 to 17.1", "$400"],
        ["SEER2 17.2 or higher", "$450"],
      ],
      note: "The $550 in the list is for units of 30,000 BTU or more.",
      watch: "A unit rated below 15.3 SEER2 gets nothing. Only a contractor in Hawaii Energy’s program can give you the rebate.",
    },
    l: {
      big: "$450 or $500",
      what: "off each unit this size.",
      tiers: [
        ["SEER2 15.3 to 17.1", "$450"],
        ["SEER2 17.2 or higher", "$500"],
      ],
      note: "The $550 in the list is for units of 30,000 BTU or more.",
      watch: "A unit rated below 15.3 SEER2 gets nothing. Only a contractor in Hawaii Energy’s program can give you the rebate.",
    },
    x: {
      big: "$550",
      what: "off each unit this size, if it’s rated at least 17.2 SEER2. From 45,000 BTU up, it has to be at least 17.4.",
      watch: "A unit under 45,000 BTU gets nothing if it’s rated below 17.2 SEER2. A larger one gets nothing below 17.4. Check the rating before you sign.",
    },
    n: {
      big: "No amount listed",
      what: "Hawaii Energy’s form starts at 8,000 BTU and stops just under 65,000 BTU.",
      note: "The amounts in the list are for the sizes in between.",
      watch: "Don’t buy a bigger unit just for the rebate. Ask your contractor what size the room needs.",
    },
  },
  applies: "contractor",
  appliesNote: "The rebate comes off your invoice. You fill in your part of the form and sign it.",
  form: ["https://hawaiienergy.com/wp-content/uploads/mini-split-app_fillable.pdf", "See the 2026–27 form (PDF)"],
  contractors: ["https://hawaiienergy.my.site.com/VendorDirectory/s/mini-split-vrf-air-conditioner-contracth", "Find a mini-split contractor in the program"],
  phone: HE_PHONE,
  url: HE_COOLING,
  link: "Open Hawaii Energy’s cooling rebates",
  next: [
    "Pick a contractor from Hawaii Energy’s list. It calls them Clean Energy Allies.",
    "Ask for the BTU size and SEER2 rating of each unit in writing, and for the rebate to be shown on the quote.",
    "Before you pay the final invoice, check that the rebate was taken off.",
  ],
  rules: [
    ["Who can get it:", HE_WHO],
    ["More than one unit:", "each unit that qualifies may get its own rebate. A unit has to include a condenser, which is the outdoor part."],
    ["What it replaces:", "the form lists window AC, a split system, central AC, or none. It doesn’t ask what heats your home, and it doesn’t say the unit has to be a heat pump."],
    ["Buying a heat pump water heater too?", HE_BOTH],
    ["New homes:", "a newly built home doesn’t qualify. A home you just bought does."],
    ["The deadline:", HE_MONTH],
    ["Program dates:", HE_FUNDS],
    ["If you rent:", HE_RENT],
    "The equipment has to be new, installed and working. Hawaii Energy may inspect it.",
  ],
  also: [
    ["AC tune-up, central or split", "$75"],
    ["Whole house fan", "$100"],
    ["Solar attic fan", "$75"],
    ["ENERGY STAR window AC", "Up to $45"],
    ["ENERGY STAR refrigerator, if you trade in one that works", "$250"],
    ["Recycling an old refrigerator or freezer that works", "$75"],
  ],
  alsoNote: ["You can’t get both refrigerator offers for the same one."],
};

const heCentral: Program = {
  id: "he-central",
  name: "Hawaii Energy: central AC",
  status: "call",
  endsOn: "2027-06-30",
  amount: "$1,250",
  sub: "Replacing an old one. Ask if a heat pump counts",
  ask: {
    q: "What cools your home now?",
    o: [
      ["o", "Central AC, 13 SEER or lower"],
      ["h", "Central AC, above 13 SEER"],
      ["w", "Window units, a mini-split or nothing"],
    ],
    hint: "oldac",
  },
  any: {
    big: "$1,250",
    what: "off a new central system that replaces an old one.",
    watch: "The form says “central AC unit” and never mentions heat pumps. Before you sign, ask Hawaii Energy if the ducted heat pump you want counts.",
  },
  v: {
    o: {
      big: "$1,250",
      what: "off a new central system rated at least 15.2 SEER2.",
      watch: "Your contractor needs a work order from Hawaii Energy before installing anything. Use that step to ask if a ducted heat pump counts, because the form only says “central AC unit”.",
    },
    h: {
      big: "Not for your system",
      what: "The old outdoor unit has to be rated 13 SEER or lower.",
      note: "The $1,250 in the list is for homes with an older central system.",
    },
    w: {
      big: "Not for your home",
      what: "This one is only for replacing a central system.",
      own: { h: "Do this instead", next: ["Look at Hawaii Energy’s mini-split rebate. Its form doesn’t need you to have an AC now."] },
    },
  },
  applies: "contractor",
  appliesNote: "The rebate comes off your invoice. You fill in your part of the form and sign it.",
  form: ["https://hawaiienergy.com/wp-content/uploads/cac-retrofit-app_fillable.pdf", "See the 2026–27 form (PDF)"],
  contractors: ["https://hawaiienergy.my.site.com/VendorDirectory/s/air-conditioner-retrofits-H", "Find a central AC contractor in the program"],
  hop: ["he-mini-split", "See the mini-split rebate"],
  phone: HE_PHONE,
  url: HE_COOLING,
  link: "Open Hawaii Energy’s cooling rebates",
  next: [
    `Want a heat pump? Call Hawaii Energy at ${HE_PHONE} first and ask if the model on your quote counts.`,
    "Pick a contractor from Hawaii Energy’s list, and have them look up your old unit’s SEER rating.",
    "Don’t let the work start until your contractor has the work order.",
  ],
  rules: [
    ["Who can get it:", HE_WHO],
    ["Your old system:", "it has to be central, with an outdoor unit rated 13 SEER or lower."],
    ["Your new system:", "a split ducted or single-package central AC unit, under 65,000 BTU an hour and rated at least 15.2 SEER2."],
    ["Both parts:", "the invoice has to show a new indoor unit and a new outdoor unit."],
    ["Approval first:", "Hawaii Energy has to issue a work order before the installation date."],
    ["Buying a heat pump water heater too?", HE_BOTH],
    ["New homes:", "a newly built home doesn’t qualify. A home you just bought does."],
    ["The deadline:", HE_MONTH],
    ["Program dates:", HE_FUNDS],
    ["If you rent:", HE_RENT],
  ],
};

const heWater: Program = {
  id: "he-water",
  name: "Hawaii Energy: heat pump water heater",
  status: "open",
  endsOn: "2027-06-30",
  amount: "$500 or $700",
  sub: "Taken off the price in the store",
  any: {
    big: "$500 or $700",
    what: "off an ENERGY STAR heat pump water heater. The tank size decides which.",
    tiers: [
      ["40 to 54 gallons", "$500"],
      ["55 to 82 gallons", "$700"],
    ],
    watch: "Buy it from a store in the program, because the rebate comes off the price there. Ask before you pay, since the sizes that qualify differ by store.",
  },
  tl: "Tank size",
  tf: "The size in gallons is on the tank’s label and in the store’s listing.",
  applies: "you",
  appliesNote: "There’s no form. The store takes the rebate off the price.",
  form: [HE_WATER, "Open Hawaii Energy’s water heating rebates"],
  phone: HE_PHONE,
  url: HE_WATER,
  link: "Open Hawaii Energy’s water heating rebates",
  next: [
    "Go to a store in the program: Home Depot, Lowe’s, Ferguson/The Plumbing Source, Inter-Island Solar Supply or PACE Supply.",
    "Ask if the model you want gets the rebate there, and check that it’s on the receipt.",
    "Is your plumber buying it? Ask how the rebate gets to you before you agree to a price.",
  ],
  rules: [
    ["Who can get it:", HE_WHO],
    ["The model:", "ENERGY STAR certified, 40 to 82 gallons."],
    ["What it replaces:", `Hawaii Energy’s page doesn’t say. If you heat water with gas, propane or solar now, call ${HE_PHONE} before you buy.`],
    ["Combining:", "the page says this rebate can’t be combined with any other Hawaii Energy rebate or offer. Planning a mini-split too? Ask if you can get both."],
    ["Lower income or a remote area:", "Hawaii Energy says it has extra discounts on water heaters for some homes. Call and ask."],
    ["Program dates:", HE_FUNDS],
  ],
  also: [
    ["Heat pump water heater tune-up", "$250 to $325"],
    ["Solar water heater", "Up to $2,750"],
    ["Solar water heater tune-up", "Up to $325"],
  ],
  alsoNote: [
    "These three need a contractor in the program, who applies for you. The amounts vary by county. Hawaii Energy suggests a tune-up every 3 years for a heat pump water heater, and every 5 for a solar one.",
  ],
};

const kiucSplit: Program = {
  id: "kiuc-split",
  name: "KIUC: split air conditioner",
  status: "call",
  amount: "$250 or $350",
  sub: "Replacing an AC you have. Ask if a heat pump counts",
  ask: {
    q: "What size is the unit?",
    o: [
      ["s", "Over 8,000 and under 20,000 BTU"],
      ["l", "20,000 BTU or more"],
      ["n", "8,000 BTU or less"],
    ],
    hint: "btu",
  },
  any: {
    big: "$250 or $350",
    what: "for a split air conditioner rated 18 SEER or higher. The size decides which.",
    watch: "KIUC’s form says “split A/C” and never mentions heat pumps. Before you buy, ask KIUC if yours counts. It also has to replace an air conditioner you have now.",
  },
  v: {
    s: {
      big: "$250",
      what: "if it’s rated 18 SEER or higher.",
      note: "The $350 in the list is for units of 20,000 BTU or more.",
      watch: "KIUC’s form says “split A/C” and never mentions heat pumps. Before you buy, ask KIUC if yours counts. It also has to replace an air conditioner you have now.",
    },
    l: {
      big: "$350",
      what: "if it’s rated 18 SEER or higher.",
      watch: "KIUC’s form says “split A/C” and never mentions heat pumps. Before you buy, ask KIUC if yours counts. It also has to replace an air conditioner you have now.",
    },
    n: {
      big: "No amount listed",
      what: "KIUC’s form is for units over 8,000 BTU.",
      note: "The amounts in the list are for larger units.",
    },
  },
  applies: "you",
  appliesNote: "The money goes on your electric account, 3 to 6 weeks after KIUC approves it.",
  form: ["https://kiuc.coop/sites/default/files/2025-03/splitacrebateapplication.pdf", "Open the application (PDF)"],
  phone: KIUC_PHONE,
  url: KIUC_COOLING,
  link: "Open KIUC’s cooling rebates",
  next: [
    `Before you buy, call KIUC at ${KIUC_PHONE}. Ask if your ductless or ducted heat pump counts.`,
    "Get the county permit. KIUC won’t pay without an approved permit number.",
    "Send the form, the detailed receipt and the permit number within one month of the purchase.",
  ],
  rules: [
    ["Who can get it:", "KIUC’s home customers. Businesses and newly built homes don’t qualify."],
    ["Power use:", "you need to have bought at least 300 kWh a month from KIUC for the last 12 months. Have solar panels? Check your bills, because only power you buy from KIUC counts."],
    ["What it replaces:", "an air conditioner you have now. The form asks for its make and model."],
    ["The rating:", "the form asks for 18 SEER, the older rating. If your quote only shows SEER2, ask KIUC what it needs."],
    ["Who buys it:", "the person whose name is on the KIUC account."],
    ["Limit:", "one rebate for each appliance that qualifies, per household."],
    "It’s first come, first served, and KIUC can change or end it without notice.",
    ["“Special pricing” for heat pumps:", "ENERGY STAR’s rebate list shows half off the equipment from KIUC. Its link goes to KIUC’s page for businesses, so don’t count on it for a home."],
  ],
  also: [
    ["Split AC maintenance, up to twice a year", "$50"],
    ["Window AC, at least 11.2 EER", "$50"],
    ["ENERGY STAR ceiling fan", "$25"],
    ["Clothes washer, dryer, refrigerator or freezer, each", "$100"],
  ],
};

const kiucWater: Program = {
  id: "kiuc-water",
  name: "KIUC: heat pump water heater",
  status: "open",
  amount: "$500",
  sub: "Replacing electric, or a broken solar or heat pump one",
  ask: {
    q: "What heats your water now?",
    o: [
      ["e", "A regular electric water heater"],
      ["b", "Solar or a heat pump, and it’s broken"],
      ["w", "Solar or a heat pump, and it works"],
      ["g", "Gas or propane"],
    ],
    hint: "water",
  },
  any: {
    big: "$500",
    what: "for an ENERGY STAR heat pump water heater.",
    watch: "What you’re replacing matters. It has to be an electric water heater, or a solar or heat pump one that no longer works.",
  },
  v: {
    e: {
      big: "$500",
      what: "to replace your electric water heater with an ENERGY STAR heat pump water heater.",
      watch: "KIUC pays for a limited number each year, first come, first served. Ask if there’s money left before you buy.",
    },
    b: {
      big: "$500",
      what: "to replace it with an ENERGY STAR heat pump water heater.",
      watch: "The form asks if the old one was malfunctioning. Ask KIUC what proof it wants before the old tank is hauled away.",
    },
    w: {
      big: "Not while it works",
      what: "KIUC pays to replace a solar or heat pump water heater only when it no longer works.",
      note: "The $500 in the list is for homes replacing an electric water heater, or a broken solar or heat pump one.",
    },
    g: {
      big: "Ask before you buy",
      what: "KIUC’s rebate page only lists electric, solar and heat pump water heaters. Its form has a box for gas, so ask which is right.",
      note: "The $500 in the list is for homes replacing an electric water heater, or a broken solar or heat pump one.",
    },
  },
  applies: "you",
  form: ["https://kiuc.coop/form/heat-pump-water-heater-rebate-pr", "Apply online"],
  phone: KIUC_PHONE,
  url: KIUC_WATER,
  link: "Open KIUC’s water heating rebates",
  next: [
    `Call KIUC at ${KIUC_PHONE}. Ask if money is left and how soon after buying you have to apply. Its page and form don’t give a deadline.`,
    "Pick an ENERGY STAR certified model.",
    "Keep the receipt for the purchase and installation. You upload it with the form.",
  ],
  rules: [
    ["Who can get it:", "KIUC members on Kauai. A newly built home doesn’t qualify."],
    ["Limited money:", "once KIUC reaches its limit for the program year, it doesn’t have to pay any more rebates."],
    ["Age 60 or older with a low income?", "KIUC and the county replace broken electric water heaters for free. Call the county’s Agency on Elderly Affairs at 808-241-4470."],
  ],
  also: [
    ["Solar water heater", "$1,500 or a zero-interest loan"],
    ["Water heater timer", "$50"],
  ],
  alsoNote: [
    "The solar offer is for a whole new system, panels and tank. It has to replace an electric water heater or a solar one that no longer works, and you apply through one of KIUC’s solar contractors. KIUC’s page says the rebate or the loan, but a state page says KIUC offers both, so ask.",
  ],
};

const ehale: Program = {
  id: "ehale",
  name: "eHale (HEAR and HOMES)",
  status: "soon",
  amount: "Not open yet",
  sub: "State program with federal money, all islands",
  ask: {
    q: "How does your income compare with the area median?",
    o: [
      ["a", "Below 80%"],
      ["b", "80% to 150%"],
      ["c", "Above 150%"],
    ],
    hint: "income",
  },
  any: {
    big: "Not open yet",
    what: "It’s waiting for federal approval. When it opens, it may pay up to all or half of a project’s cost, depending on your income. Hawaii hasn’t published any dollar amounts.",
    watch: "Work done before eHale opens won’t get a rebate, even later. If you can’t wait, use Hawaii Energy or KIUC now.",
  },
  v: {
    a: {
      big: "Not open yet",
      what: "At this income, eHale may pay up to 100% of the cost of an approved project once it opens.",
      watch: "Work done before eHale opens won’t get a rebate, even later. If you can’t wait, use Hawaii Energy or KIUC now.",
    },
    b: {
      big: "Not open yet",
      what: "At this income, eHale may pay up to 50% of the cost of an approved project once it opens.",
      watch: "Work done before eHale opens won’t get a rebate, even later. If you can’t wait, use Hawaii Energy or KIUC now.",
    },
    c: {
      big: "Not open yet",
      what: "HEAR, the part that pays for heat pumps and water heaters one by one, is only for incomes under 150% of the median. HOMES, for bigger whole-home projects, may pay up to 50% at your income.",
      watch: "Work done before eHale opens won’t get a rebate, even later. If you can’t wait, use Hawaii Energy or KIUC now.",
    },
  },
  phone: "808-587-3807",
  url: EHALE_PAGE,
  link: "Open the state’s eHale page",
  next: [
    "Sign up for the Hawaii State Energy Office newsletter. That’s where it posts eHale news.",
    "If you can wait, hold off on the work until eHale opens and its contractor list is out.",
  ],
  rt: "What’s known so far",
  rules: [
    ["When it opens:", "the state’s page gives two answers. The top says early 2027. The questions at the bottom say it can’t estimate the timeline. For HOMES, it says the timing is unknown. Another line expects HEAR’s funding in 2026, but that’s about the money, not the opening."],
    ["The money:", "about $68 million for both parts, through 2031. HEAR’s share has been awarded to the state, and HOMES’ share hasn’t."],
    ["A new name:", "the federal government now calls HEAR “High-Efficiency Electric Home Rebates”, so the state’s page says HEEHR."],
    ["What HEAR would cover:", "ENERGY STAR heat pumps for heating and cooling, heat pump water heaters, electric stoves, heat pump dryers, panels and wiring, insulation and air sealing."],
    ["The federal change:", "since May 29, 2026, HEAR can only pay to replace electric equipment with better electric equipment. It won’t pay to replace gas, propane or oil equipment. The state says the same, and gives a stove as its example."],
    ["Keeping a gas, propane or oil heating system:", "the federal rule lets a home keep it and add a heat pump. Hawaii hasn’t said if it will allow that, so ask."],
    ["Insulation first:", "the federal rule says a home has to use the rebates for insulation and air sealing before a new heating or cooling system, unless it’s already insulated and sealed well enough."],
    ["Your contractor:", "for a heat pump or a heat pump water heater, it has to be one approved by the program. The state hasn’t posted that list yet."],
    ["Benefits that prove your income:", "Medicaid, SNAP, Head Start, Lifeline, SSI, the National School Lunch Program, public housing and a few others. WIC may count, depending on your household and county."],
    ["Using both parts:", "allowed, as long as they don’t pay for the same upgrade."],
    ["Adding other rebates:", "the state’s 2024 plan encouraged it, with limits, and said rebates can’t add up to more than the cost. The federal rule says HEAR can’t be combined with another federal rebate for the same upgrade. Nobody has named Hawaii Energy or KIUC yet, so ask."],
    "Newly built homes can qualify too, once it opens.",
    "The state says the rebate won’t count as income on your taxes.",
  ],
  drops: [
    {
      t: "The most HEAR can pay under federal law",
      rows: [
        ["Heat pump for heating and cooling", "$8,000"],
        ["Heat pump water heater", "$1,750"],
        ["Electrical panel", "$4,000"],
        ["Electric wiring", "$2,500"],
        ["Insulation, air sealing, ventilation", "$1,600"],
        ["Electric stove or heat pump dryer", "$840"],
        ["Most in total", "$14,000"],
      ],
      notes: ["Hawaii’s own limits may be lower. In February 2024 the state proposed less for some heat pumps and water heaters and nothing for dryers, and said that wasn’t final. Its page now lists dryers."],
    },
    {
      t: "What 80% of the median income is",
      rows: [
        ["Oahu", "$86,240 for one person, $123,200 for four"],
        ["Maui County", "$82,880 for one person, $118,400 for four"],
        ["Kauai", "$76,160 for one person, $108,720 for four"],
        ["Hawaii Island", "$67,760 for one person, $96,800 for four"],
      ],
      notes: ["From the state’s 2026 housing guidelines, which eHale’s page links to. Maui County includes Molokai and Lanai."],
    },
  ],
};

const gems: Program = {
  id: "gems",
  name: "GEM$ on-bill loan",
  status: "closed",
  amount: "On hold",
  sub: "Not taking new applications since January 1, 2027",
  any: {
    big: "On hold",
    what: "The state stopped taking new applications on January 1, 2027, while it waits for a decision from the Public Utilities Commission. It hasn’t given a reopening date. When it’s open, it’s a 5.5% loan for up to 25 years, paid back on your electric bill.",
    watch: "For homes, the only heat pump on its list is a heat pump water heater. It won’t finance a mini-split or a central heat pump.",
  },
  applies: "you",
  appliesNote: "If you rent, the owner has to apply too.",
  form: "none",
  contractors: ["https://gems.hawaii.gov/hgia-approved-contractors/", "See the approved contractors"],
  phone: "808-587-3868",
  url: GEMS_PAGE,
  link: "Open the loan page",
  next: [
    "Applied by December 31, 2026? The state says it’s still reviewing those. Call 808-587-3868 to check on yours.",
    "Didn’t apply? Check the loan page for a reopening date. The steps below are for when it reopens.",
    "Check your income against the limits below.",
    "Pick a contractor from the GEM$ list. Look for a check under both “Heat Pump Water Heaters” and “Residential”, because only a few have both. They have to be in Hawaii Energy’s program too.",
    "Get the papers below ready, then apply online.",
    "Wait for the approval. The state also needs proof of insurance that names it as the lender. Then it tells your contractor when to start.",
  ],
  rules: [
    ["Income:", "under 140% of the area median."],
    ["Electric company:", "Hawaiian Electric, Maui Electric or Hawaii Electric Light, for at least 6 months. Kauai isn’t on the list."],
    ["Savings:", "the new equipment has to be expected to cut your bill by at least 5%. With 1 to 4 disconnection notices it’s 10%, and with 5 or more it’s 15%."],
    ["If you rent:", "you and the owner each apply, starting from the site’s Landlord/Tenant Applications page. The owner needs two years of tax returns."],
    ["If you move:", "the loan stays with the electric meter. The next customer at that address pays the rest."],
    ["What else it covers:", "solar water heaters, solar panels and batteries."],
    ["Money available:", "in December 2025 the state announced $18 million for these loans. Homes share it with nonprofits and small businesses, so ask what’s left."],
  ],
  drops: [
    {
      t: "What 140% of the median income is",
      rows: [
        ["Oahu", "$150,920 for one person, $215,600 for four"],
        ["Maui County", "$145,040 for one person, $207,200 for four"],
        ["Hawaii Island", "$118,580 for one person, $169,400 for four"],
      ],
      notes: ["From the state’s 2026 housing guidelines. Your income has to be under the limit for your household’s size."],
    },
  ],
  ready: [
    "Your government ID",
    "Your latest federal tax return, with all its schedules",
    "Your latest electric bill",
    "Your Green Button Data. The loan page explains what that is",
    "If you live on Hawaiian home lands, a copy of your lease",
  ],
};

const wap: Program = {
  id: "wap",
  name: "Weatherization Assistance",
  status: "open",
  amount: "Free upgrades",
  sub: "Lower incomes, all islands",
  any: {
    big: "Free upgrades",
    what: "for homes with incomes at or below 200% of the federal poverty guideline, and some others. They can include a heat pump water heater.",
    watch: "A mini-split isn’t on the list. The agency checks your home and picks the upgrades, so a heat pump water heater isn’t promised.",
  },
  applies: "you",
  appliesNote: "If you rent, the owner has to give written permission.",
  form: "none",
  url: "https://labor.hawaii.gov/ocs/service-programs-index/weatherization-assistance-program/",
  link: "Open the state’s weatherization page",
  next: [
    "Call the agency for your county. Ask how long the wait is and what it can install now. The federal approval of the state’s posted list ran until December 19, 2026.",
    ["Oahu:", "Honolulu Community Action Program, 808-447-5440"],
    ["Hawaii Island:", "Hawaii County Economic Opportunity Council, 808-731-7009"],
    ["Maui, Molokai and Lanai:", "Maui Economic Opportunity, 808-243-4342"],
    ["Kauai:", "Kauai Economic Opportunity, 808-245-4077"],
  ],
  rules: [
    ["Other ways to qualify:", "cash help under the Social Security Act, such as SSI, or the income limits for LIHEAP or HUD housing help. Over 200%? Call and ask."],
    ["Who goes first:", "people 60 or older, people with disabilities, families with children, and homes that use a lot of energy or spend a lot of their income on it."],
    ["What it can put in:", "a heat pump or solar water heater, a new room air conditioner or refrigerator to replace an old one, efficient lights, low-flow showerheads and faucet aerators, and smart power strips."],
  ],
};

export const hawaii: StateSheet = {
  code: "HI",
  lead: "Pick your island’s program and your rebate sheet fills in. Hawaii Energy covers every island except Kauai, where KIUC has its own rebates. Anything left in yellow is what to find out before you come back.",
  start: [
    ["Open now", "Hawaii Energy and KIUC rebates"],
    ["Not open yet", "eHale, the state’s HEAR and HOMES"],
    ["On hold", "The state’s loan for water heaters"],
    ["Ended", "Federal tax credits"],
  ],
  groups: [
    { h: "Oahu, Maui, Molokai, Lanai, Hawaii Island", items: [heMini, heCentral, heWater] },
    { h: "Kauai", items: [kiucSplit, kiucWater] },
    { h: "State programs", items: [ehale, gems, wap] },
    {
      h: "Looking for your utility?",
      items: [
        {
          id: "hawaiian-electric",
          name: "Hawaiian Electric",
          status: "find",
          amount: "",
          sub: "Your rebate comes from Hawaii Energy",
          any: {
            big: "See Hawaii Energy",
            what: "Homes on Oahu, Maui, Molokai, Lanai and Hawaii Island get their rebates from Hawaii Energy, the state’s energy conservation program.",
          },
          hop: ["he-mini-split", "Go to the mini-split rebate"],
          next: [
            "Buying a mini-split, a central system or a water heater? Each one has its own Hawaii Energy sheet at the top of the list.",
            `Not sure which one fits? Call Hawaii Energy at ${HE_PHONE}.`,
          ],
        },
        {
          id: "hawaii-gas",
          name: "Hawaii Gas",
          status: "none",
          amount: "None listed",
          sub: "Its credits are for gas appliances",
          any: {
            big: "None listed",
            what: "Hawaii Gas’s rewards page has credits for new gas appliances. It doesn’t mention heat pumps.",
          },
          url: "https://www.hawaiigas.com/for-home/hawaii-gas-rewards",
          link: "Open the Hawaii Gas rewards page",
        },
        {
          id: "unsure",
          name: "Not sure, or not listed",
          status: "find",
          amount: "",
          sub: "Where to start",
          any: {
            big: "Go by your island",
            what: "On Kauai, start with KIUC. On any other island, start with Hawaii Energy.",
          },
          hop: ["he-mini-split", "Go to Hawaii Energy’s mini-split rebate"],
          next: [
            `Oahu, Maui, Molokai, Lanai or Hawaii Island: call Hawaii Energy at ${HE_PHONE}.`,
            `Kauai: call KIUC at ${KIUC_PHONE}.`,
          ],
          rt: "What to ask when you call",
          rules: [
            "Does my home qualify, and does this model?",
            "Does it have to replace something?",
            "Who sends in the application, and by when?",
            "Is there money left this year?",
          ],
        },
      ],
    },
  ],
  hints: {
    btu: [
      "The size in BTU is on your contractor’s quote. A model number often has it too: 12 usually means 12,000.",
      "Getting more than one unit? Fill in the sheet once for each.",
    ],
    oldac: [
      "Ask your contractor to look up the SEER rating of your old outdoor unit from its model number.",
      "The model number is on a metal plate on the outdoor unit.",
    ],
    water: [
      ["Electric:", "a plain tank with a thick power cable and no gas line."],
      ["Heat pump:", "a tank with a fan and vents, usually on top."],
      ["Solar:", "panels on the roof, joined by pipes to a tank."],
      ["Gas or propane:", "a tank or wall unit with a gas line and a vent pipe."],
    ],
    income: [
      "Add up the yearly income of everyone in your home.",
      "The eHale sheet has the 80% limits by county. They go up with the size of your household.",
      "The state’s eHale page links to the full guidelines for your county.",
    ],
  },
  ready: [
    "Your electric bill, with the account number",
    "Your contractor’s quote, with each unit’s model, BTU size and SEER2 rating",
    "What the new equipment replaces, with its make and model",
    "Whether you own or rent",
  ],
};

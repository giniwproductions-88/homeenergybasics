// Washington DC's rebate sheet. The fields are explained in types.ts.
//
// The amounts come from DCSEU's fiscal year 2027 rebate forms, saved on
// December 29, 2026, and match its web pages, read in a browser that day. Those
// pages block our script. The 30-day limit, the license rule and the July 2026
// income limits come from them. Each rule is worded from its quote in
// _sources/DC/facts.json.
// Every amount has to be proven: node scripts/source-proof.mjs check DC
//
// The questions people ask, the costs, the loan and the winter temperature are
// in src/app/heat-pumps/states/dc/page.tsx.

import type { Program, Question, StateSheet } from "./types";

const HEAT: Question = {
  q: "What heats your home now?",
  o: [
    ["g", "Natural gas"],
    ["o", "Oil or propane"],
    ["e", "Electric furnace or baseboard"],
    ["h", "A heat pump"],
  ],
  hint: "heat",
};

const INCOME: Question = {
  q: "How does your income compare with the area median?",
  o: [
    ["a", "Below 80%"],
    ["b", "80% to 150%"],
    ["c", "Above 150%"],
  ],
  hint: "income",
};

const DCSEU_PHONE = "202-479-2222";
const DOEE_PHONE = "202-299-3316";
const APPLY_PAGE = "https://www.dcseu.com/residential-rebates/apply";
const DOEE_PAGE = "https://doee.dc.gov/service/weatherization-assistance-program-wap";
const DOEE_FORM = "https://doee.dc.gov/sites/default/files/dc/sites/doee/documents/DOEE%20EMS-LRP-WAP%20Application_FY27%20%281%29.pdf";

const DEADLINE = "Apply within 30 days of installation, and use a contractor with a DC license.";
const PAPERS = `${DEADLINE} DCSEU also needs the building permit, the AHRI certificate and the contractor’s invoice from its equipment distributor. Ask for all three before you sign.`;
const COACHING = "Homeowners of any income can book free one-on-one home energy coaching. The District’s page on federal energy rebates links to the sign-up.";
const NOT_AHEP = [
  "See DCSEU’s own rebates. They’re open to any income.",
  `Call DCSEU at ${DCSEU_PHONE} and ask whether a program for your income is planned.`,
  COACHING,
];

const dcseu: Program = {
  id: "dcseu",
  name: "DCSEU heat pump rebates",
  status: "open",
  endsOn: "2027-09-30",
  amount: "$1,000–$5,000",
  sub: "Any income. Most if you replace gas heat",
  ask: HEAT,
  any: {
    big: "$1,000 to $5,000",
    what: "for a ducted heat pump or a ductless mini-split. What heats your home now and the model you buy decide the amount.",
    watch: DEADLINE,
  },
  v: {
    g: {
      big: "$4,000 or $5,000",
      what: "if the heat pump replaces your gas heat.",
      tiers: [
        ["ENERGY STAR Certified", "$4,000"],
        ["ENERGY STAR Most Efficient", "$5,000"],
      ],
      watch: "DCSEU needs proof that you replaced gas, such as photos of the capped gas line. Want to keep your gas furnace as backup heat? Ask what you’d get before you sign.",
    },
    o: {
      big: "Ask before you buy",
      what: "DCSEU lists $4,000 or $5,000 for replacing gas heat, and $1,000 or $1,500 for replacing electric heat. It doesn’t say which one a home with oil or propane gets.",
      watch: "Don’t count on the higher amount until DCSEU confirms it in writing.",
    },
    e: {
      big: "$1,000 or $1,500",
      what: "to replace electric heat with a heat pump.",
      tiers: [
        ["ENERGY STAR Certified", "$1,000"],
        ["ENERGY STAR Most Efficient", "$1,500"],
      ],
      note: "The $5,000 in the list is for homes that replace gas heat.",
      watch: PAPERS,
    },
    h: {
      big: "$1,000 or $1,500",
      what: "to replace an electric heat pump with a new one.",
      tiers: [
        ["ENERGY STAR Certified", "$1,000"],
        ["ENERGY STAR Most Efficient", "$1,500"],
      ],
      note: "The $5,000 in the list is for homes that replace gas heat. If your heat pump has a gas furnace as backup, ask which amount you’d get.",
      watch: PAPERS,
    },
  },
  tl: "ENERGY STAR level",
  tf: "Ask your contractor, or look up the model on DCSEU’s application page.",
  applies: "either",
  appliesNote: "The money can also go to your contractor, if the invoice shows it as an instant discount.",
  form: [APPLY_PAGE, "Apply online or print a form"],
  phone: DCSEU_PHONE,
  url: "https://www.dcseu.com/residential-rebates/heating-cooling",
  link: "Open DCSEU’s heat pump rebate page",
  next: [
    `Before you buy, look up the model on DCSEU’s application page or call ${DCSEU_PHONE}.`,
    "Ask your contractor for the building permit, the AHRI certificate and the invoice from its equipment distributor.",
    "Apply within 30 days of installation. That’s the limit on DCSEU’s rebate pages. Its terms and forms say six months from purchase, so don’t count on the longer one.",
    "Don’t leave it until September. DCSEU has to approve your rebate by September 30, 2027, and asks for complete applications before September 15.",
  ],
  rules: [
    ["Who can get it:", "owners and renters of a home in a building with four units or fewer, and owners of a single condo or co-op unit. There’s no income limit."],
    ["Ratings for ENERGY STAR Certified:", "at least 15.2 SEER2, 11.7 EER2 and 7.8 HSPF2, ducted or ductless."],
    ["Ratings for ENERGY STAR Most Efficient:", "at least 16.9 SEER2, 12 EER2 and 8.1 HSPF2 for a ducted heat pump, or 16 SEER2, 12 EER2 and 9 HSPF2 for a ductless mini-split."],
    ["Proof that you replaced gas:", "take photos of the gas equipment and its gas line before the work, and of the capped gas and new equipment after. A contractor’s invoice that shows the gas equipment was capped and replaced can stand in for the “before” photos. If your home no longer uses any gas, DCSEU also accepts gas bills from before and after."],
    ["Your contractor:", "needs a DC license. For a heat pump that’s a Master Refrigeration and Air Conditioning Mechanic license, and DCSEU checks it through the mechanical permit."],
    ["Paperwork:", "a Department of Buildings (DOB) permit, the AHRI certificate, and a dated receipt that shows it’s paid in full. The receipt also needs the contractor’s name, address and phone, the make, model and serial number, and the installation date and address."],
    ["Dates:", "for this year’s rebates, the heat pump has to be installed from October 1, 2026 through September 30, 2027. Rebates depend on funding and can change without notice."],
    ["Limits:", "$15,000 in total rebates per home each fiscal year, and never more than the upgrade cost you. There’s also a limit of one product type per utility account each fiscal year, so ask before you buy two heat pumps."],
    ["Combining:", "DCSEU’s terms say a rebate can’t be combined with another DCSEU offer or a DC government offer. But its electrification page tells you to combine new equipment with the panel and circuit rebates. Ask which ones you can get together before you count on a total."],
    ["After you’re paid:", "if you remove the heat pump, or stop being a Pepco or Washington Gas customer, within a year, DCSEU can ask for part of the money back. Closing your gas account? Ask about this first."],
    "The equipment has to be new, and DCSEU may inspect it.",
    "The rebate may count as taxable income.",
    "From purchase to payment usually takes one to three months. The check comes by mail.",
  ],
  also: [
    ["Heat pump water heater replacing gas, NEEA Tier 3 or 4", "$1,600"],
    ["Heat pump water heater replacing gas, NEEA Tier 1 or 2", "$1,200"],
    ["Heat pump water heater replacing electric, NEEA Tier 3 or 4", "$1,000"],
    ["Heat pump water heater replacing electric, NEEA Tier 1 or 2", "$750"],
    ["Electric panel upgrade to 200 amps", "Up to $2,000"],
    ["New electric circuits, up to three per home", "$400 each"],
    ["Electric stove, induction stove or electric dryer", "$175 to $800"],
    ["Smart thermostat", "Up to $50"],
  ],
  alsoNote: [
    "All of these have the same 30-day limit.",
    "A water heater rebate needs a plumbing permit, the AHRI certificate, a dated receipt and your contractor’s invoice from its distributor. The installer needs a DC Master Plumber license. The gas amounts need the same proof that you replaced gas.",
    "NEEA tiers rate heat pump water heaters. Ask your contractor which tier the model is in. If you heat water with oil or propane, ask DCSEU which amount you’d get.",
    "The panel rebate is for homes that replace gas or oil heat, or a gas or oil water heater, with a heat pump or a heat pump water heater. You need the permit, the inspection scorecard, and photos of the panel before and after.",
    "The circuit rebate is for replacing gas or oil equipment with a heat pump, heat pump water heater, electric stove or electric dryer. You need the permit, an invoice that lists each circuit, and photos of the new circuits.",
    "Its heating and cooling form doesn’t list geothermal heat pumps.",
  ],
};

const ahep: Program = {
  id: "ahep",
  name: "Affordable Home Electrification",
  status: "call",
  amount: "Waitlist",
  sub: "Free work, income limit. DC’s HEAR money",
  ask: INCOME,
  any: {
    big: "Free work, after a wait",
    what: "for homes with lower incomes. The program, called AHEP, replaces gas or oil equipment with electric equipment, including heat pumps.",
    watch: "Every application goes on a waitlist, and the rules are changing. DCSEU is updating its single-family application to meet new federal requirements, and says it will be in touch early in the new year.",
  },
  v: {
    a: {
      big: "Free work, after a wait",
      what: "if your home has gas or oil heating, water heating or cooking now.",
      watch: "Every application goes on a waitlist, and the rules are changing. Federal HEAR money can no longer pay for new projects that replace gas, propane or oil heat. AHEP also uses DC’s own money, so ask DCSEU what it still covers.",
    },
    b: {
      big: "Not open to you yet",
      what: "AHEP is for homes at or below 80% of the area median income. In 2024 the plan was to add homes at 80% to 150% in 2027. Ask DCSEU if that’s still the plan.",
      own: { h: "Do this instead", next: NOT_AHEP },
    },
    c: {
      big: "Not for your income",
      what: "AHEP is for homes at or below 80% of the area median income.",
      own: { h: "Do this instead", next: NOT_AHEP },
    },
  },
  applies: "you",
  appliesNote: "If you rent, the owner has to sign too.",
  form: ["https://www.dcseu.com/ahep-sfa-apply", "Open the application"],
  phone: DCSEU_PHONE,
  url: "https://www.dcseu.com/affordable-home-electrification",
  link: "Open the AHEP page",
  hop: ["dcseu", "See the rebates for any income"],
  next: [
    `Call DCSEU at ${DCSEU_PHONE}. Ask how long the wait is, and what the program covers under the new rules.`,
    "Apply online or by mail to join the waitlist, or book an office visit. DCSEU checks your income within 30 days.",
    "No heat or hot water? Apply, then tell DCSEU. It can’t respond to emergencies, so ask about DC’s emergency repair program too.",
  ],
  rt: "Who can get it, and what changed",
  rules: [
    ["Income:", "at or below 80% of the area median income. Since July 2026 that’s $93,050 a year for one person or $132,900 for four."],
    ["Or a benefit you already get:", "SNAP, TANF, SSI, LIHEAP, weatherization, a DC utility discount, Solar for All (up to four people) and a few others count instead of the income limit."],
    ["Home:", "you own or rent a single-family home, or rent in a building with two to four units. Landlords have to sign an agreement to keep the home affordable."],
    ["If you own a condo or other single unit:", "the building has two to 20 units, and your own unit has a ducted furnace, or a gas water heater, dryer or stove. The work can’t affect the rest of the building, so a shared boiler doesn’t count."],
    ["If you own a whole building with two to 20 units:", "don’t use this application. AHEP has a separate one for you, and at least half the homes need incomes at or below 80% of the median. Ask DCSEU for it."],
    ["What you have now:", "gas or oil heating, water heating or cooking. DCSEU’s equipment list also names propane furnaces and water heaters."],
    ["What you’d get:", "a ducted heat pump in place of a furnace, if your ducts are good enough, or a ductless one in place of a boiler and radiators. Old radiators and oil tanks stay in the home."],
    "DCSEU’s page says homes that agree to remove all their gas and oil equipment go first. Ask if that still holds under the new federal rules.",
    ["The federal change:", "since May 29, 2026, HEAR won’t pay to replace gas, propane or oil heat with a heat pump. It can pay to replace older electric equipment, and a home may keep its gas, propane or oil system and add a heat pump. Insulation and air sealing come first if the home needs them. Rebates that were already approved under the old rules can still go ahead. DCSEU is still updating AHEP’s single-family application to match."],
    ["Thinking of buying one now instead?", "DCSEU’s rebate terms say a rebate can’t be combined with another DCSEU offer. Before you buy, ask how it would affect your place on the waitlist."],
    ["Papers:", "a Social Security card and ID for everyone in the home, proof of income, your latest Pepco and Washington Gas bills, and signed release forms for both companies."],
    "After approval, a project takes three to six months on average.",
    "It doesn’t cover every model. DCSEU names cold climate heat pumps and Wi-Fi thermostats as things that aren’t eligible.",
    "DCSEU warns that your utility bills may go up, and that the free work may count as taxable income.",
    "The application still shows a work deadline of September 15, 2026, which has passed. Ask for the new one.",
  ],
  drops: [
    {
      t: "Income limits by household size",
      rows: [
        ["1 person", "$93,050"],
        ["2 people", "$106,350"],
        ["3 people", "$119,650"],
        ["4 people", "$132,900"],
        ["5 people", "$146,200, or $143,550 for federal money"],
        ["6 people", "$159,500, or $154,200 for federal money"],
        ["7 people", "$172,800, or $164,800 for federal money"],
        ["8 people", "$186,100, or $175,450 for federal money"],
      ],
      notes: ["These took effect in July 2026, and DCSEU says they may change. Its printed application still shows older, lower limits."],
    },
    {
      t: "The most HEAR money can pay for one home",
      rows: [
        ["Heat pump (heating and cooling)", "$8,000"],
        ["Heat pump water heater", "$1,750"],
        ["Electrical panel", "$4,000"],
        ["Electric wiring", "$2,500"],
        ["Insulation, air sealing, ventilation", "$1,600"],
        ["Electric stove or heat pump clothes dryer", "$840"],
        ["Most in total", "$14,000"],
      ],
      notes: ["These are federal limits. When AHEP opened with HEAR money in 2024, the plan was for DC’s own money to cover the rest."],
    },
    {
      t: "Where DC’s HEAR and HOMES money goes",
      list: [
        ["HEAR,", "about $29.6 million, goes through AHEP. The federal government now calls it High-Efficiency Electric Home Rebates."],
        ["HOMES,", "about $29.8 million, goes through the Affordable Housing Retrofit Accelerator. It’s for owners of affordable apartment buildings, not single homes."],
        "The District says these federal rebates aren’t available any other way.",
      ],
    },
  ],
};

const ems: Program = {
  id: "ems",
  name: "Emergency Mechanical Systems",
  status: "open",
  amount: "Free repair",
  sub: "Broken heat or hot water, limited incomes",
  any: {
    big: "Free repair or replacement",
    what: "of a broken heating system, central air conditioner or hot water tank, for homes with limited incomes.",
    watch: "Don’t count on getting a heat pump. The program describes replacing furnaces, boilers, central air conditioners and hot water tanks, so ask what it would put in.",
  },
  applies: "you",
  appliesNote: "If you rent, your landlord has to give permission.",
  form: [DOEE_FORM, "Open the application (PDF)"],
  phone: DOEE_PHONE,
  url: DOEE_PAGE,
  link: "Open the District’s page",
  next: [
    `Call the Department of Energy & Environment (DOEE) at ${DOEE_PHONE}, Monday to Friday, 8:30 am to 2:30 pm, and ask how long the wait is.`,
    "Apply online, by email or by mail. One application covers this and weatherization.",
  ],
  rules: [
    "The program is open. DOEE is calling people on its waitlist first, in the order they applied.",
    "Your home has to be in a building with four units or fewer, and can’t be in foreclosure.",
    ["Who can get it:", "homes that get LIHEAP, TANF, SSI or a Section 8 housing voucher, going by the application. If you get none of these, ask before you apply. The District’s manual says work paid for with federal health or energy money follows LIHEAP’s income limits, and most of this program’s money is federal."],
  ],
};

const wap: Program = {
  id: "wap",
  name: "Weatherization Assistance",
  status: "soon",
  amount: "Delayed",
  sub: "Free upgrades, income limit",
  any: {
    big: "Delayed right now",
    what: "The District says this year’s opening is delayed. When it runs, the work is free and can include insulation, air sealing, and repairing or replacing a heating and cooling system.",
  },
  applies: "you",
  appliesNote: "If you rent, your landlord has to give permission. One application covers this and emergency repairs.",
  form: [DOEE_FORM, "Open the application (PDF)"],
  phone: DOEE_PHONE,
  url: DOEE_PAGE,
  link: "Open the District’s page",
  next: [
    `Call ${DOEE_PHONE}, Monday to Friday, 8:30 am to 2:30 pm. Ask when it opens and whether to apply now.`,
    "If your heat or hot water is broken, ask about the emergency repair program instead.",
  ],
  rt: "Who can get it",
  rules: [
    ["Income:", "below 60% of the state median. From October 1, 2026 to September 30, 2027 that’s $63,024 for one person or $121,200 for four."],
    "You also qualify if someone in your home gets TANF or SSI.",
    ["In a building with more than one home:", "at least 50% of the households have to qualify if it has two to four units, or at least 66% if it has five or more."],
    "Your home can’t be in foreclosure, waiting to be redeveloped, or about to be sold.",
    "An energy audit decides what work gets done, so a heat pump isn’t promised.",
  ],
};

const pepco: Program = {
  id: "pepco",
  name: "Pepco",
  status: "none",
  amount: "None listed",
  sub: "Your rebate comes from DCSEU",
  any: {
    big: "See DCSEU instead",
    what: "Pepco’s DC energy savings page doesn’t list a heat pump rebate. It’s an old page that still describes plans for 2023, so ask Pepco if you want to be sure. DC homes get theirs from DCSEU, which works under contract to the District.",
    watch: "Pepco also serves part of Maryland. If you see a Pepco heat pump rebate, check that it’s for DC.",
  },
  hop: ["dcseu", "Go to the DCSEU rebates"],
  url: "https://homeenergysavings.pepco.com/dc",
  link: "Open Pepco’s DC savings page",
  rt: "What Pepco does offer",
  rules: [
    "Energy Wise Rewards gives bill credits if you let Pepco cycle your thermostat or outdoor unit at busy times. Call 866-353-5798.",
    "Its 2023 page says free efficiency kits, a free home energy check-up and a free assessment for lower incomes are “coming soon” to DC. Call the same number and ask if they’ve started.",
  ],
};

const washingtonGas: Program = {
  id: "washington-gas",
  name: "Washington Gas",
  status: "none",
  amount: "None listed",
  sub: "Your rebate comes from DCSEU",
  any: {
    big: "See DCSEU instead",
    what: "Washington Gas sends its DC customers to DCSEU for rebates.",
    watch: "Its own efficiency programs aren’t for DC customers, so don’t count on an amount it lists for another state.",
  },
  hop: ["dcseu", "Go to the DCSEU rebates"],
  url: "https://wgsmartsavings.com/programs-rebates/home/dc",
  link: "Open the Washington Gas DC page",
};

export const districtOfColumbia: StateSheet = {
  code: "DC",
  lead: "Start with DCSEU, which runs DC’s heat pump rebates, and your rebate sheet fills in. Anything left in yellow is what to find out before you come back.",
  start: [
    ["Open now", "DCSEU rebates, for any income"],
    ["Waitlist", "Free electrification for lower incomes"],
    ["Delayed", "Weatherization"],
    ["Ended", "Federal tax credits"],
  ],
  groups: [
    { h: "Heat pump rebates in DC", items: [dcseu] },
    { h: "Free help for limited incomes", items: [ahep, ems, wap] },
    {
      h: "Looking for your utility?",
      items: [
        pepco,
        washingtonGas,
        {
          id: "unsure",
          name: "Not sure, or not listed",
          status: "find",
          amount: "",
          sub: "Where to start",
          any: {
            big: "Start with DCSEU",
            what: "Its rebates are for DC residents, so you can start there even if you buy your power from another supplier.",
          },
          hop: ["dcseu", "Go to the DCSEU rebates"],
          phone: DCSEU_PHONE,
          next: [
            "Check that your home is in the District itself, not in a nearby part of Maryland or Virginia.",
            `Call DCSEU at ${DCSEU_PHONE} if you’re not sure your home counts.`,
            COACHING,
          ],
          rt: "What to ask when you call",
          rules: [
            "Does my home qualify, and does my model?",
            "Which amount do I get for the way I heat now?",
            "What’s my deadline to apply?",
            "Which rebates can I combine?",
          ],
        },
      ],
    },
  ],
  hints: {
    heat: [
      ["Natural gas:", "the furnace or boiler itself burns gas. A gas bill alone doesn’t prove it, because the gas could be for a water heater or stove."],
      ["Oil or propane:", "a tank feeds the furnace or boiler."],
      ["Heat pump:", "the outdoor unit runs in winter too. Choose this even if a furnace takes over on the coldest days."],
      ["Electric furnace or baseboard:", "nothing burns fuel to heat the home, and your electric bill jumps in winter."],
      "Still not sure? Ask the contractor who quotes your job.",
    ],
    income: [
      "Add up the yearly income, before taxes, of everyone in your home.",
      ["80% of the median:", "$93,050 for one person, $106,350 for two, $119,650 for three or $132,900 for four, since July 2026."],
      "For a bigger household, see the income limits on the Affordable Home Electrification sheet.",
    ],
  },
  ready: [
    "What heats your home now, and about how old it is",
    "Your contractor’s quote, with the model and its SEER2, EER2 and HSPF2 ratings",
    "Whether the model is ENERGY STAR Certified or Most Efficient",
    "If you’re replacing gas, a photo of the old equipment with its gas line, taken before the work starts",
    "Your electric and gas company names",
  ],
};

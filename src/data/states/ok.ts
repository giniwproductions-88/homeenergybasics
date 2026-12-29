// Oklahoma's rebate sheet. The fields are explained in types.ts.
//
// This came from the source check on December 28, 2026. Each rule is worded
// from its quote in _sources/OK/facts.json.
// Every amount has to be proven: node scripts/source-proof.mjs check OK
//
// The questions people ask, the rebate table, the low-income help and the
// winter temperatures are in src/app/heat-pumps/states/ok/page.tsx.
//
// Three kinds of amounts need a look in January 2027. CKenergy's and Cimarron's
// are for 2026, and so is PSO's online form for store-bought mini-splits and
// water heaters. None of the three had posted 2027 amounts on December 28.

import type { Program, Question, Result, StateSheet } from "./types";

const HEAT: Question = {
  q: "What heats your home now?",
  o: [
    ["g", "Gas, propane or oil"],
    ["e", "Electric furnace or baseboard"],
    ["h", "A heat pump"],
  ],
  hint: "heat",
};

const KIND: Question = {
  q: "Which kind of heat pump?",
  o: [
    ["a", "Ducted, all electric"],
    ["d", "Dual fuel, with a gas or propane furnace"],
    ["m", "Mini-split"],
    ["g", "Geothermal"],
  ],
  hint: "kind",
};

const ASK_WHEN_YOU_CALL = [
  "Is there a heat pump rebate, how much is it, and is there money left?",
  "Does it matter how I heat my home now?",
  "Do I need approval before the work starts, and do I have to use a certain contractor?",
  "What’s the deadline to apply?",
] as const;

/* ----------------------------------- OG&E ------------------------------------
 *
 * Waiting on a phone call. OG&E's page says "Some Oklahoma rebates and all
 * Arkansas rebates are closed and will return in 2027", its HVAC rules still
 * open, and neither one mentions a heat pump.
 *
 * Once OG&E answers, change these four places:
 *   1. this block: status, amount, any, next
 *   2. "Open now" and "Call first" in `start`, further down
 *   3. page.tsx: search for OGE_ANSWER
 *   4. incentives.ts: the OK summary
 */

const OGE_PHONE = "877-898-1759";

const oge: Program = {
  id: "oge",
  name: "OG&E",
  status: "call",
  amount: "Call and ask",
  sub: "Oklahoma Gas and Electric",
  any: {
    big: "Call to confirm",
    what: "OG&E lists up to $1,500 per unit for replacing an HVAC system, for up to two units a year. Its rules don’t mention heat pumps, so ask if one counts.",
    note: "Its rebate page says some Oklahoma rebates “will return in 2027,” but not which ones.",
    watch: "Don’t count on this rebate until OG&E confirms it for a heat pump.",
  },
  applies: "you",
  form: "none",
  next: [
    `Call ${OGE_PHONE} before you sign a contract.`,
    "Ask if it’s taking applications for the HVAC rebate now, and if a heat pump or a geothermal system counts.",
    "If the answer is yes, ask for the amount and the form. Then apply within 30 days of installation.",
  ],
  hop: ["state", "See the state rebates that haven’t opened yet"],
  phone: OGE_PHONE,
  url: "https://www.oge.com/web/portal/label_ord/energy-solutions/efficiency-programs/rebates",
  link: "Open OG&E’s rebate page",
  rt: "What its HVAC rules say",
  rules: [
    ["Deadline:", "the 2026 rules say OG&E has to receive your application and invoice within 30 days of installation. The questions on its rebate page say 90 days, so go by 30."],
    ["Invoice date:", "from January 1 to December 1 of the program year. If the work will be done in December, ask first."],
    ["Your home:", "a single-family home on a permanent foundation. You can own it or rent it. Apartments, multifamily homes, new construction and homes built in the last 10 years don’t count."],
    ["Limits:", "two replacements per home, and once every 20 years for a system. The rebate can’t be more than your contractor’s invoice."],
    ["Installer:", "an HVAC professional licensed in Oklahoma."],
    ["Does the old system have to be broken?", "The rebate page calls this “HVAC Burnout Replacement,” but the rules don’t explain the name. Ask."],
    ["Getting paid:", "a check, 6 to 8 weeks after OG&E has everything it needs."],
    "Money is limited, and it’s first come, first served.",
  ],
  drops: [
    {
      t: "Free upgrades for lower incomes",
      list: [
        ["How much:", "up to $3,000 in upgrades at no cost to you."],
        ["What it covers:", "sealing air leaks, HVAC tune-ups, duct repair, attic insulation and more. The page doesn’t mention a new heat pump."],
        ["Who can get it:", "homeowners and renters in houses, duplexes, apartments and mobile homes. Renters need the landlord’s approval."],
        ["Income:", "OG&E’s page mentions an income under $60K for weatherization. Ask for the limit for your household."],
        `To start, call ${OGE_PHONE}.`,
      ],
    },
  ],
};

/* ------------------- the co-ops with a dual-fuel rebate ---------------------
 * VVEC, East Central and Central Rural pay the same two amounts. What decides
 * it is whether the gas, propane or oil backup heat is already there.
 */

const BACKUP = [
  ["Keeping backup heat you already have", "$300 a ton"],
  ["Adding new gas, propane or oil backup", "$500 a ton"],
] as const;

const DUCTED = "it needs an HSPF2 rating of at least 8.1. The backup heat has to burn gas, propane or oil.";
const CERTIFIED = "a certified dealer has to put in the heat pump, whichever kind you choose.";
const GEOTHERMAL = "you also need a Manual J load calculation. A water-to-air system needs at least 19.1 EER with a closed loop, or 23.1 with an open loop. Electric backup heat needs its own breaker. Direct expansion (DX) systems, which run refrigerant through the ground pipes, don’t count.";
const HOME_AND_USAGE = "The home has to be on a permanent foundation, on land you own, and use more than 6,000 kWh a year.";
const ELECTRIC_BACKUP = "A ducted heat pump with electric backup heat doesn’t count. The backup has to burn gas, propane or oil.";
const NINETY_DAYS = "Apply within 90 days of buying the heat pump, not 90 days of installing it.";

/**
 * The amounts for a ducted heat pump. `others` is what a mini-split or geothermal
 * system gets. `askFirst` is for a co-op whose own list leaves out a home with
 * that heat: g for gas, propane or oil, and h for a heat pump.
 */
function dualFuel(others: string, askFirst: { g?: string; h?: string } = {}): { ask: Question; any: Result; v: Record<string, Result>; tl: string; tf: string } {
  return {
    ask: HEAT,
    tl: "Which backup heat?",
    tf: "Ask your contractor if the quote keeps your furnace or adds a new one.",
    any: {
      big: "$300 or $500 a ton",
      what: "for a ducted heat pump with gas, propane or oil backup heat. The backup heat decides which one.",
      tiers: BACKUP,
      note: others,
      watch: ELECTRIC_BACKUP,
    },
    v: {
      g: {
        big: "$300 or $500 a ton",
        what: "for a ducted heat pump. It’s $300 a ton if you keep the furnace you have as backup heat, and $500 a ton if new backup heat goes in with it.",
        tiers: BACKUP,
        note: `Replacing your old furnace with a new one? Ask the co-op which amount that gets. ${others}`,
        watch: askFirst.g ?? NINETY_DAYS,
      },
      e: {
        big: "$500 a ton",
        what: "for a ducted heat pump, but only if you add gas, propane or oil backup heat.",
        note: others,
        watch: ELECTRIC_BACKUP,
      },
      h: {
        big: "$300 or $500 a ton",
        what: "for a ducted heat pump. It’s $300 a ton if you already have gas, propane or oil backup heat, and $500 a ton if you add it.",
        tiers: BACKUP,
        note: others,
        watch: askFirst.h ?? ELECTRIC_BACKUP,
      },
    },
  };
}

/** OMPA’s water heater rules, which Edmond shares. */
const WATER_HEATER_LIMITS =
  "The old water heater has to be below 0.90 efficiency. Your home has to use more than 4,800 kWh a year, though the city decides case by case. The limit is two rebates per home. After that you wait 10 years, unless you build a large addition.";

/* ------------------------------ smaller companies ------------------------------ */

const smallCompanies: Program[] = [
  {
    id: "ckenergy",
    name: "CKenergy Electric",
    status: "open",
    amount: "$2,000 a ton, geothermal only",
    any: {
      big: "$2,000 a ton",
      what: "for a new geothermal system, up to $24,000 per member. This is the 2026 amount. The 2027 amount wasn’t posted when we checked.",
      note: "Its geothermal page doesn’t mention a rebate for air-source heat pumps or mini-splits. Ask if you want one.",
      watch: "Replacing the unit on a geothermal system you already have doesn’t count. CKenergy ended that rebate when 2026 began.",
    },
    applies: "you",
    form: ["https://www.ckenergy.coop/s/GEORebateApplication-2026.pdf", "Open the 2026 application (PDF)"],
    contractors: ["https://www.ckenergy.coop/s/2026-GEO-Contractor-List.docx", "See its geothermal contractor list (Word file)"],
    next: [
      "Call 405-656-2322 before you sign a contract. Ask for the deadline, because the form doesn’t give one.",
      "Finishing the work in 2027? Ask what you’ll get.",
      "Attach the well field map, the load calculation and a copy of the invoice.",
    ],
    phone: "405-656-2322",
    url: "https://www.ckenergy.coop/energy-efficiency-geothermals",
    link: "Open its geothermal page",
    rt: "Rules at this co-op",
    rules: [
      ["What counts:", "a new installation or a retrofit. The page doesn’t say what a retrofit is, so ask if your home counts."],
      ["Heating with gas or propane:", "the form lets you list either one as backup heat. It has no rule about the heat you’re replacing, so ask."],
      ["Bigger jobs:", "CKenergy decides case by case above 12 tons."],
      ["After it’s in:", "you own the ground loop and have to maintain it. The co-op may come to check the work."],
      ["Electric rate:", "CKenergy has a lower-cost geothermal rate, called Rate 46. Its page doesn’t give the price, so ask."],
      ["What you give up:", "the co-op keeps the environmental and renewable energy credits."],
    ],
  },
  {
    id: "central-rural",
    name: "Central Rural Electric",
    status: "call",
    amount: "$300 or $500 a ton",
    ...dualFuel("A ductless mini-split gets $150 per outdoor unit, as long as it has no electric backup heat. These amounts are from the co-op’s 2025 guide, so confirm them.", {
      g: "The guide lists replacing your air conditioner, but not a gas, propane or oil furnace. Ask before you buy.",
      h: "The guide only lists replacing a heat pump that’s dual fuel. If yours is all electric, ask before you buy.",
    }),
    applies: "you",
    form: ["https://claims.incentit.com/Site/PageOpen?uniqueIdentifier=AECI&siteIdentifier=51aaafcc-5b88-42d4-9902-893b057e87b9&accountId=V024161&pageId=1462", "Open its online rebate form"],
    next: [
      "Call 405-372-2884 before you buy. Ask if the 2025 amounts still apply.",
      "Apply within 90 days of buying it. Include the receipt, the invoice and the AHRI certificate.",
    ],
    phone: "405-372-2884",
    url: "https://mycentral.coop/rebates",
    link: "Open its rebate page",
    rt: "Rules from the 2025 guide",
    rules: [
      ["Ducted heat pumps:", DUCTED],
      ["Mini-splits:", "at least 15.2 SEER2, ductless, and at most two outdoor units per meter."],
      ["What it can replace:", "an air conditioner, electric heat or a dual-fuel heat pump. For a ducted heat pump or a mini-split, the guide doesn’t list a gas furnace or an all-electric heat pump, so ask before you buy."],
      ["Geothermal:", "it can also replace gas or propane heat. The home has to be on a permanent foundation, on land you own. A complete system needs a Manual J load calculation. Electric backup heat needs its own breaker, and direct expansion (DX) systems don’t count."],
      ["Installer:", CERTIFIED],
      ["New homes:", "the guide includes new construction."],
      ["Your home:", "it has to use at least 6,000 kWh a year. With a new account, the co-op may hold the rebate for a year to check."],
      ["Most you can get:", "half of what the work costs, and 10 tons per home. The limit is one ducted heat pump rebate per meter."],
      ["Taxes:", "the co-op says a rebate over $600 may be taxable, and that it reports it to the IRS on Form 1099-MISC."],
    ],
    also: [
      ["Geothermal, complete system", "Ask the co-op"],
      ["Geothermal, indoor unit only", "$150 per ton"],
      ["Heat pump water heater", "Half the cost, up to $750"],
      ["Insulation, air sealing and duct sealing after a home energy audit", "Half the cost, up to $750"],
      ["Basement, crawlspace or slab insulation with new geothermal", "Half the cost, up to $500"],
    ],
    alsoNote: [
      "For a complete geothermal system, the guide only gives the most the co-op gets from its power supplier: $500 per ton. It doesn’t say what you get.",
      "An indoor geothermal unit has to be at least 3 EER better than the old one.",
      "The water heater can replace a gas or electric one that’s below 0.9 efficiency. The limit is two per meter.",
    ],
  },
  {
    id: "cimarron",
    name: "Cimarron Electric",
    status: "open",
    amount: "$250–$600",
    tl: "Which kind?",
    tf: "Ask your contractor which one the quote is for. The size is on it too.",
    any: {
      big: "$250 to $600",
      what: "for a heat pump. The kind and size set the amount.",
      picked: "for the heat pump you picked. It’s a set amount, not an amount per ton.",
      tiers: [
        ["Mini-split, 1.5 tons or less", "$250"],
        ["Mini-split, 2 tons or larger", "$400"],
        ["Approved for a mobile home", "$400"],
        ["Air-source, with or without a furnace", "$500"],
        ["Geothermal", "$600"],
      ],
      note: "These are the 2026 amounts. The 2027 amounts weren’t posted when we checked.",
      watch: "All of its rebates together can’t pay more than $1,200 a year for each home.",
    },
    applies: "you",
    form: ["https://cimarronelectric.com/home/member-center/rebate-form/", "Apply online"],
    next: [
      "Call 405-375-4121 before you buy. Ask for the deadline, because the page doesn’t give one.",
      "Finishing the work in 2027? Ask what you’ll get.",
      "Send the form with an invoice that shows the model and serial numbers.",
    ],
    phone: "405-375-4121",
    url: "https://cimarronelectric.com/home/member-center/rebate-form/",
    link: "Open its rebate page and form",
    rt: "Rules at this co-op",
    rules: [
      ["Dual fuel:", "a heat pump that works with a furnace is allowed."],
      ["Heating with gas, propane or oil:", "the page has no rule about the heat you’re replacing. Ask when you call."],
      ["Ratings:", "the page doesn’t give a lowest SEER2. Ask."],
      ["Geothermal:", "a new home or a replacement both count."],
    ],
    also: [
      ["Central air conditioner", "$300"],
      ["Electric water heater", "$175"],
      ["Insulation", "$300"],
      ["Air conditioner tune-up, May to July", "$50"],
    ],
    alsoNote: ["Tankless water heaters don’t count. The page doesn’t mention heat pump water heaters, so ask."],
  },
  {
    id: "ompa",
    name: "A city that’s in OMPA",
    status: "call",
    amount: "Depends on your city",
    any: {
      big: "Depends on your city",
      what: "Your city sets the amount. The Oklahoma Municipal Power Authority (OMPA), its power supplier, matches what the city pays, up to a limit.",
      tt: "The most in OMPA’s 2026 summary for homes, city and OMPA together:",
      tiers: [
        ["Ducted, all electric", "$175 to $300 per ton"],
        ["Dual fuel", "$125 to $250 per ton"],
        ["Mini-split", "$150 per ton"],
        ["Geothermal, new and all electric", "$800 per ton"],
        ["Geothermal, dual fuel or replacing a geothermal unit", "$250 per ton"],
      ],
      info: true,
      watch: "OMPA’s brochure says you must have an energy audit before the work is done. It’s free.",
    },
    applies: "you",
    form: ["https://www.ompa.com/wp-content/uploads/2026/12/WISE-Heat-Pump-Rebate-Forms-Rev-02-2023.pdf", "Open the application (PDF)"],
    next: [
      "Call your city’s electric office before you buy. Ask what it pays, and if there’s money left this year.",
      "Book the free energy audit through your city, or email audit@ompa.com.",
      "Hire a licensed contractor. They need a contractor agreement with your city.",
      "Send the form and invoice to your city, or to wise@ompa.com, within 90 days of installation.",
    ],
    phone: "405-359-2500",
    url: "https://ompa.com/programs/wise-rebate-program/",
    link: "Open OMPA’s rebate page",
    rt: "Which cities, and the rules",
    rules: [
      ["Cities on OMPA’s 2025 heat pump list:", "Altus, Blackwell, Comanche, Duncan, Fairview, Frederick, Geary, Goltry, Granite, Hominy, Kingfisher, Laverne, Lexington, Mangum, Marlow, Newkirk, Okeene, Pawhuska, Perry, Ponca City, Prague, Purcell, Spiro, Tecumseh, Tonkawa, Walters, Watonga, Waynoka, Wetumka and Wynnewood. The list also marks Wynnewood “Considering,” so ask there first. Edmond is on it too, and has its own sheet."],
      ["Cities with their own limits:", "the list says Duncan pays up to $350 per ton, which is more than OMPA’s summary shows for a ducted heat pump, so ask. Duncan and Comanche pay with a bill credit. Fairview stops at 5 tons or $2,000 per customer, and Geary at 3 tons. Laverne, Newkirk, Purcell and Watonga have a yearly limit."],
      ["Ratings:", "at least 16.2 SEER2, 11.49 EER2 and 8.9 HSPF2. A mini-split needs 17.05 SEER2."],
      ["Dual fuel:", "the furnace may only take over at 40°F or below."],
      ["Geothermal:", "it needs at least 17.1 EER or 16.36 EER2, and it has to help heat your water. New systems need extra paperwork, such as the load calculation and the loop design."],
      ["Who can install it:", "a licensed contractor. The one exception is a pre-charged mini-split you put in yourself."],
      ["Heating with gas, propane or oil:", "the rules say no rebate if the replacement raises your power use (kilowatts). Ask how that works for your home before you buy."],
      ["Before you’re paid:", "permits have to be closed, and someone from the city or OMPA inspects the work."],
      "A home can get this rebate once every 10 years, unless you build a large addition.",
    ],
    at: "Heat pump water heater",
    also: [
      ["Replacing a gas water heater", "Up to $500"],
      ["Replacing an electric one, at least 40 gallons", "Up to $250"],
    ],
    alsoNote: [
      "Fewer cities pay this one. The 2025 list has Blackwell, Comanche, Duncan, Edmond, Goltry, Mangum, Marlow, Perry, Prague, Tecumseh, Walters, Watonga, Waynoka and Wetumka.",
      "It needs a UEF of at least 2.2 and Wi-Fi. An audit and an inspection of the old water heater come first. Send the invoice within 90 days of buying it.",
      WATER_HEATER_LIMITS,
    ],
  },
  {
    id: "other",
    name: "A smaller company",
    status: "find",
    amount: "",
    any: {
      big: "Call and ask",
      what: "if your bill comes from one of the companies below. Ask if it has a heat pump rebate.",
    },
    next: [
      "Call the number on your electric bill before you sign a contract.",
      "If it has a rebate, ask for the form, and get the amount in writing.",
    ],
    rt: "Which companies, and what to ask",
    rules: [
      ["Co-ops:", "Alfalfa, Arkansas Valley, Canadian Valley, Choctaw, Cookson Hills, Cotton, Indian, Kay, Kiamichi, Lake Region, Northwestern, Ozarks, People’s, Red River Valley, Rural Electric, Southeastern, Southwest Arkansas and Tri-County."],
      ["Cities:", "Claremore and Stillwater."],
      ["Others:", "Liberty (Empire District Electric)."],
      ...ASK_WHEN_YOU_CALL,
    ],
  },
];

/* --------------------------------- gas menu --------------------------------- */

const USE_ELECTRIC = "Want a heat pump? Look up your electric company’s rebate. Pick it from the list above.";

const gasCompanies: Program[] = [
  {
    id: "ong",
    name: "Oklahoma Natural Gas",
    status: "none",
    amount: "None found",
    phone: "800-664-5463",
    url: "https://www.oklahomanaturalgas.com/save-money/rebates-and-incentives/residential-rebates/residential-rebates-heating-system",
    link: "Open its heating rebate page",
    any: {
      big: "No heat pump rebate found",
      what: "Its heating rebates are for gas equipment. It pays $1,950 or $2,500 if you take out an electric heat pump and put in a gas furnace and air conditioner.",
    },
    next: [
      USE_ELECTRIC,
      "Got a quote to replace your heat pump with gas? Ask for a new heat pump quote too, and compare the two after rebates.",
    ],
  },
  {
    id: "summit",
    name: "Summit Utilities",
    status: "none",
    amount: "None found",
    url: "https://summitutilities.com/residential/residential-rebates-efficiency-programs",
    link: "Open its rebate page",
    any: {
      big: "No heat pump rebate in Oklahoma",
      what: "It pays up to $2,000 to replace electric heat with a gas furnace.",
    },
    next: [USE_ELECTRIC, "On its rebate page, choose Oklahoma at the top. The rebates are different in each state."],
  },
];

/* ---------------------------------- Oklahoma ---------------------------------- */

const PSO_PHONE = "888-776-1366";
const EDMOND_AUDIT = "405-359-2520";
const EDMOND_WATCH = `An energy audit has to come before the installation. It’s free. Call ${EDMOND_AUDIT} to book it.`;

export const oklahoma: StateSheet = {
  code: "OK",
  lead: "Pick your electric company and your rebate sheet fills in. Anything left in yellow is what to find out before you come back.",
  start: [
    ["Open now", "PSO, Oklahoma Electric, Edmond, Verdigris Valley, East Central, CKenergy and Cimarron"],
    ["Call first", "OG&E, Northeast Oklahoma Electric, Central Rural and the OMPA cities"],
    ["Not open yet", "State rebates called HEAR and HOMES"],
    ["Ended", "Federal tax credits"],
  ],
  groups: [
    {
      h: "Who sends your electric bill?",
      items: [
        oge,
        {
          id: "pso",
          name: "PSO",
          status: "open",
          amount: "$600–$1,400",
          sub: "Public Service Company of Oklahoma",
          tl: "Which kind or rating?",
          tf: "The SEER2 rating is on your contractor’s quote.",
          any: {
            big: "$600 to $1,400",
            what: "for a heat pump that replaces a system you have. The kind and the SEER2 rating set the amount.",
            picked: "for the heat pump you picked, if it replaces a system you have.",
            tiers: [
              ["Ducted, SEER2 15.2 to 17.1", "$600"],
              ["Ducted, SEER2 17.2 to 19", "$1,000"],
              ["Ducted, SEER2 19.1 or higher", "$1,400"],
              ["Mini-split, SEER2 19.1 or higher", "$600"],
              ["Geothermal", "$1,400"],
            ],
            note: "A mini-split you buy at a store gets $300 instead of $600.",
            watch: "Unless you buy a mini-split at a store, you have to use a contractor from PSO’s list. If you hire anyone else, you can’t get the rebate.",
          },
          applies: "contractor",
          appliesNote: "PSO’s contractors take the rebate off your invoice. If you buy a mini-split or water heater at a store, you apply online yourself.",
          form: ["https://pso-esp.com/", "Apply online (only for something you bought at a store)"],
          contractors: ["https://powerforwardwithpso.com/find-a-service-provider-or-retailer/", "Find a PSO contractor or store"],
          next: [
            "Pick a contractor from PSO’s list. Tell them you want the PSO rebate before the work starts.",
            "Check that the rebate comes off your invoice.",
            "Bought it at a store? PSO has to get your receipt and application within 45 days.",
          ],
          phone: PSO_PHONE,
          url: "https://powerforwardwithpso.com/programs/heat-pump/",
          link: "Open PSO’s heat pump page",
          rules: [
            ["Heating with gas, propane or oil:", "PSO’s page says heat pumps can replace “most all types” of existing systems. It has no rule about your old heat, so have the contractor confirm the rebate before you sign."],
            ["Your home:", "mobile homes, manufactured homes and multifamily homes can’t get the ducted or mini-split rebates. The geothermal page doesn’t say."],
            ["Equipment:", "ducted heat pumps and mini-splits have to be ENERGY STAR certified."],
            ["Geothermal:", "PSO’s page says you “may receive additional $500 per ton,” but not who gets it. Ask before you sign."],
            ["Already had a PSO upgrade?", "The same upgrade can’t get a ducted heat pump rebate twice."],
            ["Dates:", "the online form covers purchases from January 1 to December 31, 2026. The 2027 amounts weren’t posted when we checked. The pages for contractor-installed heat pumps don’t give a year, so ask."],
          ],
          also: [
            ["Heat pump water heater", "Up to $750"],
            ["Duct replacement, along with another PSO rebate", "$3,000"],
            ["Duct sealing, along with another PSO rebate", "$1,800"],
            ["Heat pump tune-up", "$200"],
          ],
          alsoNote: [
            "The duct rebates need a heat pump, central air conditioner, heat pump water heater or attic insulation rebate with them.",
            "They also need a test before and after the work. PSO pays for the tests, but you have to pay it back if you skip the second one.",
            "For the tune-up, you can’t have had one in the previous calendar year. Ask for the total price first, because the rebate is a discount and other fees may apply.",
          ],
          drops: [
            {
              t: "Free upgrades for lower incomes",
              list: [
                ["Who can get it:", "homeowners and renters with a household income of $65,000 or less."],
                ["Your home:", "smaller than 2,200 square feet and at least 10 years old, with no weatherization in the past 10 years."],
                ["What it covers:", "attic insulation, air and duct sealing, and more. The page doesn’t mention a new heat pump."],
                `To start, call ${PSO_PHONE}.`,
              ],
            },
          ],
        },
        {
          id: "oec",
          name: "Oklahoma Electric Cooperative (OEC)",
          status: "open",
          amount: "$600 or $750",
          sub: "Or $750 a ton for geothermal",
          ask: HEAT,
          tl: "Which kind of heat pump?",
          tf: "Ask your contractor which one the quote is for.",
          any: {
            big: "$600 or $750",
            what: "for switching to a heat pump. It’s $750 if you have gas heat, and $600 if you have electric resistance heat.",
            note: "Geothermal gets $750 a ton instead, up to 5 tons, if it replaces a gas furnace or an air-source heat pump. These amounts are from OEC’s 2025 table, which was still on its page when we checked.",
            watch: "Electric resistance backup heat doesn’t qualify.",
          },
          v: {
            g: {
              big: "$750",
              what: "for switching from gas heat to a dual-fuel heat pump, which keeps a furnace as backup heat.",
              picked: "for the kind you picked.",
              tiers: [
                ["Dual fuel", "$750"],
                ["Geothermal, up to 5 tons", "$750 a ton"],
              ],
              note: "OEC’s table only says gas. If you heat with propane or oil, call and ask.",
              watch: "Electric resistance backup heat doesn’t qualify.",
            },
            e: {
              big: "$600",
              what: "for switching from electric resistance heat to a ductless mini-split.",
              note: "OEC’s table doesn’t list a ducted air-source or a geothermal heat pump for homes with electric resistance heat. Want one of those? Call and ask.",
              watch: "Electric resistance backup heat doesn’t qualify.",
            },
            h: {
              big: "$750 a ton",
              what: "for a geothermal system that replaces an air-source heat pump, up to 5 tons.",
              note: "OEC’s table doesn’t list a rebate for replacing a heat pump with a new air-source one. Call and ask.",
              watch: "Rebates can change with the funding, so check before you buy.",
            },
          },
          applies: "you",
          form: ["https://okcoop.org/rebates/", "Apply online (the form is on its rebate page)"],
          next: [
            "Call 405-217-6631 before you buy. Ask if the amounts still apply, if there’s money left, and what the deadline is.",
            "For geothermal, keep the AHRI certificate and the installer’s invoice. OEC needs both.",
            "Apply with the online form near the bottom of OEC’s rebate page.",
          ],
          phone: "405-217-6631",
          url: "https://okcoop.org/rebates/",
          link: "Open OEC’s rebate page",
          rules: [
            ["Funding:", "amounts can change depending on how much money is available."],
            ["Before you’re paid:", "OEC’s energy efficiency specialist has to verify the rebate."],
            ["Mini-splits:", "the $600 is only for ductless ones."],
            ["Heat pump water heaters:", "OEC’s table doesn’t list a rebate for one."],
          ],
          at: "Building a new home",
          also: [
            ["New home with a qualifying heat pump", "$1,000"],
            ["Geothermal in a new home, up to 5 tons", "$750 per ton"],
          ],
          alsoNote: [
            "For the $1,000, the home needs a modulating dual-fuel heat pump at 16 SEER, or a ductless mini-split with no resistance backup. The table also asks for 9.0 HSPF or higher, 85% LED lighting and the AHRI certificate.",
            "The home has to meet the state’s minimum energy code, and it has to have been permitted in the last 12 months.",
          ],
        },
        {
          id: "edmond",
          name: "Edmond Electric",
          status: "open",
          amount: "$175–$300 a ton",
          sub: "Less for dual fuel or a mini-split, more for geothermal",
          ask: KIND,
          tl: "Which rating or type?",
          tf: "The SEER2 rating is on your contractor’s quote.",
          any: {
            big: "$175 to $300 a ton",
            what: "for a ducted, all-electric heat pump. The SEER2 rating sets the amount.",
            note: "Dual fuel gets $125 to $250 a ton, and a mini-split gets $150 a ton. A new all-electric geothermal system gets $800 a ton.",
            watch: EDMOND_WATCH,
          },
          v: {
            a: {
              big: "$175 to $300 a ton",
              what: "for a ducted, all-electric heat pump. The SEER2 rating sets the amount.",
              tiers: [
                ["SEER2 16.2 to 17.04", "$175 a ton"],
                ["SEER2 17.05 to 18.09", "$200 a ton"],
                ["SEER2 18.1 to 19.99", "$275 a ton"],
                ["SEER2 20 or higher", "$300 a ton"],
              ],
              watch: EDMOND_WATCH,
            },
            d: {
              big: "$125 to $250 a ton",
              what: "for a heat pump with a furnace as backup heat. The SEER2 rating sets the amount.",
              tiers: [
                ["SEER2 16.2 to 17.04", "$125 a ton"],
                ["SEER2 17.05 to 18.09", "$150 a ton"],
                ["SEER2 18.1 to 19.99", "$225 a ton"],
                ["SEER2 20 or higher", "$250 a ton"],
              ],
              note: "An all-electric heat pump with the same rating gets $50 a ton more. The furnace may only take over at 40°F or below.",
              watch: EDMOND_WATCH,
            },
            m: {
              big: "$150 a ton",
              what: "for a mini-split, ducted or ductless. It needs at least 17.05 SEER2.",
              watch: EDMOND_WATCH,
            },
            g: {
              big: "$250 or $800 a ton",
              what: "for a geothermal system. The higher amount is for a new, all-electric one.",
              picked: "for the geothermal system you picked.",
              tiers: [
                ["Dual fuel, or replacing a geothermal unit", "$250 a ton"],
                ["New and all electric, or switching to geothermal", "$800 a ton"],
              ],
              note: "Adding a unit to a system you have gets the lower amount unless it has its own new well.",
              watch: EDMOND_WATCH,
            },
          },
          applies: "you",
          form: ["https://www.edmondok.gov/DocumentCenter/View/6825/WISE-Heat-Pump-Rebate-Forms---Fillable", "Open the application (PDF)"],
          next: [
            `Call ${EDMOND_AUDIT} and book the free energy audit.`,
            "Hire a licensed contractor, and ask if they have a contractor agreement on file with Edmond. They need one.",
            "Apply within 90 days of installation. Include the invoice, the AHRI sheet, the signed contractor agreement, the closed permits and photos of the old unit’s data plate.",
            "New geothermal? Ask your contractor for the installation team form, load calculation, loop design, loop map and start-up sheet. Edmond needs them all.",
          ],
          phone: "405-216-7660",
          url: "https://www.edmondok.gov/1292/Heat-Pump-Rebates",
          link: "Open Edmond’s heat pump page",
          rules: [
            ["Heating with gas, propane or oil:", "the form asks if you’re switching to a heat pump. There’s no rebate if the replacement raises your power use (kilowatts), so ask about your home during the audit."],
            ["Ratings:", "every air-source heat pump and mini-split also needs at least 11.49 EER2 and 8.9 HSPF2."],
            ["Geothermal:", "it needs at least 17.1 EER or 16.36 EER2, and it has to help heat your water. Switching from another kind of heating system counts."],
            ["After the work:", "Edmond inspects it before you’re paid."],
            ["How often:", "once every 10 years at each home, unless you build a large addition."],
            ["Who can install it:", "a licensed contractor. The one exception is a pre-charged mini-split you put in yourself."],
            ["Which table to use:", "Edmond’s web page shows amounts for businesses and apartments, which are lower. The ones for homes are in its 2026 summary."],
          ],
          at: "Heat pump water heater",
          also: [
            ["Replacing a gas water heater", "Up to $500"],
            ["Replacing an electric one, at least 40 gallons", "Up to $250"],
          ],
          alsoNote: [
            "These are the most in a 2025 summary from OMPA, Edmond’s power supplier, and each city sets its own amount. Call Edmond to confirm. It needs an audit and an inspection of the old water heater first.",
            WATER_HEATER_LIMITS,
          ],
        },
        {
          id: "noec",
          name: "Northeast Oklahoma Electric (NOEC)",
          status: "call",
          amount: "Call for the amount",
          sub: "Vinita and Grove",
          any: {
            big: "Call for the amount",
            what: "NOEC has rebates for dual-fuel heat pumps, ductless mini-splits and heat pump water heaters. Its page and forms don’t say how much they pay.",
            watch: "Electric backup heat rules it out. A ducted heat pump needs gas, propane or oil backup, and a mini-split can’t have electric backup.",
          },
          applies: "you",
          form: ["https://www.noec.coop/energy-solutions/rebates/", "Open the rebate forms"],
          next: [
            "Call 918-256-6405 before you buy, and ask for the amount in writing.",
            "Mail the form within 90 days of buying the heat pump. Include the receipt, the invoice and the AHRI certificate, plus the invoice for any new backup heat. The co-op sends back incomplete forms.",
          ],
          phone: "918-256-6405",
          url: "https://www.noec.coop/energy-solutions/rebates/",
          link: "Open NOEC’s rebate page and forms",
          rules: [
            ["What it can replace:", "a heat pump, electric heat, or gas, propane or oil heat. A mini-split can also be added to the heat you have."],
            ["Your home:", HOME_AND_USAGE],
            ["Dual fuel:", "ducted only, with new or existing backup heat. It needs at least 8.1 HSPF2. The limit is 10 tons per home."],
            ["Mini-splits:", "ductless only, with at least 15.2 SEER2. The limit is two outdoor units per meter."],
            ["Installer:", "a certified dealer."],
            ["New homes:", "the form has a box for a new home. Ask how much it gets."],
            ["Control:", "by taking the rebate, you agree that the co-op may control your heating and cooling equipment, now or later."],
            ["Getting paid:", "allow 6 to 8 weeks."],
            "The forms are from 2025, and the program can end without notice.",
          ],
          also: [["Heat pump water heater", "Ask for the amount"]],
          alsoNote: ["It can replace a gas or electric water heater that’s below 0.9 efficiency. The limit is two per meter."],
        },
        {
          id: "vvec",
          name: "Verdigris Valley Electric (VVEC)",
          status: "open",
          amount: "$300 or $500 a ton",
          sub: "For a ducted heat pump with gas, propane or oil backup",
          ...dualFuel("A ductless mini-split gets $150 per outdoor unit, as long as it has no electric backup heat. A complete geothermal system gets $300 per ton.", {
            g: "VVEC’s form lets you replace a gas, propane or oil furnace, but its rebate page doesn’t list that. Ask before you buy.",
            h: "VVEC’s form lets you replace any heat pump, but its rebate page only lists a dual-fuel one. If yours is all electric, ask before you buy.",
          }),
          applies: "you",
          form: ["https://www.vvec.com/sites/default/files/Rebates/JULY_25_Dual%20Fuel%20Air%20Source%20Heat%20Pump%20%26%20Mini%20Split%20Rebate.pdf", "Open the form for ducted heat pumps (PDF)"],
          next: [
            "Call 918-371-2584 before you buy. The form is from July 2025, so ask if anything has changed.",
            "Apply within 90 days of buying it. Include the receipt, the invoice and the AHRI certificate, plus the invoice for any new backup heat. The co-op sends back incomplete forms.",
            "Getting a mini-split or a geothermal system? Each has its own form on the rebate page.",
          ],
          phone: "918-371-2584",
          url: "https://www.vvec.com/rebates",
          link: "Open VVEC’s rebate page",
          rules: [
            ["Ducted heat pumps:", DUCTED],
            ["Heating with gas, propane or oil:", "the forms say a ducted heat pump or a mini-split can replace that heat. The rebate page only lists replacing an air conditioner, electric heat or a dual-fuel heat pump, so ask before you buy."],
            ["Your home:", HOME_AND_USAGE],
            ["Mini-splits:", "at least 15.2 SEER2, and at most two outdoor units per meter."],
            ["Geothermal:", GEOTHERMAL],
            ["What geothermal can replace:", "the form says a heat pump, electric heat, or gas, propane or oil heat. The rebate page only names new construction and indoor units, so ask."],
            ["Installer:", CERTIFIED],
            ["New homes:", "new construction can get all three heat pump rebates."],
            ["Control:", "by taking the rebate, you agree that the co-op may control your heating and cooling equipment, now or later."],
            ["Limits:", "10 tons per home. Used and refurbished equipment doesn’t count."],
            ["Getting paid:", "allow 6 to 8 weeks. The program can end without notice."],
          ],
          also: [
            ["Mini-split, ductless", "$150 per outdoor unit"],
            ["Geothermal, complete system", "$300 per ton"],
            ["Geothermal, indoor unit only", "$150 per ton"],
            ["Heat pump water heater", "Half the cost, up to $750"],
          ],
          alsoNote: [
            "An indoor geothermal unit has to be at least 3 EER better than the old one.",
            "The water heater can replace a gas or electric one that’s below 0.90 efficiency. The limit is two per meter.",
          ],
        },
        {
          id: "east-central",
          name: "East Central Oklahoma Electric",
          status: "open",
          amount: "$300 or $500 a ton",
          sub: "For a ducted heat pump with gas, propane or oil backup",
          ...dualFuel("A ductless mini-split gets $150 per ton, and a complete geothermal system gets $750 per ton."),
          applies: "you",
          appliesNote: "The rebate is a credit on your electric bill.",
          form: ["https://ecoec.com/sites/default/files/documents/Rebates/2025_Ducted%20Dual%20Fuel%20Air%20Source%20Heat%20Pump%20and%20Mini-Split.pdf", "Open the form for ducted heat pumps (PDF)"],
          next: [
            "Call 918-756-0833 before you buy, and ask for Energy Services. The form is from July 2025, so ask if anything has changed.",
            "Apply within 90 days of buying it. Include the receipt and the AHRI certificate, plus the invoice for any new backup heat.",
            "Getting a mini-split or a geothermal system? Each has its own form on the rebate page.",
          ],
          phone: "918-756-0833",
          url: "https://ecoec.com/rebates",
          link: "Open its rebate page",
          rules: [
            ["Ducted heat pumps:", DUCTED],
            ["Heating with gas, propane or oil:", "the form says a heat pump can replace that heat. A ducted one still needs gas, propane or oil as backup."],
            ["Your home:", HOME_AND_USAGE],
            ["Mini-splits:", "at least 15.2 SEER2, no electric backup heat, and at most two outdoor units per meter. It can replace your heat or add to it."],
            ["Geothermal:", GEOTHERMAL],
            ["What geothermal can replace:", "a heat pump, electric heat, or gas, propane or oil heat."],
            ["Installer:", CERTIFIED],
            ["New homes:", "the $500 is for a new or replacement system, and the form has a box for a new home. Ask what yours would get."],
            ["Limits:", "10 tons per home for ducted and geothermal heat pumps."],
            ["Getting paid:", "allow 6 to 8 weeks. The program can end without notice."],
          ],
          also: [
            ["Mini-split, ductless", "$150 per ton"],
            ["Geothermal, complete system", "$750 per ton"],
            ["Geothermal, replacing the unit only", "$150 per ton"],
            ["Heat pump water heater", "$750"],
            ["Insulation and other fixes from its home energy audit", "Half the cost, up to $750"],
          ],
          alsoNote: ["The water heater can replace a gas one. The old one has to be below 0.9 efficiency."],
        },
        {
          id: "coop",
          name: "Another co-op or city utility",
          status: "call",
          amount: "Depends on yours",
          sub: "CKenergy, Central Rural, Cimarron, OMPA cities and others",
          pick: "Which one is yours?",
          opt: "Choose your company",
          any: {
            big: "Depends on your company",
            what: "Pick yours from the menu.",
          },
          next: ["Is your electric bill from a city? See if it’s on the OMPA list. If your company isn’t in the menu, choose “A smaller company.”"],
          items: smallCompanies,
        },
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
            "See your company here? Tap its name. Smaller ones are under “Another co-op or city utility.”",
            "Not here? Call the number on the bill and ask if it pays for heat pumps.",
          ],
          rt: "What to ask when you call",
          rules: ASK_WHEN_YOU_CALL,
        },
      ],
    },
    {
      h: "Who sends your gas bill?",
      items: [
        {
          id: "gas",
          name: "A gas company",
          status: "none",
          amount: "None found",
          sub: "Oklahoma Natural Gas and Summit",
          pick: "Which one is yours?",
          opt: "Choose your gas company",
          any: {
            big: "No heat pump rebate found",
            what: "at the two gas companies in this menu. Your electric company is the one to check.",
          },
          next: [USE_ELECTRIC],
          items: gasCompanies,
        },
      ],
    },
    {
      h: "From the state or your city",
      items: [
        {
          id: "state",
          name: "HEAR and HOMES",
          status: "soon",
          amount: "Not open yet",
          sub: "State rebates. No opening date",
          any: {
            big: "Nothing yet",
            what: "You can’t apply in Oklahoma yet. The state is looking for a company to run the rebates. It says it will post a timeline after that, “likely in late 2027.”",
            tt: "The most they could pay for a home:",
            tiers: [
              ["HEAR, for a heat pump, depending on income", "Up to $8,000"],
              ["HOMES, depending on energy savings and income", "Up to $8,000"],
            ],
            info: true,
            watch: "Don’t buy now and count on being paid back. The state says the answer to that is “likely no.”",
          },
          next: [
            "Join the Energy Programs Alerts mailing list on the state’s page.",
            "Need a heat pump now? Use your electric company’s rebate.",
            "Has someone offered you this rebate? Be careful. The state says it has no active program.",
          ],
          url: "https://www.okcommerce.gov/community-development/local-governments-edos/oklahoma-state-energy-office/",
          link: "Open the State Energy Office page",
          rt: "What the rules say so far",
          rules: [
            ["Income for HEAR:", "at 80% of your Area Median Income (AMI) or below, it can cover the full cost, up to the limits. From 80% to 150% AMI, it can cover half. Above 150% AMI, HEAR pays nothing."],
            ["Income for HOMES:", "any income can get it. The most it pays doubles for low and moderate incomes."],
            ["If you heat with gas, propane or oil:", "federal rules changed on May 29, 2026. HEAR won’t pay to replace that heat, or a gas or propane water heater. A home may keep the system it has and add a heat pump. Oklahoma hasn’t said if its own rules will be stricter."],
            ["With a utility rebate:", "Oklahoma hasn’t said if you can use both. Federal rules encourage states to allow it."],
            "If your home needs insulation or air sealing, HEAR needs that work done first.",
            "HEAR and HOMES can’t both pay for the same upgrade.",
          ],
          drops: [
            {
              t: "The most HEAR can pay",
              rows: [
                ["Heat pump (heating and cooling)", "$8,000"],
                ["Heat pump water heater", "$1,750"],
                ["Electrical panel upgrade", "$4,000"],
                ["Electric wiring", "$2,500"],
                ["Insulation, air sealing, ventilation", "$1,600"],
                ["Electric stove, or heat pump dryer", "$840"],
                ["Most a household can get in total", "$14,000"],
              ],
              notes: ["These are federal limits, and a state can choose to offer less. The federal rule about gas covers appliances too: HEAR won’t pay to replace a gas stove or dryer with an electric one."],
            },
            {
              t: "What HOMES could pay",
              rows: [
                ["Saves 20% to 34%, income at 80% AMI or above", "Up to $2,000 (half the cost at most)"],
                ["Saves 35% or more, income at 80% AMI or above", "Up to $4,000 (half the cost at most)"],
                ["Saves 20% to 34%, income below 80% AMI", "Up to $4,000 (80% of the cost at most)"],
                ["Saves 35% or more, income below 80% AMI", "Up to $8,000 (80% of the cost at most)"],
              ],
              notes: ["HOMES pays for energy savings across the whole house. A state can pay more to incomes below 80% AMI if the federal government approves it."],
            },
            {
              t: "Who runs them and what they’re called",
              list: [
                "The Oklahoma Department of Commerce is in charge.",
                "Oklahoma is set to get $129,152,880 for the two programs together.",
                "The state’s page calls them HERRA and HOME. The federal government now calls HEAR “High-Efficiency Electric Home Rebates,” or HEEHR. They’re the same programs.",
              ],
            },
          ],
        },
        {
          id: "okc-loan",
          name: "Oklahoma City Green Home Loan",
          status: "call",
          amount: "Up to $20,000",
          sub: "A 3% loan, not a rebate",
          any: {
            big: "Up to $20,000",
            what: "as a loan at 3% fixed interest. You have up to 5 years to pay it back, and new heat pumps are on the city’s list of upgrades.",
            watch: "The newest figure on the city’s page is from April 2021. Make sure the loan is still offered before you plan around it.",
          },
          applies: "you",
          form: "none",
          next: [
            "Call the city at 405-297-2535. Ask for the Green Home Loan, and if it’s taking applications.",
            "Ask how long approval takes before you sign with a contractor.",
          ],
          phone: "405-297-2535",
          url: "https://www.okc.gov/Infrastructure-Development/Development-Planning/Housing-Neighborhood-Programs/Sustainability/Green-Home-Loan",
          link: "Open the city’s loan page",
          rules: [
            ["Your home:", "you have to own it and live in it, and it has to be in Oklahoma City. Rentals don’t count."],
            ["Income:", "there’s no limit, but you have to show proof of your income."],
            ["Other help:", "you can’t have had other federal weatherization help, such as the city’s SAFE, HEMP or Emergency Home Repair programs."],
            ["Older homes:", "a home that’s 45 years old or more needs an extra review, which can take longer."],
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
    kind: [
      ["All electric:", "one outdoor unit and your home’s ducts. Any backup heat is electric."],
      ["Dual fuel:", "the same, but a gas or propane furnace takes over on the coldest days."],
      ["Mini-split:", "one or more indoor units on the wall or ceiling, usually with no ducts."],
      ["Geothermal:", "pipes in the ground. It’s also called ground source."],
      "Still not sure? Your contractor’s quote will say.",
    ],
  },
  ready: [
    "Your company’s name, from your electric bill",
    "What heats your home now, and whether it still works",
    "Your contractor’s quote, with the model, the size in tons, and the SEER2 and HSPF2 ratings",
    "Whether you’ll keep gas or propane as backup heat",
    "The receipt or invoice, once the work is done",
    "The AHRI certificate, which shows the equipment’s efficiency. Most of the co-ops here ask for it",
  ],
};

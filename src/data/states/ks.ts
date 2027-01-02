// Kansas's rebate sheet. The fields are explained in types.ts.
//
// This came from the source check on December 28, 2026. Each rule is worded
// from its quote in _sources/KS/facts.json.
// Every amount has to be proven: node scripts/source-proof.mjs check KS
//
// The questions people ask, the rebate table, the low-income help and the
// winter temperatures are in src/app/heat-pumps/states/ks/page.tsx.
//
// Evergy's terms hold its amounts through December 31, 2026, but its chart says
// the program runs to December 31, 2027. It says "call" since January 1, 2027.
// When the 2027 amounts are confirmed, set it back to "open" and change endsOn.
//
// The co-ops here pay by the half ton, so their amounts are written that way.
// The sheet only multiplies amounts written as "a ton".

import type { Program, Question, StateSheet } from "./types";

const HEAT: Question = {
  q: "What heats your home now?",
  o: [
    ["g", "Gas, propane or oil"],
    ["e", "Electric furnace or baseboard"],
    ["h", "A heat pump"],
  ],
  hint: "heat",
};

const DISTRICT: Question = {
  q: "Which FreeState district are you in?",
  o: [
    ["e", "East District"],
    ["w", "West District"],
  ],
  hint: "district",
};

const ASK_WHEN_YOU_CALL = [
  "Is there a heat pump rebate, how much is it, and is there money left?",
  "Does it matter how I heat my home now?",
  "Do I need approval before the work starts, and do I have to use a certain contractor?",
  "What’s the deadline to apply?",
] as const;

/* ----------------------------------- Evergy ---------------------------------- */

const EVERGY_PHONE = "855-667-7594";
const EVERGY_TIERS = [
  ["SEER2 15.2 to 15.99", "$500"],
  ["SEER2 16 to 16.99", "$700"],
  ["SEER2 17 to 19.99", "$900"],
  ["SEER2 20 or higher", "$1,000"],
] as const;
const EVERGY_CONTRACTOR = "The work has to be done by an Evergy-authorized contractor, who also sends in the application. If you hire anyone else, you can’t get the rebate.";
const EVERGY_MINI = "A mini-split gets $150, and only if it replaces a mini-split or is added to a home with electric heat.";
const EVERGY_YEAR = "These are the 2026 amounts. We haven’t confirmed the 2027 amounts, so call before you buy.";

/* ------------------------------ the KEPCo co-ops ------------------------------ */

const GEO_RATINGS = "Closed loop needs at least 3.3 COP and 14.1 EER. Open loop needs at least 3.6 COP and 16.2 EER.";
const HEAT_NOT_STATED = "its page doesn’t say if that matters. Ask when you call.";

const smallCompanies: Program[] = [
  {
    id: "caney-valley",
    name: "Caney Valley Electric",
    status: "open",
    amount: "$200 plus $50–$125 per half ton",
    phone: "620-758-2262",
    url: "https://caneyvalley.com/rebates",
    link: "Open its rebate page",
    tl: "Which kind or rating?",
    tf: "The SEER2 rating is on your contractor’s quote.",
    any: {
      big: "$200 plus $50 to $125 per half ton",
      what: "for a heat pump. A 3-ton air-source system gets $500 to $800 in total.",
      picked: "for the heat pump you picked. A 3-ton system has six half tons.",
      tiers: [
        ["Air-source, SEER2 14.3 to 15.1", "$200 plus $50 per half ton"],
        ["Air-source, SEER2 15.2 to 15.9", "$200 plus $75 per half ton"],
        ["Air-source, SEER2 16 or higher", "$200 plus $100 per half ton"],
        ["Ground source", "$200 plus $125 per half ton"],
      ],
      watch: "The co-op has to inspect the installation and the wiring. Call before the work starts to set that up.",
    },
    applies: "ask",
    form: "none",
    next: [
      "Call 620-758-2262 before you buy. Ask how to apply and what the deadline is.",
      "Set up the inspection.",
      "Keep the sales receipt. The co-op needs a copy.",
    ],
    rt: "Rules at this co-op",
    rules: [
      "The heat pump has to be new and installed on Caney Valley’s lines.",
      "An air-source heat pump has to be ENERGY STAR certified.",
      ["Ground source:", GEO_RATINGS],
      ["Where the money comes from:", "$200 is from Caney Valley. The rest is from KEPCo, the company it buys power from."],
      ["Heating with gas, propane or oil:", HEAT_NOT_STATED],
      ["Mini-splits:", "its page doesn’t mention them. Ask before you buy one."],
    ],
    also: [
      ["Electric water heater, replacing one that isn’t electric or in a new home", "$150"],
      ["The same, with a lifetime water heater", "$200"],
      ["Electric water heater, replacing an electric one", "$100"],
      ["The same, with a lifetime water heater", "$150"],
    ],
    alsoNote: [
      "The water heater has to hold at least 40 gallons, and tankless ones don’t count. The page doesn’t mention heat pump water heaters, so ask.",
      "Caney Valley also has rebates for electric dryers and ranges.",
      "Caney Valley also makes loans at 5% for ground-source heat pumps. They start at $1,000 and cover up to 80% of the work.",
    ],
  },
  {
    id: "kepco",
    name: "Another KEPCo co-op",
    status: "call",
    amount: "$50–$125 per half ton",
    url: "https://www.kepco.org/energy-efficiency-rebate-program/",
    link: "Open KEPCo’s rebate page",
    tl: "Which kind or rating?",
    tf: "The SEER2 rating is on your contractor’s quote.",
    any: {
      big: "$50 to $125 per half ton",
      what: "for a heat pump. A 3-ton air-source system gets $300 to $600. KEPCo gives this money to its co-ops to pass on to you.",
      picked: "for the heat pump you picked. A 3-ton system has six half tons.",
      tiers: [
        ["Air-source, SEER2 14.3 to 15.1", "$50 per half ton"],
        ["Air-source, SEER2 15.2 to 15.9", "$75 per half ton"],
        ["Air-source, SEER2 16 or higher", "$100 per half ton"],
        ["Ground source, at least 2 tons", "$125 per half ton"],
      ],
      watch: "These amounts are from KEPCo’s page, which is dated 2023. Your own co-op handles the rebate, so confirm the amount and the rules with it before you buy.",
    },
    applies: "ask",
    form: "none",
    next: [
      "Call the number on your electric bill before you buy. Ask if your co-op passes on the KEPCo rebate, and if it adds its own.",
      "Ask for the form, the deadline, and whether a mini-split counts.",
      "Heating with gas, propane or oil? Ask if you can still get it.",
    ],
    rt: "Which co-ops, and the rules",
    rules: [
      ["KEPCo’s other co-ops:", "4 Rivers, Ark Valley, Bluestem, Brown-Atchison, Butler, CMS, Doniphan, DSO, Flint Hills, Heartland, Ninnescah, Rolling Hills, Sedgwick County, Sumner-Cowley and Twin Valley."],
      ["Air-source:", "there’s no minimum size."],
      ["Ground source:", GEO_RATINGS],
    ],
    also: [["Water heater, at least 40 gallons", "$100"]],
    alsoNote: ["On-demand electric water heaters don’t count. KEPCo’s page doesn’t mention heat pump water heaters, so ask."],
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
      ["Co-ops:", "Alfalfa, Pioneer, Prairie Land, Southern Pioneer, Tri-County, Victory and Western Cooperative."],
      ["Cities:", "Chanute, Coffeyville, Garden City, McPherson and Winfield."],
      ["Others:", "Liberty (Empire District Electric)."],
      ...ASK_WHEN_YOU_CALL,
    ],
  },
];

/* --------------------------------- gas menu --------------------------------- */

const USE_ELECTRIC = "Look up your electric company’s rebate. Pick it from the list above.";

const gasCompanies: Program[] = [
  {
    id: "kgs",
    name: "Kansas Gas Service",
    status: "none",
    amount: "None found",
    url: "https://www.kansasgasservice.com/rebate-application",
    link: "Open its rebate form",
    any: {
      big: "No heat pump rebate found",
      what: "The only choices on its rebate form are for natural gas vehicles.",
    },
    next: [USE_ELECTRIC],
  },
  {
    id: "atmos",
    name: "Atmos Energy",
    status: "none",
    amount: "None found",
    url: "https://www.atmosenergy.com/ways-to-save/appliance-rebates/",
    link: "Open its rebate page",
    any: {
      big: "No Kansas rebate found",
      what: "Its rebate page has links for Colorado, Louisiana, Mississippi and its Mid-Tex area, but none for Kansas.",
    },
    next: [USE_ELECTRIC],
  },
  {
    id: "black-hills",
    name: "Black Hills Energy",
    status: "none",
    amount: "None found",
    url: "https://www.blackhillsenergy.com/efficiency-and-savings/residential-rebates",
    link: "Open its rebate page",
    any: {
      big: "No Kansas rebate found",
      what: "We found no Kansas heat pump rebate on its site. Kansas isn’t on the list of states on its rebate page.",
    },
    next: [USE_ELECTRIC],
  },
];

/* ----------------------------------- Kansas ----------------------------------- */

export const kansas: StateSheet = {
  code: "KS",
  lead: "Pick your electric company and your rebate sheet fills in. Anything left in yellow is what to find out before you come back.",
  start: [
    ["Open now", "Wheatland, FreeState (East District) and Caney Valley"],
    ["Call first", "Evergy, other KEPCo co-ops and Kansas City BPU"],
    ["Not open yet", "State rebates called HEAR and HOMES"],
    ["Ended", "Federal tax credits"],
  ],
  groups: [
    {
      h: "Who sends your electric bill?",
      items: [
        {
          id: "evergy",
          name: "Evergy",
          status: "call",
          endsOn: "2026-12-31",
          amount: "$500–$1,000",
          sub: "2026 amounts, for homes with electric heat or a heat pump. Call for 2027",
          ask: HEAT,
          any: {
            big: "$500 to $1,000",
            what: "for a ducted air-source heat pump that replaces a heat pump, or a central air conditioner in a home with electric heat. The SEER2 rating sets the amount.",
            tiers: EVERGY_TIERS,
            note: `${EVERGY_MINI} ${EVERGY_YEAR}`,
            watch: "If you heat with gas, propane or oil, Evergy’s heat pump rebates won’t cover the switch.",
          },
          v: {
            g: {
              big: "No heat pump rebate",
              what: "Evergy’s heat pump rebates only cover replacing a heat pump or electric heat.",
              note: "Replacing a central air conditioner with a new one gets $400 to $600 instead, if it’s SEER2 15.2 or higher.",
              own: {
                h: "Do this next",
                next: [
                  "Have a heat pump that works with your furnace? Change your answer to “A heat pump.”",
                  `Call ${EVERGY_PHONE} if your home has more than one kind of heat. For questions about a heat pump that works with a furnace, email residential@rebates.evergy.com.`,
                  "Look at the state rebates below. They aren’t open yet, but federal rules let you keep your furnace and add a heat pump.",
                ],
              },
            },
            e: {
              big: "$500 to $1,000",
              what: "for a ducted air-source heat pump that replaces your central air conditioner. The SEER2 rating sets the amount.",
              tiers: EVERGY_TIERS,
              note: `No central air conditioner? Evergy’s pages aren’t clear about your home, so call ${EVERGY_PHONE} before you buy. A mini-split added to your home gets $150. ${EVERGY_YEAR}`,
              watch: EVERGY_CONTRACTOR,
            },
            h: {
              big: "$500 to $1,000",
              what: "for a ducted air-source heat pump that replaces your old one. The SEER2 rating sets the amount.",
              tiers: EVERGY_TIERS,
              note: `${EVERGY_MINI} ${EVERGY_YEAR}`,
              watch: EVERGY_CONTRACTOR,
            },
          },
          applies: "contractor",
          appliesNote: "You can’t apply yourself. Many contractors can take the rebate off your price upfront.",
          contractors: ["https://findprovider.evergy.com/", "Find an Evergy-authorized contractor"],
          next: [
            `Call ${EVERGY_PHONE} and ask for the 2027 amounts.`,
            "Pick a contractor from Evergy’s list.",
            "The application has to reach Evergy within 30 days after the work is done. Ask your contractor for a copy.",
          ],
          hop: ["state", "See the state rebates that haven’t opened yet"],
          phone: EVERGY_PHONE,
          url: "https://www.evergy.com/ways-to-save/discounts-link/heating-and-cooling",
          link: "Open Evergy’s rebate page",
          rules: [
            ["What it can replace:", "a heat pump, or a central air conditioner in a home with an electric furnace or baseboards. The old equipment can be working or broken. If you have electric heat but no central air conditioner, call and ask."],
            ["Dates:", "Evergy’s terms held these amounts through December 31, 2026, and say they can change without notice. Its chart says the program itself runs until December 31, 2027."],
            ["Equipment:", "the system has to be AHRI certified at its SEER2 rating. That takes a matching coil, and may take a new furnace or air handler."],
            ["Money:", "funds are limited, and it’s first come, first served."],
            ["Renters:", "you need your landlord’s consent."],
            ["Getting paid:", "allow up to eight weeks."],
            "Evergy may inspect the work.",
          ],
          also: [
            ["Mini-split, replacing a mini-split or added to a home with electric heat", "$150"],
            ["Ground-source heat pump, replacing a heat pump or an air conditioner with electric heat", "$1,000"],
            ["Central air conditioner, SEER2 15.2 or higher, replacing an old one", "$400 to $600"],
            ["Ceiling insulation", "Up to $500"],
            ["Air sealing", "Up to $300"],
            ["Duct sealing, up to half the cost", "Up to $250"],
            ["Rim joist insulation", "Up to $50"],
            ["Energy audit credit", "Up to $250"],
          ],
          alsoNote: [
            "The limits for insulation, sealing and the audit cover the whole program, through December 31, 2027. They don’t start over each year.",
            "Evergy’s Kansas rebate chart doesn’t list a heat pump water heater.",
          ],
          drops: [
            {
              t: "0% financing for middle incomes",
              list: [
                ["What it is:", "Home Efficiency Financing has 0% interest and no credit check. You repay it on your Evergy bill over up to 15 years."],
                ["Who can get it:", "homes at 201% to 300% of the federal poverty level. Some areas qualify automatically. With a lower income, you can choose it in place of free weatherization."],
                ["Your home:", "a single-family home that already has forced-air heating and cooling. Owners and renters can both use it. If you rent, the owner has to sign an agreement."],
                ["Who does the work:", "it has to be a contractor Evergy has approved for the program."],
                ["How much:", "it depends on how much the new system should save you, so you may have to pay part upfront. Your rebate comes off first."],
                ["Until it’s paid off:", "Evergy owns the equipment, and the payments stay with the home if you move. A notice is filed with the county."],
                ["Ask about fees:", "Evergy’s page says there are none, but its terms mention processing fees."],
                "It’s for work finished on or after August 3, 2026.",
              ],
            },
          ],
        },
        {
          id: "bpu",
          name: "Kansas City Board of Public Utilities (BPU)",
          status: "call",
          amount: "Call and ask",
          sub: "Kansas City, Kansas",
          any: {
            big: "Call and ask",
            what: "BPU’s 2026 budget says it will pay rebates for all-electric or heat pump equipment. Its programs page doesn’t give an amount or a form.",
            watch: "Don’t count on a rebate until BPU confirms it.",
          },
          applies: "ask",
          form: "none",
          next: [
            "Call 913-573-9000 before you sign a contract.",
            "Ask for the rebate form, and get the amount in writing.",
          ],
          phone: "913-573-9000",
          url: "https://bpu.com/help-center/programs-resources/",
          link: "Open BPU’s programs page",
          rt: "What to ask when you call",
          rules: ASK_WHEN_YOU_CALL,
        },
        {
          id: "midwest",
          name: "Midwest Energy",
          status: "open",
          amount: "Financing",
          sub: "How$mart. No rebate found",
          any: {
            big: "Pay it back on your bill",
            what: "Midwest Energy’s How$mart program can pay for a new heating and cooling system upfront. You repay it on your monthly bill. We found no heat pump rebate.",
            watch: "It starts with a home energy audit. The audit is free if you go ahead, but it may cost you $200 if you don’t.",
          },
          applies: "you",
          appliesNote: "It starts with a call to set up the audit.",
          form: "none",
          contractors: ["https://www.mwenergy.com/assets/uploads/pages/Howsmart_HVAC_Contractors_8-14.pdf", "See its list of heating and cooling contractors (PDF)"],
          next: [
            "Call 1-800-222-3121 and ask for a How$mart audit.",
            "Ask if a heat pump would qualify at your home. The program’s page doesn’t name heat pumps, but it covers heating and cooling systems and has a list of geothermal contractors.",
            "Contractor not on the list? Ask Midwest Energy to sign them up.",
          ],
          phone: "1-800-222-3121",
          url: "https://www.mwenergy.com/environmental/energy-efficiency/howsmart",
          link: "Open the How$mart page",
          rt: "How How$mart works",
          rules: [
            ["Your payment:", "it’s meant to be less than what the new equipment saves you. If the savings don’t cover the full cost, you pay the difference."],
            ["Interest and fees:", "3% over 15 years, plus a 5% program fee. These are from a December 2024 sheet, so confirm them."],
            ["If you move:", "the payment stays with the home, and you have to tell the buyer in writing. You can pay it off early with no penalty."],
            ["Who can use it:", "electric or gas customers who are up to date on their bills. If you rent, you and your landlord both have to agree."],
            ["Mobile homes:", "yours has to be attached to a permanent concrete foundation."],
            "You may have to add attic insulation first.",
          ],
        },
        {
          id: "wheatland",
          name: "Wheatland Electric",
          status: "open",
          amount: "$50 per half ton",
          sub: "Or $200 per unit for a mini-split",
          tl: "Which kind of heat pump?",
          tf: "Ask your contractor which one the quote is for.",
          any: {
            big: "$50 per half ton",
            what: "for an air-source, dual-fuel or ground-source heat pump. A 3-ton system gets $300.",
            picked: "for the kind you picked.",
            note: "A mini-split gets $200 per unit. Every other kind gets $50 per half ton. One unit never gets both.",
            tiers: [
              ["Air-source or dual fuel", "$50 per half ton"],
              ["Ground source", "$50 per half ton"],
              ["Mini-split", "$200 per unit"],
            ],
            watch: "It’s only for existing single-family homes, and a licensed HVAC contractor has to install it. New construction doesn’t count.",
          },
          applies: "you",
          form: ["https://www.weci.net/wheatland-electric-heat-pump-rebate-fillable-form", "Apply online (heat pumps, not mini-splits)"],
          next: [
            "Call 800-762-0436 before you buy, and ask if there’s money left.",
            "Apply soon after installation. Wheatland has to receive your application within 60 days. Attach the dated invoice and the AHRI certificate.",
            "Getting a mini-split? Use the HVAC form on its rebate page, not the heat pump form.",
          ],
          phone: "800-762-0436",
          url: "https://www.weci.net/rebates",
          link: "Open Wheatland’s rebate page",
          rules: [
            ["Most you can get:", "$1,500 a year for all its rebates together. Rebates last only while there’s money."],
            ["How many:", "one heat pump rebate a year at each home. Mini-splits and air conditioners can get up to two a year."],
            ["Ratings:", "an air-source heat pump needs at least 14.5 SEER or 13.72 SEER2. Ground source needs at least 9.0 HSPF or 7.7 HSPF2."],
            ["Mini-splits and air conditioners:", "you need at least 14.5 SEER or 13.72 SEER2, no more than 65,000 BTU an hour (5.4 tons), and a size that fits the home. Both the indoor and outdoor units have to be replaced, so ask first if you’re adding one."],
            ["Heating with gas, propane or oil:", "the page has no rule about your old heat, and the form accepts gas or propane as backup. Ask when you call."],
            "The equipment has to be new, and the rebate can’t be more than it cost to buy and install.",
            "Your contractor is responsible for the permits.",
          ],
          also: [
            ["Central air conditioner, with a gas or electric furnace", "$200 per unit"],
            ["Electric water heater, at least 40 gallons", "$100"],
          ],
          alsoNote: [
            "The water heater needs an Energy Factor of at least 0.9, and a licensed contractor has to install it. Gas, thermal and tankless ones don’t count. The page doesn’t mention heat pump water heaters, so ask.",
            "Wheatland also has rebates for thermostats, electric floor heating and electric cars.",
          ],
        },
        {
          id: "freestate",
          name: "FreeState Electric",
          status: "open",
          amount: "$50–$125 per half ton",
          sub: "East District only",
          ask: DISTRICT,
          tl: "Which kind or rating?",
          tf: "The SEER2 rating is on your contractor’s quote.",
          any: {
            big: "$50 to $125 per half ton",
            what: "for a heat pump at a home in the East District. The West District gets no rebates right now.",
          },
          v: {
            e: {
              big: "$50 to $125 per half ton",
              what: "for a heat pump. A 3-ton air-source system gets $300 to $600.",
              picked: "for the heat pump you picked. A 3-ton system has six half tons.",
              tiers: [
                ["Air-source, SEER2 14.3 to 15.1", "$50 per half ton"],
                ["Air-source, SEER2 15.2 to 15.9", "$75 per half ton"],
                ["Air-source, SEER2 16 or higher", "$100 per half ton"],
                ["Ground source, at least 2 tons", "$125 per half ton"],
              ],
              watch: "You have to go on its Time of Use rate for 2 years. In 2027, power costs 40¢ a kWh from 3 to 6 p.m. on weekdays and 10.5¢ the rest of the time. In 2028, that’s 45¢ and 10.25¢.",
            },
            w: {
              big: "No rebate right now",
              what: "FreeState’s rebates are only for its East District, because the two districts have different power suppliers.",
              own: {
                h: "Do this next",
                next: [
                  "Not sure about your district? Your substation is on the back of your bill. Or call 800-794-1989.",
                  "Ask if the West District has anything new before you buy.",
                ],
              },
            },
          },
          applies: "you",
          form: ["https://freestate.coop/sites/default/files/2026-02/heatpump_rebate2026.pdf", "Open the 2026 application (PDF)"],
          next: [
            "Call 800-794-1989 before you buy. Ask if the 2026 amounts still apply.",
            "Apply within 6 months of installation. Include the purchase and installation invoices.",
          ],
          phone: "800-794-1989",
          url: "https://freestate.coop/rebates",
          link: "Open FreeState’s rebate page",
          rules: [
            ["Leaving the rate early:", "you pay back $10 for each month left, up to $120."],
            ["Ground source:", GEO_RATINGS],
            ["Heating with gas, propane or oil:", "the form asks if you’re replacing electric, gas or other heat, and lists propane and natural gas as backup heat. It doesn’t say if that changes the rebate, so ask."],
            ["Mini-splits:", "its page and form don’t mention them. Ask before you buy one."],
            "The heat pump has to be permanently installed in FreeState’s East District.",
          ],
          also: [
            ["Electric water heater, at least 40 gallons", "$100"],
            ["Electric water heater with a lifetime warranty", "$150"],
          ],
          alsoNote: ["If you’re replacing an electric water heater, the old one has to be out of warranty. These need the Time of Use rate too. The page doesn’t mention heat pump water heaters, so ask."],
        },
        {
          id: "coop",
          name: "Another co-op or city utility",
          status: "call",
          amount: "Depends on yours",
          sub: "Pick yours from a menu",
          pick: "Which one is yours?",
          opt: "Choose your company",
          any: {
            big: "Depends on your company",
            what: "Pick yours from the menu. KEPCo’s rebates are only for its member co-ops, listed below.",
          },
          next: ["Is your co-op on the KEPCo list below? Choose “Caney Valley Electric” or “Another KEPCo co-op.” If it isn’t, choose “A smaller company.”"],
          items: smallCompanies,
          shared: {
            t: "Is my co-op in KEPCo?",
            list: [
              "KEPCo, the Kansas Electric Power Cooperative, supplies power to 17 co-ops.",
              ["They are:", "4 Rivers, Ark Valley, Bluestem, Brown-Atchison, Butler, Caney Valley, CMS, Doniphan, DSO, Flint Hills, FreeState, Heartland, Ninnescah, Rolling Hills, Sedgwick County, Sumner-Cowley and Twin Valley."],
              "FreeState has its own sheet in the main list.",
            ],
          },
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
          sub: "Kansas Gas Service, Atmos and Black Hills",
          pick: "Which one is yours?",
          opt: "Choose your gas company",
          any: {
            big: "No heat pump rebate found",
            what: "at the three gas companies in this menu. Your electric company is the one to check.",
          },
          next: [USE_ELECTRIC, "Get your gas from Midwest Energy? See its sheet above. Gas customers can use How$mart too."],
          items: gasCompanies,
        },
      ],
    },
    {
      h: "From the state",
      items: [
        {
          id: "state",
          name: "HEAR and HOMES (Kansas Home Rebates)",
          status: "soon",
          amount: "Not open yet",
          sub: "No opening date",
          any: {
            big: "Nothing yet",
            what: "You can’t apply in Kansas yet. The state is still waiting for federal approval, and it hasn’t set an opening date.",
            tt: "The most they could pay under federal limits:",
            tiers: [
              ["HEAR, for a heat pump, depending on income", "Up to $8,000"],
              ["HOMES, depending on energy savings and income", "Usually up to $8,000"],
            ],
            info: true,
            watch: "Work done before your application is accepted won’t count. If you need heat now, the state says not to wait.",
          },
          next: [
            "Sign up for updates on the Kansas Home Rebates site.",
            "Need a heat pump now? Use your electric company’s rebate.",
          ],
          phone: "785-271-3181",
          url: "https://kshomerebates.gov/",
          link: "Open the Kansas Home Rebates site",
          rt: "What the rules say so far",
          rules: [
            ["Amounts:", "Kansas hasn’t posted its own yet. It says they’ll come out closer to the opening."],
            ["Income for HEAR:", "below 80% of your Area Median Income (AMI), it can cover up to the full cost, within the federal limits. From 80% to 150% AMI, it can cover up to half. Above 150% AMI, HEAR pays nothing."],
            ["Income for HOMES:", "incomes above 80% AMI can get it too, but the amounts are lower."],
            ["If you heat with gas, propane or oil:", "federal rules changed on May 29, 2026. HEAR won’t pay to replace that heat, or a gas or propane water heater. A home may keep the system it has and add a heat pump. Kansas hasn’t said if its own rules will be stricter."],
            ["Already get LIHEAP, Medicaid, SNAP or SSI?", "The state says you’ll count as below 80% AMI."],
            ["Contractors:", "you’ll have to use one from the program’s own list."],
            ["Home assessment:", "the state plans to have someone from its approved list assess your home."],
            ["Renters and mobile homes:", "both can qualify. Renters need the landlord’s permission."],
            ["New homes:", "Kansas says it won’t pay for heat pumps in new construction."],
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
              notes: ["HOMES pays for energy savings across the whole house. A state can pay more to incomes below 80% AMI if the federal government approves it. These are the federal amounts for savings estimated before the work starts. Kansas calls this program HER."],
            },
            {
              t: "Who runs them and where they stand",
              list: [
                "The federal government now calls HEAR “High-Efficiency Electric Home Rebates,” or HEEHR. It’s the same program.",
                "The Kansas Energy Office is in charge. It’s part of the Kansas Corporation Commission.",
                "Kansas is set to get $105.6 million: $52.9 million for HOMES and $52.6 million for HEAR.",
                "The state first expected to open in 2025. It says it’s now going over new federal guidance.",
                "The federal deadline to spend the money is September 30, 2031. The rebates end sooner if the money runs out.",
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
    district: [
      "Look on the back of your bill for the name of your substation.",
      ["East:", "Lakewood Hills, Leavenworth, Oskaloosa, Springdale, Stranger or Tonganoxie."],
      ["West:", "Delia, Dover, Carbondale, Crooked Post, Kiro, K-Sub, Prairie or Stull."],
      "Still not sure? Call 800-794-1989.",
    ],
  },
  ready: [
    "Your company’s name, from your electric bill",
    "What heats your home now, and whether it still works",
    "Your contractor’s quote, with the model, the size in tons, and the SEER2 and HSPF2 ratings",
    "Whether you’ll keep gas or propane as backup heat",
    "The invoice or sales receipt, once the work is done. Wheatland also wants the AHRI certificate, which shows the equipment’s efficiency",
  ],
};

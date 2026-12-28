// Pennsylvania's rebate sheet. The fields are explained in types.ts.
//
// This came from the source check on December 28, 2026. Each rule is worded
// from its quote in _sources/PA/facts.json.
// Every amount has to be proven: node scripts/source-proof.mjs check PA
//
// The questions people ask, the rebate table, the low-income help and the
// winter temperatures are in src/app/heat-pumps/states/pa/page.tsx.
//
// UGI Electric's current rebate form ends May 31, 2027. Its state-approved plan
// runs to May 31, 2029, but no amounts are posted for after the form ends. The FirstEnergy, PPL and Duquesne
// Light PDFs have their version in the link, so look for newer ones on each
// company's own site first next time.

import type { Program, Question, Result, StateSheet } from "./types";

const INCOME: Question = {
  q: "How does your income compare with the area median?",
  o: [
    ["a", "Below 80%"],
    ["b", "80% to 150%"],
    ["c", "Above 150%"],
  ],
  hint: "income",
};

const TOO_HIGH: Result = {
  big: "Not at this income",
  what: "This money is for households with incomes up to 150% of the area median.",
  own: {
    h: "Do this instead",
    next: ["Use your electric company’s rebate. Pick your company from the list."],
  },
};

const DONT_BUY = "Don’t buy before you’re approved. It won’t pay for finished work, or for equipment you already bought.";

const PENN_EMAIL = "RA-EPHomeEngRebates@pa.gov";

const ASK_WHEN_YOU_CALL = [
  "Is there a heat pump rebate, how much is it, and is there money left?",
  "Does it matter how I heat my home now?",
  "Do I need approval before the work starts, and do I have to use a certain contractor?",
  "What’s the deadline to apply?",
] as const;

/* -------------------------------- FirstEnergy -------------------------------- */

const FE_PHONE = "1-866-787-5237";
const FE_GEO = "A geothermal heat pump gets $3,750.";
const FE_KIND = {
  tl: "Which kind of heat pump?",
  tf: "Your contractor’s quote shows the ratings. The most efficient tier needs 17 SEER2, 11 EER2 and 9.0 HSPF2.",
};
const FE_SIZE = "The December 2026 form sets a minimum size: 2.75 tons for a ducted heat pump, or 1.5 tons for a mini-split. Call before you buy a smaller one.";

/* ------------------------------------ PPL ------------------------------------ */

const PPL_KIND = {
  tl: "Which one fits?",
  tf: "The ratings are on your contractor’s quote or the AHRI certificate.",
};
const PPL_DEADLINE = "Apply within 180 days of installation, with everything the form asks for.";

/* ------------------- the smaller companies in the menu ------------------- */

const smallCompanies: Program[] = [
  {
    id: "adams",
    name: "Adams Electric Cooperative",
    status: "none",
    amount: "None found",
    phone: "1-800-726-2324",
    url: "https://adamsec.coop/u-shift-u-save",
    link: "Open its U-Shift page",
    any: {
      big: "No heat pump rebate found",
      what: "Adams Electric does pay bill credits if you let it turn your heat pump or water heater off when demand is high. They’re for joining the program, not for buying a heat pump.",
    },
    next: [
      "Call 1-800-726-2324 and ask if there’s money for buying a heat pump.",
      "Want the credits? Sign up under “Programs” in your SmartHub account.",
    ],
    rt: "How the credits work",
    rules: [
      ["The program:", "it’s called U-Shift. The co-op puts in a switch for free. It turns equipment off when power costs the most, about 5 to 10 days a month. Most of the time that’s for about 6 hours, but it can be up to 12."],
      ["The one-time credit:", "you get half when the switch goes in and half after a year."],
      ["The off-peak panel:", "this is a separate electrical panel for equipment that can be turned off, and it can include heating and cooling. You pay to have it put in."],
      ["Leaving:", "the co-op asks you to stay at least a year. After that you can stop at any time, but the credits end. Return the equipment, or you’ll be billed for it."],
    ],
    at: "What it pays",
    also: [
      ["Heat pump or central air switch, one time", "$100"],
      ["Heat pump or central air switch, in summer", "$15"],
      ["Off-peak panel, one time", "$500"],
      ["Power that runs through the off-peak panel", "About 40% off the rate"],
      ["Water heater switch, one time", "$200"],
      ["Heat pump water heater with a switch", "$7.50 a month"],
    ],
    alsoNote: ["The $15 shows up on bills from July to October. Ask whether you get it once or every month."],
  },
  {
    id: "claverack",
    name: "Claverack Rural Electric Cooperative",
    status: "open",
    amount: "$100",
    phone: "1-800-326-9799",
    url: "https://claverack.com/rebate-programs",
    link: "Open its rebate page",
    any: {
      big: "$100",
      what: "off your electric bill for an ENERGY STAR heat pump, air-source or geothermal.",
      watch: "You have to buy it in the same calendar year you apply. Bought one in 2026? Apply by December 31.",
    },
    applies: "you",
    form: ["https://claverack.com/rebate-programs", "Apply online"],
    contractors: ["https://claverack.com/local-contractors", "See its list of local contractors"],
    next: [
      "Call 1-800-326-9799 to check that there’s money left.",
      "Fill in the online form and attach a photo of the receipt.",
      "Allow 4 to 6 weeks for the credit.",
    ],
    rt: "Rules at this co-op",
    rules: [
      "Claverack has to supply the electricity where the heat pump is installed.",
      "You get one rebate for each kind of appliance.",
      ["Heating with gas, propane or oil:", "its page doesn’t say if that matters. Ask when you call."],
    ],
    also: [["Heat pump water heater", "$50"]],
  },
  {
    id: "tri-county",
    name: "Tri-County Rural Electric Cooperative",
    status: "open",
    amount: "Up to $175",
    phone: "570-662-2175",
    url: "https://www.tri-countyrec.com/energy-star-appliances/",
    link: "Open its rebate page",
    any: {
      big: "Up to $175",
      what: "off your electric bill for an ENERGY STAR air-source heat pump or mini-split. It’s 15% of the price, before sales tax.",
      watch: "The money is first come, first served, and the program ends for the year when it runs out. Call before you count on it.",
    },
    applies: "you",
    form: ["https://www.tri-countyrec.com/wp-content/uploads/2025/12/Appliance-Rebate-Form-2026.pdf", "Open the 2026 form (PDF)"],
    next: [
      "Call 570-662-2175. Ask if there’s money left, and what the 2027 amount and form are.",
      "Fill in and sign the form, and send it with a copy of the receipt.",
    ],
    rt: "Rules at this co-op",
    rules: [
      ["Limit:", "$225 a member for all its appliance rebates together."],
      "The 2026 rebate is for equipment bought after January 1, 2026.",
      ["Heating with gas, propane or oil:", "its page doesn’t say if that matters. Ask when you call."],
    ],
    also: [["Heat pump water heater, 15% of the price", "Up to $175"]],
  },
  {
    id: "united",
    name: "United Electric Cooperative",
    status: "call",
    amount: "$500",
    phone: "1-888-581-8969",
    url: "https://unitedpa.com/heat-pumps",
    link: "Open its heat pump page",
    any: {
      big: "$500",
      what: "off your electric bill for a heat pump you install or upgrade.",
      watch: "It has to be for whole-house use. Call before you buy, because the page doesn’t list the other rules.",
    },
    applies: "ask",
    form: "none",
    next: [
      "Call Member Services at 1-888-581-8969. Ask for the form, the deadline and the efficiency rating you need.",
      "Heating with gas, propane or oil? Ask if you can still get it.",
    ],
  },
  {
    id: "other",
    name: "A smaller company",
    status: "find",
    amount: "",
    any: {
      big: "Call and ask",
      what: "if your bill comes from one of the companies below. Each sets its own rebates.",
    },
    next: [
      "Call the number on your electric bill before you sign a contract.",
      "Ask for the rebate form, and get the amount in writing.",
    ],
    rt: "Which companies, and what to ask",
    rules: [
      ["Co-ops:", "Bedford, Central Electric, Northwestern, REA Energy, Somerset and Valley."],
      ["Others:", "Borough of Chambersburg, Citizens Electric, Pike County Light & Power, and Wellsborough Electric."],
      ...ASK_WHEN_YOU_CALL,
    ],
  },
];

/* --------------------------------- gas menu --------------------------------- */

const gasCompanies: Program[] = [
  {
    id: "columbia",
    name: "Columbia Gas of Pennsylvania",
    status: "none",
    amount: "None for electric ones",
    phone: "1-888-578-0299",
    url: "https://www.columbiagaspa.com/energy-efficiency/for-your-home/available-rebates",
    link: "Open its rebate page",
    any: {
      big: "No electric heat pump rebate found",
      what: "Columbia Gas pays $2,000 for a heat pump that runs on natural gas. It’s a different machine, and it only heats.",
    },
    next: [
      "Want an electric heat pump? Use your electric company’s rebate. Pick your company from the list.",
      "Want the gas one? It has to replace gas equipment, and a qualified contractor has to install it.",
    ],
    rt: "Rules for the gas heat pump",
    rules: [
      "Columbia has to receive the application within 120 days of purchase and installation, or by December 31, 2028 if that’s sooner.",
      "Switching from another fuel doesn’t count, and neither does new construction.",
      "Customers in its Customer Assistance Program can’t get this rebate. They can call 1-888-460-4332 about other help.",
    ],
  },
  {
    id: "national-fuel",
    name: "National Fuel Gas",
    status: "none",
    amount: "None found",
    any: {
      big: "No heat pump rebate found",
      what: "The state approved a five-year pilot for National Fuel in October 2026. It covers furnaces, boilers, water heaters and gas dryers.",
    },
    next: ["Look up your electric company’s rebate. Pick it from the list above."],
  },
  {
    id: "peoples",
    name: "Peoples",
    status: "none",
    amount: "None found",
    phone: "1-800-764-0111",
    any: {
      big: "No heat pump rebate found",
      what: "Peoples has a weatherization program for lower incomes, which can include heating system improvements.",
    },
    next: [
      "Look up your electric company’s rebate. Pick it from the list above.",
      "Lower income? Call 1-800-764-0111 and ask about the Usage Reduction Program.",
    ],
  },
  {
    id: "pgw",
    name: "Philadelphia Gas Works (PGW)",
    status: "none",
    amount: "None found",
    phone: "855-749-7658",
    url: "https://pgwenergysense.com/residential-rebates/",
    link: "Open PGW’s rebate page",
    any: {
      big: "No heat pump rebate found",
      what: "PGW’s home rebates are for gas furnaces, boilers and water heaters, thermostats and insulation.",
    },
    next: ["Look up your electric company’s rebate. Pick it from the list above."],
  },
  {
    id: "ugi-gas",
    name: "UGI, natural gas",
    status: "none",
    amount: "None found",
    any: {
      big: "No heat pump rebate found",
      what: "UGI’s gas rebates are for gas equipment and thermostats. Its heat pump rebates are for UGI Electric customers.",
    },
    next: ["Does UGI send your electric bill too? See UGI Electric. If another company does, pick that one."],
    hop: ["ugi", "See UGI Electric’s rebates"],
  },
];

export const pennsylvania: StateSheet = {
  code: "PA",
  lead: "Pick your electric company and your rebate sheet fills in. Anything left in yellow is what to find out before you come back.",
  start: [
    ["Open now", "FirstEnergy, PECO, PPL, Duquesne Light, UGI Electric and some co-ops"],
    ["Expected in spring 2027", "Penn Energy Savers, the state’s HEAR and HOMES rebates"],
    ["Closed for now", "The EAP rebate in the Philadelphia area"],
    ["Ended", "Federal tax credits"],
  ],
  groups: [
    {
      h: "Who sends your electric bill?",
      items: [
        {
          id: "firstenergy",
          name: "FirstEnergy",
          status: "open",
          endsOn: "2031-05-31",
          amount: "$750 to $1,500",
          sub: "Met-Ed, Penelec, Penn Power and West Penn Power",
          ask: {
            q: "What heats your home now?",
            o: [
              ["e", "Electric furnace, baseboard or radiant"],
              ["g", "Gas, propane or oil"],
              ["h", "A heat pump"],
            ],
            hint: "heat",
          },
          ...FE_KIND,
          any: {
            big: "$750 to $1,500",
            what: "for a ducted heat pump or a mini-split. Replacing electric resistance heat pays the most.",
            picked: "for the line you picked.",
            note: FE_GEO,
            tiers: [
              ["Replacing working electric resistance heat, ducted or mini-split", "$1,500"],
              ["Ducted, most efficient", "$1,000"],
              ["Ducted, efficient", "$750"],
              ["Mini-split", "$750"],
            ],
            watch: FE_SIZE,
          },
          v: {
            e: {
              big: "$1,500",
              what: "for a ducted heat pump or a mini-split that replaces your electric heat.",
              note: FE_GEO,
              watch: "Your old electric heat has to be your main heat, and it has to work. If it’s already broken, call before you buy.",
            },
            g: {
              big: "$750 or $1,000",
              what: "for a ducted heat pump. A more efficient one gets the higher amount.",
              picked: "for the kind you picked.",
              note: `${FE_GEO} The $1,500 in the list is for replacing electric resistance heat.`,
              tiers: [
                ["Ducted, most efficient", "$1,000"],
                ["Ducted, efficient", "$750"],
                ["Mini-split", "$750"],
              ],
              watch: "The form lists fossil fuel heat as an old system, but no rule says whether replacing it counts. Call 1-866-787-5237 before you buy.",
            },
            h: {
              big: "$750 or $1,000",
              what: "for a ducted heat pump. A more efficient one gets the higher amount.",
              picked: "for the kind you picked.",
              note: `${FE_GEO} The $1,500 in the list is for replacing electric resistance heat.`,
              tiers: [
                ["Ducted, most efficient", "$1,000"],
                ["Ducted, efficient", "$750"],
                ["Mini-split", "$750"],
              ],
              watch: FE_SIZE,
            },
          },
          applies: "either",
          appliesNote: "You sign the form, and your contractor can help send it in. The check comes to you unless you sign it over to a participating contractor.",
          form: [
            "https://firstenergy.clearesult.com/media/wysiwyg/FEPA/1126_FEPA___RES_7912531_ResReb_HVAC_Fillable_Final.pdf",
            "Open the application (PDF)",
          ],
          next: [
            "Ask your contractor to put the size and all three ratings on the quote: SEER2, EER2 and HSPF2.",
            "Get the AHRI certificate. It has to list every part that was installed.",
            "Apply within 90 days of purchase. The form allows 180 days, but FirstEnergy’s web pages say 90 in one place and 180 in another. Use the earlier date.",
            "Allow up to 60 days for the check.",
          ],
          phone: FE_PHONE,
          url: "https://firstenergy.clearesult.com/rebates/hvac",
          link: "Open FirstEnergy’s heating rebates",
          rules: [
            ["Size:", FE_SIZE],
            ["Efficiency:", "every heat pump has to be ENERGY STAR certified. For a ducted system in two parts, the $750 and the $1,500 need at least 16 SEER2, 10 EER2 and 8.5 HSPF2, and the $1,000 needs 17, 11 and 9.0. A mini-split needs 18, 12 and 9.5 for either amount. The web page lists lower numbers for the $1,000, so go by the form."],
            ["One rebate for each heat pump:", "you can’t add the $1,500 to the $750 or $1,000."],
            ["Electric heat that counts for the $1,500:", "baseboards, radiant floor or ceiling heat, and electric furnaces. Space heaters count only if nothing else in the home still heats it, such as when an oil furnace can’t be repaired."],
            ["Keeping a furnace:", "it can’t be listed on the AHRI certificate, so ask how that affects your rating."],
            ["Lower income:", "FirstEnergy pays more at or below 150% of the federal poverty level, which is $23,940 for one person or $49,500 for four. The form doesn’t list those amounts, so call. Ask for the free home energy assessment too."],
            "You have to buy and install it between June 1, 2026 and May 31, 2031. The rebate can’t be more than the price.",
          ],
          also: [
            ["Geothermal heat pump, at least 3 tons", "$3,750"],
            ["Packaged terminal heat pump", "$375"],
            ["Packaged terminal heat pump, replacing electric resistance heat", "$500"],
            ["Heat pump water heater, 50 gallons or less", "$500"],
            ["Heat pump or air conditioner tune-up", "$75"],
            ["Smart thermostat", "$50"],
          ],
          alsoNote: [
            "FirstEnergy’s web page says up to $625 for a heat pump water heater, and its December 2026 form says $500. Ask before you count on more than $500.",
          ],
        },
        {
          id: "peco",
          name: "PECO",
          status: "open",
          endsOn: "2031-05-31",
          amount: "$150 to $300",
          sub: "Depends on the kind and the SEER2 rating",
          tl: "Which one fits?",
          tf: "Use the rating for the whole system on the AHRI certificate, not an “up to” rating.",
          any: {
            big: "$150 to $300",
            what: "for a heat pump. A higher SEER2 rating pays more.",
            picked: "for the line you picked.",
            tiers: [
              ["17.1 SEER2 or higher, ducted or mini-split", "$300"],
              ["Ducted, 15.2 to 17.0 SEER2", "$200"],
              ["Mini-split, 15.2 to 17.0 SEER2", "$150"],
            ],
            watch: "PECO has to receive your application within 90 days of purchase.",
          },
          applies: "either",
          form: ["https://pecohomerebateprogram.com/rebate-download.html", "Open PECO’s application forms"],
          next: [
            "Ask your contractor if the whole system is ENERGY STAR and what its AHRI ratings are.",
            "Heating with gas, propane or oil? The forms don’t say whether that’s allowed, and the mini-split form has no box for it under your old heating. Call 1-888-573-2672 and ask before you buy.",
            "Apply online, by mail or by email, or ask your contractor to do it for you.",
            "Allow 4 to 6 weeks for the check.",
          ],
          hop: ["eap", "See the EAP rebate, which you can add when it’s open"],
          phone: "1-888-573-2672",
          url: "https://pecohomerebateprogram.com/heating-cooling-rebates.html",
          link: "Open PECO’s heating rebates",
          rules: [
            ["Other ratings:", "every heat pump also needs at least 11.0 EER2 and 7.8 HSPF2."],
            "It has to replace an existing heating or cooling system. New construction doesn’t count.",
            "Owners and renters can both apply. You can buy your power from another supplier, as long as PECO delivers it.",
            ["Furnace or air conditioner rebates:", "you can’t add one for the same part of the home."],
            "The program runs through May 31, 2031, or until the money runs out. The rebate can’t be more than the price.",
          ],
          also: [
            ["Heat pump water heater, replacing any kind of water heater", "$350"],
            ["Heat pump tune-up", "$50"],
            ["Smart thermostat, at some stores or PECO’s online shop", "$50"],
            ["Smart thermostat, if you apply after you install it", "$25"],
          ],
        },
        {
          id: "ppl",
          name: "PPL Electric",
          status: "open",
          endsOn: "2031-05-31",
          amount: "$225 to $475",
          sub: "Depends on your income and the rating",
          ask: {
            q: "Is your income within PPL’s limit?",
            o: [
              ["a", "Yes, at or below it"],
              ["b", "No, above it"],
            ],
            hint: "ppl",
          },
          ...PPL_KIND,
          any: {
            big: "$225 to $475",
            what: "for a heat pump. The higher amounts are for lower incomes.",
            note: "A geothermal heat pump gets $500.",
            watch: PPL_DEADLINE,
          },
          v: {
            a: {
              big: "$350 or $475",
              what: "for a ducted heat pump. A more efficient one gets the higher amount.",
              picked: "for the line you picked.",
              note: "A geothermal heat pump gets $500.",
              tiers: [
                ["Ducted, at least 16.3 SEER2, 12.9 EER2 and 8.2 HSPF2", "$475"],
                ["Ducted, at least 15.2 SEER2, 11.7 EER2 and 7.8 HSPF2", "$350"],
                ["Mini-split, at least 15.2 SEER2, 11.7 EER2 and 7.8 HSPF2, for each outdoor unit", "$350"],
              ],
              watch: PPL_DEADLINE,
            },
            b: {
              big: "$225 or $325",
              what: "for a ducted heat pump. A more efficient one gets the higher amount.",
              picked: "for the line you picked.",
              note: "A geothermal heat pump gets $500. The $475 in the list is for lower incomes.",
              tiers: [
                ["Ducted, at least 16.3 SEER2, 12.9 EER2 and 8.2 HSPF2", "$325"],
                ["Ducted, at least 15.2 SEER2, 11.7 EER2 and 7.8 HSPF2", "$225"],
                ["Mini-split, at least 15.2 SEER2, 11.7 EER2 and 7.8 HSPF2, for each outdoor unit", "$225"],
              ],
              watch: PPL_DEADLINE,
            },
          },
          applies: "either",
          form: ["https://www.pplelectricsavings.com/ppl/homeequipment/how-to-apply-for-a-rebate", "See how to apply"],
          contractors: ["https://www.pplelectricsavings.com/ppl/homeequipment/findacontractor", "Find a PPL Trade Ally contractor"],
          next: [
            "Income at or below 200% of the federal poverty level? Call 1-888-232-6302 about WRAP first. It starts with a free home assessment, and homes with electric heat may be able to get a heat pump.",
            "Get the AHRI certificate from your contractor. It has to include every part.",
            "Apply online or by mail, or ask your contractor to do it for you.",
          ],
          phone: "1-877-486-9204",
          url: "https://ppl.clearesult.com/",
          link: "Open PPL’s rebate site",
          rules: [
            ["Your heat now:", "PPL’s forms accept homes that heat with gas, propane, oil, electric heat or an old heat pump."],
            ["Lower-income bonus:", "within the limit, you get $350 more for finishing three projects in a year. One has to be insulation or air sealing."],
            "It has to be ENERGY STAR certified and smaller than 65,000 BTU an hour. New construction doesn’t count.",
            "If your contractor already got a PPL discount on the equipment, you can’t get this rebate too.",
            "The program runs from June 1, 2026 to May 31, 2031.",
          ],
          also: [
            ["Geothermal heat pump", "$500"],
            ["Heat pump water heater, at least 3.3 UEF", "$400"],
            ["Heat pump water heater, within the income limit", "$500"],
            ["Smart thermostat, put in by a PPL Trade Ally contractor", "$100"],
            ["Smart thermostat, put in by you or another contractor", "$50"],
          ],
        },
        {
          id: "duquesne",
          name: "Duquesne Light",
          status: "open",
          endsOn: "2031-05-31",
          amount: "$80 or $215",
          sub: "A discount through your contractor",
          tl: "Which kind of heat pump?",
          tf: "Your contractor’s quote says whether it’s ducted or ductless.",
          any: {
            big: "$80 or $215",
            what: "off a heat pump when your contractor buys it. A ducted one gets the higher amount.",
            picked: "for the kind you picked, taken off when your contractor buys it.",
            tiers: [
              ["Ducted, at least 16.3 SEER2", "$215"],
              ["Ductless mini-split or multi-split, at least 15.2 SEER2", "$80"],
            ],
            watch: "Your contractor has to buy it from a distributor on Duquesne Light’s list.",
          },
          applies: "contractor",
          appliesNote: "There’s no application. The distributor takes the discount off.",
          contractors: [
            "https://dlcinstantdiscount.com/wp-content/uploads/2026/12/DLC-Residential-Distributor-List-v261210.pdf",
            "See the participating distributors (PDF)",
          ],
          next: [
            "Ask your contractor to request the Instant Discount, and to show it on your quote.",
            "Heating with gas, propane or oil? The program’s page doesn’t say if that matters. Call 412-625-7715 and ask before you buy.",
          ],
          phone: "412-625-7715",
          url: "https://dlcinstantdiscount.com/",
          link: "Open the Instant Discount page",
          rules: [
            ["Other ratings:", "a ducted heat pump needs 8.2 HSPF2, and 12.0 EER2 if it’s in two parts or 11.7 if it’s one package. A ductless one needs 11.7 EER2 and 7.8 HSPF2."],
            "It has to be smaller than 5.4 tons.",
            "You need a home account with Duquesne Light. The program runs through May 31, 2031, or until the money runs out.",
          ],
          also: [["Heat pump water heater, under 120 gallons", "$150"]],
          alsoNote: [
            "A 120-volt or split-system water heater needs at least 3.30 UEF. A 240-volt one needs at least 2.20.",
          ],
        },
        {
          id: "ugi",
          name: "UGI Electric",
          status: "open",
          endsOn: "2027-05-31",
          amount: "$175 to $1,500",
          sub: "Luzerne and Wyoming counties",
          tl: "Which kind of heat pump?",
          tf: "Your contractor’s quote says whether it’s ducted or a mini-split.",
          any: {
            big: "$500",
            what: "for a ducted heat pump. A mini-split gets $175 to $1,500, depending on its size and rating.",
            picked: "for the kind you picked.",
            tiers: [
              ["Ducted, at least 15.2 SEER2", "$500"],
              ["Mini-split, at least 15.2 SEER2", "$175 to $1,500"],
            ],
            watch: "Mail or send your application within 180 days of purchase, and by May 31, 2027. UGI hasn’t posted amounts for after that.",
          },
          applies: "you",
          form: [
            "https://www.ugi.com/wp-content/uploads/2026/03/ResidentialHVACApplication_2026_v1.pdf",
            "Open the application (PDF)",
          ],
          next: [
            "Heating with natural gas? UGI’s page doesn’t say if you can get this. Call 1-844-317-6122 and ask before you buy.",
            "Keep the itemized invoice. It has to show the model, the AHRI reference number, the price and proof of payment.",
            "Sign the form and send it with the invoice, or apply online from UGI’s page.",
          ],
          phone: "1-844-317-6122",
          url: "https://www.ugi.com/rebates-for-home/electric/equipment-rebate-program/",
          link: "Open UGI Electric’s rebates",
          rules: [
            ["Your heat now:", "UGI suggests mini-splits for homes with electric baseboard, oil or propane heat. The form doesn’t list any heating system you have to replace."],
            "It has to be new and ENERGY STAR certified. You have to buy and install it by May 31, 2027.",
            "UGI pays with a prepaid card or a check, while the money lasts.",
          ],
          also: [
            ["Heat pump water heater", "$500"],
            ["Smart thermostat", "$50"],
          ],
          drops: [
            {
              t: "Mini-split amounts by size and rating",
              rows: [
                ["6,000 to under 24,000 BTU", "$175, $250 or $300"],
                ["24,000 to under 36,000 BTU", "$350, $500 or $600"],
                ["36,000 to under 48,000 BTU", "$525, $750 or $900"],
                ["48,000 to under 60,000 BTU", "$700, $1,000 or $1,200"],
                ["60,000 to under 72,000 BTU", "$875, $1,250 or $1,500"],
              ],
              notes: [
                "The size is the cooling capacity. The first amount is for at least 15.2 SEER2, the second for 18.1 and the third for 20.",
              ],
            },
          ],
        },
        {
          id: "small",
          name: "A co-op or smaller company",
          status: "open",
          amount: "$100 to $500",
          sub: "Pick yours from a menu",
          pick: "Which one is yours?",
          opt: "Choose your company",
          any: {
            big: "$100 to $500",
            what: "at the three co-ops with a posted amount. Pick your company to see what it offers.",
          },
          next: ["Pick your company from the menu. Not there? Choose “A smaller company.”"],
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
            what: "Look for the company that delivers your power. In Pennsylvania you can buy power from a different supplier, but these rebates come from the company that owns the wires.",
          },
          next: [
            "Find a recent electric bill, or ask your landlord if you rent.",
            "See your company here? Tap its name. Smaller ones are under “A co-op or smaller company.”",
            "Not here? Call the number on the bill and ask if it pays for heat pumps.",
          ],
          hop: ["hear", "Lower or middle income? See the state rebate expected in 2027"],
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
          amount: "None for electric ones",
          sub: "Columbia, National Fuel, Peoples, PGW and UGI",
          pick: "Which one is yours?",
          opt: "Choose your gas company",
          any: {
            big: "No electric heat pump rebate found",
            what: "at the five gas companies in this menu. Your electric company is the one to check.",
          },
          next: ["Look up your electric company’s rebate. Pick it from the list above."],
          items: gasCompanies,
        },
      ],
    },
    {
      h: "In and around Philadelphia",
      items: [
        {
          id: "eap",
          name: "EAP heating and cooling rebate",
          status: "closed",
          amount: "Closed for now",
          sub: "Bucks, Chester, Delaware, Montgomery and Philadelphia counties",
          any: {
            big: "Closed for now",
            what: "The fall 2026 round was for contracts signed from August 3 to November 13, 2026. EAP, the Electrical Association of Philadelphia, hasn’t posted another round.",
          },
          next: [
            "Check EAP’s page for a new round before you sign. A contract signed before the start date doesn’t count.",
            "Call 215-845-0852 to ask when the next one starts.",
            "Use PECO’s rebate now, if PECO is your electric company.",
          ],
          hop: ["peco", "See PECO’s rebates"],
          phone: "215-845-0852",
          url: "https://www.eap.org/rebate/2026-hvac-rebate",
          link: "Open EAP’s rebate page",
          rt: "How the fall 2026 round worked",
          rules: [
            "You had to use a contractor signed up with EAP, who took the rebate off your bill.",
            "You could add a PECO or other utility rebate, but not a manufacturer’s rebate.",
            "New construction didn’t count.",
          ],
          at: "What the fall 2026 round paid",
          also: [
            ["Ducted heat pump, at least 18 SEER2", "$1,400"],
            ["Ducted heat pump, at least 16 SEER2", "$1,000"],
            ["Ducted heat pump, at least 15.2 SEER2", "$500"],
            ["Mini-split with one indoor unit", "$250"],
            ["Mini-split with more, for each indoor unit", "$200"],
            ["Added for a ducted heat pump that works with a furnace", "$250"],
          ],
        },
        {
          id: "built-to-last",
          name: "Built to Last, for Philadelphia homeowners",
          status: "call",
          amount: "Long waitlist",
          sub: "Income up to 60% of the area median",
          any: {
            big: "Long waitlist",
            what: "for home repairs that can include heating and energy work. The wait is several years. A 2025 pilot put heat pumps in five homes, and the agency was looking for money to do more.",
            watch: "Don’t wait for this one if you need heat now. It isn’t an emergency repair program.",
          },
          applies: "you",
          form: ["https://housing-front-door.phila.gov/", "Fill in the One Philly Front Door form"],
          next: [
            "Fill in One Philly Front Door, the city’s form for housing help. It shows which programs may fit you.",
            "Ask Built to Last if a heat pump could still be part of the work.",
            "No email or internet? Call 215-600-1370.",
          ],
          phone: "215-686-4483",
          url: "https://philaenergy.org/programs/residents-communities/built-to-last-process/",
          link: "See who can get it",
          rules: [
            ["Income limit:", "$51,540 for one person or $73,620 for four."],
            "You have to own the home and live in it, and it has to be the only property you own.",
            "You need to have lived there at least 3 years, and plan to stay 3 more after the work.",
            "Your property taxes and water bill have to be current, or on a payment plan with the city.",
            ["The wait:", "5,481 applicants were on the list in a July 2026 board update."],
          ],
        },
      ],
    },
    {
      h: "From the state",
      items: [
        {
          id: "hear",
          name: "Penn Energy Savers, the state heat pump rebate",
          status: "soon",
          amount: "Up to $8,000",
          sub: "HEAR, expected in spring 2027",
          ask: INCOME,
          any: {
            big: "Up to $8,000",
            what: "for a heat pump, once the state opens the program. Your income decides how much of the cost it covers.",
            watch: DONT_BUY,
          },
          v: {
            a: {
              big: "Up to $8,000",
              what: "for a heat pump, once the state opens the program. At this income, it can cover the whole cost up to that amount.",
              watch: DONT_BUY,
            },
            b: {
              big: "Up to $8,000",
              what: "for a heat pump, once the state opens the program. At this income, it covers half the project cost.",
              watch: DONT_BUY,
            },
            c: TOO_HIGH,
          },
          next: [
            "Sign up for updates on the program’s site. It says “Coming Soon, Spring 2027” and gives no exact date.",
            "Wait until you’re approved before you sign or buy. A quote from before you apply doesn’t count.",
            "Expect a home energy assessment. The program has to do one before anything is installed.",
            "Need heat now? Use your electric company’s rebate, which is open.",
          ],
          hop: ["homes", "See HOMES, the other state rebate"],
          url: "https://www.pennenergysavers.com",
          link: "Open the Penn Energy Savers site",
          rt: "What the rules say so far",
          rules: [
            ["These may change:", "the federal government changed its rules in 2026, and the state said in September it was still waiting for final approval."],
            ["Heating with gas, propane or oil:", "federal rules don’t let it pay to replace that heat. They do let you keep it and add a heat pump. The state’s August 2025 contractor manual allows old equipment as backup only if the heat pump is your main heating and cooling. That manual is older than the June 2026 federal change, so ask the state what it will allow."],
            ["Efficiency:", "the heat pump has to be ENERGY STAR certified, with at least 15.2 SEER2, 11.7 EER2 and 7.8 HSPF2."],
            ["Already have a heat pump:", "it won’t pay to replace one with another."],
            ["Contractors:", "you have to pick one from the program’s own list."],
            ["Renters:", "you can apply too. Some work needs your landlord’s approval."],
            ["Most a home can get:", "$14,000 for all HEAR upgrades together."],
            ["Adding a utility rebate:", "the state says maybe. It depends on the utility’s rules, and the total can’t be more than the cost."],
            `Questions? Email ${PENN_EMAIL}.`,
          ],
          also: [
            ["Heat pump water heater", "Up to $1,750"],
            ["Electrical panel", "Up to $4,000"],
            ["Electric wiring", "Up to $2,500"],
            ["Insulation, air sealing and ventilation", "Up to $1,600"],
            ["Heat pump dryer or electric stove", "Up to $840"],
          ],
          alsoNote: ["The federal rule covers appliances too. HEAR won’t pay for a water heater, dryer or stove that replaces one running on gas, propane or oil."],
        },
        {
          id: "homes",
          name: "Penn Energy Savers, the whole-home rebate",
          status: "soon",
          amount: "Not posted yet",
          sub: "HOMES, expected in spring 2027",
          any: {
            big: "Not posted yet",
            what: "The state plans to open HOMES along with HEAR. Its site doesn’t list the amounts or say how HOMES will work.",
            watch: DONT_BUY,
          },
          next: [
            "Sign up for updates on the program’s site.",
            `Questions? Email ${PENN_EMAIL}.`,
          ],
          hop: ["hear", "See HEAR, the heat pump rebate"],
          url: "https://www.pa.gov/agencies/dep/residents/saving-energy/inflation-reduction-act",
          link: "Open the state’s page",
        },
        {
          id: "heelp",
          name: "HEELP, a 1% loan",
          status: "open",
          amount: "Loan up to $10,000",
          sub: "For lower incomes, from the state housing agency",
          any: {
            big: "$1,000 to $10,000",
            what: "as a loan at 1% for ten years. It covers energy-efficient heating and cooling, insulation, ducts, windows and roofs.",
            watch: "Don’t let the work start until the loan has closed.",
          },
          applies: "you",
          form: ["https://www.phfa.org/forms/heelp/borrower_application_pkg.pdf", "Open the application (PDF)"],
          contractors: ["https://www.phfa.org/programs/repairs/heelp.aspx", "Find an approved contractor by county"],
          next: [
            "Check the income limit: $59,400 for one person or $84,800 for four.",
            "Call 1-855-827-3466 if you’re over it. The agency can go up to 150% of the area median in some cases.",
            "Pick a contractor the agency has approved.",
          ],
          phone: "1-855-827-3466",
          url: "https://www.phfa.org/programs/repairs/heelp.aspx",
          link: "Open the HEELP page",
          rules: [
            ["Monthly payment:", "$44 for a $5,000 loan, or $88 for a $10,000 loan."],
            "It has to be your main home. If you don’t live there now, call and ask about other options.",
            "You can pay it off early for free.",
          ],
        },
        {
          id: "keep",
          name: "KEEP Home Energy Loan",
          status: "open",
          amount: "Loan up to $25,000",
          sub: "Any income, based on your credit score",
          any: {
            big: "$2,500 to $25,000",
            what: "as a loan for a heat pump, ductless system, heat pump water heater, insulation or windows.",
            watch: "You have to use a contractor approved by NEIF, the lender. The equipment has to be ENERGY STAR certified.",
          },
          applies: "you",
          form: ["https://www.neifund.org/apply-online/", "Apply online"],
          contractors: ["https://www.neifund.org/contractor-directory/", "Find a NEIF contractor"],
          next: [
            "Get an estimate from an approved contractor.",
            "Apply through the contractor’s link. No contractor yet? You can get pre-approved online.",
            "NEIF pays the contractor once you’re happy with the finished work.",
          ],
          phone: "484-838-5460",
          url: "https://www.neifund.org/keepenergyloan/",
          link: "Open the KEEP loan page",
          rules: [
            ["Rates:", "4.99% for 3 years, 6.99% for 5 years or 7.99% for 10 years. These are for a limited time, until the money runs out."],
            ["How much you can borrow:", "up to $25,000 with a credit score of 720 or more, $20,000 from 700, $15,000 from 680 and $10,000 from 640."],
            "You have to own and live in the home, or use it as a vacation home. It can have up to four units.",
          ],
        },
      ],
    },
  ],
  hints: {
    heat: [
      ["Electric:", "an electric furnace, baseboards, or heat in the floor or ceiling. It has to be your main heat."],
      ["Gas:", "the furnace or boiler itself burns gas. A gas bill alone doesn’t prove it, because the gas could be for a water heater or stove."],
      ["Propane or oil:", "a tank in the yard or basement feeds the furnace or boiler."],
      ["Heat pump:", "an outdoor unit that runs in winter too."],
    ],
    income: [
      "The limit depends on your county and how many people live in your home.",
      "Penn Energy Savers has charts for 80% and 150% on its eligibility page.",
      "Already get LIHEAP, Medicaid, SNAP or SSI? You may count as below 80%, whatever your income.",
    ],
    ppl: [
      "The limit is 250% of the federal poverty level.",
      ["2026 limits:", "$39,900 for one person, $54,100 for two, $68,300 for three, $82,500 for four and $96,700 for five. Add $14,200 for each person after that."],
    ],
  },
  ready: [
    "Your company’s name, from your electric bill",
    "What heats your home now, and whether it still works",
    "Your contractor’s quote, with the model, the size in tons, and the SEER2, EER2 and HSPF2 ratings",
    "Whether you’ll keep gas, propane or oil as backup heat",
    "To apply, you’ll usually need the paid invoice and the equipment’s AHRI certificate, which shows its efficiency",
  ],
};

// Ohio's rebate sheet. The fields are explained in types.ts.
//
// This came from the source check on December 29, 2026. Each rule is worded
// from its quote in _sources/OH/facts.json.
// Every amount has to be proven: node scripts/source-proof.mjs check OH
//
// The questions people ask, the rebate table, the low-income help and the
// winter temperatures are in src/app/heat-pumps/states/oh/page.tsx.
//
// Look again in January 2027: Ohio Power's HELP is due to reopen, Butler's
// water heater form ends December 31, 2026, and The Port in Cincinnati promised
// a loan update by January 31. efficiencysmart.org blocks our script, so its
// amounts were read in a browser on December 29, 2026.

import type { Program, Question, StateSheet } from "./types";

const HEAT: Question = {
  q: "What heats your home now?",
  o: [
    ["e", "Electric furnace, baseboard or radiant"],
    ["h", "A heat pump"],
    ["g", "Gas, propane or oil"],
  ],
  hint: "heat",
};

const HELP_PHONE = "888-642-9363";
const HELP_WAIT = "Don’t start the work before HELP approves it. Projects without approval may not get paid.";

const STATE_EMAIL = "energysavings@development.ohio.gov";

const ASK_WHEN_YOU_CALL = [
  "Is there a heat pump rebate, how much is it, and is there money left?",
  "Does it matter how I heat my home now?",
  "Do I need approval before the work starts, and do I have to use a certain contractor?",
  "What’s the deadline to apply?",
] as const;

/* ------------------- the smaller companies in the menu ------------------- */

const smallCompanies: Program[] = [
  {
    id: "butler",
    name: "Butler Rural Electric Cooperative",
    status: "open",
    amount: "$600",
    phone: "513-867-4400",
    url: "https://butlerrural.coop/heat-pump-rebates",
    link: "Open its heat pump page",
    any: {
      big: "$600",
      what: "for a ducted heat pump added to a gas, propane or oil furnace, or to an electric furnace.",
      note: "A geothermal system gets $1,200, or $800 if it replaces an old geothermal system.",
      watch: "Call before the work starts. The co-op has to check that your heat pump fits the program, and your contractor has to be on its list.",
    },
    applies: "ask",
    appliesNote: "Your contractor fills in paperwork, and you sign an agreement with the co-op.",
    form: "none",
    contractors: ["https://butlerrural.coop/heat-pump-contractors", "See the co-op’s heat pump contractors"],
    next: [
      "Call 513-867-4400 before you sign. Ask if the rebate is still $600, because the co-op says it can change.",
      "Pick a contractor from the co-op’s list.",
      "Ask the co-op what you and your contractor each need to send in.",
    ],
    rules: [
      ["Your home, for a heat pump:", "it has to be at least 6 years old. New construction doesn’t count."],
      ["Mini-splits:", "ductless systems don’t qualify."],
      ["Efficiency:", "it has to be ENERGY STAR certified with at least 15 SEER. It also needs 8.5 HSPF if it’s in two parts, or 8.2 if it’s one package."],
      ["Accounts that can’t get it:", "seasonal, lighting and net metering accounts, and homes that make their own power, such as with solar."],
      ["If you take out a heat pump within 60 months:", "you pay back $10 for each month that’s left."],
      ["Geothermal:", "it has to be a closed loop, all-electric and your only heat, with at least 17.1 EER and 3.6 COP. The contractor has to be on the co-op’s geothermal list. If you take it out within 120 months, you pay back $10 for each month that’s left."],
    ],
    also: [
      ["Heat pump water heater, 55 gallons or less", "$650"],
      ["Insulation", "50% of the cost, up to $800"],
      ["Air sealing", "50% of the cost, up to $400"],
      ["Smart thermostat", "50% of the cost, up to $150"],
    ],
    alsoNote: [
      "The water heater form covers January 1 to December 31, 2026. The co-op hasn’t posted a 2027 form, so call before you buy one.",
      "For insulation or air sealing, call first and use a licensed contractor. Work you do yourself doesn’t count.",
      "If you keep a gas, propane or oil furnace as backup, the co-op takes 2¢ off each kWh the heat pump uses from September through May. With geothermal, the 2¢ is only for the kWh you use between 1,001 and 2,501.",
      "The co-op also has loans at a fixed 4.25%.",
    ],
  },
  {
    id: "carroll",
    name: "Carroll Electric Cooperative",
    status: "open",
    endsOn: "2027-06-30",
    amount: "$400",
    phone: "1-800-232-7697",
    url: "https://cecpower.coop/rebates-incentive-programs",
    link: "Open its rebate page",
    any: {
      big: "$400",
      what: "off your electric bill for a ducted heat pump or a mini-split.",
      note: "A geothermal system gets $800.",
      watch: "Buy it, install it and apply by June 30, 2027. The money is limited, and it’s first come, first served.",
    },
    applies: "either",
    form: [
      "https://cecpower.coop/sites/default/files/2026-07/heat-pump-rebate-2026-27.pdf",
      "Open the 2026–27 application (PDF)",
    ],
    next: [
      "Call 1-800-232-7697 to check that there’s money left.",
      "Heating with gas, propane or oil? The form lists all three, but no rule says if replacing them counts. Ask on the same call.",
      "Send in the form with a copy of the sales receipt.",
      "The co-op visits to check the heat pump before it pays.",
    ],
    rules: [
      ["Dates:", "it has to be bought and installed between July 1, 2026 and June 30, 2027."],
      ["Efficiency:", "a system in two parts needs at least 15.2 SEER2 and 7.8 HSPF2. One in a single package needs 15.2 and 7.2."],
      ["Who pays:", "you have to buy it yourself. A heat pump paid for by an assistance program doesn’t count."],
      "The installer has to be licensed in Ohio. You can get up to two heat pump rebates.",
      ["Geothermal:", "backup heat has to be electric, and the installer has to be approved by the co-op. Apply within 90 days of installation or by June 30, whichever comes first."],
    ],
    also: [["Standard electric water heater", "$75 to $200"]],
    alsoNote: ["Heat pump water heaters don’t get a rebate here."],
  },
  {
    id: "consolidated",
    name: "Consolidated Cooperative",
    status: "open",
    amount: "$600",
    phone: "(800) 421-5863",
    url: "https://www.consolidated.coop/residential-rebates",
    link: "Open its rebate page",
    tl: "Which one fits?",
    tf: "Your contractor’s quote says whether it’s ducted or a mini-split.",
    any: {
      big: "$600",
      what: "off your electric bill for a mini-split, or for a heat pump added to a gas, propane or oil furnace.",
      picked: "off your electric bill, for the kind you picked.",
      note: "A geothermal system gets $800.",
      tiers: [
        ["Heat pump added to a gas, propane or oil furnace", "$600"],
        ["Mini-split", "$600"],
      ],
      watch: "Its page doesn’t list a rebate for a ducted heat pump with electric backup. Call first if that’s what you’re buying.",
    },
    applies: "you",
    form: ["https://www.consolidated.coop/residential-rebates", "Pick your rebate form"],
    next: [
      "Fill in the form for your kind of heat pump. Attach the receipt and a photo of the label on the outdoor unit. A mini-split also needs a photo of its ENERGY STAR tag.",
      "Apply within 12 months of purchase.",
      "The co-op inspects the work before it pays.",
    ],
    rules: [
      ["With a furnace:", "the co-op puts in a switch that can turn the heat pump off for a while when demand is high. You agree to keep it for 5 years, or you may have to pay the rebate back."],
      ["Mini-split:", "it has to heat and cool. It also has to be ENERGY STAR certified. The form asks for at least 18 SEER2 and 8.4 HSPF2. No switch is needed."],
      ["Geothermal:", "a closed loop needs at least 17.1 EER and 3.6 COP. No switch is needed."],
      "The rebates are for residential members, one of each kind for a home. They’re first come, first served.",
    ],
    also: [
      ["Heat pump water heater, 55 gallons or less", "$400"],
      ["With the switch, for a heat pump added to a furnace", "$2 a month"],
      ["Same system, from November to March", "$6 to $18 off the bill"],
      ["Smart thermostat", "50% of the cost, up to $150"],
    ],
    alsoNote: ["The $6 to $18 depends on the size of the heat pump."],
  },
  {
    id: "mid-ohio",
    name: "Mid-Ohio Energy Cooperative",
    status: "open",
    amount: "$400",
    phone: "419-673-7289",
    url: "https://www.midohioenergy.com/heat-pumps-geothermal",
    link: "Open its heat pump page",
    any: {
      big: "$400",
      what: "off your electric bill for a new ducted heat pump or a mini-split.",
      note: "A geothermal system gets $800.",
      watch: "For a heat pump or a mini-split, the installer has to be a dealer the co-op has approved. Ask before you sign.",
    },
    applies: "ask",
    form: "none",
    next: [
      "Call 419-673-7289 (Kenton) or 740-382-1234 (Marion). Ask which dealers are approved, how to apply and the deadline.",
      "Heating with gas, propane or oil? Its page doesn’t say if that matters, so ask on the same call.",
      "Apply soon after it’s installed. The program year runs from July 1 to June 30.",
    ],
    rules: [
      ["Ducted heat pumps and geothermal:", "your installer puts in a switch from the co-op, which lets it ease demand at busy times. Mini-splits don’t need one."],
      ["Geothermal ratings:", "at least 17.1 EER and 3.6 COP. An open loop needs 21.1 and 4.1."],
      ["Bought before July 1?", "You need the co-op’s approval if it was installed before the current program year."],
      "You can get up to two rebates for a home. It’s first come, first served, until the money runs out.",
    ],
    also: [
      ["Water heater, in a home you already live in", "Half the price, up to $200"],
      ["Water heater, in a new home", "Up to $500"],
      ["Insulation", "Up to $800"],
      ["Air sealing", "Up to $400"],
      ["Smart thermostat", "50% of the cost, up to $150"],
    ],
    alsoNote: ["Heat pump water heaters count, if they hold 55 gallons or less. They don’t need a switch."],
  },
  {
    id: "midwest",
    name: "Midwest Electric",
    status: "open",
    amount: "$300 to $600",
    phone: "419-394-4110",
    url: "https://www.midwestrec.com/rebates",
    link: "Open its rebate page",
    tl: "Which one fits?",
    tf: "Ask Midwest Electric to check if your ducted system can take its switch.",
    any: {
      big: "$600",
      what: "off your electric bill for a ducted heat pump. A mini-split gets $300.",
      picked: "off your electric bill, for the kind you picked.",
      note: "A geothermal system gets $800, or $700 if it can’t take the switch.",
      tiers: [
        ["Ducted, with the co-op’s switch", "$600"],
        ["Ducted, if the system can’t take the switch", "$500"],
        ["Mini-split", "$300"],
      ],
      watch: "Get at least 15.2 SEER2. The co-op’s rebate page asks for that, but its application says 14.3.",
    },
    applies: "you",
    appliesNote: "Your contractor also has to fill in the co-op’s form before you can get paid.",
    form: ["https://www.midwestrec.com/form/member-rebate-form", "Apply online"],
    next: [
      "Call 419-394-4110 before you buy. Ask about the switch and the rating you need.",
      "Apply within six months of purchase or installation. The co-op’s April 2026 flyer also says rebates apply within the calendar year, so ask about a late-year installation.",
      "Upload the receipt and proof that it’s ENERGY STAR certified.",
    ],
    rules: [
      ["The switch:", "it lets the co-op cycle a ducted system off for a few minutes when demand is high. You get $5 a month off your bill from June to September. The application says variable-speed systems don’t need one, so ask if yours still gets $600. Mini-splits don’t need one."],
      ["Other ratings:", "a system in two parts and a mini-split also need 7.8 HSPF2. A ducted system in one package needs 7.2. Geothermal with a closed loop needs 17.1 EER and 3.6 COP."],
      ["Backup heat:", "with a ducted heat pump, it can be electric, gas, propane or oil. The April 2026 flyer says a mini-split has to be all-electric."],
      "You have to live there all year. Seasonal homes don’t count.",
    ],
    also: [
      ["Electric water heater, replacing a gas, propane or oil one", "$500"],
      ["Electric water heater, new or replacing an electric one", "$200"],
      ["Insulation, in a home with electric heat", "$400"],
      ["Smart thermostat", "50% of the cost, up to $100"],
      ["Lower electric rate, all year", "Saves up to $120 a year"],
    ],
    alsoNote: [
      "Heat pump water heaters count, if they hold 55 gallons or less. They don’t need a switch.",
      "The lower rate is for homes with a heat pump or geothermal system as the main heat, and an electric water heater. You also need the co-op’s switches.",
    ],
  },
  {
    id: "other",
    name: "A smaller company",
    status: "find",
    amount: "",
    any: {
      big: "Call and ask",
      what: "if your bill comes from one of the companies below, or another one that isn’t on this page. Each sets its own rebates.",
    },
    next: [
      "Call the number on your electric bill before you sign a contract.",
      "Ask for the rebate form, and get the amount in writing.",
    ],
    rt: "Which companies, and what to ask",
    rules: [
      ["Co-ops:", "Buckeye Rural, Guernsey-Muskingum, Hancock-Wood, Holmes-Wayne, Lorain-Medina, North Central, Paulding Putnam, Pioneer and Union Rural. Midwest Energy & Communications, based in Michigan, is a different co-op from Midwest Electric."],
      ["City utilities:", "Celina, Clyde, Columbus, Cuyahoga Falls, Dover, Lebanon, Niles, Orrville, Painesville, Piqua and Westerville."],
      ...ASK_WHEN_YOU_CALL,
    ],
  },
];

/* --------------------------------- gas menu --------------------------------- */

const gasCompanies: Program[] = [
  {
    id: "columbia",
    name: "Columbia Gas of Ohio",
    status: "none",
    amount: "None",
    phone: "1-800-344-4077",
    url: "https://www.columbiagasohio.com/energy-efficiency/for-your-home",
    link: "Open its efficiency page",
    any: {
      big: "No heat pump rebate",
      what: "Columbia Gas says its home efficiency programs have ended, except the one for lower incomes.",
    },
    next: [
      "Look up your electric company’s rebate. Pick it from the list above.",
      "Lower income? WarmChoice does free insulation, air sealing, and gas furnace repair or replacement. The limit is $31,920 for one person or $66,000 for four.",
    ],
  },
  {
    id: "enbridge",
    name: "Enbridge Gas Ohio",
    status: "none",
    amount: "None found",
    phone: "1-800-362-7557",
    url: "https://www.enbridgegas.com/ohio/save-energy",
    link: "Open its efficiency page",
    any: {
      big: "No heat pump rebate found",
      what: "Its Housewarming Program helps customers who are eligible with insulation, weather-stripping and door sweeps.",
    },
    next: [
      "Look up your electric company’s rebate. Pick it from the list above.",
      "Call 216-574-7100 to ask who can use the Housewarming Program.",
    ],
  },
  {
    id: "centerpoint",
    name: "CenterPoint Energy Ohio",
    status: "none",
    amount: "None found",
    phone: "800-227-1376",
    any: {
      big: "No Ohio rebate found",
      what: "CenterPoint works in several states. Its website lists a heat pump rebate for Minnesota gas customers, even with Ohio in the address.",
    },
    next: [
      "Look up your electric company’s rebate. Pick it from the list above.",
      "Saw an amount on CenterPoint’s site? Call 800-227-1376 and ask if it’s for Ohio.",
      "Need help with insulation? Ask about its weatherization program on the same call, and who can use it.",
    ],
  },
];

export const ohio: StateSheet = {
  code: "OH",
  lead: "Pick your electric company and your rebate sheet fills in. Anything left in yellow is what to find out before you come back.",
  start: [
    ["Open now", "The Energy Cooperative, five smaller co-ops, and 16 cities and villages with Efficiency Smart"],
    ["Due back in January 2027", "Ohio Power’s HELP, for limited incomes"],
    ["Not open yet", "HEAR and HOMES, the state’s federal rebates"],
    ["Ended", "Federal tax credits"],
  ],
  groups: [
    {
      h: "Who sends your electric bill?",
      items: [
        {
          id: "firstenergy",
          name: "FirstEnergy",
          status: "none",
          amount: "None found",
          sub: "Ohio Edison, The Illuminating Company and Toledo Edison",
          url: "https://www.firstenergycorp.com/save_energy/save_energy_ohio/for_your_home.html",
          link: "Open its Ohio programs",
          any: {
            big: "No heat pump rebate found",
            what: "FirstEnergy’s Ohio page lists two free programs, both for limited incomes. Neither one mentions heat pumps.",
          },
          next: [
            "Income up to $31,920 for one person or $66,000 for four? Community Connections can check your home and seal air leaks for free. A local agency takes the application, and renters can apply too.",
            "Income up to $47,880 for one person or $99,000 for four? You may be able to get a free smart thermostat.",
          ],
          hop: ["hwap", "See the state’s free weatherization"],
          rt: "Where to apply",
          rules: [
            ["Community Connections:", "FirstEnergy’s page lists the agency for each area."],
            ["The thermostat:", "enter your account number on FirstEnergy’s Ohio marketplace to see if you can get one."],
          ],
        },
        {
          id: "ohio-power",
          name: "Ohio Power",
          status: "soon",
          amount: "Up to $15,000",
          sub: "Formerly AEP Ohio. HELP, for limited incomes. The 2026 amount, due back January 2027",
          ask: HEAT,
          any: {
            big: "Up to $15,000",
            what: "for a ducted heat pump, or up to $20,000 for a mini-split. Those are the 2026 amounts, for homes with electric heat.",
            watch: "Applications are paused for 2026. Ohio Power says they’ll reopen in January 2027, with no exact day. The 2027 amounts aren’t posted yet.",
          },
          v: {
            e: {
              big: "Up to $15,000",
              what: "for a ducted heat pump that replaces your electric heat. That’s the 2026 amount, and 2027’s isn’t posted yet.",
              note: "A mini-split can get up to $20,000. For a ducted one, your home needs working ducts, because HELP won’t pay to put them in.",
              watch: HELP_WAIT,
            },
            h: {
              big: "Up to $15,000",
              what: "for a ducted heat pump that replaces an old one. That’s the 2026 amount, and 2027’s isn’t posted yet.",
              note: "A mini-split can get up to $20,000.",
              watch: "Your old heat pump has to be rated 10 SEER or lower. An installer can tell you what yours is.",
            },
            g: {
              big: "Probably not a heat pump",
              what: "HELP pays for one only if it replaces electric heat or an old heat pump. It can’t replace a gas system that works.",
              note: "Exceptions are possible, one home at a time. In 2026 the amounts were up to $15,000 for a ducted heat pump and $20,000 for a mini-split.",
              own: {
                h: "Do this instead",
                next: [
                  `Call ${HELP_PHONE} and ask if your home could be an exception.`,
                  "Ask about a heat pump water heater too. It has to replace an electric one that’s at least 10 years old.",
                ],
              },
            },
          },
          next: [
            "Check the HELP page in January. You can apply there once it reopens.",
            "Have proof of income ready, or proof that you get Medicaid, SNAP, HEAP or PIPP Plus.",
            "It starts with a free home visit. The assessor decides which upgrades fit, and the program has to approve them before any work.",
          ],
          phone: HELP_PHONE,
          url: "https://www.aepohio.com/homeupgrades",
          link: "Open the HELP page",
          rt: "How HELP worked in 2026",
          rules: [
            ["Income limit:", "below 300% of the federal poverty level. In 2026 that’s $47,880 for one person, $64,920 for two, $81,960 for three or $99,000 for four."],
            ["What a heat pump costs you:", "whatever the project costs above $15,000 for a ducted heat pump or $20,000 for a mini-split. Those amounts are the same at any income under the limit."],
            ["Other upgrades:", "HELP covers 90% to 100% of the cost if your income is up to 200% of the poverty level ($31,920 for one person or $66,000 for four). Above that it’s 65% to 100%, depending on the upgrade."],
            ["Cooling:", "the program is for homes with electric cooling, such as central air, a room air conditioner or a heat pump. Call first if yours has none."],
            ["Efficiency:", "at least 16 SEER2 and 8.5 HSPF2, ENERGY STAR certified, and smaller than 65,000 BTU an hour."],
            ["Contractors:", "a contractor approved by the program does the work."],
            ["Renters:", "you can apply if the electric bill is in your name. You need written permission from your landlord."],
            ["Amounts for 2027:", "these come from the February 2026 manual, and Ohio Power hasn’t posted newer ones. The program is set to run through May 31, 2028."],
          ],
          also: [["Heat pump water heater", "About $5,000"]],
          alsoNote: ["The $5,000 is an average. The most HELP covers is $6,000 for a 50-gallon tank, $7,000 for 65 gallons or $8,000 for 80. Your old water heater has to be electric and at least 10 years old. It also has to work, or need only minor repairs."],
        },
        {
          id: "duke",
          name: "Duke Energy Ohio",
          status: "none",
          amount: "None found",
          sub: "Cincinnati area",
          url: "https://puco.ohio.gov/news/puco-authorizes-electric-security-plan-for-duke-energy-ohio",
          link: "Read about its low-income program",
          any: {
            big: "No Ohio rebate found",
            what: "Duke’s website can show you heat pump rebates from another state, even with Ohio in the address.",
            watch: "Don’t count on an amount from Duke’s site until someone at Duke says it’s for Ohio.",
          },
          next: [
            "Call the number on your Duke bill and ask if there’s an Ohio heat pump rebate.",
            "Lower income? Ask about the energy efficiency program for low-income customers. The state approved $7.2 million for it, from June 2025 through May 2028.",
          ],
          hop: ["revive", "Live in Cincinnati? See the 2% home repair loan"],
        },
        {
          id: "aes",
          name: "AES Ohio",
          status: "none",
          amount: "None",
          sub: "Dayton area",
          phone: "800-433-8500",
          url: "https://www.aes-ohio.com/mandated-end-energy-efficiency-programs",
          link: "Read AES Ohio’s notice",
          any: {
            big: "No heat pump rebate",
            what: "AES Ohio ended its energy efficiency programs on December 31, 2020, after a change in state law.",
          },
          next: [
            "Lower income? Call 800-433-8500 and ask about its weatherization program. The limit is 200% of the federal poverty level, or $66,000 for a family of four.",
          ],
          hop: ["hwap", "See the state’s free weatherization"],
        },
        {
          id: "south-central",
          name: "South Central Power",
          status: "none",
          amount: "None found",
          phone: "(800) 282-5064",
          url: "https://www.southcentralpower.com/savings/",
          link: "Open its Savings Program page",
          any: {
            big: "No heat pump rebate found",
            what: "Its Savings Program gives small bill credits to homes that let the co-op cycle their air conditioner or heat pump. It isn’t taking new sign-ups.",
          },
          next: ["Call (800) 282-5064 and ask if there’s any money for buying a heat pump."],
        },
        {
          id: "cpp",
          name: "Cleveland Public Power",
          status: "none",
          amount: "None found",
          phone: "216-664-4600",
          url: "https://www.cpp.org/Residential",
          link: "Open its page for homes",
          any: {
            big: "No heat pump rebate found",
            what: "The city utility’s pages for homes don’t list a heat pump rebate.",
          },
          next: ["Call 216-664-4600 and ask if that has changed."],
          hop: ["hwap", "See the state’s free weatherization"],
        },
        {
          id: "energy-coop",
          name: "The Energy Cooperative",
          status: "open",
          amount: "$400 or $600",
          sub: "Newark area",
          tl: "Is it ENERGY STAR certified?",
          tf: "Your contractor’s quote should say. A split system needs at least 15 SEER and 8.5 HSPF. A single package needs 15 and 8.2.",
          any: {
            big: "$400 or $600",
            what: "off your electric bill for a ducted heat pump or a mini-split. An ENERGY STAR certified one gets the higher amount.",
            note: "A geothermal system gets $800.",
            tiers: [
              ["ENERGY STAR certified", "$600"],
              ["Any other heat pump", "$400"],
            ],
            watch: "This is only for homes that get their electricity from the co-op. Gas and propane customers can’t get it.",
          },
          applies: "you",
          form: ["https://smarthub.tfaforms.net/618", "Apply online"],
          next: [
            "Heating with gas, propane or oil? The form lists all three as systems you might replace, but the rules don’t mention it. Call 740-344-2102 before you buy.",
            "Ask about the deadline too. Its page doesn’t give one.",
            "Fill in the online form with your receipt and the ratings.",
            "The co-op looks at the unit, then takes about four weeks to process the rebate.",
          ],
          phone: "740-344-2102",
          url: "https://myenergycoop.com/rebate-programs",
          link: "Open its rebate page",
          rules: [
            ["Efficiency, for the $600:", "a system in two parts needs at least 15 SEER and 8.5 HSPF. One in a single package needs 15 and 8.2."],
            "You can get up to two rebates in a calendar year.",
            ["Geothermal:", "a closed loop needs at least 17.1 EER and 3.6 COP. Any kind of backup heat is fine."],
          ],
        },
        {
          id: "hamilton",
          name: "City of Hamilton",
          status: "none",
          amount: "None found",
          url: "https://www.hamilton-oh.gov/utilities",
          link: "Open the city’s utility page",
          any: {
            big: "No heat pump rebate found",
            what: "The city’s utility pages don’t list a heat pump rebate.",
          },
          next: ["Call the number on your bill and ask if that has changed."],
          hop: ["hwap", "See the state’s free weatherization"],
        },
        {
          id: "efficiency-smart",
          name: "A city that works with Efficiency Smart",
          status: "open",
          amount: "$100 to $750",
          sub: "Bowling Green, Oberlin, Wadsworth and 13 others",
          tl: "Which one fits?",
          tf: "Your contractor’s quote should say if it’s a cold-climate model, and the size in tons.",
          any: {
            big: "$100 to $750",
            what: "for a heat pump, if your home gets its power from one of the 16 cities and villages listed below. A cold-climate model gets the higher amounts.",
            picked: "for the kind you picked, if your home gets its power from one of the 16 cities and villages listed below.",
            tiers: [
              ["Cold-climate, 2 tons or more", "$750"],
              ["Cold-climate, under 2 tons", "$350"],
              ["Any other heat pump that qualifies", "$100"],
            ],
            watch: "Apply within three months of the purchase date, and by January 7 of the next year at the latest. Bought one in 2026? The last day is January 7, 2027, or sooner if your three months end first.",
          },
          applies: "you",
          form: ["https://www.efficiencysmart.org/home-energy-rebates", "Open the rebate page to apply"],
          next: [
            "Call Efficiency Smart at 877-889-3777 before you buy. Ask if your model qualifies, and if there’s money left.",
            "Heating with gas, propane or oil? Its page doesn’t say if that matters, so ask on the same call.",
            "Buying in 2027? Ask if the amounts have changed. The page doesn’t mention 2027.",
            "Live in Oberlin? The city adds its own Super Rebate to Efficiency Smart’s rebates.",
          ],
          phone: "877-889-3777",
          url: "https://www.efficiencysmart.org/home-energy-rebates",
          link: "Open Efficiency Smart’s rebates",
          rules: [
            ["Cities and villages:", "Bowling Green, Brewster, Columbiana, Edgerton, Georgetown, Jackson Center, Lakeview, Minster, Napoleon, Oak Harbor, Oberlin, St. Marys, Versailles, Wadsworth, Wapakoneta and Wellington."],
            ["Who can apply:", "homeowners and renters."],
            ["How many:", "up to two cold-climate heat pump rebates and two standard ones in a year."],
            "It has to be new. The rebate can’t be more than you paid for it.",
          ],
          also: [
            ["Heat pump water heater, one a year", "$300"],
            ["Smart thermostat, in Bowling Green and Wadsworth", "Up to $100"],
            ["Gift card for enrolling a smart thermostat, in the same two cities", "$55"],
            ["Home energy audit, for all-electric homes in Oberlin", "$100"],
            ["Insulation and air sealing, for the same Oberlin homes", "50% of the cost"],
          ],
        },
        {
          id: "coop",
          name: "A co-op or smaller company",
          status: "open",
          amount: "$300 to $600",
          sub: "Butler, Carroll, Consolidated, Mid-Ohio, Midwest and others",
          pick: "Which one is yours?",
          opt: "Choose your company",
          any: {
            big: "$300 to $600",
            what: "at the five co-ops in this menu that post a heat pump rebate. Pick yours for its amount and rules.",
          },
          next: ["Not in the menu? Choose “A smaller company” to see what to ask."],
          items: smallCompanies,
        },
        {
          id: "find",
          name: "Not sure, or not listed",
          status: "find",
          amount: "",
          any: {
            big: "Check your electric bill",
            what: "The company that delivers your power is on it. In much of Ohio you can buy power from a different supplier, but a rebate comes from the company that owns the wires.",
          },
          next: [
            "Find a recent electric bill, or ask your landlord if you rent.",
            "See your company here? Tap its name. Smaller ones are under “A co-op or smaller company.”",
            "Not here? Call the number on the bill and ask if it pays for heat pumps.",
          ],
          hop: ["hwap", "Lower income? See the state’s free weatherization"],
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
          sub: "Columbia, Enbridge and CenterPoint",
          pick: "Which one is yours?",
          opt: "Choose your gas company",
          any: {
            big: "No heat pump rebate found",
            what: "at the three gas companies in this menu. Your electric company is the one to check.",
          },
          next: ["Look up your electric company’s rebate. Pick it from the list above."],
          items: gasCompanies,
        },
      ],
    },
    {
      h: "In Cincinnati",
      items: [
        {
          id: "revive",
          name: "Revive + Thrive, a 2% home repair loan",
          status: "open",
          amount: "Loan up to $25,000",
          sub: "For homeowners in the city",
          any: {
            big: "$5,000 to $25,000",
            what: "as a loan at 2% interest for home repairs, which can include heating and cooling systems.",
            watch: "It’s a loan, so you pay it back. Health, safety and essential repairs come first. Ask if a heat pump would count.",
          },
          applies: "you",
          form: "none",
          next: [
            "Call Working In Neighborhoods at 513-514-0817 to start. The program’s question sheet says to call 211 instead, so try that if you can’t get through.",
            "Have proof that you own the home and proof of income.",
            "Habitat for Humanity manages the work and the contractors.",
          ],
          phone: "513-514-0817",
          url: "https://lisc.org/greater-cincinnati/what-we-do/housing-our-future/revive-thrive-hamilton-county",
          link: "Open the loan’s page",
          rules: [
            ["Your home:", "it has to be in the City of Cincinnati and be your main home. You need to have lived there at least 6 months. A similar loan for the rest of Hamilton County is closed."],
            ["Taxes and insurance:", "your property taxes have to be current, or on a payment plan. You also need homeowner’s insurance, or a quote for it."],
            ["Credit score:", "at least 560."],
            ["Income:", "households at or below 80% of the area median come first. That’s $61,550 for one person on the web page, and $62,650 on the question sheet. You may still get a loan above that."],
            ["Cost:", "a $150 closing fee. The typical loan is 10 years."],
          ],
        },
        {
          id: "legacy",
          name: "The Port’s Legacy loan",
          status: "full",
          amount: "No money left for now",
          sub: "Also 2%, for homeowners in the city",
          any: {
            big: "No money left for now",
            what: "The Port, a public agency, says all the money for this is committed. It made loans of $5,000 to $25,000 at 2% for repairs and energy upgrades.",
          },
          next: [
            "Look at its page after January 31, 2027. The Port says it will post an update by then.",
            "You can fill in the prequalification form to join the waiting list.",
          ],
          hop: ["revive", "See Revive + Thrive, which is open"],
          phone: "(513) 621-3000",
          url: "https://www.cincinnatiport.org/legacy-loan-program/",
          link: "Open the Legacy loan page",
          rt: "How it worked in 2026",
          rules: [
            "You had to own the home for at least 5 years and live in it.",
            "Household income could be up to 100% of the area’s median family income. The terms may change if it reopens.",
          ],
        },
      ],
    },
    {
      h: "From the state",
      items: [
        {
          id: "hwap",
          name: "Free weatherization (HWAP)",
          status: "open",
          amount: "Free work",
          sub: "Lower incomes, with a waiting list in each county",
          any: {
            big: "Free work",
            what: "to make your home use less energy, such as insulation and air sealing. It can include repairing or replacing your heating system.",
            watch: "The rules don’t mention heat pumps. Ask your local agency if one is an option for your home.",
          },
          applies: "you",
          form: ["https://energyhelp.ohio.gov/", "Apply online"],
          next: [
            "Check the income limit: $31,920 for one person, $43,280 for two, $54,640 for three or $66,000 for four.",
            "Apply online, or through your local Energy Assistance Provider.",
            "Expect to wait. Each county has its own waiting list.",
          ],
          url: "https://www.occ.ohio.gov/factsheet/home-weatherization-assistance-program-hwap",
          link: "Read how it works",
          rules: [
            ["You may already be eligible:", "if you got help from HEAP or PIPP Plus in the past 12 months, for example."],
            ["Who goes first:", "people over 60, people with disabilities, homes with children, and homes that use a lot of energy."],
            ["Renters:", "you can apply, but your landlord has to approve the work."],
          ],
        },
        {
          id: "hear",
          name: "HEAR, the state heat pump rebate",
          status: "soon",
          amount: "Up to $8,000",
          sub: "No opening date",
          ask: {
            q: "How does your income compare with the area median?",
            o: [
              ["a", "Below 150%"],
              ["b", "150% or more"],
            ],
            hint: "income",
          },
          any: {
            big: "Up to $8,000",
            what: "for a heat pump, if Ohio opens the program. It’s for households with incomes below 150% of the area median.",
            watch: "There’s nothing to apply for yet, and no opening date. Don’t put off a heat pump you need now.",
          },
          v: {
            a: {
              big: "Up to $8,000",
              what: "for a heat pump, if Ohio opens the program.",
              watch: "There’s nothing to apply for yet, and no opening date. Don’t put off a heat pump you need now.",
            },
            b: {
              big: "Not at this income",
              what: "HEAR is for households with incomes below 150% of the area median. HOMES, the other state rebate, is planned for any income.",
              own: {
                h: "Do this instead",
                next: ["Use your electric company’s rebate, if it has one. Pick your company from the list."],
              },
            },
          },
          next: [
            "Check the state’s page now and then. It says Ohio applied on November 12, 2024 and is waiting for federal approval.",
            `Questions? Email ${STATE_EMAIL}.`,
          ],
          hop: ["homes", "See HOMES, the other state rebate"],
          url: "https://development.ohio.gov/individual/energy-assistance/energy-savings",
          link: "Open the state’s page",
          rt: "What the rules say so far",
          rules: [
            ["These may change:", "the state’s page is from 2024, and the federal government changed its rules in May 2026."],
            ["Heating with gas, propane or oil:", "federal rules don’t let HEAR pay to replace that heat. They do let you keep it and add a heat pump. Ohio could be stricter, and it hasn’t posted its rule."],
            ["Insulation comes first:", "federal rules ask for insulation and air sealing before a heat pump, unless your home already has enough."],
            ["Most a home can get:", "$14,000 for all HEAR upgrades together."],
            ["Renters:", "tenants and landlords can both apply. The owner has to agree to the work."],
            ["Adding other rebates:", "HEAR can’t be added to another federal grant or rebate for the same upgrade. Ask the state about utility rebates."],
          ],
          also: [
            ["Heat pump water heater", "Up to $1,750"],
            ["Electrical panel", "Up to $4,000"],
          ],
          alsoNote: ["The state’s page also lists electric stoves, dryers, insulation and air sealing. HEAR won’t pay for an electric appliance that replaces one running on gas, propane or oil."],
        },
        {
          id: "homes",
          name: "HOMES, the whole-home rebate",
          status: "soon",
          amount: "Up to $4,000",
          sub: "No opening date",
          any: {
            big: "Up to $4,000",
            what: "for work that cuts your home’s energy use by at least 35%, if Ohio opens the program. Work that saves 20% gets up to $2,000.",
            note: "The state may offer more to lower incomes.",
            watch: "There’s nothing to apply for yet, and no opening date.",
          },
          next: [
            "Check the state’s page now and then. It’s waiting for federal approval.",
            `Questions? Email ${STATE_EMAIL}.`,
          ],
          hop: ["hear", "See HEAR, the heat pump rebate"],
          url: "https://development.ohio.gov/individual/energy-assistance/energy-savings",
          link: "Open the state’s page",
          rt: "What the state has said so far",
          rules: [
            ["Income:", "HOMES is planned for all incomes."],
            ["Energy audit:", "you’ll need one, and the state plans to provide it for free."],
            ["Using both:", "a home can get money from HOMES and HEAR if it fits the rules for each, but not for the same upgrade."],
            "The state’s page is from 2024, so the details may change.",
          ],
        },
      ],
    },
  ],
  hints: {
    heat: [
      ["Electric:", "an electric furnace, baseboards, or heat in the floor or ceiling."],
      ["Gas:", "the furnace or boiler itself burns gas. A gas bill alone doesn’t prove it, because the gas could be for a water heater or stove."],
      ["Propane or oil:", "a tank in the yard or basement feeds the furnace or boiler."],
      ["Heat pump:", "an outdoor unit that runs in winter too."],
    ],
    income: [
      "The limit depends on your county and how many people live in your home.",
      "The federal housing department, HUD, has a tool at huduser.gov that shows the limits by county.",
    ],
  },
  ready: [
    "Your company’s name, from your electric bill",
    "What heats your home now, and whether it still works",
    "Your contractor’s quote, with the model, the size in tons, and the SEER2 and HSPF2 ratings",
    "Whether you’ll keep gas, propane or oil as backup heat",
    "To apply, you’ll usually need the paid receipt and proof that it’s ENERGY STAR certified",
  ],
};

// Kentucky's rebate sheet. The fields are explained in types.ts.
//
// This came from the Kentucky page as it stood on December 26, 2026, plus the
// co-ops' own pages, saved on December 29. Each rule is worded from its quote in
// _sources/KY/facts.json.
// Every amount has to be proven: node scripts/source-proof.mjs check KY
//
// The questions people ask, the rebate table, the low-income help and the
// winter temperatures are in src/app/heat-pumps/states/ky/page.tsx.
//
// Duke's Kentucky amounts show only after you pick Kentucky on its site, so they
// were read in a browser on December 26 and 29, 2026.

import type { Item, Program, Question, Row, StateSheet } from "./types";

const HEAT: Question = {
  q: "What heats your home now?",
  o: [
    ["e", "Electric furnace, baseboard or radiant"],
    ["h", "A heat pump"],
    ["g", "Gas, propane or oil"],
  ],
  hint: "heat",
};

const INCOME_HEAR: Question = {
  q: "How does your income compare with the area median?",
  o: [
    ["a", "Below 80%"],
    ["b", "80% to 150%"],
    ["c", "Above 150%"],
  ],
  hint: "income",
};

/* ------------------ the East Kentucky Power co-ops ------------------ */

const DEADLINE = "Ask for the deadline to apply.";
const PAPERS = "Keep the itemized receipt, and get the AHRI certificate from your installer. It shows that the parts are a matched set.";
const SHARED_SITE = "the co-ops’ shared website";

interface CoopInput extends Pick<Program, "id" | "name" | "url" | "form"> {
  phone: string;
  link?: string;
  status?: Program["status"];
  applies?: Program["applies"];
  appliesNote?: string;
  /** Replaces the warning for a home with electric resistance heat. */
  electric?: string;
  /** Replaces the warning for a home with a heat pump. */
  upgrade?: string;
  /** One more line for a home with gas, propane or oil heat. */
  gas?: string;
  /** Replaces the two steps about the deadline and the paperwork. */
  steps?: readonly Item[];
  rules?: readonly Item[];
  /** False if only East Kentucky Power's filed rates give the geothermal amount, not this co-op's. */
  geo?: boolean;
  also?: readonly Row[];
  alsoNote?: readonly string[];
}

/** All 16 co-ops list the same rebates. What differs is how to apply and a few rules. */
function coop({
  id,
  name,
  phone,
  url,
  link = `Open ${name}’s rebate page`,
  status = "open",
  applies = "ask",
  appliesNote,
  form = "none",
  electric = "Call before anyone takes out the old heat. Some of these co-ops have to see it first.",
  upgrade = "It has to be ducted and your home’s main heat. A mini-split doesn’t count when it replaces a heat pump.",
  gas,
  steps = [DEADLINE, PAPERS],
  rules = [],
  geo = true,
  also = [],
  alsoNote,
}: CoopInput): Program {
  const higher = geo ? "cold-climate or geothermal one" : "cold-climate one";
  const allRules: readonly Item[] = geo
    ? rules
    : [...rules, ["Geothermal:", "East Kentucky Power’s filed rates list $1,000 if it replaces a heat pump. Ask if this co-op pays it."]];
  return {
    id,
    name,
    status,
    amount: "$500 to $1,000",
    ask: HEAT,
    tl: "Which one fits?",
    tf: "Your contractor’s quote should say if it’s ENERGY STAR certified, and if it’s a cold-climate model. The ratings are under “Shared rules and other rebates.”",
    any: {
      big: "$500 to $1,000",
      what: "for a ducted heat pump. What it replaces decides the amount.",
      note: "A mini-split gets $500 for each indoor unit, up to three, if it replaces an electric furnace or baseboard heat.",
    },
    v: {
      e: {
        big: "$750 or $1,000",
        what: "for a ducted heat pump that replaces your electric heat. A mini-split gets $500 for each indoor unit, up to $1,500.",
        picked: "for the kind you picked, if it replaces your electric heat.",
        tiers: [
          ["Ducted, ENERGY STAR certified", "$1,000"],
          ["Ducted, federal minimum rating", "$750"],
          ["Mini-split, for each indoor unit, up to three", "$500"],
        ],
        watch: electric,
      },
      h: {
        big: "$500 or $1,000",
        what: `for a ducted heat pump that replaces your old one. A ${higher} gets the higher amount.`,
        picked: "for the kind you picked, if it replaces your old heat pump.",
        tiers: [
          ["Cold-climate, ENERGY STAR certified", "$1,000"],
          ...(geo ? [["Geothermal", "$1,000"] as const] : []),
          ["Any other ENERGY STAR certified model", "$500"],
        ],
        watch: upgrade,
      },
      g: {
        big: "Ask before you buy",
        what: `The rebate list on ${SHARED_SITE} says it’s for homes that heat with electricity.`,
        note: `${gas ? `${gas} ` : ""}If the co-op says yes, a ducted heat pump would get $500, or $1,000 for a ${higher}.`,
        own: {
          h: "Do this first",
          next: [
            `Call ${name} at ${phone} before you sign. Ask if you can get a rebate when the new heat pump replaces gas, propane or oil heat.`,
            "Get the answer in writing.",
          ],
        },
      },
    },
    applies,
    ...(appliesNote && { appliesNote }),
    form,
    next: [`Call ${name} at ${phone} before you buy. Check the amount and that your home fits the rules.`, ...steps],
    phone,
    url,
    link,
    rt: "Rules at this co-op",
    ...(allRules.length > 0 && { rules: allRules }),
    also: [["Heat pump water heater", "$250"], ...also],
    ...(alsoNote && { alsoNote }),
  };
}

const coops: Program[] = [
  coop({
    id: "big-sandy",
    geo: false,
    name: "Big Sandy RECC",
    phone: "606-789-4095",
    url: "https://togetherwesaveky.com/cooperatives/big-sandy-recc",
    link: "Open its rebates on the shared site",
  }),
  coop({
    id: "blue-grass",
    name: "Blue Grass Energy",
    phone: "1-888-546-4243",
    url: "https://www.bgenergy.com/replacing-resistance-heat",
    steps: ["Its page has a form to ask for more information. It isn’t the rebate application, so ask how to apply.", DEADLINE, PAPERS],
    rules: [
      ["Mini-split:", "ENERGY STAR certified, with at least 15 SEER and 8.5 HSPF."],
      ["Homes that count, for replacing electric heat:", "site-built, manufactured and multi-family homes. New manufactured homes count too."],
      ["Limit:", "two ducted rebates for a home when they replace electric heat."],
    ],
  }),
  coop({
    id: "clark",
    geo: false,
    name: "Clark Energy",
    phone: "859-744-4251",
    url: "https://www.clarkenergy.com/heat-pump-retrofit",
    rules: [["The amounts:", `they come from ${SHARED_SITE}. Clark’s own page says to call for them.`]],
  }),
  coop({
    id: "cumberland",
    name: "Cumberland Valley Electric",
    phone: "1-800-513-2677",
    url: "https://www.cumberlandvalley.coop/energy-efficiency-programs",
    link: "Open its rebate page",
    electric: "Ask which amount you’d get. The co-op’s web page says up to $750 and has no date. Its rates filed with the state, in effect since September 1, 2025, say $1,000 for an ENERGY STAR certified one.",
    rules: [
      ["Old ratings on its web page:", "it asks for at least 14 SEER and 8.2 HSPF. The filed rates go by the federal minimum and ENERGY STAR."],
    ],
  }),
  coop({
    id: "farmers",
    geo: false,
    name: "Farmers RECC",
    phone: "270-651-2191",
    url: "https://farmersrecc.com/energy-efficiency",
    alsoNote: ["Its How$mart program is a low-interest loan for energy work that you pay back on your electric bill. Ask if a heat pump counts."],
  }),
  coop({
    id: "fleming-mason",
    name: "Fleming-Mason Energy",
    phone: "1-800-464-3144",
    url: "https://www.fme.coop/heat-pump-retrofit",
    electric: "Get the co-op’s audit before anyone disconnects or takes out your electric heat. It has to check what kind you have.",
    gas: "Its own page is less strict. It says the upgrade rebate is for replacing your “current heating system or existing heat pump.”",
    steps: ["Ask for the energy adviser, at extension 374.", DEADLINE, PAPERS],
    rules: [
      ["Mini-split:", "it has to be ENERGY STAR certified."],
      ["AHRI certificate:", "it has to match the model numbers you had installed."],
    ],
  }),
  coop({
    id: "grayson",
    name: "Grayson RECC",
    phone: "1-800-562-3532",
    url: "https://graysonrecc.com/heat-pump-retrofit",
    upgrade: "Call first. The co-op’s web page covers only homes with electric resistance heat, and says going from one heat pump to another doesn’t qualify. Its rates filed with the state, in effect since January 1, 2026, list this rebate.",
    rules: [["Mini-splits:", "they count only if they replace electric resistance heat, such as baseboards."]],
  }),
  coop({
    id: "inter-county",
    name: "Inter-County Energy",
    phone: "1-888-266-7322",
    url: "https://www.intercountyenergy.net/energy-efficiency-rebates",
    electric: "Check with the co-op before you buy any equipment. It wants to be sure your home and the new system qualify.",
    rules: [
      ["Mini-split:", "you can get one rebate for a system with one outdoor unit: $500, $1,000 or $1,500 for one, two or three indoor units."],
      ["Geothermal, for replacing electric heat:", "it has to be a closed loop. Ask which amount you’d get."],
      ["Landlords:", "you can get the rebate for upgrading a heat pump if your tenant is a member."],
    ],
    alsoNote: ["The co-op also lends up to $10,000 for a heat pump, for up to 5 years. Call 859-936-7821 for the rate."],
  }),
  coop({
    id: "jackson",
    name: "Jackson Energy",
    phone: "1-800-262-7480",
    url: "https://togetherwesaveky.com/cooperatives/jackson-energy",
    link: "Open its rebates on the shared site",
    rules: [["Can’t find it on the co-op’s own site?", "The rebates are in its rates filed with the state, in effect since September 1, 2026."]],
  }),
  coop({
    id: "licking-valley",
    geo: false,
    name: "Licking Valley RECC",
    phone: "606-743-3179",
    url: "https://lvrecc.com/heat-pump-retrofit-program/",
    applies: "you",
    form: ["https://lvrecc.com/heat-pump-retrofit-program/", "Apply online"],
    electric: "Don’t throw out the old furnace. The co-op has to inspect it along with the new system.",
    upgrade: `Call first. The co-op’s own page covers only homes replacing electric resistance heat. The rebate for replacing a heat pump is on ${SHARED_SITE}.`,
    gas: "Its application lists “Gas Furnace” as a choice, but the rules on the same page allow only electric resistance heat.",
    steps: ["Apply within 60 days of the finished installation, with the invoice or receipt and the AHRI certificate.", "Take photos of the indoor and outdoor units. The form asks for them."],
    rules: [
      ["Your home, for replacing electric heat:", "it has to be stick-built, or a manufactured home on a permanent foundation."],
      ["Mini-split:", "it has to be ENERGY STAR certified."],
      ["The 60 days:", "it’s the rule for replacing electric heat. Ask if it’s the same for replacing a heat pump."],
    ],
  }),
  coop({
    id: "nolin",
    geo: false,
    name: "Nolin RECC",
    phone: "1-888-637-4247",
    url: "https://togetherwesaveky.com/cooperatives/nolin-recc",
    link: "Open its rebates on the shared site",
  }),
  coop({
    id: "owen",
    name: "Owen Electric",
    phone: "1-800-372-7612",
    url: "https://owenelectric.com/energy-efficiency-rebates",
    applies: "you",
    form: ["https://owenelectric.com/sites/default/files/2026-11/heat-pump-rebate-form-v5.pdf", "Open the application (PDF)"],
    gas: "Its own page is less strict. It says the upgrade rebate is for replacing your “current heating system or existing heat pump.”",
    steps: [
      "Send in the whole form within 60 days of installation.",
      "Add the AHRI certificate, and photos of the labels on the indoor and outdoor units that show the model and serial numbers.",
    ],
    rules: [["Mini-split:", "it has to be ENERGY STAR certified."]],
  }),
  coop({
    id: "salt-river",
    name: "Salt River Electric",
    phone: "502-348-3931",
    url: "https://www.srelectric.com/heat-pump-retrofit/",
    applies: "you",
    form: ["https://www.srelectric.com/wp-content/uploads/2026/04/Heat-Pump-Form.pdf", "Open the application (PDF)"],
    steps: [
      DEADLINE,
      "Take the form and the AHRI certificate to any Salt River Electric office, or mail them.",
      "The co-op mails a check, usually in about 4 to 6 weeks.",
    ],
  }),
  coop({
    id: "shelby",
    name: "Shelby Energy",
    phone: "1-800-292-6585",
    url: "https://shelbyenergy.com/index.php/programs-rebates",
    electric: "Call before anyone takes out the old heat. The co-op has to see that it’s electric resistance heat.",
    steps: [DEADLINE, "Give the co-op the AHRI certificate once the new system is in."],
  }),
  coop({
    id: "south-kentucky",
    name: "South Kentucky RECC",
    phone: "1-800-264-5112",
    url: "https://togetherwesaveky.com/cooperatives/south-kentucky-recc",
    link: "Open its rebates on the shared site",
  }),
  coop({
    id: "taylor-county",
    geo: false,
    name: "Taylor County RECC",
    status: "call",
    phone: "844-970-2739",
    url: "https://tcrecc.com/energy-savings",
    electric: `Ask which amount you’d get. The co-op’s own page says up to $750. ${SHARED_SITE.charAt(0).toUpperCase()}${SHARED_SITE.slice(1)} says up to $1,000.`,
    upgrade: `Call first. The rebate for replacing a heat pump is on ${SHARED_SITE}. The co-op’s own page doesn’t mention it.`,
    rules: [["Rating on its own page:", "at least 14 SEER and 8.0 HSPF, for replacing electric resistance heat."]],
  }),
];

/* ------------------------------- Kentucky ------------------------------- */

const KP_TIERS: readonly Row[] = [
  ["Ducted, 16.2 SEER2 and 7.8 HSPF2 or higher", "$500"],
  ["Ducted, 15.2 SEER2 and 7.8 HSPF2 or higher", "$400"],
  ["Mini-split, more than one zone, 16.2 SEER2 and 7.8 HSPF2", "$400"],
  ["Mini-split, one zone, 16.2 SEER2 and 7.8 HSPF2", "$200"],
];

const KP_YES = {
  big: "$400 or $500",
  what: "for a ducted heat pump. A mini-split gets $200 or $400.",
  picked: "for the kind you picked.",
  tiers: KP_TIERS,
  watch: "Ask before you hire anyone. The program’s question sheet says you can use your own licensed contractor, but its rates filed with the state say it has to be one on Kentucky Power’s list.",
} as const;

const TVA_YES = {
  big: "$500 or $800",
  what: "for a ducted heat pump. A mini-split gets $800.",
  picked: "for the kind you picked.",
  note: "A geothermal system gets $1,500.",
  tiers: [
    ["Ducted, 17 SEER2 or higher", "$800"],
    ["Ducted, 15 to 16.99 SEER2", "$500"],
    ["Mini-split, 17 SEER2 or higher", "$800"],
  ],
  watch: "The installer has to be in TVA’s Quality Contractor Network. One who isn’t can still join within 90 days of finishing your job.",
} as const;

const NOT_OPEN = "There’s nothing to apply for yet, and no opening date. The state says anyone offering these rebates now is misinformed.";
const STATE_NEXT = [
  "Check energyrebates.ky.gov now and then. The state is waiting for full federal approval.",
  "Need heat now? Use your electric company’s rebate. Work finished before the state program opens won’t count.",
] as const;

export const kentucky: StateSheet = {
  code: "KY",
  lead: "Pick your electric company and your rebate sheet fills in. Anything left in yellow is what to find out before you come back.",
  start: [
    ["Open now", "LG&E and KU, the East Kentucky Power co-ops, TVA’s power companies, Kentucky Power, Duke and Henderson"],
    ["Call for the amount", "Paducah Power"],
    ["Not open yet", "HEAR and HOMES, the state’s federal rebates"],
    ["Ended", "Federal tax credits"],
  ],
  groups: [
    {
      h: "Who sends your electric bill?",
      items: [
        {
          id: "lge-ku",
          name: "LG&E and KU",
          status: "open",
          amount: "$400",
          sub: "Louisville Gas and Electric, and Kentucky Utilities",
          any: {
            big: "$400",
            what: "for a ducted heat pump or a mini-split.",
            watch: "Check the ratings before you buy. Both kinds need at least 15.2 SEER2 and 7.8 HSPF2. A mini-split also needs 11.7 EER2. A ducted one has to be a split system, with an indoor unit and an outdoor unit.",
          },
          applies: "you",
          form: ["https://lge-ku.com/residential-rebates", "Open the rebate page to apply"],
          next: [
            "Before you buy, email EECustomerSupport@lge-ku.com. Ask if it matters what heats your home now, and how long you have to apply.",
            "After it’s installed, take photos of the paid invoice, the equipment and its model number. Add the AHRI certificate if you have it.",
            "Apply through My Account or as a guest. For a guest, the page asks for your account number and ZIP code.",
            "The rebate usually takes four to eight weeks.",
          ],
          phone: "502-589-1444",
          url: "https://lge-ku.com/residential-rebates",
          link: "Open the rebate page to apply",
          rules: [
            ["KU customers:", "the phone number is 800-981-0600."],
            ["Dates:", "it has to be bought and installed on or after January 1, 2025."],
            ["Your service:", "you need electric service from LG&E or KU for a heat pump rebate, on a home rate: RS, RTOD-D, RTOD-E, RGS or VFD."],
            ["Where you buy it:", "anywhere, as long as you have the receipt or invoice."],
            ["Lower income?", "WeCare does free upgrades, which can include insulation and duct sealing. The limit is 200% of the federal poverty level, or you can get in by already getting help such as LIHEAP, Medicaid or SNAP. You need a month of service first, and a home can’t have had WeCare in the last three years. Renters need the owner’s consent."],
          ],
          also: [
            ["Heat pump water heater, 2.2 UEF or higher", "$300"],
            ["Central air conditioner, split system, 15.2 SEER2 or higher", "$300"],
            ["Gas furnace, 95% AFUE or higher, through December 31, 2028", "$250"],
            ["Enrolling a smart thermostat or smart water heater", "Up to $50 each"],
            ["Each time they adjust it", "Up to $10"],
          ],
          alsoNote: ["The furnace rebate needs gas service. The amounts for enrolling come from their rates filed with the state."],
        },
        {
          id: "ekpc",
          name: "An East Kentucky Power co-op",
          status: "open",
          amount: "$500 to $1,000",
          sub: "16 co-ops, such as Owen, Nolin, Salt River and South Kentucky",
          pick: "Which co-op is yours?",
          opt: "Choose your co-op",
          any: {
            big: "$500 to $1,000",
            what: "for a ducted heat pump. What it replaces decides the amount. Choose your co-op to see how to apply.",
            note: "A mini-split gets $500 for each indoor unit, up to three, if it replaces an electric furnace or baseboard heat.",
          },
          next: ["Co-op not here? It may buy its power from TVA. Look for it on that sheet, or call the number on your bill."],
          items: coops,
          shared: {
            t: "Shared rules and other rebates",
            rows: [
              ["Insulation and air sealing (Button-Up)", "Up to $1,875"],
              ["Duct sealing", "$500"],
              ["Enrolling a smart thermostat", "$100, plus $10 for signing up"],
              ["Enrolling a central air conditioner", "Up to $20"],
              ["Each year after, for either one", "Up to $20"],
              ["Building a new home to Touchstone standards", "Up to $750"],
              ["CARES, for limited incomes", "Up to $3,000"],
            ],
            list: [
              ["For the $750, the $1,000 or a mini-split:", "it has to replace an electric furnace, baseboards, ceiling cable heat or electric thermal storage that’s your main heat. Your home and the old heat both have to be at least two years old. New manufactured homes count too. A home can get two ducted rebates of this kind, ever."],
              ["If it replaces a heat pump:", "the $500 and $1,000 rebates are for a ducted system that’s your main heat. You can get two a year, and six in all for a home. East Kentucky Power’s filed rates cover new homes too, and landlords whose tenants are members."],
              ["ENERGY STAR rating:", "at least 15.2 SEER2 and 7.8 HSPF2 if it’s in two parts, or 15.2 and 7.2 if it’s one package."],
              ["Federal minimum rating:", "14.3 SEER2 and 7.5 HSPF2 in two parts, or 13.4 and 6.7 in one package."],
              ["Mini-split rating:", "East Kentucky Power lists 14.3 SEER2 and 7.5 HSPF2, but several co-ops want ENERGY STAR. A certified one is the safer buy."],
              ["Geothermal:", "East Kentucky Power’s filed rates list $1,000 if it replaces a heat pump. If it replaces electric heat, ask which amount you’d get."],
              ["One rebate for each heat pump:", "you can’t get both kinds for the same one."],
              ["Who sends it in:", "for the rebates on replacing a heat pump, the filed rates say a member applies. The co-op’s energy advisor can also send it in for you."],
              ["End date:", "the heat pump rebates don’t have one, but amounts can change. Ask if yours is the same for 2027."],
              ["Water heaters:", "it has to be ENERGY STAR certified, and the AHRI certificate goes in with the application. The co-ops’ shared website says all of its rebates are for homes that heat with electricity. New manufactured homes don’t count. You can get two a year, and four in all. This rebate ends once federal rules require heat pump water heaters."],
              ["Button-Up:", "your home has to be at least two years old and heat with electricity. Call before the work starts, because the co-op has to check the home before and after."],
              ["Duct sealing:", "it’s for ducts in spaces that aren’t heated. Blue Grass, Inter-County and Taylor County list it on their own pages. Ask if your co-op offers it."],
              ["Smart thermostat:", "at Owen, Inter-County and Cumberland Valley, the $100 is only for one bought since March 2019. Owen and Cumberland Valley enroll up to two."],
              ["New homes:", "call before building starts, and ask if your co-op pays the Touchstone rebate."],
              ["CARES:", "you apply through your community action agency, and the money goes to the agency. It can go toward a heat pump if you have electric heat. Some homes that heat another way can get up to $1,250 for other work."],
            ],
          },
        },
        {
          id: "tva",
          name: "A power company that sells TVA power",
          status: "open",
          amount: "$500 or $800",
          sub: "Bowling Green, Hopkinsville, Murray, Pennyrile, Warren RECC and 10 others",
          ask: HEAT,
          tl: "Which one fits?",
          tf: "The SEER2 rating is on your contractor’s quote.",
          any: { ...TVA_YES, note: "A geothermal system gets $1,500. If you heat with gas, propane or oil, ask first. You probably can’t get these." },
          v: {
            e: TVA_YES,
            h: TVA_YES,
            g: {
              big: "Probably no rebate",
              what: "TVA’s rules from October 2023 say a new all-electric heat pump has to replace all-electric equipment. Hopkinsville Electric’s own page says it has to replace electric heat too.",
              note: "TVA’s own rebate page doesn’t mention the rule. The copy online was posted by a power company in Alabama. It makes an exception if you’re replacing a dual-fuel heat pump with another one. Hopkinsville also allows a heat pump in a newly finished area, such as an addition, and TVA allows that for geothermal. If one of those fits, it’s $500 or $800 for a ducted heat pump, $800 for a mini-split or $1,500 for geothermal.",
              own: {
                h: "Do this first",
                next: [
                  "Call your power company or TVA at (855) 237-2673 before you sign. Ask if the 2023 rule still applies to your home.",
                  "Get the answer in writing.",
                ],
              },
            },
          },
          applies: "contractor",
          appliesNote: "TVA then emails you a code to claim the money.",
          contractors: ["https://energyright.com/residential/quality-contractor-network/", "Find a TVA Quality Contractor Network member"],
          next: [
            "Pick a contractor in the network.",
            "Ask for a Manual J load calculation, so the system is the right size.",
            "Watch your email for the code, and use it to claim the rebate.",
          ],
          phone: "(855) 237-2673",
          url: "https://energyright.com/residential/rebates/",
          link: "Open TVA’s rebates",
          rules: [
            ["City utilities:", "Benton, Bowling Green, Franklin, Fulton, Glasgow, Hickman, Hopkinsville, Mayfield, Murray and Russellville."],
            ["Co-ops:", "Gibson Electric, Pennyrile Electric, Tri-County Electric, Warren RECC and West Kentucky RECC."],
            ["Your home:", "it has to be an existing home. New construction doesn’t count."],
            ["Adding a heat pump to a furnace:", "the 2023 rules allow a dual-fuel heat pump only if it replaces a dual-fuel or all-electric heat pump."],
            ["Geothermal:", "it has to keep the same main heating fuel, or serve a newly finished area. Hopkinsville Electric’s page says $3,000, but TVA’s own page says $1,500. Hopkinsville customers should ask before counting on more."],
            ["More than one upgrade:", "you can get a rebate for each. A 17 SEER2 heat pump, duct sealing and attic insulation would add up to $1,400."],
            ["Three or more units in the building:", "the duct sealing, air sealing and insulation rebates may not apply, so ask first."],
            ["Loans:", "some of these companies lend $2,500 to $20,000 with nothing down. See the loans question below."],
            ["Lower income?", "Home Uplift gives an average of $10,000 in free upgrades, where the power company offers it. Call 1-888-986-7262."],
          ],
          also: [
            ["Heat pump water heater, with a coupon", "$900 off"],
            ["Duct sealing", "$300"],
            ["Air sealing", "$300"],
            ["Attic insulation", "$300"],
            ["Wall insulation", "$300"],
            ["Central air conditioner", "$200 or $400"],
            ["Heating and cooling tune-up", "$50"],
            ["Enrolling a smart thermostat you own", "$65"],
            ["Enrolling one bought from TVA’s online store", "Up to $100"],
            ["After that, each year", "$65, or $20 for summer only"],
          ],
          alsoNote: [
            "Get the water heater coupon before you buy. It’s for an ENERGY STAR model from a store that takes part, up to two for an address, installed within 60 days. Coupons can run out.",
            "The 2023 rules say an electric water heater has to replace an electric one. If yours runs on gas, ask first.",
            "For a central air conditioner, 17 SEER2 gets the higher amount. Hopkinsville Electric’s page says $250 for the lower one, and TVA’s page says $200.",
            "Ask if your power company takes part in the thermostat program.",
          ],
        },
        {
          id: "kentucky-power",
          name: "Kentucky Power",
          status: "open",
          endsOn: "2028-02-27",
          amount: "$200 to $500",
          sub: "For homes that already heat with electricity",
          ask: HEAT,
          tl: "Which one fits?",
          tf: "All of them need at least 7.8 HSPF2, and a mini-split needs 16.2 SEER2. The ratings are on your contractor’s quote.",
          any: { ...KP_YES, note: "It’s only for homes that already heat with electricity." },
          v: {
            e: KP_YES,
            h: KP_YES,
            g: {
              big: "Not for this home",
              what: "The rebates are for homes that already heat with electricity. Switching from another fuel isn’t allowed.",
              note: "The $200 to $500 in the list is for homes with electric heat.",
              own: {
                h: "Do this instead",
                next: [
                  "Have some electric heat too? Call 844-657-1230 and ask if your home counts.",
                  "Read about HEAR, the state rebate that isn’t open yet. It may let you keep your system and add a heat pump.",
                ],
              },
            },
          },
          applies: "either",
          form: ["https://homeenergyimprovement.kentuckypowergateway.com/", "Apply online"],
          contractors: ["https://www.kentuckypower.com/lib/docs/savings/home/TA_HEI_Directory.xlsx", "Download the contractor list (Excel)"],
          next: [
            "Call 844-657-1230 before you buy. Check the amount, the deadline, and that there’s money left.",
            "Renting? The application site says only homeowners can take part right now. Ask on the same call if that’s changed.",
            "Using your own contractor? Send in proof of their license with the invoice.",
            "Apply after the work is done.",
          ],
          phone: "844-657-1230",
          url: "https://www.kentuckypower.com/savings/home/energy-advantage/",
          link: "Open the EnergyAdvantage page",
          rules: [
            ["Equipment:", "it has to be new and ENERGY STAR certified."],
            ["End date:", "the program is a three-year trial that ends February 27, 2028, or sooner if the money runs out."],
            ["The amounts:", "they come from a guide with no date on it. Its web address says July 2025."],
            ["Home visit:", "the energy assessment is free, but you don’t need one for a rebate."],
            ["Lower income?", "Targeted Energy Efficiency pays for upgrades in homes with electric heat that use about 700 kWh a month. Heat pumps are on its list. Your income can’t be above the federal poverty guidelines. Ask your community action agency."],
          ],
          also: [
            ["Heat pump water heater, ENERGY STAR certified", "$500"],
            ["Attic or floor insulation", "$0.20 a square foot"],
            ["Duct sealing and air sealing", "No cost"],
            ["Central air conditioner", "$200 or $250"],
            ["Ductless air conditioner", "$100 or $200"],
            ["Smart thermostat", "$50"],
            ["ENERGY STAR room air conditioner", "$20"],
          ],
          alsoNote: [
            "Attic insulation has to add at least R-20 and bring the attic up to R-38.",
            "The guide lists duct and air sealing at no cost for homes with electric heat. Sealing the whole house is for homes at least 15 years old. Another Kentucky Power sheet describes sealing as work you pay for and get a rebate on, so ask before you agree to it.",
          ],
        },
        {
          id: "duke",
          name: "Duke Energy Kentucky",
          status: "open",
          amount: "$300 to $800",
          sub: "Northern Kentucky",
          ask: {
            q: "What will the heat pump replace?",
            o: [
              ["w", "A system that still heats and cools"],
              ["f", "A system that has failed"],
              ["r", "Electric furnace, baseboard or radiant heat"],
            ],
            hint: "works",
          },
          tl: "Which one fits?",
          tf: "The SEER2 rating is on your contractor’s quote. A ducted heat pump also needs at least 7.5 HSPF2.",
          any: {
            big: "$300 to $800",
            what: "for a heat pump. Duke pays more if you replace a system that still works, or electric resistance heat.",
          },
          v: {
            w: {
              big: "$600 to $800",
              what: "for a ducted heat pump, depending on its rating.",
              picked: "for the kind you picked, if your old system still works.",
              tiers: [
                ["Ducted, 17 SEER2 and 7.5 HSPF2 or higher", "$800"],
                ["Ducted, 16 SEER2 and 7.5 HSPF2", "$700"],
                ["Ducted, 15.2 SEER2 and 7.5 HSPF2", "$600"],
                ["Mini-split, 18 SEER2 and 9.0 HSPF2, for at least 1,000 square feet", "$800"],
                ["Geothermal, 19 EER2 or higher", "$800"],
              ],
              watch: "Replace it before it breaks down. Each of these amounts drops by $300 once the old system has failed.",
            },
            f: {
              big: "$300 to $500",
              what: "for a ducted heat pump, depending on its rating.",
              picked: "for the kind you picked, if your old system has failed.",
              note: "The $800 in the list is for replacing a system that still works, or electric resistance heat.",
              tiers: [
                ["Ducted, 17 SEER2 and 7.5 HSPF2 or higher", "$500"],
                ["Ducted, 16 SEER2 and 7.5 HSPF2", "$400"],
                ["Ducted, 15.2 SEER2 and 7.5 HSPF2", "$300"],
                ["Mini-split, 18 SEER2 and 9.0 HSPF2, for at least 1,000 square feet", "$500"],
                ["Geothermal, 19 EER2 or higher", "$500"],
              ],
              watch: "Your contractor has to be one of Duke’s, even if you’re in a hurry to get the heat back on.",
            },
            r: {
              big: "$800",
              what: "for a ducted heat pump or a mini-split, whether the old heat still works or not. It needs at least 15.2 SEER2 and 7.5 HSPF2.",
              note: "Geothermal gets $800 if the old system still works, or $500 if it has failed.",
              watch: "Your contractor has to be one of Duke’s. No one else’s work counts.",
            },
          },
          applies: "contractor",
          contractors: ["https://finditduke.duke-energy.com/", "Find one of Duke’s contractors"],
          next: [
            "Heating with gas, propane or oil? Duke’s rules don’t say if replacing it counts. Call 866-785-6209 before you sign.",
            "Pick a contractor from Find it Duke, or ask yours if they take part.",
            "Ask them to send in the application right away. Duke has to have it approved within 60 days of the work.",
            "The money usually takes 4 to 6 weeks. It comes as a card in the mail or a digital Mastercard.",
          ],
          phone: "866-785-6209",
          url: "https://www.duke-energy.com/home/products/smart-saver/hvac-install",
          link: "Open the amounts (choose Kentucky)",
          rules: [
            ["Location:", "Duke has the same program in other states, with other amounts. Set your location to Kentucky before you go by a number on its site."],
            ["“Still works” means:", "it both heats and cools. A failed compressor, a cracked heat exchanger or a large refrigerant leak counts as failed."],
            ["Duct sealing:", "Duke’s own duct sealing is required with a new ducted heat pump, geothermal system or central air conditioner. Duke’s list doesn’t mark it for mini-splits. Ask your contractor what it adds to the price."],
            ["Mini-split rating:", "at least 18 SEER2 and 9.0 HSPF2, unless it replaces electric resistance heat."],
            ["Backup heat:", "it can be natural gas or any other fuel."],
            ["AHRI:", "the new equipment has to be listed there. Your contractor can show you the certificate."],
            ["Fan motor:", "the new system needs an ECM motor, which is a variable-speed fan motor. Ask your contractor."],
            ["Mobile homes:", "yours has to be on a permanent foundation."],
            ["An older, lower limit:", "Duke’s rates filed with the state, from May 2020, cap heating and cooling rebates at $525. They also say Duke sets the amounts and posts them on its website, where they’re higher. Get yours in writing."],
            ["Lower income?", "Duke has free help for homes up to 200% of the federal poverty level. It can include repairing or replacing a furnace."],
          ],
          also: [
            ["Heat pump water heater, 3.3 UEF or higher", "$350"],
            ["Central air conditioner, if the old one still works", "$300"],
            ["Smart thermostat, bought with the new system", "$65"],
          ],
          alsoNote: [
            "The water heater has to be ENERGY STAR certified, and installed and working before anyone applies. If one of Duke’s contractors puts it in, they have to send in the application within 60 days. If you buy it from a participating store, you can apply online yourself at smartsaverincentives.com. Ask Duke which stores take part and how long you have.",
            "Duke’s rebate page also lists insulation, air sealing and pool pumps. Its 2020 filed rates allow up to $175 for work on ducts, so ask if the required sealing gets a rebate.",
          ],
        },
        {
          id: "henderson",
          name: "Henderson Municipal Power & Light",
          status: "open",
          amount: "$150 to $350",
          sub: "The city utility, HMP&L",
          tl: "Which one fits?",
          tf: "The SEER2 rating is on your contractor’s quote. A mini-split also needs 8.6 HSPF.",
          any: {
            big: "$150 to $350",
            what: "for a ducted heat pump that replaces your old equipment. A mini-split gets $200 to $350.",
            picked: "for the kind you picked, if it replaces your old equipment.",
            tiers: [
              ["Ducted, 17 SEER2", "$350"],
              ["Ducted, 16 SEER2", "$250"],
              ["Ducted, 15 SEER2", "$150"],
              ["Mini-split, above 20 SEER2 and 8.6 HSPF", "$350"],
              ["Mini-split, 20 SEER2 and 8.6 HSPF", "$300"],
              ["Mini-split, 19 SEER2 and 8.6 HSPF", "$250"],
              ["Mini-split, 18 SEER2 and 8.6 HSPF", "$200"],
            ],
            watch: "Send in the energy audit form first, and wait to hear that you’re eligible before anything is installed.",
          },
          applies: "you",
          form: ["https://www.hmpl.com/uploads/1/3/6/2/136286291/heating_and_cooling_rebate_application.pdf", "Open the application (PDF)"],
          next: [
            "Fill in the energy audit form, on HMP&L’s rebate page. You can do it yourself. Allow 7 to 14 business days for an answer.",
            "Heating with gas, propane or oil? The heat pump form lists only electric resistance heat or a heat pump as the old system. Email conservation@hmpl.net and ask.",
            "Apply within 30 days of installation. The web page says 90 days, but the form says 30.",
            "Send the itemized invoice from a licensed contractor, the AHRI certificate and photos of the old system.",
          ],
          url: "https://www.hmpl.com/hvac-system-rebate-program.html",
          link: "Open the rebate page",
          rules: [
            ["Your home:", "it has to be an existing home. New construction doesn’t count."],
            ["Limit:", "one project a year, from June 1 to May 31. The money is limited, and it’s first come, first served."],
            ["Final receipt:", "send it within 6 months of approval, or the money may go to someone else."],
            ["The amounts:", "the rebate sheet has no date, so check them by email before you buy."],
            ["Lower income?", "HMP&L and Audubon Area Community Services do weatherization for homes up to 200% of the federal poverty level. It can include repairing or replacing heating equipment. Call 270-775-6145."],
          ],
          also: [
            ["Central air conditioner", "$200 to $500"],
            ["Smart thermostat, bought with the new system", "$50"],
          ],
          alsoNote: [
            "HMP&L also helps pay for attic insulation, but not the labor, in homes that use at least 2 kWh a square foot a month, which is twice what it calls typical use. It has to be R-38 or higher, and the audit form comes first.",
          ],
        },
        {
          id: "paducah",
          name: "Paducah Power System",
          status: "call",
          amount: "Call for the amount",
          any: {
            big: "Call for the amount",
            what: "Paducah Power pays cash for a ducted heat pump, a heat pump paired with a natural gas furnace, or geothermal, in an existing home.",
            watch: "Don’t go by TVA’s amounts. Paducah Power isn’t on TVA’s list of power companies.",
          },
          applies: "ask",
          form: "none",
          next: [
            "Call 270-575-4032 before you buy. Ask how much it is and how to apply.",
            "Ask if it matters what heats your home now, and if a mini-split counts.",
          ],
          phone: "270-575-4032",
          url: "https://paducahpower.com/pps-tips/ways-to-save/",
          link: "Open its savings page",
          also: [
            ["Electric water heater, replacing a gas one", "$100"],
            ["Electric water heater, replacing an electric one", "$50"],
            ["Toward an energy audit", "$250"],
          ],
          alsoNote: ["The water heater has to be a standard kind with two heating elements, so ask if a heat pump one counts. A basic home check-up is free."],
        },
        {
          id: "jackson-purchase",
          name: "Jackson Purchase Energy",
          status: "closed",
          amount: "Ended in 2019",
          any: {
            big: "The rebate has ended",
            what: "Jackson Purchase’s rates filed with the state say its heat pump rebate ended June 30, 2019.",
          },
          next: ["Call the number on your bill and ask if there’s anything new."],
          hop: ["wap", "Lower income? See the state’s free weatherization"],
        },
        {
          id: "other",
          name: "A smaller company",
          status: "find",
          amount: "",
          sub: "Kenergy, Meade County, Owensboro, Frankfort, Princeton and others",
          any: {
            big: "Call and ask",
            what: "if your bill comes from Kenergy, Meade County RECC, or the city utility in Owensboro, Frankfort, Princeton or another city that isn’t on this page. Each sets its own rebates.",
          },
          next: [
            "Call the number on your electric bill before you sign a contract.",
            "Ask for the rebate form, and get the amount in writing.",
          ],
          rt: "What to ask",
          rules: [
            "Is there a heat pump rebate, how much is it, and is there money left?",
            "Does it matter how I heat my home now?",
            "Do I need approval before the work starts, and do I have to use a certain contractor?",
            "What’s the deadline to apply?",
          ],
        },
        {
          id: "find",
          name: "Not sure, or not listed",
          status: "find",
          amount: "",
          any: {
            big: "Check your electric bill",
            what: "The company that sends it is the one that pays the rebate.",
          },
          next: [
            "Find a recent electric bill, or ask your landlord if you rent.",
            "See your company here? Tap its name. Co-ops are in two places: the East Kentucky Power menu, and the list on the TVA sheet.",
            "Not here? Call the number on the bill and ask if it pays for heat pumps.",
          ],
          hop: ["other", "See what to ask when you call"],
        },
      ],
    },
    {
      h: "From the state",
      items: [
        {
          id: "wap",
          name: "Free weatherization",
          status: "open",
          amount: "Free work",
          sub: "For lower incomes",
          any: {
            big: "Free work",
            what: "to make your home use less energy, such as insulation, air sealing and duct repairs. It can include new heating equipment if you need it.",
            watch: "Ask your agency if the new heating equipment could be a heat pump. The state’s page doesn’t say.",
          },
          applies: "you",
          form: "none",
          next: [
            "Check the income limit. It’s 200% of the federal poverty level: $31,920 for one person or $66,000 for four in 2026.",
            "Call 211, or text your ZIP code to 898211, to find the agency for your county.",
          ],
          phone: "211",
          url: "https://www.kyhousing.org/programs/administering-weatherization",
          link: "Read about weatherization",
          rules: [["Who does the work:", "community action agencies and other nonprofits, for the Kentucky Housing Corporation."]],
        },
        {
          id: "hear",
          name: "HEAR, the state heat pump rebate",
          status: "soon",
          amount: "Up to $8,000",
          sub: "No opening date",
          ask: INCOME_HEAR,
          any: {
            big: "Up to $8,000",
            what: "for a heat pump, if Kentucky opens the program and keeps the federal limit. It’s for incomes up to 150% of the area median.",
            watch: NOT_OPEN,
          },
          v: {
            a: {
              big: "Up to $8,000",
              what: "for a heat pump, up to the full cost, if Kentucky opens the program and keeps the federal limit.",
              watch: NOT_OPEN,
            },
            b: {
              big: "Up to $8,000",
              what: "for a heat pump, up to half the cost, if Kentucky opens the program and keeps the federal limit.",
              watch: NOT_OPEN,
            },
            c: {
              big: "Not at this income",
              what: "HEAR is for households with incomes up to 150% of the area median. HOMES, the other state rebate, is for any income.",
              own: {
                h: "Do this instead",
                next: ["Use your electric company’s rebate, if it has one. Pick your company from the list."],
              },
            },
          },
          next: STATE_NEXT,
          hop: ["homes", "See HOMES, the other state rebate"],
          url: "https://energyrebates.ky.gov/",
          link: "Open the state’s rebate site",
          rt: "What the rules say so far",
          rules: [
            ["These are federal limits:", "Kentucky hasn’t set its own amounts yet, and it has asked to raise the limits."],
            ["Heating with gas, propane or oil:", "federal rules since May 29, 2026 don’t let HEAR pay to replace that heat. They do let you keep it and add a heat pump. Kentucky’s draft plan from December 2024 allows that too, but it isn’t final."],
            ["Insulation comes first:", "federal rules ask for insulation and air sealing before a heat pump, unless your home already has enough."],
            ["Most a home can get:", "$14,000 for all HEAR upgrades together."],
            ["Contractor:", "it has to be one the program has approved."],
            ["Homes that count:", "renters can apply if the owner agrees. Manufactured and mobile homes count, and the state plans to include new homes."],
            ["The money:", "Kentucky has $134 million for HEAR and HOMES together. It’s available through September 30, 2031."],
            ["Its other name:", "the federal government now calls it High-Efficiency Electric Home Rebates, or HEEHR."],
          ],
          also: [
            ["Heat pump water heater", "Up to $1,750"],
            ["Electrical panel", "Up to $4,000"],
            ["Wiring", "Up to $2,500"],
            ["Insulation, air sealing and ventilation", "Up to $1,600"],
          ],
        },
        {
          id: "homes",
          name: "HOMES, the whole-home rebate",
          status: "soon",
          amount: "Up to $8,000",
          sub: "No opening date",
          ask: {
            q: "How does your income compare with the area median?",
            o: [
              ["a", "Below 80%"],
              ["b", "80% or more"],
            ],
            hint: "income",
          },
          any: {
            big: "Up to $8,000",
            what: "for work that cuts your home’s energy use by at least 20%, if Kentucky opens the program and keeps the federal limits. Lower incomes and bigger savings get more.",
            watch: NOT_OPEN,
          },
          v: {
            a: {
              big: "$4,000 or $8,000",
              what: "at most, up to 80% of the cost, if Kentucky opens the program and keeps the federal limits. The savings decide which one.",
              tt: "The most you could get:",
              info: true,
              tiers: [
                ["Saves 35% or more", "Up to $8,000"],
                ["Saves 20% to under 35%", "Up to $4,000"],
              ],
              watch: NOT_OPEN,
            },
            b: {
              big: "$2,000 or $4,000",
              what: "at most, up to half the cost, if Kentucky opens the program and keeps the federal limits. The savings decide which one.",
              note: "The $8,000 in the list is for incomes below 80% of the area median.",
              tt: "The most you could get:",
              info: true,
              tiers: [
                ["Saves 35% or more", "Up to $4,000"],
                ["Saves 20% to under 35%", "Up to $2,000"],
              ],
              watch: NOT_OPEN,
            },
          },
          next: STATE_NEXT,
          hop: ["hear", "See HEAR, the heat pump rebate"],
          url: "https://energyrebates.ky.gov/",
          link: "Open the state’s rebate site",
          rt: "What the state has said so far",
          rules: [
            ["Keeping a furnace as backup:", "a dual-fuel heat pump counts if the whole project saves enough energy."],
            ["How savings are measured:", "Kentucky plans to use an estimate of how much energy the work will save."],
            ["Using both:", "HEAR and HOMES can’t both pay for the same upgrade."],
            ["Its other name:", "Kentucky calls it Home Efficiency Rebates, or HER."],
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
    works: [
      ["Still works:", "it heats and cools, even if it’s old or costs a lot to run."],
      ["Failed:", "it no longer heats or cools. Ask your contractor which one Duke would count it as."],
      ["Electric resistance heat:", "an electric furnace, baseboards or radiant heat, whether it works or not."],
    ],
    income: [
      "The limit depends on your county and how many people live in your home.",
      "The federal housing department, HUD, has a tool at huduser.gov that shows the limits by county.",
    ],
  },
  ready: [
    "Your company’s name, from your electric bill",
    "What heats your home now, how old it is, and whether it still works",
    "Your contractor’s quote, with the model, the size in tons, and the SEER2 and HSPF2 ratings",
    "Whether you’ll keep gas, propane or oil as backup heat",
    "To apply, you’ll usually need the paid invoice, the AHRI certificate and photos of the equipment",
  ],
};

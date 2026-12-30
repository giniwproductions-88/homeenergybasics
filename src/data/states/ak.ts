// Alaska's rebate sheet. The fields are explained in types.ts.
//
// Every amount comes from a page or form saved on December 29, 2026: Alaska Heat
// Smart for ACES, the Fairbanks North Star Borough for its change-out program,
// AHFC for the state programs, and each electric company's own site. Each rule is
// worded from its quote in _sources/AK/facts.json.
// Every amount has to be proven: node scripts/source-proof.mjs check AK
//
// The questions people ask, the costs, the design temperatures and AHFC's loans
// are in src/app/heat-pumps/states/ak/page.tsx.

import type { Program, StateSheet } from "./types";

const AHS_PHONE = "907-209-5717";
const FNSB_PHONE = "907-459-1005";
const ACES_PAGE = "https://akheatsmart.org/aces/";
const ACES_FORM = "https://airtable.com/appqnRy3vQydpeAO7/pago2qH8YLKiSeeS5/form";
const FNSB_PAGE = "https://aq.fnsb.gov/changeout/";
const FNSB_FORM = "https://www.fnsb.gov/DocumentCenter/View/811/WoodPelletCoal-Appliance-Change-Out-Program-Application-PDF";
const HEA_FORM = "https://www.homerelectric.com/hea-heat-pump-rebate-application/";
const LOAN_PAGE = "https://akheatsmart.org/programs/heat-pump-loan-program/";
const POWER_PAGE = "https://www.spruceroot.org/power";
const WX_PROVIDERS = "https://www.ahfc.us/efficiency/weatherization/weatherization-service-providers";

const ACES_HEAT = "Your main heat has to be oil, propane, gas or wood today. Electric baseboards as the main heat don’t count, and neither does a home that already has a working heat pump in a main living space.";
const ACES_WAIT = "get the final approval before you buy anything or start work. A project that starts early gets nothing.";

const aces: Program = {
  id: "aces",
  name: "ACES",
  status: "open",
  amount: "$4,000, $6,000 or $8,500",
  sub: "Coastal towns from Metlakatla to Kodiak, by income",
  ask: {
    q: "What’s your household’s yearly income?",
    o: [
      ["low", "80% of the area median or less"],
      ["mid", "Above 80%, up to 150%"],
      ["high", "Above 150%"],
    ],
    hint: "income",
  },
  any: {
    big: "$4,000 to $8,500",
    what: "for a cold-climate heat pump. Your income decides the amount.",
    tt: "The three amounts:",
    tiers: [
      ["80% of the area median income or less", "$8,500"],
      ["Above 80%, up to 150%", "$6,000"],
      ["Any income", "$4,000"],
    ],
    info: true,
    watch: ACES_HEAT,
  },
  v: {
    low: {
      big: "$8,500",
      what: "for a cold-climate heat pump. ACES can pay it straight to the installer if your town has one of its contractors. You pay anything above that.",
      note: "You can also choose your own contractor. Then you pay the whole bill first and get the rebate after.",
      watch: ACES_HEAT,
    },
    mid: {
      big: "$6,000",
      what: "for a cold-climate heat pump. You choose the contractor, pay the bill, and get the rebate after.",
      note: "The $8,500 in the list is for incomes at 80% of the area median or less.",
      watch: ACES_HEAT,
    },
    high: {
      big: "$4,000",
      what: "for a cold-climate heat pump, at any income. You choose the contractor, pay the bill, and get the rebate after.",
      note: "The higher amounts in the list are for incomes up to 150% of the area median.",
      watch: ACES_HEAT,
    },
  },
  applies: "you",
  appliesNote: "If you rent, you’re the one who applies, and the owner signs a permission form.",
  form: [ACES_FORM, "Apply online"],
  contractors: ["https://akheatsmart.org/alaska-heat-smart-qualified-contractor-list/", "See Alaska Heat Smart’s contractor list"],
  phone: AHS_PHONE,
  url: ACES_PAGE,
  link: "Open the ACES page",
  next: [
    "Check that your town is on the list below, and find your income limit.",
    ["Apply first:", ACES_WAIT],
    "Send a photo of your ID, and your latest tax return or the form where you state your income yourself. Alaska Heat Smart then does a free home energy assessment.",
    "Once you’re approved, you have one year to finish the installation.",
    "Send in the paperwork yourself: paid invoices for the heat pump and the wiring, photos, the installer’s checklist and a W-9 form. The check takes about 60 days after that.",
  ],
  rules: [
    ["Your home:", "it has to be your main home. Owners can’t apply for a rental, but the tenant can."],
    ["Need more than a year?", "ask for an extension before the year is up. If you miss it, you can apply again."],
    ["The heat pump:", "it has to be a cold-climate model: at least 8.5 HSPF2 without ducts, or 8.1 with ducts, a COP of at least 1.75 at 5°F, at least 70% of its heating capacity left at 5°F, and heat output below 0°F. For an air-to-water or ground source system, email the specs to aces@akheatsmart.org first."],
    ["Models it names:", "Daikin Aurora or Atmosphera, Mitsubishi Hyper Heating M or P series, and Fujitsu LZAH or RLX series. Other cold-climate models can count too."],
    ["Also required:", "a surge protector, a drain pan heater, and registering the manufacturer’s parts warranty."],
    ["Who installs it:", "a contractor and an electrician. Installing or wiring it yourself isn’t allowed. The electrician may be a separate bill."],
    ["Using it with other money:", "ACES hasn’t settled this. It’s “hopeful” that programs can be combined, and says utility rebates may be available too. The Alaska Carbon Reduction Fund does add to the $8,500. For anything else, get a yes from both programs first."],
    ["Taxes:", "the rebate may count as taxable income, and you’ll get a 1099 form."],
    ["How long it runs:", "Alaska Heat Smart’s late 2026 newsletter says through the fall of 2029. There’s no application deadline now, but ACES says that could change."],
  ],
  drops: [
    {
      t: "Which towns are in",
      list: [
        ["Southern Southeast:", "Ketchikan, Metlakatla, Petersburg, Saxman and Wrangell."],
        ["Prince of Wales and Hyder:", "Coffman Cove, Craig, Edna Bay, Hollis, Hydaburg, Hyder, Kake, Kasaan, Klawock, Naukati, Point Baker, Port Protection, Thorne Bay and Whale Pass."],
        ["Northern Southeast:", "Angoon, Gustavus, Haines, Hoonah, Juneau, Klukwan, Pelican, Sitka, Skagway, Tenakee Springs and Yakutat."],
        ["Southcentral:", "Chenega, Cordova, Tatitlek, Valdez and Whittier."],
        ["Kenai Peninsula:", "Seward, and every community on Homer Electric’s grid."],
        ["Kodiak Island:", "Akhiok, Kodiak, Larsen Bay, Old Harbor, Ouzinkie and Port Lions."],
      ],
      notes: ["Anchorage, Mat-Su and Fairbanks aren’t on it. Being on the list doesn’t mean a yes: ACES also looks at your power rates and whether installers are nearby."],
    },
    {
      t: "Income limits for $8,500 (80% of the median)",
      rows: [
        ["Juneau", "$74,800 for one person, $106,800 for four"],
        ["Skagway", "$72,350 for one person, $103,350 for four"],
        ["Ketchikan, Saxman", "$71,350 for one person, $101,900 for four"],
        ["Sitka", "$69,350 for one person, $99,050 for four"],
        ["Kodiak Island", "$67,700 for one person, $96,700 for four"],
        ["Haines", "$64,900 for one person, $92,700 for four"],
        ["Valdez, Cordova, Chenega, Tatitlek, Whittier", "$64,200 for one person, $91,700 for four"],
        ["Yakutat", "$63,950 for one person, $91,350 for four"],
        ["Kenai Peninsula, Petersburg", "$61,700 for one person, $88,100 for four"],
        ["Prince of Wales, Hyder, Metlakatla, Kake, Wrangell, Hoonah, Angoon, Gustavus, Pelican, Klukwan, Tenakee Springs", "$59,300 for one person, $84,700 for four"],
      ],
      notes: ["From the income table on the ACES page, which also has other household sizes."],
    },
    {
      t: "Income limits for $6,000 (150% of the median)",
      rows: [
        ["Juneau", "$140,250 for one person, $200,250 for four"],
        ["Skagway", "$135,656 for one person, $193,781 for four"],
        ["Ketchikan, Saxman", "$133,781 for one person, $191,063 for four"],
        ["Sitka", "$130,031 for one person, $185,719 for four"],
        ["Kodiak Island", "$126,938 for one person, $181,313 for four"],
        ["Haines", "$121,688 for one person, $173,813 for four"],
        ["Valdez, Cordova, Chenega, Tatitlek, Whittier", "$120,375 for one person, $171,938 for four"],
        ["Yakutat", "$119,906 for one person, $171,281 for four"],
        ["Kenai Peninsula, Petersburg", "$115,688 for one person, $165,188 for four"],
        ["Prince of Wales, Hyder, Metlakatla, Kake, Wrangell, Hoonah, Angoon, Gustavus, Pelican, Klukwan, Tenakee Springs", "$111,188 for one person, $158,813 for four"],
      ],
      notes: ["Over these? The $4,000 rebate has no income limit."],
    },
  ],
  ready: [
    "Your latest tax return, and one for anyone in the home who files separately. There’s also a form to state your income yourself",
    "The front and back of your state ID or driver’s license",
    "Three years of fuel bills and electric bills. Ask your fuel company for copies",
    "If you rent, the owner’s name and contact details",
  ],
};

const acrf: Program = {
  id: "acrf",
  name: "Alaska Carbon Reduction Fund",
  status: "open",
  amount: "Part or all of the cost",
  sub: "Homeowners with lower incomes, Metlakatla to Kodiak",
  any: {
    big: "Part or all of the cost",
    what: "of a heat pump for a homeowner with a lower income. When it’s combined with the $8,500 from ACES, this fund has been adding $2,500 on average.",
    watch: "You have to own the home, and your income can’t be above 80% of the area median. If the money has run out, you go on a waiting list.",
  },
  applies: "you",
  form: ["https://akcarbonreduction.org/apply/", "Read the rules and apply"],
  phone: AHS_PHONE,
  url: "https://akheatsmart.org/programs/alaska-carbon-reduction-fund/",
  link: "Open the fund’s page",
  next: [
    `Call Alaska Heat Smart at ${AHS_PHONE}. It runs both programs, so ask if you should apply to ACES, this fund or both.`,
    "Send in the application, proof that you own the home, and your income papers.",
    "Alaska Heat Smart does a home energy assessment, then lines up the installer and electrician.",
  ],
  rules: [
    ["Your heat now:", "oil, propane, natural gas or wood. A home whose fuel system is broken can count too, if there’s no backup heat or you’re using plug-in space heaters. The fund’s own site only names fossil fuel, so ask first if you heat with wood."],
    ["Income:", "80% of the area median or less. Alaska Heat Smart says it uses the ACES limits, which are on the ACES sheet. The fund’s own site still shows lower limits from 2025, such as $72,100 for one person in Juneau. If you’re close, ask which one counts."],
    ["Savings and property:", "there’s a limit on what you own too, such as a second home. The page doesn’t say how much, so ask."],
    ["Electrical work:", "if your panel is full or needs an upgrade, the fund may not cover all of it."],
    ["Timing:", "it’s first come, first served, and takes about 6 to 12 weeks from application to installation."],
  ],
  hop: ["aces", "See the ACES income limits"],
  ready: [
    "ID for everyone in the home",
    "Your deed, title or home insurance statement",
    "A month of pay stubs, and papers for any other income",
    "Your latest bank statements",
    "Fuel records for the past three years",
    "A rough floor plan of your home",
  ],
};

const power: Program = {
  id: "power",
  name: "Spruce Root POWER",
  status: "call",
  amount: "Up to $12,000",
  sub: "Tribally owned homes on Prince of Wales Island",
  any: {
    big: "Up to $12,000",
    what: "to finance and install a heat pump, plus up to $2,000 for the electrical work it needs. Those amounts come from Alaska Heat Smart, not from Spruce Root’s own page.",
    watch: "You join a waiting list first, and that doesn’t promise you a heat pump. Ask if any of the $12,000 is a loan you’d have to pay back.",
  },
  applies: "you",
  appliesNote: "It starts with the interest list. The application comes later, after an energy assessment.",
  form: [POWER_PAGE, "Join the interest list"],
  phone: "907-268-4434",
  url: "https://akheatsmart.org/programs/spruce-root-power/",
  link: "Open Alaska Heat Smart’s page on POWER",
  next: [
    "Call or email power@iialaska.com. Ask if your home counts, how much you’d get and how long the wait is.",
    "Join the interest list.",
    "If you’re invited, you get a home energy assessment and then send in the application.",
  ],
  rules: [
    ["Who it’s for:", "Spruce Root says Tribally owned homes and buildings. Alaska Heat Smart says Tribal citizens living on the island, and the sign-up form asks for Tribal members with a home there. If you own your home yourself, ask."],
    ["Your heat now:", "Alaska Heat Smart describes it as switching from fossil fuel heat. If you heat with wood or electricity, ask first."],
    ["How long it runs:", "2026 to 2028."],
    ["Your deadline:", "one year from the invitation to finish the installation."],
  ],
};

const fnsb: Program = {
  id: "fairbanks",
  name: "Fairbanks change-out program",
  status: "open",
  amount: "Up to $7,500 or $17,500",
  sub: "Only for replacing wood, pellet or coal heat",
  ask: {
    q: "What would the heat pump replace?",
    o: [
      ["stove", "A wood, pellet or coal stove"],
      ["boiler", "A wood, pellet or coal hydronic heater"],
      ["oil", "Oil heat"],
      ["other", "Gas or electric heat"],
    ],
    hint: "heater",
  },
  any: {
    big: "Up to $7,500 or $17,500",
    what: "to replace a wood, pellet or coal heater with electric heat, which includes heat pumps.",
    tt: "The most it pays for a heat pump:",
    tiers: [
      ["Replacing a wood, pellet or coal stove", "$7,500"],
      ["Replacing a wood, pellet or coal hydronic heater", "$17,500"],
    ],
    info: true,
    watch: "Going from oil to a heat pump isn’t on the list. The oil program only pays for a switch to gas.",
  },
  v: {
    stove: {
      big: "Up to $7,500",
      what: "to replace a wood, pellet or coal stove with electric heat, which includes heat pumps.",
      note: "The $17,500 in the list is for replacing a hydronic heater.",
      watch: "Don’t remove the old stove or start any work until the borough says so. It won’t pay for work done before you apply.",
    },
    boiler: {
      big: "Up to $17,500",
      what: "to replace a wood, pellet or coal hydronic heater with electric heat, which includes heat pumps.",
      watch: "Don’t remove the old heater or start any work until the borough says so. It won’t pay for work done before you apply.",
    },
    oil: {
      big: "Not for a heat pump",
      what: "The borough’s oil program only pays for a switch to gas: up to $9,000 for a new gas system, or up to $3,000 to convert the one you have.",
      note: "The amounts in the list are for replacing wood, pellet or coal heat. Do you also burn wood, pellets or coal? Replacing that heater with a heat pump may count.",
    },
    other: {
      big: "Not for this home",
      what: "The borough pays to replace wood, pellet, coal and oil heaters. Gas and electric heat aren’t on its list.",
      note: "Do you also have a wood, pellet or coal heater? Replacing that one with a heat pump may count.",
    },
  },
  applies: "you",
  appliesNote: "Only the owner can apply, and all the owners have to sign. Rentals count, but a tenant can’t apply.",
  form: [FNSB_FORM, "Open the application (PDF)"],
  contractors: [
    "https://www.fnsb.gov/DocumentCenter/View/812/Borough-Listed-Installer-List-for-Solid-Fuel-Burning-Program-PDF",
    "See the borough’s listed installers (PDF)",
  ],
  phone: FNSB_PHONE,
  url: FNSB_PAGE,
  link: "Open the borough’s change-out page",
  next: [
    `Call the Air Quality office at ${FNSB_PHONE}. Ask how much money is left and if your address is in the PM2.5 Nonattainment Area. You can also email aqip@fnsb.gov.`,
    "Send in the application. The first check takes at least a week, then the borough inspects your old heater.",
    "Wait for the purchase order. The money isn’t promised until you have it.",
    "Use an installer from the borough’s list, and finish within 90 days of the purchase order.",
    "Take the old heater to the Air Quality office at 3175 Peger Road, where it’s destroyed.",
  ],
  rules: [
    ["Where:", "the home has to be in the PM2.5 Nonattainment Area around Fairbanks. The change-out page has a map."],
    ["A limit on your deed:", "you sign a paper that bans new wood, pellet and coal heaters on the property from then on, even after you sell. It has to be notarized, and the office can do that."],
    ["Keeping another stove?", "register any wood, pellet or coal heater that stays with the state’s Department of Environmental Conservation, or you won’t be paid."],
    ["Property taxes:", "they have to be paid up the whole time."],
    ["Who goes first:", "the borough scores each application by how much it helps the air. A low score can be turned down."],
    ["Selling soon?", "tell the office. You have to own the home until the payment is made."],
    ["Paying for it:", "you pay first and get paid back, or fill in the vendor form so the borough pays the installer. Anything above the limit is yours to pay."],
    ["Taxes:", "the money counts as taxable income, and you’ll get a 1099 form."],
    ["Phone numbers:", "the change-out page also lists 907-600-1416."],
  ],
  also: [
    ["Natural gas or propane, replacing a wood, pellet or coal stove", "Up to $12,500"],
    ["Natural gas or propane, replacing a hydronic heater", "Up to $17,500"],
    ["Taking out a stove and not replacing it", "Up to $12,500"],
    ["Taking out a hydronic heater and not replacing it", "Up to $17,500"],
    ["Repairing an EPA certified wood stove", "Up to $750"],
    ["Bounty Program, for giving up a stove without the limit on your deed", "$600 each, up to 3"],
  ],
  alsoNote: ["It also pays toward oil heat, backup power, district heat and listed pellet or wood stoves. The Bounty Program is separate, with its own application, and you can only use it once for each property."],
  ready: [
    "The make, model and age of your old heater",
    "A photo of the building, and of the old heater",
    "A short video or photos that lead from outside to the heater",
    "A filled-in W-9 form, with one owner’s name",
    "About how much wood, pellets or coal you burn in a winter",
  ],
};

const chugach: Program = {
  id: "chugach",
  name: "Chugach Electric",
  status: "open",
  amount: "Up to $900",
  sub: "Anchorage area, while the money lasts",
  any: {
    big: "Up to $900",
    what: "toward each heat pump system you install. An account can get two.",
    watch: "You apply after the heat pump is in and running, and the money is limited. Call before you buy to check there’s some left.",
  },
  applies: "you",
  form: ["https://forms.office.com/r/LZWTpstvjf", "Apply online"],
  phone: "907-563-7494",
  url: "https://www.chugachelectric.com/energy-solutions/beneficial-electrification/heat-pump-pilot-program",
  link: "Open the heat pump program page",
  next: [
    "Call, or email save_energy@chugachelectric.com. Ask if there’s money left, how much you’d get, and if your home’s heat today makes a difference. The online application is labeled 2026, so ask if anything changes for 2027.",
    "Pick an ENERGY STAR certified model. Cold-climate models get preference.",
    "Use an installer the manufacturer has approved.",
    "Once it’s running, apply online with the papers below.",
  ],
  rules: [
    ["What it replaces:", "the rules don’t say. You do have to send 12 months of heating fuel records, and their examples are gas bills and fuel oil invoices. If you heat with electricity, ask before you buy."],
    ["New homes:", "they count, and you don’t need the fuel records."],
    ["Installing it yourself:", "Chugach decides case by case."],
    ["Ground source, or a heat pump paired with a gas furnace:", "email Chugach first. These are decided case by case too."],
    ["Using it with other money:", "getting another rebate or a tax credit doesn’t affect this one."],
    ["If you have gas:", "Chugach says the program may help most where there’s no natural gas."],
    ["Taxes:", "you’ll get a 1099 form."],
  ],
  also: [["For a business account, each system, up to two", "Up to $1,500"]],
  ready: [
    "12 months of heating fuel records",
    "The invoice for the heat pump and the installation",
    "Photos of the indoor and outdoor units",
    "A filled-in W-9 form",
  ],
};

const homer: Program = {
  id: "homer",
  name: "Homer Electric (HEA)",
  status: "call",
  amount: "$500",
  sub: "Homer, Kenai and Soldotna. Only 20 systems",
  any: {
    big: "$500",
    what: "off your electric bill for a heat pump. Your contractor gets another $500, so HEA advertises “up to $1,000”.",
    watch: "HEA only pays for 20 systems, then starts a waiting list. Ask if there’s a spot left, and apply before you buy or install anything.",
  },
  applies: "you",
  appliesNote: "Your contractor also has to send in a W-9 form.",
  form: [HEA_FORM, "Open the application page"],
  phone: "907-235-8551",
  url: "https://www.homerelectric.com/energy-efficiency/heat-pump-program/",
  link: "Open HEA’s heat pump page",
  next: [
    "Call 907-235-8551 in Homer or 907-283-5831 in Kenai. Ask if there’s a spot left and if your heat pump qualifies.",
    "Apply to ACES too. It covers HEA’s area and pays $4,000 to $8,500. Its income check and home assessment take about a month each.",
    ["Don’t buy or start yet:", "ACES pays nothing for a project that starts before its final approval, and HEA wants your application before you buy."],
    "HEA gives you 90 days from its approval to finish. Ask HEA when that starts, so it doesn’t run out while you wait for ACES.",
  ],
  hop: ["aces", "Go to the ACES sheet"],
  rules: [
    ["Asking your contractor:", "find out if their $500 comes off your price. HEA pays it to them, not to you."],
    ["Who installs it:", "a licensed contractor in HEA’s area gets that $500."],
    ["What it replaces:", "HEA’s page doesn’t set a rule. It talks about heating oil, propane and electric baseboards, and says homes on natural gas may not save much. Ask before you buy."],
    ["With ACES:", "HEA’s own page suggests ACES as extra money. ACES hasn’t settled which rebates can be combined, so get a yes from both."],
    ["After it’s in:", "HEA may inspect it and ask how much fuel you use."],
    ["Paying for it:", "HEA has a low-interest line of credit for members."],
    ["Taxes:", "any tax on the credit is yours. HEA sends a 1099 form if it’s needed."],
  ],
};

const loans: Program = {
  id: "loans",
  name: "Credit union heat pump loans",
  status: "open",
  amount: "Up to $20,000",
  sub: "True North, or Tongass in Sitka",
  any: {
    big: "Up to $20,000",
    what: "from True North Federal Credit Union, for up to 60 months. It’s a loan, so you pay all of it back.",
    note: "In Sitka, Tongass Federal Credit Union lends up to $15,000 for up to 60 months.",
    watch: "Ask for today’s rate. True North’s page says as low as 4.00%, but Alaska Heat Smart’s page says it starts at 4.1%.",
  },
  applies: "you",
  form: ["https://www.truenorthfcu.org/borrow/personal/heat-pump-loan-program.html", "Apply at True North"],
  phone: "907-523-4700",
  url: LOAN_PAGE,
  link: "Open Alaska Heat Smart’s loan page",
  next: [
    "Get a free home energy assessment from Alaska Heat Smart. You need its report for either loan.",
    "Apply to the credit union, and send the report to the loan officer.",
  ],
  rules: [
    ["Who can apply:", "homeowners and renters at True North, in the towns ACES covers."],
    ["Electric heat counts here:", "homes with electric heat can’t get ACES, but they can get the free assessment and ask for a loan."],
    ["Tongass rate:", "Alaska Heat Smart’s page says it starts at 5.5%."],
  ],
};

const rebates: Program = {
  id: "hear-homes",
  name: "HEAR and HOMES",
  status: "soon",
  amount: "Not open yet",
  sub: "The state projects 2027",
  any: {
    big: "Not open yet",
    what: "The Alaska Housing Finance Corporation (AHFC) says both programs have a projected launch date of 2027.",
    note: "HEAR is for electric equipment such as heat pumps. HOMES pays for cutting your home’s energy use. The federal names are now HEEHR and Home Owner Managed Energy Savings.",
    watch: "There are no rebates for work done before they open.",
  },
  url: "https://www.ahfc.us/efficiency/programs-for-homeowners/alaska-residential-energy-rebates",
  link: "Open AHFC’s page and sign up for updates",
  phone: "907-338-6100",
  next: [
    "Sign up for AHFC’s email updates, so you hear when it opens.",
    "Need heat now? Look at ACES, Fairbanks and your electric company first.",
    "Don’t answer texts, ads or door-to-door sales about these rebates. AHFC says they’re likely scams.",
  ],
  rt: "What’s known so far",
  rules: [
    ["Replacing oil, gas, propane or wood:", "since May 29, 2026, the federal rules only allow HEAR to replace electric equipment with better electric equipment. A new home still counts."],
    ["Keeping your old system:", "the same rules let a home keep its oil, propane or gas heat when it adds a heat pump."],
    ["Alaska’s answer:", "AHFC’s page doesn’t say how it will use those rules. It says it’s still shaping the programs for Alaska. They have to follow the federal rules before they open."],
    ["Insulation first:", "the federal rules also want insulation and air sealing done before a heat pump, unless the home already has enough."],
    ["Using it with ACES:", "HEAR can’t be combined with another federal rebate for the same work, and ACES is federal money. Don’t plan on both for one heat pump."],
  ],
  drops: [
    {
      t: "The most each program could pay",
      rows: [
        ["HEAR, for a heat pump", "Up to $8,000"],
        ["HEAR, for a heat pump water heater", "Up to $1,750"],
        ["HEAR, for an electric panel", "Up to $4,000"],
        ["HEAR, for wiring", "Up to $2,500"],
        ["HEAR, for insulation and air sealing", "Up to $1,600"],
        ["HEAR, everything together", "Up to $14,000"],
        ["HOMES, saving 20% or more", "Up to $2,000"],
        ["HOMES, saving 35% or more", "Up to $4,000"],
        ["HOMES, lower incomes", "Up to double"],
      ],
      notes: [
        "These are the limits in federal law. Alaska can set its own rules under them.",
        "HEAR is for incomes up to 150% of the area median. It covers up to half the cost above 80%, and up to all of it below.",
      ],
    },
  ],
};

const weather: Program = {
  id: "weatherization",
  name: "AHFC weatherization",
  status: "open",
  amount: "Free upgrades",
  sub: "Lower incomes, all of Alaska",
  any: {
    big: "Free upgrades",
    what: "that cut your energy costs, if your income is under the limit for your area. They can include a heat pump in some homes. Homeowners and renters can apply.",
    watch: "Don’t count on a heat pump. Your provider decides what your home gets, and many heat pumps need AHFC’s approval first. Ask before you apply.",
  },
  applies: "you",
  appliesNote: "You apply through the provider for your area.",
  form: [WX_PROVIDERS, "Find your provider"],
  url: "https://www.ahfc.us/efficiency/weatherization",
  link: "Open AHFC’s weatherization page",
  next: [
    "Call the provider for your area. Ask how long the wait is and what papers to send.",
    ["Anchorage and Juneau:", "RurAL CAP, 800-478-7227. In Anchorage you can also call Cook Inlet Housing, 907-793-3000."],
    ["Kenai, Mat-Su, Valdez, Cordova, the Copper River, Kodiak, Bristol Bay, the Aleutians and Southeast outside Juneau:", "Alaska Community Development Corporation, 800-478-8080. Most of Southeast can also call Tlingit-Haida Regional Housing Authority, 888-241-6868."],
    ["Fairbanks and the Interior road system:", "Interior Weatherization, 907-452-5323."],
    ["Interior villages off the road system:", "Interior Regional Housing Authority, 907-452-8315."],
    ["Western and Northern Alaska:", "RurAL CAP, 800-478-7227."],
  ],
  rules: [
    ["Replacing your heater with a heat pump:", "it has to be expected to save at least as much as it costs."],
    ["Switching from wood, coal or fuel:", "in Southeast and Kodiak, a heat pump can go in if you can’t run a wood or coal heater because of your age or a disability, or if fuel heat is causing a health problem. AHFC has to approve any other heat pump first. This comes from its 2026 manual for providers."],
    ["Had it done before?", "a home weatherized before May 14, 2008 can get it again, but homes that never had it go first."],
    ["Renting from a housing authority?", "call the authority itself."],
  ],
  drops: [
    {
      t: "Income limits",
      rows: [
        ["Juneau", "$96,250 for one person, $137,500 for four"],
        ["Anchorage", "$94,570 for one person, $135,100 for four"],
        ["Ketchikan", "$89,180 for one person, $127,400 for four"],
        ["Sitka", "$86,660 for one person, $123,800 for four"],
        ["Fairbanks, Mat-Su, Kenai, Kodiak", "$84,210 for one person, $120,300 for four"],
      ],
      notes: ["In effect since June 18, 2026. Most other areas match the last line. AHFC’s weatherization page links to the full list."],
    },
  ],
};

export const alaska: StateSheet = {
  code: "AK",
  lead: "Pick your program and your rebate sheet fills in. In Alaska it depends on where you live, how you heat now and, for ACES, your income. Anything left in yellow is what to find out before you come back.",
  start: [
    ["Open now", "ACES, on the coast from Metlakatla to Kodiak"],
    ["Open now", "Fairbanks, for wood, pellet or coal heat"],
    ["Open now", "Chugach Electric, around Anchorage"],
    ["Not open yet", "HEAR and HOMES, projected for 2027"],
    ["Ended", "Federal tax credits, and Petersburg’s own rebate"],
  ],
  groups: [
    { h: "Coastal Alaska", items: [aces, acrf, power] },
    { h: "Fairbanks area", items: [fnsb] },
    {
      h: "Electric companies",
      items: [
        chugach,
        {
          id: "mea",
          name: "Matanuska Electric (MEA)",
          status: "none",
          amount: "None listed",
          sub: "Mat-Su area",
          any: {
            big: "None listed",
            what: "MEA’s energy pages don’t mention heat pumps or a rebate for one.",
          },
          url: "https://www.mea.coop/innovation/energy-efficiency",
          link: "Open MEA’s energy efficiency page",
        },
        {
          id: "gvea",
          name: "Golden Valley Electric (GVEA)",
          status: "none",
          amount: "None listed",
          sub: "Fairbanks and the Interior",
          any: {
            big: "None listed",
            what: "GVEA’s REDUCE loan won’t help either. It isn’t taking applications, and it lists heat pumps as not eligible. If it reopens, ask if that’s changed.",
            note: "Heat with wood, pellets or coal in the Fairbanks area? The borough’s change-out program may pay.",
          },
          hop: ["fairbanks", "Go to the Fairbanks program"],
          phone: "907-452-1151",
          url: "https://www.gvea.com/services/reduce/",
          link: "Open the REDUCE loan page",
        },
        homer,
        {
          id: "aelp",
          name: "AEL&P",
          status: "none",
          amount: "None listed",
          sub: "Juneau. ACES pays here instead",
          any: {
            big: "None listed",
            what: "AEL&P’s heat pump page doesn’t list a rebate, but Juneau is in the ACES area.",
            note: "Ask about a heat pump rate. A University of Alaska study from June 2025 says AEL&P charges less for each kilowatt-hour on one, with a demand charge added.",
          },
          hop: ["aces", "Go to the ACES sheet"],
          phone: "907-759-5900",
          url: "https://www.aelp.com/Energy-Conservation/Heat-Pumps",
          link: "Open AEL&P’s heat pump page",
          also: [["Having its switch on your electric water heater, which delays it after a power outage", "$4 off winter bills"]],
        },
        {
          id: "petersburg",
          name: "Petersburg Municipal Power & Light",
          status: "closed",
          amount: "Ended",
          sub: "Stopped on October 30, 2026",
          any: {
            big: "Ended",
            what: "Petersburg stopped its heat pump and heat pump water heater rebates on October 30, 2026. ACES covers Petersburg now.",
            note: "Did you apply for the electrical supplemental permit by October 30, 2026? You can still ask for the old rebate through January 31, 2027. Its page doesn’t give the amount.",
          },
          hop: ["aces", "Go to the ACES sheet"],
          phone: "907-772-4203",
          url: "https://petersburgak.gov/node/4620",
          link: "Open Petersburg’s rebate page",
        },
        {
          id: "smaller",
          name: "A smaller electric company",
          status: "find",
          amount: "",
          sub: "Such as AVEC, Ketchikan, Alaska Power & Telephone, Kodiak or Kotzebue",
          any: {
            big: "Call and ask",
            what: "We haven’t confirmed a rebate for these. The number is on your electric bill.",
            note: "Ketchikan and Kodiak are in the ACES area. Alaska Power & Telephone’s own page sends people to ACES. Check the ACES list for your town.",
          },
          hop: ["aces", "Go to the ACES sheet"],
          rt: "What to ask when you call",
          rules: [
            "Do you have a heat pump rebate right now? How much is it?",
            "Does it have to replace something?",
            "Do I apply before or after I buy?",
            "Can I get it and ACES for the same heat pump?",
          ],
        },
      ],
    },
    { h: "Loans", items: [loans] },
    { h: "State programs", items: [rebates, weather] },
    {
      h: "Something else",
      items: [
        {
          id: "enstar",
          name: "ENSTAR Natural Gas",
          status: "none",
          amount: "None listed",
          sub: "Your heat pump rebate comes from elsewhere",
          any: {
            big: "None listed",
            what: "ENSTAR’s customer pages don’t list a rebate for a heat pump. Around Anchorage, check Chugach Electric. On the Kenai Peninsula, check Homer Electric and ACES.",
          },
          hop: ["chugach", "Go to Chugach Electric"],
          url: "https://www.enstarnaturalgas.com/energy-conservation/",
          link: "Open ENSTAR’s energy conservation page",
        },
        {
          id: "unsure",
          name: "Not sure, or not listed",
          status: "find",
          amount: "",
          sub: "Where to start",
          any: {
            big: "Go by where you live",
            what: "On the coast from Metlakatla to Kodiak, start with ACES. In Fairbanks, start with the borough. Around Anchorage, start with Chugach Electric.",
          },
          next: [
            `Coastal Alaska: call Alaska Heat Smart at ${AHS_PHONE}.`,
            `Fairbanks: call the Air Quality office at ${FNSB_PHONE}.`,
            "Anywhere else: call the number on your electric bill.",
            "A member of a Tribe? Ask your Tribe or regional housing authority too. Tribes can get their own federal rebate money.",
          ],
          rt: "What to ask when you call",
          rules: [
            "Is my address covered?",
            "Does how I heat now make a difference?",
            "Do I have to apply before I buy?",
            "Is there money left?",
          ],
        },
      ],
    },
  ],
  hints: {
    income: [
      "Use the total income on your household’s latest tax returns.",
      "The ACES sheet lists the 80% and 150% limits for each area. They go up with the size of your household.",
      `Not sure which one you’re in? Call Alaska Heat Smart at ${AHS_PHONE}.`,
    ],
    heater: [
      ["Stove:", "it heats the room it’s in."],
      ["Hydronic heater:", "a wood, pellet or coal boiler. It heats water, which goes through pipes to warm the house. Many sit outside."],
      ["Oil:", "a boiler, furnace or Toyo-type heater with a fuel tank."],
    ],
  },
  ready: [
    "Your electric bill, with the account number",
    "Your contractor’s quote, with the heat pump’s model number",
    "What you heat with now, and a year of fuel bills",
    "Whether you own or rent",
  ],
};

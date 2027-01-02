import Link from "next/link";
import type { Metadata } from "next";
import { incentives } from "@/data/incentives";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "Heat Pump Rebates by State (2027): Where Incentives Are Still Available | Home Energy Basics",
  description:
    "All 50 states ranked by heat pump rebates in 2027. Federal tax credits ended. See which states still offer $2,000–$16,000 in incentives — and which have almost nothing.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/rebates-by-state",
  },
  openGraph: {
    title: "Heat Pump Rebates by State (2027)",
    description:
      "Federal tax credits ended. Here's every state ranked by how much heat pump rebates you can actually get in 2027.",
    url: "https://homeenergybasics.com/heat-pumps/rebates-by-state",
    type: "article",
  },
};

/* ------------------------------------------------------------------ */
/*  EDITORIAL TIER DATA                                                */
/*  Each state gets a tier, a headline rebate figure, and a one-line   */
/*  summary. This is editorial judgment based on verified data in       */
/*  incentives.ts — not auto-generated from status alone.              */
/* ------------------------------------------------------------------ */

interface StateTier {
  code: string;
  name: string;
  headlineAmount: string;
  primaryProgram: string;
  note: string;
}

const strongStates: StateTier[] = [
  { code: "NY", name: "New York", headlineAmount: "Up to $14,000", primaryProgram: "Clean Heat + EmPower+", note: "Weatherized homes get the most from Clean Heat. EmPower+ is for incomes under 80% of the median, and one project can't use both. Many village utilities have their own rebates. Geothermal credit up to $10,000." },
  { code: "MD", name: "Maryland", headlineAmount: "Up to $15,000 (2026)", primaryProgram: "EmPOWER Maryland", note: "2026 amounts: 75% of electrification costs, to $15,000 — $10,000 at Potomac Edison, which added $4,000 per unit via Switch-to-Electric. On January 1, 2027, BGE's website still said it was awaiting a state decision on 2027." },
  { code: "RI", name: "Rhode Island", headlineAmount: "Up to $11,500", primaryProgram: "Clean Heat RI", note: "Covers up to 60% of heat pump costs for households at or below 150% of state median income. RI Energy adds $625–$1,500/ton." },
  { code: "CO", name: "Colorado", headlineAmount: "$750–$7,500/ton", primaryProgram: "Xcel + state credit + Power Ahead", note: "2026 amounts: Xcel paid $1,500/ton for a cold-climate system in a home with gas, propane or oil heat, or $750/ton with electric heat, and up to $7,500/ton in a few mountain towns. It hadn't posted 2027 amounts on December 27, 2026. Black Hills Energy pays $3,648 to replace gas heat. The state tax credit takes at least $333 off, and Power Ahead pays $1,500 in the Denver area. HEAR is closed for single-family homes." },
  { code: "WI", name: "Wisconsin", headlineAmount: "Up to $11,250", primaryProgram: "HOMES + Focus on Energy", note: "HEAR money is fully reserved. The top amount is for a home below 80% AMI that replaces propane heat and cuts energy use by 35% or more, with Focus on Energy's 2026 amounts. Ask a registered contractor whether HOMES can take your project." },
  { code: "ME", name: "Maine", headlineAmount: "$1,000–$9,000", primaryProgram: "Efficiency Maine", note: "Well-funded through Triennial Plan VI ($529M). Income-tiered rebates." },
  { code: "MA", name: "Massachusetts", headlineAmount: "Up to $7,500", primaryProgram: "Mass Save", note: "Whole-home rebate is $2,350/ton for systems installed in 2027, down from $2,650/ton and an $8,500 cap in 2026. Partial-home is $1,000/ton. R-410A excluded." },
  { code: "NJ", name: "New Jersey", headlineAmount: "Up to $10,000", primaryProgram: "Electric utilities", note: "PSE&G, JCP&L, Atlantic City Electric and RECO pay up to $10,000, or half the cost if that's less, to replace gas, oil or propane heat. If you already heat with electricity, most pay $300–$2,000. HEAR/HOMES not launched." },
  { code: "WA", name: "Washington", headlineAmount: "Up to $6,000+", primaryProgram: "State HEAR + local utilities", note: "State HEAR is open at or below 150% AMI, with amounts set locally. Seattle Clean Heat pays $2,000 to replace oil heat, or $6,000 if your income qualifies. PSE pays $1,500, and up to $4,000 to replace gas heat if your income qualifies. Snohomish County PUD and Pacific Power pay up to $2,500, Chelan PUD up to $3,300, and many other PUDs $600–$1,560. Federal HARP (up to $8,000) is expected in February 2027." },
  { code: "NC", name: "North Carolina", headlineAmount: "Up to $16,000", primaryProgram: "Energy Saver NC", note: "HEAR + HOMES live statewide. Duke Energy adds $350–$2,500." },
  { code: "GA", name: "Georgia", headlineAmount: "Up to $16,000", primaryProgram: "HER", note: "HER whole-home up to $16,000 under 80% AMI, up to $4,000 at or above. HEAR now covers wiring and panels only." },
  { code: "IN", name: "Indiana", headlineAmount: "Up to $8,000+", primaryProgram: "Indiana Energy Saver (HEAR)", note: "HEAR and HOMES both active. Utility rebates add $275–$3,000." },
  { code: "AZ", name: "Arizona", headlineAmount: "Up to $8,000", primaryProgram: "Efficiency Arizona HEAR", note: "HEAR for ≤150% AMI. SRP adds up to $1,125 and TEP up to $720. APS doesn't list a heat pump rebate." },
  { code: "DC", name: "Washington DC", headlineAmount: "$1,000–$5,000", primaryProgram: "DCSEU", note: "DCSEU pays $4,000 or $5,000 when a heat pump replaces gas heat, $1,000 or $1,500 for electric heat. Water heater, panel and circuit rebates are separate. The free program for lower incomes has a waitlist." },
  { code: "VT", name: "Vermont", headlineAmount: "Up to $5,250", primaryProgram: "Efficiency VT + BED", note: "For 2027 installs, Burlington Electric lists up to $5,250 for an income-qualified home with a high-performance ducted system over 4 tons. It was $7,950 in 2026." },
  { code: "NH", name: "New Hampshire", headlineAmount: "Up to $14,000", primaryProgram: "Energy Saver NH (HEAR) + NHSaves", note: "HEAR open since November 2026: up to $8,000 for a heat pump at or below 150% AMI, including homes that keep oil or propane heat. NHSaves paid $250–$2,000/ton in 2026. R-410A banned from qualified list." },
];

const moderateStates: StateTier[] = [
  { code: "MI", name: "Michigan", headlineAmount: "$150–$1,200", primaryProgram: "DTE, Consumers Energy", note: "MiHER stopped taking new home applications December 22, 2026, and expects to reopen in spring or early summer 2027. Traverse City Light & Power paid up to $3,000 in 2026. DTE and Consumers amounts are for 2026." },
  { code: "OR", name: "Oregon", headlineAmount: "$800–$3,000", primaryProgram: "Energy Trust + utility rebates", note: "Energy Trust pays PGE and Pacific Power customers. Many co-ops, PUDs and cities have their own rebates. The state's $2,000 HP3 is mostly for rentals and new homes. HEAR/HOMES applications open in early 2027." },
  { code: "CT", name: "Connecticut", headlineAmount: "$250–$1,500/ton", primaryProgram: "Energize CT", note: "2026 amounts: $1,500/ton, up to $10,000, when a heat pump replaces other heat; $250/ton otherwise. Smart-E Loan at 1.99% APR extended through March 31, 2027. HEAR funded but not available." },
  { code: "MN", name: "Minnesota", headlineAmount: "Up to $3,000", primaryProgram: "Xcel, Otter Tail", note: "2026 amounts: Xcel paid up to $2,600 with its insulation bonus if it supplies your gas too. Otter Tail paid up to $3,000 on a 3-ton system. HEAR and a $4,000 state rebate are expected in early 2027 for incomes below 80% of the area median." },
  { code: "NV", name: "Nevada", headlineAmount: "$510–$3,400", primaryProgram: "NV Energy PowerShift", note: "First-come first-served. HEAR/HOMES approved but not launched." },
  { code: "NM", name: "New Mexico", headlineAmount: "Up to $8,000", primaryProgram: "HEAR + geothermal credit", note: "HEAR applications open but restricted to ≤80% AMI. PNM adds $550–$700. Sustainable Building Tax Credit adds $1,000–$2,000." },
  { code: "DE", name: "Delaware", headlineAmount: "$800–$2,200", primaryProgram: "Energize Delaware", note: "HPwES program. DEMEC customers can stack Efficiency Smart rebates." },
  { code: "UT", name: "Utah", headlineAmount: "$2,450–$2,650", primaryProgram: "RMP + Enbridge stack", note: "Wattsmart + ThermWise dual-fuel stack. HEAR/HOMES not launched." },
  { code: "KY", name: "Kentucky", headlineAmount: "$150–$1,500", primaryProgram: "East Kentucky co-ops, TVA, LG&E/KU, Kentucky Power", note: "LG&E and KU pay $400. In homes that already heat with electricity, East Kentucky Power co-ops pay $500–$1,000, TVA $500 or $800 ($1,500 geothermal), and Kentucky Power $400 or $500. Duke pays $300–$800 and Henderson $150–$350. HEAR/HOMES not launched." },
  { code: "PA", name: "Pennsylvania", headlineAmount: "$80–$1,500", primaryProgram: "FirstEnergy, UGI Electric, PPL, PECO, Duquesne Light", note: "FirstEnergy pays $750–$1,500 ($3,750 geothermal), UGI Electric $500 (mini-splits $175–$1,500), PPL $225–$475, PECO $150–$300, Duquesne Light $80–$215. Some co-ops pay $100–$500. Penn Energy Savers isn't open; its site says spring 2027." },
  { code: "VA", name: "Virginia", headlineAmount: "Up to $1,500", primaryProgram: "Washington Gas (NoVA only)", note: "Washington Gas pays up to $1,500 for a dual-fuel system. Dominion's and Appalachian Power's programs ended December 31, 2026, and their 2027 amounts weren't posted when we checked. HEAR/HOMES not launched." },
  { code: "MO", name: "Missouri", headlineAmount: "$400–$2,400", primaryProgram: "Columbia, Springfield, electric co-ops", note: "Ameren and Evergy are closed. Columbia pays $800–$2,400, Springfield $400–$500. Many co-ops pay $300 or $500 a ton with gas or propane backup. HEAR/HOMES not launched." },
  { code: "HI", name: "Hawaii", headlineAmount: "$400–$700", primaryProgram: "Hawaii Energy", note: "Hawaii Energy pays $400–$550 for a mini-split and $500 or $700 for a heat pump water heater, through June 30, 2027. On Kauai, KIUC pays $500 for a heat pump water heater, and $250 or $350 for a split AC (ask if a heat pump counts). eHale (HEAR/HOMES) isn't open." },
  { code: "LA", name: "Louisiana", headlineAmount: "Up to $3,500", primaryProgram: "SWEPCO", note: "SWEPCO pays up to $3,500. New Orleans paid $200–$500 in 2026, and Claiborne Electric pays up to $500 per unit. Entergy Louisiana has no heat pump rebate. Cleco's 2026 heat pump work ended December 18. HEAR/HOMES not launched." },
  { code: "IL", name: "Illinois", headlineAmount: "Up to $2,000", primaryProgram: "ComEd + Ameren", note: "Utility-only. HEAR and HOMES still pending launch." },
];

const limitedStates: StateTier[] = [
  { code: "TX", name: "Texas", headlineAmount: "Up to $3,500", primaryProgram: "Utility-by-utility", note: "No statewide program. SWEPCO pays up to $3,500, Denton $2,000–$2,500, and Austin Energy $650–$1,600. Oncor, AEP Texas, TNMP and Entergy Texas closed for 2026. HEAR/HOMES ($690M) not launched." },
  { code: "CA", name: "California", headlineAmount: "Up to $10,000", primaryProgram: "Local utilities (top amount is Santa Clara only)", note: "Santa Clara's utility pays up to $10,000, SMUD up to $3,000, and LADWP $2,500/ton. State rebates are closed for single-family homes. In some communities, homes at or below 80% of the area median income can get a heat pump installed free through the state." },
  { code: "TN", name: "Tennessee", headlineAmount: "$500–$1,500", primaryProgram: "TVA EnergyRight", note: "TVA is the only active heat pump incentive. HEAR/HOMES not launched, no date set." },
  { code: "AL", name: "Alabama", headlineAmount: "$500–$1,500", primaryProgram: "TVA + electric co-ops", note: "In northern Alabama, TVA pays $500–$800 ($1,500 geothermal) in homes that already heat with electricity. Some co-ops pay $300–$400 a ton for certain systems. Alabama Power's rebate ended December 1, 2026. HEAR/HOMES not launched." },
  { code: "SC", name: "South Carolina", headlineAmount: "$300–$2,500", primaryProgram: "Duke + Dominion + Santee Cooper", note: "Geothermal credit of 25%, up to $3,500 a year. HEAR/HOMES not launched." },
  { code: "IA", name: "Iowa", headlineAmount: "$300–$713", primaryProgram: "MidAmerican + Alliant", note: "Cold-climate models get top tier. More than $120M in IRA rebates not launched." },
  { code: "MT", name: "Montana", headlineAmount: "$450–$1,560", primaryProgram: "NorthWestern + BPA co-ops", note: "Bozeman has offered a local HPWH rebate, but its page is gone; call the city first. HEAR/HOMES paused." },
  { code: "WY", name: "Wyoming", headlineAmount: "$500–$3,000", primaryProgram: "RMP Wattsmart + co-ops", note: "Wattsmart pays up to $2,000, including dual-fuel systems with a gas furnace. Rural co-ops pay $500–$3,000. HESP ($69M) not launched." },
  { code: "ND", name: "North Dakota", headlineAmount: "$150–$600/ton", primaryProgram: "Otter Tail + Minnkota co-ops", note: "Otter Tail $400–$600/ton on a controlled rate. Minnkota co-ops $150/ton. Five city utilities, including Valley City, have their own rebates. No Xcel rebate." },
  { code: "FL", name: "Florida", headlineAmount: "$40–$1,750", primaryProgram: "Duke, OUC, FPL, Panhandle co-ops", note: "$346M for HEAR and HOMES not launched. Amounts are for most homes: Duke pays up to $1,000 to replace strip heat, OUC $45–$1,150, and FPL $200. A few Panhandle co-ops pay up to $1,750 for large dual-fuel or mini-split systems." },
  { code: "OH", name: "Ohio", headlineAmount: "$100–$750 in some areas", primaryProgram: "Co-ops, Efficiency Smart cities, Ohio Power HELP", note: "Six co-ops we checked pay $300–$600, and Efficiency Smart pays $100–$750 in 16 cities and villages. Ohio Power's HELP, for limited incomes and electric heat, paid up to $15,000 ducted or $20,000 for a mini-split in 2026, and was due to reopen in January 2027. HEAR/HOMES ($249M) not launched." },
  { code: "ID", name: "Idaho", headlineAmount: "$300–$2,400", primaryProgram: "Idaho Power, Avista, Rocky Mountain Power, Idaho Falls Power", note: "Rejected IRA HEAR/HOMES rebates. Utility rebates are all that remain." },
  { code: "SD", name: "South Dakota", headlineAmount: "$0–$4,000", primaryProgram: "Varies by utility", note: "Opted out of IRA rebates ($68.5M declined). Otter Tail customers fare best." },
  { code: "AK", name: "Alaska", headlineAmount: "$500–$17,500", primaryProgram: "ACES + Fairbanks change-out", note: "By location: ACES pays $4,000, $6,000 or $8,500 in coastal towns, by income, to replace oil, propane, gas or wood heat. Fairbanks pays up to $17,500 to replace wood, pellet or coal heat, not oil. Chugach Electric pays up to $900 and Homer Electric $500 to the member. HEAR/HOMES not launched." },
  { code: "AR", name: "Arkansas", headlineAmount: "$250–$600/ton", primaryProgram: "SWEPCO", note: "SWEPCO advertised up to $2,500 in 2026. OG&E's Arkansas rebates were closed in December 2026, and it said they'd return in 2027. Entergy Arkansas has no central heat pump rebate. HEAR/HOMES not launched." },
  { code: "KS", name: "Kansas", headlineAmount: "$150–$1,000", primaryProgram: "Evergy, Wheatland, KEPCo co-ops", note: "2026 amounts, so call Evergy to confirm 2027: Evergy pays $500–$1,000 for a ducted heat pump to replace a heat pump, or a central air conditioner in a home with electric heat, and $150 for a mini-split. Wheatland pays $50 per half ton. KEPCo lists $50–$125 per half ton for its member co-ops. Midwest Energy offers on-bill financing. HEAR/HOMES not launched." },
  { code: "MS", name: "Mississippi", headlineAmount: "$160–$1,500", primaryProgram: "Entergy MS + TVA", note: "Entergy pays $500–$1,100 for a ducted heat pump. TVA pays $500–$800 ($1,500 geothermal) if your home already heats with electricity. Mississippi Power pays $160–$200/ton, and some co-ops pay $400. HEAR/HOMES not launched." },
  { code: "NE", name: "Nebraska", headlineAmount: "$400–$3,000", primaryProgram: "NPPD + OPPD + LES", note: "NPPD $400–$1,200, OPPD flat $525, LES $1,000. Lincoln adds up to $3,000 for low-income homeowners. HEAR/HOMES not launched." },
  { code: "OK", name: "Oklahoma", headlineAmount: "$600–$1,400", primaryProgram: "PSO, Edmond, co-ops", note: "PSO pays $600–$1,400 for a ducted heat pump. Edmond pays $175–$300 a ton. Verdigris Valley and East Central pay $300 or $500 a ton with gas, propane or oil backup. CKenergy pays $2,000 a ton for new geothermal. OG&E: call to confirm. HEAR/HOMES not launched." },
  { code: "WV", name: "West Virginia", headlineAmount: "$300–$400", primaryProgram: "Appalachian Power", note: "Appalachian Power offers $300–$400 for mini-splits and HPWHs; Mon Power and Potomac Edison offer none. WV's IRA HEAR ($8,000) and HOMES ($20,000) are in a pilot phase — statewide waitlist registration is open through WVOE's Neighborly portal, with installations after the pilot." },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Which states have the best heat pump rebates in 2027?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "North Carolina, Georgia, Wisconsin, New York, New Hampshire, and Rhode Island offer the strongest heat pump rebates going into 2027, with programs reaching $10,000 or more for qualifying households. The programs differ by state: Wisconsin can combine HOMES with Focus on Energy if a registered contractor confirms HOMES can take the project (its HEAR money is fully reserved), North Carolina runs HEAR and HOMES through Energy Saver NC, Georgia pays through its whole-home HER program, and New Hampshire opened HEAR in November 2026, while New York reaches those amounts through NYS Clean Heat or EmPower+ and Rhode Island through Clean Heat RI. Maryland's utilities paid up to $15,000 in 2026, but on January 1, 2027, BGE's website still said it was awaiting a state decision on 2027.",
      },
    },
    {
      "@type": "Question",
      name: "Are federal heat pump tax credits still available in 2027?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Federal heat pump tax credits under Sections 25C and 25D expired on December 31, 2025. They were repealed by the One Big Beautiful Bill Act signed July 4, 2025. No federal tax credit is available for heat pumps installed in 2026 or 2027.",
      },
    },
    {
      "@type": "Question",
      name: "What is the HEAR program and which states have it?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "HEAR (Home Electrification and Appliance Rebates) is a federally funded, state-administered rebate program offering up to $8,000 per heat pump for income-qualifying households (below 150% of Area Median Income). By December 2026, 15 states and Washington, D.C. had launched HEAR programs, according to the National Association of State Energy Officials, including Wisconsin, Michigan, North Carolina, Indiana, Arizona, and New Hampshire. Washington State runs a separate, state-funded HEAR program. Several have since cut back: Wisconsin's HEAR money is fully reserved, Michigan stopped taking new home applications in December 2026 and expects to reopen in spring or early summer 2027, Colorado closed single-family HEAR statewide in August 2026, California's single-family rebates are fully reserved, and Georgia's HEAR now covers only electrical wiring and panel upgrades. Many other states have received funding but have not launched consumer-facing programs.",
      },
    },
    {
      "@type": "Question",
      name: "Can you stack heat pump rebates from different programs?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In most states, yes. Utility rebates, state programs, and IRA-funded HEAR or HOMES rebates can typically stack. The rules vary by state. The main restriction is that total incentives generally cannot exceed 100% of project cost. Check your specific state guide for stacking rules.",
      },
    },
    {
      "@type": "Question",
      name: "How much do heat pump rebates actually reduce the cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For a typical ducted heat pump system costing $12,000–$18,000 installed, rebates in strong states can cover $5,000–$10,000 or more. Income-qualified households (below 80% AMI) in states with active HEAR programs can sometimes get systems for $2,000–$5,000 out of pocket. In limited states, expect $500–$2,000 off at most.",
      },
    },
  ],
};

export default function RebatesByStatePage() {
  function StateRow({ state }: { state: StateTier }) {
    const incentive = incentives[state.code as keyof typeof incentives];
    const statusEmoji = incentive?.status === "open" ? "🟢" : incentive?.status === "limited" ? "🟡" : "🔴";

    return (
      <tr className="border-b">
        <td className="p-3">
          <Link
            href={`/heat-pumps/states/${state.code.toLowerCase()}`}
            className="text-brand-600 hover:underline font-semibold"
          >
            {state.name}
          </Link>
        </td>
        <td className="p-3 text-center">{statusEmoji}</td>
        <td className="p-3 font-semibold">{state.headlineAmount}</td>
        <td className="p-3 text-sm text-gray-600">{state.primaryProgram}</td>
        <td className="p-3 text-sm text-gray-600 hidden md:table-cell">{state.note}</td>
      </tr>
    );
  }

  function TierTable({ states, id }: { states: StateTier[]; id: string }) {
    return (
      <div className="overflow-x-auto mb-6">
        <table className="min-w-full text-sm" id={id}>
          <thead>
            <tr className="bg-gray-100">
              <th className="text-left p-3 font-semibold">State</th>
              <th className="text-left p-3 font-semibold">Status</th>
              <th className="text-left p-3 font-semibold">Rebate Range</th>
              <th className="text-left p-3 font-semibold">Primary Program</th>
              <th className="text-left p-3 font-semibold hidden md:table-cell">Notes</th>
            </tr>
          </thead>
          <tbody>
            {states.map((state) => (
              <StateRow key={state.code} state={state} />
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <>
      <JsonLd data={faqJsonLd} />

      {/* ---- 1. HERO ---- */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-12">
        <div className="container-narrow">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-brand-600">Home</Link>
            {" "}/{" "}
            <Link href="/heat-pumps" className="hover:text-brand-600">Heat Pumps</Link>
            {" "}/ Rebates by State
          </nav>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Heat Pump Rebates by State: Where Incentives Are Still Available (2027)
          </h1>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Federal heat pump tax credits ended December 31, 2025. But{" "}
            <Link href="/heat-pumps" className="text-brand-600 hover:underline">
              state and utility heat pump incentives
            </Link>{" "}
            still range from <strong>$0 to over $16,000</strong> depending on where
            you live and your household income. Some states have launched IRA-funded HEAR
            and HOMES programs worth thousands. Others have almost nothing. This guide
            covers heat pump rebates in all 50 states and DC in 2027, ranked
            by how much you can realistically get. Here&apos;s what&apos;s actually available.
          </p>

          <p className="text-sm text-gray-500">
            This guide summarizes our{" "}
            <Link href="/heat-pumps" className="text-brand-600 hover:underline">
              state guides
            </Link>
            . Every figure is maintained on the state page it comes from, which
            carries its own verification date and sources. Many utilities reset
            their rebates on January 1. Where a program has posted 2027 amounts, we
            use them. Otherwise we show the last amounts we confirmed, so check with
            the program before you sign a contract.
          </p>
        </div>
      </section>

      {/* ---- 2. QUICK STATS + SUMMARY ---- */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">The Short Version</h2>

          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-5 text-center">
              <p className="text-3xl font-bold text-green-800">{strongStates.length}</p>
              <p className="text-sm text-green-900">States with strong rebates ($5,000+)</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 text-center">
              <p className="text-3xl font-bold text-amber-800">{moderateStates.length}</p>
              <p className="text-sm text-amber-900">States with moderate rebates ($1,000–$5,000)</p>
            </div>
            <div className="bg-gray-100 rounded-lg p-5 text-center">
              <p className="text-3xl font-bold text-gray-700">{limitedStates.length}</p>
              <p className="text-sm text-gray-600">States with limited or no rebates</p>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-5">
            <p className="text-gray-700 leading-relaxed">
              <strong>Highest rebates:</strong> North Carolina, Georgia,
              New York, New Hampshire, and Rhode Island all offer $10,000+ for
              income-qualifying households. Maryland paid up to $15,000 in 2026, but
              BGE still awaited a state decision on 2027 when we checked.{" "}
              <strong>Lowest incentives:</strong> Ohio, Idaho, South Dakota, and states
              that declined IRA funding have little beyond small utility rebates. Federal
              tax credits (25C/25D) are gone for everyone.
            </p>
          </div>
        </div>
      </section>

      {/* ---- 3. TOP 10 LIST ---- */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            The 10 Best States for Heat Pump Rebates in 2027
          </h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            Ranked by realistic maximum rebates available to a homeowner installing a
            ducted heat pump system, combining all stackable programs. Alaska
            isn&apos;t ranked because its highest amount is only for the Fairbanks area.
          </p>

          <div className="space-y-3 mb-6">
            {[
              { rank: 1, code: "nc", name: "North Carolina", amount: "Up to $16,000", detail: "Energy Saver NC (HEAR + HOMES) + Duke Energy" },
              { rank: 2, code: "ga", name: "Georgia", amount: "Up to $16,000", detail: "HER whole-home + Georgia Power" },
              { rank: 3, code: "md", name: "Maryland", amount: "Up to $15,000 (2026 amount)", detail: "EmPOWER whole-home at BGE, Pepco, Delmarva and SMECO (75% of costs). BGE still awaited a state decision on 2027 as of January 1." },
              { rank: 4, code: "ny", name: "New York", amount: "Up to $14,000", detail: "EmPower+ (income-qualified) or Clean Heat, plus a geothermal credit" },
              { rank: 5, code: "nh", name: "New Hampshire", amount: "Up to $14,000", detail: "Energy Saver NH (HEAR) + NHSaves" },
              { rank: 6, code: "ri", name: "Rhode Island", amount: "Up to $11,500", detail: "Clean Heat RI (60% of costs) + RI Energy rebates" },
              { rank: 7, code: "wi", name: "Wisconsin", amount: "Up to $11,250", detail: "HOMES + Focus on Energy (HEAR is fully reserved; ask a contractor whether HOMES can take your project)" },
              { rank: 8, code: "nj", name: "New Jersey", amount: "Up to $10,000", detail: "Electric utility rebates to replace gas, oil or propane heat (up to half the cost)" },
              { rank: 9, code: "me", name: "Maine", amount: "$1,000–$9,000", detail: "Efficiency Maine (Triennial Plan VI, $529M funded)" },
              { rank: 10, code: "in", name: "Indiana", amount: "Up to $8,000+", detail: "Indiana Energy Saver (HEAR) in homes with electric heat, plus utility rebates" },
            ].map((s) => (
              <div key={s.rank} className="flex gap-4 items-start">
                <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {s.rank}
                </div>
                <div>
                  <p className="font-semibold text-gray-900">
                    <Link
                      href={`/heat-pumps/states/${s.code}`}
                      className="text-brand-600 hover:underline"
                    >
                      {s.name}
                    </Link>
                    {" "}— <span className="text-green-700">{s.amount}</span>
                  </p>
                  <p className="text-sm text-gray-600">{s.detail}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
            <p className="font-semibold text-blue-800 mb-1">Close runners-up</p>
            <p className="text-sm text-blue-900">
              <Link href="/heat-pumps/states/az" className="text-brand-600 hover:underline">Arizona</Link> and{" "}
              <Link href="/heat-pumps/states/ma" className="text-brand-600 hover:underline">Massachusetts</Link>{" "}
              offer up to $7,500–$8,000 toward a heat pump and could move higher as
              programs expand.
            </p>
          </div>
        </div>
      </section>

      {/* ---- 4. FEDERAL EXPIRED ALERT ---- */}
      <section className="py-8 bg-gray-50">
        <div className="container-narrow">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <p className="text-red-900 leading-relaxed">
              <strong>Federal tax credits are gone.</strong> The Section 25C Energy Efficient
              Home Improvement Credit and Section 25D Residential Clean Energy Credit both
              expired December 31, 2025. They were repealed by the One Big Beautiful Bill Act
              (signed July 4, 2025). No federal tax credit applies to heat pumps installed
              in 2026 or 2027.{" "}
              <Link
                href="/federal-heat-pump-tax-credit-expired"
                className="text-brand-600 hover:underline"
              >
                Full details on the federal credit expiration →
              </Link>
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
            <p className="font-semibold text-blue-800 mb-1">
              What replaced federal credits?
            </p>
            <p className="text-sm text-blue-900">
              Nothing directly. But IRA-funded HEAR and HOMES rebate programs — administered
              by individual states — are the main replacement. HEAR offers up to $8,000 per
              heat pump for households below 150% of Area Median Income (AMI). HOMES offers
              up to $4,000–$10,000 for whole-home efficiency projects at any income level.
              The catch: many states have not launched these programs yet, and funding
              availability varies.
            </p>
          </div>
        </div>
      </section>

      {/* ---- 4. STRONG REBATES ---- */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            States With Strong Heat Pump Rebates ($5,000+)
          </h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            These {strongStates.length} states have active programs that can realistically
            cover <strong>$5,000 or more</strong> of a heat pump installation for qualifying
            homeowners. Most have launched IRA-funded HEAR or HOMES rebates, have strong
            state-administered programs, or both. Income-qualified households (below 80%
            AMI) often qualify for the highest amounts. In Wisconsin, ask a registered
            contractor whether HOMES can take your project before you count on its amount.
          </p>

          <TierTable states={strongStates} id="strong-states" />

          <div className="bg-green-50 border border-green-200 rounded-lg p-5">
            <p className="font-semibold text-green-800 mb-1">✓ Best overall programs</p>
            <p className="text-sm text-green-900">
              North Carolina and New York stand out for having the deepest
              stacking — multiple program layers that combine to cover a large share of
              project costs. Income-qualified households in these states can often get a
              heat pump system for <strong>$2,000–$5,000 out of pocket</strong> on a
              $12,000–$18,000 project.
            </p>
          </div>
        </div>
      </section>

      {/* ---- 5. MODERATE REBATES ---- */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            States With Moderate Heat Pump Rebates ($1,000–$5,000)
          </h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            These {moderateStates.length} states offer meaningful rebates — typically through
            utility programs, state energy offices, or approved-but-not-yet-launched HEAR
            programs. The amounts are helpful but generally will not cover a large share of
            installation costs. Some of these states will move into the &ldquo;strong&rdquo;
            tier once their HEAR or HOMES programs launch.
          </p>

          <TierTable states={moderateStates} id="moderate-states" />

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
            <p className="font-semibold text-amber-800 mb-1">⚠ Watch these states</p>
            <p className="text-sm text-amber-900">
              Connecticut, Nevada, and Pennsylvania all have IRA funding for programs
              that have not launched yet. When those programs go live, rebates in
              those states could jump by up to $8,000. Check individual state guides for
              the latest status.
            </p>
          </div>
        </div>
      </section>

      {/* ---- 6. LIMITED REBATES ---- */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            States With Limited or No Heat Pump Rebates
          </h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            These {limitedStates.length} states have sparse incentives — typically utility-only
            programs with modest amounts, or no active programs at all. A few (South Dakota,
            Idaho) have declined IRA rebate funding entirely. For homeowners in these states,
            the math depends almost entirely on energy savings rather than upfront rebates.
          </p>

          <TierTable states={limitedStates} id="limited-states" />

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
            <p className="font-semibold text-blue-800 mb-1">
              Even in limited states, check your utility
            </p>
            <p className="text-sm text-blue-900">
              Rebate availability often depends more on your electric utility than your state.
              In Texas, SWEPCO customers can get up to $3,500, while CoServ says it has no
              rebates. In South Dakota, Otter Tail Power customers get up to $4,000 while
              NorthWestern Energy customers get $0. Always check with your specific utility
              before assuming nothing is available.
            </p>
          </div>
        </div>
      </section>

      {/* ---- 7. KEY PATTERNS ---- */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            What Determines How Much You Can Get
          </h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            Heat pump rebates in 2027 depend on four factors. Understanding these helps
            explain why the same $15,000 installation might cost an income-qualified
            household about $6,000 in Rhode Island but close to full price in Florida.
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                1. Whether your state launched HEAR or HOMES
              </h3>
              <p className="text-gray-700 leading-relaxed">
                This is the single biggest factor. States that have launched IRA-funded HEAR
                programs offer up to <strong>$8,000 per heat pump</strong> for households below
                150% AMI. HOMES adds up to <strong>$4,000–$10,000</strong> for whole-home
                projects. About 15 states have launched HEAR, and fewer have launched HOMES.
                Wisconsin&apos;s HEAR money is fully reserved, and Michigan is paused for new home
                applications. The other states have
                funding that hasn&apos;t reached homeowners yet — some by choice, some waiting for federal approval.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                2. Your household income relative to AMI
              </h3>
              <p className="text-gray-700 leading-relaxed">
                HEAR and many state programs use Area Median Income (AMI) thresholds. Households
                below 80% AMI get the highest rebates (often 100% of costs). Households at
                80–150% AMI get partial rebates. Above 150% AMI, HEAR does not apply — you are
                limited to utility rebates and state programs that do not income-qualify.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                3. Your electric utility
              </h3>
              <p className="text-gray-700 leading-relaxed">
                Utility rebates range from $0 to more than $10,000 and can vary even within the
                same state. In New York, Con Edison and National Grid both pay $7,000 for a typical
                single-family home, but a weatherized home gets $10,000 from one and $12,000 from
                the other. Municipal utilities and rural electric cooperatives often
                have separate programs. Always check your specific utility.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                4. Stacking rules
              </h3>
              <p className="text-gray-700 leading-relaxed">
                The best outcomes come from stacking multiple program layers: HEAR + utility +
                state tax credit + local municipal rebate. Most states allow stacking as long
                as total incentives do not exceed 100% of project cost. A few states restrict
                it. The stacking math is where the real value is — check your{" "}
                <Link href="/heat-pumps" className="text-brand-600 hover:underline">
                  state guide
                </Link>{" "}
                for specific scenarios.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---- 8. COMMON MISTAKES ---- */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Common Mistakes When Searching for Rebates
          </h2>

          <div className="space-y-4">
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">⚠ Assuming the federal credit still exists</p>
              <p className="text-sm text-amber-900">
                Many websites and contractors still list the $2,000 federal tax credit (Section
                25C) as available. It is not. It ended December 31, 2025. If someone tells you
                the credit is still available, they are wrong or out of date.
              </p>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">⚠ Confusing HEAR with the federal tax credit</p>
              <p className="text-sm text-amber-900">
                HEAR is a point-of-sale rebate administered by your state — not a tax credit you
                claim on your return. It also has income limits (150% AMI). These are different
                programs with different rules.
              </p>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">⚠ Starting work before checking HEAR eligibility</p>
              <p className="text-sm text-amber-900">
                In most states, HEAR rebates must be applied for before installation begins.
                Projects started before your state&apos;s HEAR program launches are not
                retroactively eligible. If HEAR is coming soon to your state, it may be worth
                waiting.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---- 9. FIND YOUR STATE ---- */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Find Your State&apos;s Full Guide
          </h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            We publish detailed guides for every state with verified dollar amounts,
            stacking scenarios, and application steps. Select your state below.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-6">
            {(Object.keys(incentives) as Array<keyof typeof incentives>)
              .sort((a, b) => incentives[a].stateName.localeCompare(incentives[b].stateName))
              .map((code) => {
                const incentive = incentives[code];
                const statusEmoji = incentive.status === "open" ? "🟢" : incentive.status === "limited" ? "🟡" : "🔴";
                const statusLabel = incentive.status === "open" ? "Active programs" : incentive.status === "limited" ? "Limited programs" : "Paused";
                return (
                  <Link
                    key={code}
                    href={`/heat-pumps/states/${code.toLowerCase()}`}
                    className="bg-white border border-gray-200 rounded-lg p-4 hover:border-brand-600 hover:bg-blue-50 transition-colors"
                  >
                    <p className="font-semibold text-gray-900">{incentive.stateName}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {statusEmoji} {statusLabel}
                    </p>
                  </Link>
                );
              })}
          </div>

          <p className="text-sm text-gray-500">
            Or browse by tier in the tables above, or use the{" "}
            <Link href="/heat-pumps" className="text-brand-600 hover:underline">
              heat pump hub
            </Link>{" "}
            to search by state.
          </p>
        </div>
      </section>

      {/* ---- 10. BATTERIES TIE-IN ---- */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            What About Home Batteries?
          </h2>

          <p className="text-gray-700 leading-relaxed mb-4">
            If you are considering a heat pump, you may also be weighing home battery
            storage — especially in states with time-of-use rates or net metering. The
            federal battery tax credit (Section 25D) also expired at the end of 2025,
            which changes the economics significantly.
          </p>

          <p className="text-gray-700 leading-relaxed">
            <Link href="/battery" className="text-brand-600 hover:underline">
              Are home batteries worth it in 2026? →
            </Link>
          </p>
        </div>
      </section>

      {/* ---- 11. FAQ ---- */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            {faqJsonLd.mainEntity.map((faq, index) => (
              <div key={index} className="border-b border-gray-200 pb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {faq.name}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {faq.acceptedAnswer.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- 12. SEE ALSO ---- */}
      <section className="py-8 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-3">See also</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                href="/heat-pumps"
                className="text-brand-600 hover:underline"
              >
                All State Heat Pump Incentives — Hub Page
              </Link>
            </li>
            <li>
              <Link
                href="/federal-heat-pump-tax-credit-expired"
                className="text-brand-600 hover:underline"
              >
                Federal Heat Pump Tax Credits Ended — Full Explainer
              </Link>
            </li>
            <li>
              <Link
                href="/battery"
                className="text-brand-600 hover:underline"
              >
                Are Home Batteries Worth It in 2026?
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* ---- WHY REBATES VARY ---- */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Why Heat Pump Rebates Vary So Much by State
          </h2>

          <p className="text-gray-700 leading-relaxed mb-4">
            The gap between what New York pays an income-qualified household and what
            Ohio pays is not random. Four structural factors drive the differences.
          </p>

          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>Utility regulation model.</strong> States with strong public utility
            commissions (New York, Maryland, Massachusetts) can mandate that utilities
            fund energy efficiency programs through ratepayer charges. Deregulated states
            like Texas and Ohio leave incentive decisions to individual utilities, creating
            a patchwork where one utility territory has rebates and the next has none.
          </p>

          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>State climate policy.</strong> States with aggressive decarbonization
            goals (New York&apos;s Climate Leadership and Community Protection Act,
            Colorado&apos;s GHG Pollution Reduction Roadmap) dedicate state funding to
            electrification. States without those commitments rely entirely on IRA
            federal funding — which many have been slow to deploy.
          </p>

          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>IRA deployment speed.</strong> Every state received IRA HEAR and HOMES
            funding allocations. But states had to apply to the Department of Energy,
            build administrative infrastructure, and select program administrators. Some
            (Wisconsin, Colorado, North Carolina) moved fast. Others (Florida, Texas, Ohio)
            have not launched programs despite receiving hundreds of millions. A few (South
            Dakota, Idaho) declined the money outright.
          </p>

          <p className="text-gray-700 leading-relaxed">
            <strong>Heating fuel mix.</strong> States where homes primarily heat with oil
            or propane (Maine, Vermont, New Hampshire) tend to have stronger heat pump
            programs because the economics of switching are clearer. States where natural
            gas is cheap and dominant (Texas, Oklahoma, Kansas) have less political and
            economic incentive to fund electrification programs.
          </p>
        </div>
      </section>

      {/* ---- 13. METHODOLOGY ---- */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Methodology &amp; Sources</h2>

          <p className="text-gray-700 leading-relaxed mb-4">
            State tier rankings are based on the realistic maximum rebate available to a
            homeowner installing a ducted air-source heat pump system in 2027. Program
            status, dollar amounts, and eligibility rules are verified on each state&apos;s
            own guide, against official state energy office websites, utility program
            pages, and IRS guidance; the tier notes here restate those findings.
          </p>

          <p className="text-gray-700 leading-relaxed mb-4">
            Tier placement reflects editorial judgment — not just the &ldquo;status&rdquo;
            field in program databases. A state marked &ldquo;open&rdquo; may still have
            limited practical value if programs are restricted to narrow income bands or
            specific utility territories.
          </p>

          <p className="text-gray-700 leading-relaxed">
            <Link href="/about" className="text-brand-600 hover:underline">
              Read our full verification methodology →
            </Link>
          </p>
        </div>
      </section>

      {/* ---- AUTHOR BLOCK ---- */}
      <section className="py-8 bg-gray-50">
        <div className="container-narrow">
          <div className="bg-white border border-gray-200 rounded-lg p-5">
            <p className="text-sm text-gray-500 mb-1">About this guide</p>
            <p className="text-gray-700 leading-relaxed">
              Researched and maintained by Giniw at{" "}
              <Link href="/" className="text-brand-600 hover:underline">
                Home Energy Basics
              </Link>
              , an independent guide tracking U.S. heat pump rebates and home
              electrification incentives. Every rebate amount, program status,
              and source link is verified against official state, utility, and
              federal program pages before publishing.{" "}
              <Link href="/about" className="text-brand-600 hover:underline">
                See our verification methodology
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* ---- 14. DISCLAIMER ---- */}
      <section className="py-8">
        <div className="container-narrow">
          <div className="bg-gray-100 rounded-lg p-6">
            <p className="text-gray-500 text-xs leading-relaxed">
              <strong>Disclaimer:</strong> This page summarizes heat pump rebates and
              incentives available across U.S. states in 2027. It does not calculate savings,
              guarantee eligibility, or represent any incentive program. Tier rankings
              reflect editorial judgment based on verified data and may not capture every
              local program or recent change. We verify status regularly but programs can
              change without notice. Always confirm current amounts and eligibility with
              your state energy office, utility, and contractor before making decisions.
            </p>
          </div>
          <div className="mt-6 text-center">
            <Link
              href="/heat-pumps"
              className="text-brand-600 hover:underline text-sm"
            >
              ← Back to Heat Pumps overview
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

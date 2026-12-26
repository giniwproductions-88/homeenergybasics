import Link from "next/link";
import type { Metadata } from "next";
import { incentives, formatDate } from "@/data/incentives";
import StatusCard from "@/components/StatusCard";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "Texas Heat Pump Rebates 2026: Up to $3,500, Depending on Your Utility | Home Energy Basics",
  description:
    "Texas has no statewide heat pump rebate. SWEPCO pays up to $3,500, Austin Energy $650–$1,600, CPS Energy $90–$310 a ton. Oncor’s 2026 money is gone.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/tx",
  },
  openGraph: {
    title: "Texas Heat Pump Rebates 2026: Up to $3,500, Depending on Your Utility",
    description:
      "Texas has no statewide heat pump rebate. SWEPCO pays up to $3,500, Austin Energy $650–$1,600, CPS Energy $90–$310 a ton. Oncor’s 2026 money is gone.",
    url: "https://homeenergybasics.com/heat-pumps/states/tx",
    type: "article",
    publishedTime: "2026-03-22T13:43:35-05:00",
    modifiedTime: `${incentives.TX.lastUpdated}T00:00:00Z`,
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What heat pump rebates are available in Texas in 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Texas has no statewide heat pump rebate, so it depends on your electric utility. SWEPCO pays up to $3,500 through an approved contractor. Austin Energy pays $650–$950 for a heat pump alone, or $1,000–$1,600 in a whole-home project. CPS Energy in San Antonio pays $90–$310 a ton, and CenterPoint in Houston starts at $200. The other city utilities and co-ops on this page pay $100–$2,500. Oncor, AEP Texas, TNMP and Entergy Texas are closed for 2026.",
      },
    },
    {
      "@type": "Question",
      name: "Which Texas utility pays the most for a heat pump?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "SWEPCO has the highest maximum without an income limit, up to $3,500. Denton Municipal Electric is next, at $2,000–$2,500 for a central heat pump. In San Antonio, CPS Energy’s Casa Verde program can pay more if you’re income-qualified. It pays $345–$930 a ton, so a 4-ton system at the top rate gets $3,720. You can only use the rebate from the utility that serves your home, so check the table for yours.",
      },
    },
    {
      "@type": "Question",
      name: "When will Texas open HOMES and HEAR rebates?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "There is no date yet. Texas was allocated $690 million, and the State Energy Conservation Office (SECO) hired APTIM Federal Services in April 2026 to help design and run the programs. SECO says it will set a launch date once it has approval from the U.S. Department of Energy. It advises against signing any agreement for these rebates before launch.",
      },
    },
    {
      "@type": "Question",
      name: "Can I combine a utility rebate with HOMES or HEAR?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Not today, because HOMES and HEAR haven’t opened in Texas. Texas hasn’t published its own rules yet, so plan on your utility rebate alone.",
      },
    },
    {
      "@type": "Question",
      name: "What is the difference between a TDU and a REP in Texas?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Your TDU is the company that delivers your electricity, such as Oncor, CenterPoint, AEP Texas or TNMP. Your REP is the company that sells it to you. Heat pump rebates come from the delivery company, so switching your REP doesn’t change which rebate you can get.",
      },
    },
    {
      "@type": "Question",
      name: "What SEER2 rating do I need for a Texas rebate?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on your utility. A heat pump rated 15.3 SEER2 meets the SEER2 minimum at Austin Energy, CPS Energy, CenterPoint, Garland, Kerrville and Brownsville. GVEC needs 17 and New Braunfels needs 18. Many utilities also set minimums for EER2 or HSPF2, and higher ratings often pay more.",
      },
    },
  ],
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Texas Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-22T13:43:35-05:00",
  dateModified: `${incentives.TX.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/tx",
};

const openRebates: { utility: string; area?: string; rebate: string; rules: string; ends: string }[] = [
  {
    utility: "Austin Energy",
    rebate: "$650–$950 alone; $1,000–$1,600 in a whole-home project",
    rules: "Participating contractor; home 10+ years old. For the rebate alone, the old system must also be 10+ years old and your contractor must apply within 90 days. Ask about backup heat strips (see below)",
    ends: "While money lasts; 0% loan ends Sept 30, 2027",
  },
  {
    utility: "CPS Energy",
    area: "San Antonio and nearby areas",
    rebate: "$90–$275 a ton if your system failed; $115–$310 a ton if it still works",
    rules: "At least 14.3 SEER2; one-for-one replacement in an existing home; Texas-licensed contractor; apply within 30 days",
    ends: "Jan 31, 2027, or when the money runs out",
  },
  {
    utility: "CPS Casa Verde (income-qualified)",
    area: "San Antonio and nearby areas",
    rebate: "$345–$930 a ton, plus $200 if the AC is over 15 years old or the heat pump is over 10",
    rules: "Apply first, because CPS must approve the work; contractor must be registered with the program; current system must still work",
    ends: "Funded through July 31, 2027",
  },
  {
    utility: "SWEPCO",
    area: "East Texas and part of the Panhandle",
    rebate: "Up to $3,500",
    rules: "Approved contractor; amount shown in your quote",
    ends: "No date given",
  },
  {
    utility: "CenterPoint",
    area: "Greater Houston",
    rebate: "Starts at $200 and may go up depending on the installation",
    rules: "15.2 SEER2; participating contractor takes it off the invoice",
    ends: "No date given",
  },
  {
    utility: "El Paso Electric",
    area: "Its Texas customers only",
    rebate: "$20–$370; $25–$476 if income-qualified",
    rules: "Licensed contractor; buy and install in the current program year; apply within 45 days of the invoice or completion",
    ends: "Dec 31, 2026, or when the money runs out",
  },
  {
    utility: "Denton Municipal Electric",
    rebate: "$2,000 (1–2.5 tons); $2,500 (3–5 tons); mini-split 30%, up to $750",
    rules: "15.2 SEER2; existing homes only; registered installer; replace both the outdoor unit and evaporator coil; city permit and inspection; apply within 90 days",
    ends: "Until funds run out",
  },
  {
    utility: "New Braunfels Utilities",
    rebate: "$550–$1,150; mini-split $200",
    rules: "18 SEER2; mini-splits must be ENERGY STAR; apply within one year",
    ends: "No date given",
  },
  {
    utility: "Garland Power & Light",
    rebate: "$700–$900",
    rules: "15.3 SEER2; replace the whole system; city permit; apply within 30 days",
    ends: "Sept 30, 2027, or when the money runs out",
  },
  {
    utility: "College Station Utilities",
    rebate: "$600–$800",
    rules: "16 SEER; existing homes only; replace both the indoor coil and outdoor unit; city inspection",
    ends: "No date given",
  },
  {
    utility: "Kerrville (KPUB)",
    area: "Kerrville, Ingram, Hunt, Center Point and nearby Kerr County",
    rebate: "$350–$450; mini-split $200",
    rules: "15.3 SEER2",
    ends: "Sept 30, 2027, or when the money runs out",
  },
  {
    utility: "Brownsville (BPUB)",
    rebate: "$350–$400",
    rules: "14.3 SEER2; third-party rater must approve the installation; apply within 45 days",
    ends: "Sept 30, 2027, or when the money runs out",
  },
  {
    utility: "GVEC",
    area: "13 South Central Texas counties",
    rebate: "$650",
    rules: "17 SEER2; all-electric; no mini-splits; load calculation (Manual J) required",
    ends: "No date given",
  },
  {
    utility: "Magic Valley",
    area: "Rio Grande Valley",
    rebate: "$400–$600",
    rules: "Must replace a ducted system; apply within 30 days",
    ends: "Install by Dec 31 each year",
  },
  {
    utility: "Wise",
    area: "Clay, Cooke, Denton, Jack, Montague, Parker and Wise counties",
    rebate: "$200; $400–$600 replacing strip heat",
    rules: "16+ SEER to replace strip heat, 18+ otherwise; contact them before work starts",
    ends: "No date given",
  },
  {
    utility: "Farmers",
    area: "12 Northeast Texas counties",
    rebate: "$500; mini-split $250",
    rules: "19 SEER; ducted must replace ducted, and mini-split must replace mini-split; buy in 2026",
    ends: "Apply by Dec 31, 2026, or when the money runs out",
  },
  {
    utility: "Medina",
    area: "17 counties, including Medina, Uvalde and Webb",
    rebate: "$400",
    rules: "18 SEER; apply within 30 days",
    ends: "No date given",
  },
  {
    utility: "MidSouth",
    area: "Offices in Navasota and Montgomery",
    rebate: "$200–$400",
    rules: "15 SEER; usually one reward category a year; apply within 90 days",
    ends: "While money lasts",
  },
  {
    utility: "United",
    area: "14 North Texas counties, including Erath, Hood and Johnson",
    rebate: "$200",
    rules: "16.2 SEER2, or geothermal; apply within 60 days",
    ends: "While 2026 money lasts",
  },
  {
    utility: "Tri-County",
    area: "16 North Texas counties",
    rebate: "Up to $200",
    rules: "15.2 SEER2; mini-split 19 SEER2",
    ends: "While 2026 money lasts",
  },
  {
    utility: "Heart of Texas",
    area: "Bell, Bosque, Coryell, Falls, Hamilton, McLennan and Milam counties",
    rebate: "$100–$200",
    rules: "15 SEER; all-electric; send invoices and receipts in the same calendar year as the work",
    ends: "While money lasts",
  },
  {
    utility: "Bartlett",
    area: "Bell, Burleson, Lee, Milam and Williamson counties",
    rebate: "$100–$200",
    rules: "15 SEER; all-electric home; replacements only; apply within 60 days",
    ends: "While money lasts",
  },
  {
    utility: "Fayette",
    area: "Austin, Bastrop, Colorado, Fayette, Lavaca, Lee and Washington counties",
    rebate: "$150",
    rules: "14 SEER; apply within six months",
    ends: "No date given",
  },
  {
    utility: "Southwest Rural",
    area: "North central Texas",
    rebate: "$200 for a new home or replacing gas heat; $100 replacing an electric unit",
    rules: "Limited money",
    ends: "No date given",
  },
];

const closedRebates: { utility: string; area: string; amount: string; paidTo: string; status: string }[] = [
  {
    utility: "Oncor",
    area: "Dallas–Fort Worth and parts of West, Central and East Texas",
    amount: "Capped at $2,000 (2 tons) to $3,400 (5 tons)",
    paidTo: "Contractor, who decides how much to pass on",
    status: "Money gone; check back January 2027",
  },
  {
    utility: "AEP Texas",
    area: "South and West Texas",
    amount: "Failed system: $200–$450, or $500–$1,000 replacing an electric furnace (AEP’s table doesn’t say per ton or per system). Early replacement: $300–$800 a ton, or $700–$1,200 a ton replacing an electric furnace",
    paidTo: "Contractor, who doesn’t have to pass it on",
    status: "Ended Nov 30, 2026",
  },
  {
    utility: "TNMP",
    area: "Parts of North-Central, Gulf Coast and West Texas",
    amount: "Central: $50–$300 a ton, or $1,400–$2,200 per system replacing electric resistance heat (less in multifamily buildings). Mini-split: $75–$400 a ton, or $250–$750 a ton replacing electric resistance heat",
    paidTo: "Contractor, who doesn’t have to pass it on",
    status: "Ended Nov 30, 2026",
  },
  {
    utility: "Entergy Texas",
    area: "Southeast Texas",
    amount: "$80–$1,080 by size and efficiency; three times that replacing electric resistance heat",
    paidTo: "Distributor; ask your installer",
    status: "Paperwork was due Dec 1, 2026",
  },
];

export default function TexasPage() {
  const txIncentive = incentives.TX;
  const formattedDate = formatDate(txIncentive.lastVerified);

  return (
    <>
      <JsonLd data={faqJsonLd} />
      <JsonLd data={articleJsonLd} />

      {/* 1. HERO */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-12">
        <div className="container-narrow">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-brand-600">Home</Link>
            {" "}/{" "}
            <Link href="/heat-pumps" className="hover:text-brand-600">Heat Pumps</Link>
            {" "}/ Texas
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Texas Heat Pump Rebates &amp; Incentives (2026)
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Texas has no statewide heat pump rebate, so what you get depends on your electric utility. SWEPCO pays <strong>up to $3,500</strong>, Austin Energy <strong>$650–$1,600</strong>, and CPS Energy in San Antonio <strong>$90–$310 a ton</strong>. Replacing electric resistance heat, such as an electric furnace or heat strips, often pays the most. Oncor, AEP Texas, TNMP and Entergy Texas are closed for 2026, and 2027 amounts aren&apos;t out. This page leaves out some co-ops, so ask yours.
          </p>
          <p className="text-sm text-gray-500">
            {txIncentive.lastUpdated === txIncentive.lastVerified ? (
              <>Updated and sources last checked {formattedDate}</>
            ) : (
              <>Updated {formatDate(txIncentive.lastUpdated)} · Sources last checked {formattedDate}</>
            )}
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Rates and program availability may change after this date.
          </p>
        </div>
      </section>

      {/* 2. STATUS CARD */}
      <section className="py-8">
        <div className="container-narrow">
          <StatusCard incentive={txIncentive} />
        </div>
      </section>

      {/* 3. SHORT VERSION */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">The short version</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">&#10003; Your utility is where the money is</p>
              <p className="text-sm text-green-900">SWEPCO pays up to $3,500 through an approved contractor. Denton Municipal Electric pays $2,000–$2,500 for a central heat pump. Austin Energy pays $650–$950 for a heat pump alone, or $1,000–$1,600 in a whole-home project with a loan as low as 0% if you qualify.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">&#10003; Replacing electric resistance heat often pays the most</p>
              <p className="text-sm text-green-900">Wise co-op pays $400–$600 for it, against $200 for other heat pumps. In 2026, TNMP paid $1,400–$2,200 per system and Entergy Texas paid three times its normal amount.</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">&#9888; Four big utilities are closed for 2026</p>
              <p className="text-sm text-amber-900">These are Oncor, AEP Texas, TNMP and Entergy Texas. Oncor says to check back in January 2027.</p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <p className="font-semibold text-red-800 mb-1">&#10007; Federal tax credits have ended</p>
              <p className="text-sm text-red-900">Nothing installed after December 31, 2025 qualifies.</p>
            </div>
            <div className="md:col-span-2 bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">&#9888; HOMES and HEAR: $690 million, not open yet</p>
              <p className="text-sm text-amber-900">The state says there are no approved contractors and advises against signing any agreement for these rebates before launch. Under a federal notice effective May 29, 2026, HEAR can&apos;t pay to replace a gas, propane or oil heating system. Federal rules do let you keep that system and add a heat pump, but Texas hasn&apos;t published its own rules yet. Texas must follow the federal notice when it launches.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. REBATE TABLE */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Texas heat pump rebates by utility</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Find the company that delivers your electricity. If your bill comes from a retail electric provider (REP), look for the delivery company, also called a TDU, on the bill. Rebates come from the delivery company, so switching your REP doesn&apos;t change which one you can get.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Open now</h3>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm bg-white">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Utility</th>
                  <th className="text-left p-3 font-semibold">Heat pump rebate</th>
                  <th className="text-left p-3 font-semibold">Main rules</th>
                  <th className="text-left p-3 font-semibold">Ends</th>
                </tr>
              </thead>
              <tbody>
                {openRebates.map((row) => (
                  <tr key={row.utility} className="border-b align-top">
                    <td className="p-3">
                      <span className="font-semibold">{row.utility}</span>
                      {row.area && <span className="block text-xs text-gray-500">{row.area}</span>}
                    </td>
                    <td className="p-3 font-semibold">{row.rebate}</td>
                    <td className="p-3">{row.rules}</td>
                    <td className="p-3">{row.ends}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            Denton Municipal Electric&apos;s money starts fresh each October 1 and lasts until funds run out, so check with the utility before you buy.
          </p>
          <p className="text-gray-700 leading-relaxed mb-8">
            <strong>Heat pump water heaters have separate rebates.</strong> SWEPCO pays $1,650, as a prepaid gift card. Austin Energy pays $1,000. El Paso Electric pays $300, or $400 if you&apos;re income-qualified, through December 31, 2026 or until the money runs out. Kerrville pays $300, Magic Valley $250 and United $150. Denton pays 30% of the invoice, up to $300. CenterPoint also offers one, so ask for the amount. Check the size limits and deadlines before you buy. El Paso Electric only covers tanks of 55 gallons or less, and Magic Valley gives you 30 days from purchase to apply.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-1">Closed for 2026</h3>
          <p className="text-gray-700 leading-relaxed mb-3">2026 amounts are only a guide. 2027 amounts aren&apos;t out.</p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm bg-white">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Utility</th>
                  <th className="text-left p-3 font-semibold">2026 heat pump amount</th>
                  <th className="text-left p-3 font-semibold">Who got paid</th>
                  <th className="text-left p-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {closedRebates.map((row) => (
                  <tr key={row.utility} className="border-b align-top">
                    <td className="p-3">
                      <span className="font-semibold">{row.utility}</span>
                      <span className="block text-xs text-gray-500">{row.area}</span>
                    </td>
                    <td className="p-3">{row.amount}</td>
                    <td className="p-3">{row.paidTo}</td>
                    <td className="p-3">{row.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-600">
            AEP Texas and TNMP paid more for low-income homes. CoServ says it has no rebates. If you have Xcel Energy, Lubbock Power &amp; Light or a utility not listed here, ask your utility.
          </p>
        </div>
      </section>

      {/* 5. UTILITY PROGRAMS DETAIL */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">The bigger programs in detail</h2>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Austin Energy</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            You can get a heat pump rebate two ways. On its own, a heat pump earns <strong>$650, $750 or $950</strong>, depending on its efficiency. In a Home Energy Savings whole-home project with at least three upgrades, it earns <strong>$1,000, $1,300 or $1,600</strong>. If you take the first one and join Home Energy Savings within six months, you could get another $200.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Your home must be at least 10 years old and a participating contractor must do the work. Mobile and manufactured homes can&apos;t use the whole-home project. For the heat pump rebate on its own, the system you&apos;re replacing must also be at least 10 years old, and your contractor must apply within 90 days of installation. Replace the whole system, including the indoor coil and the furnace or air handler. If the old system got a rebate in the last 10 years, the new one won&apos;t qualify.
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-4">
            <p className="font-semibold text-amber-800 mb-1">&#9888; Ask about backup heat strips</p>
            <p className="text-sm text-amber-900">Austin Energy says &quot;Air conditioning systems with electric resistance heating elements do not qualify.&quot; If your new heat pump would come with backup heat strips, ask Austin Energy whether it qualifies before you sign.</p>
          </div>
          <p className="text-gray-700 leading-relaxed mb-8">
            Home Energy Savings also comes with a loan from Velocity Credit Union at rates as low as 0%, through September 30, 2027. You need a credit score of at least 600, at least three upgrades and enough projected energy savings.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">CPS Energy (San Antonio)</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            CPS pays by the ton, and more efficient systems earn more. You get <strong>$115–$310 a ton</strong> if your old system still works, and <strong>$90–$275 a ton</strong> if it failed. For the higher amount, the old heat pump must be under 20 years old, or the old central system under 25. Take photos and write down its model and serial numbers before it&apos;s removed, because CPS pays the lower amount if that information is missing.
          </p>
          <p className="text-gray-700 leading-relaxed mb-8">
            The work must be finished by January 31, 2027, and your application is due within 30 days after that work is done. Any Texas-licensed heating and cooling contractor can do it. Inside San Antonio city limits, you also need the permit number. <strong>Casa Verde</strong> is a separate CPS program for lower-income homes, and its rules are stricter. It pays $345–$930 a ton to replace a system that still works, but you have to apply first, use a contractor registered with the program (CPS calls them Trade Allies) and wait for CPS to approve the work.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">SWEPCO and CenterPoint</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>SWEPCO</strong> helps pay for a new or replacement heat pump in Texas, up to $3,500. Start with one of its approved contractors. The rebate appears in your quote, and you can turn the quote down.
          </p>
          <p className="text-gray-700 leading-relaxed mb-8">
            <strong>CenterPoint</strong>&apos;s rebate starts at $200 and may go up depending on the installation. Heat pumps and mini-splits both qualify at 15.2 SEER2 or higher. A participating contractor takes the rebate off your invoice.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">If your utility is closed for 2026</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Oncor&apos;s programs normally run February through November. In 2026 it paid the contractor, not the homeowner, so ask how much of the rebate you&apos;ll get before you sign. Its 2026 rules also turned down projects where the old system came out before the paperwork was signed. If you can wait for a 2027 rebate, keep the old system in place until your contractor says the paperwork is done.
          </p>
          <p className="text-gray-700 leading-relaxed">
            AEP Texas and TNMP also paid the contractor. Entergy Texas paid the equipment distributor, so ask your installer about it.
          </p>
        </div>
      </section>

      {/* 6. HOMES AND HEAR */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">HOMES and HEAR: $690 million, not open yet</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Texas was allocated <strong>$690 million</strong> for two federal rebate programs: about $346 million for HOMES and $344 million for HEAR. The State Energy Conservation Office (SECO) is in charge of both. In April 2026, it hired APTIM Federal Services to help design and run them. SECO says it will set a launch date once it has approval from the U.S. Department of Energy (DOE).
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm bg-white">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Program</th>
                  <th className="text-left p-3 font-semibold">Who it&apos;s for</th>
                  <th className="text-left p-3 font-semibold">What Texas says it could pay</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3 font-semibold">HOMES</td>
                  <td className="p-3">Households of all income levels</td>
                  <td className="p-3">Up to $8,000, based on income and expected energy savings</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3 font-semibold">HEAR</td>
                  <td className="p-3">Income-qualified households</td>
                  <td className="p-3">Up to $14,000 per household for efficient electric appliances and related upgrades</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-amber-800 mb-1">&#9888; Don&apos;t sign a contract based on these rebates</p>
            <p className="text-sm text-amber-900">SECO says there are no approved contractors yet. It strongly advises against signing any agreement tied to HOMES or HEAR until the programs launch and it publishes a list of approved contractors.</p>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">What the federal rules already say</h3>
          <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed">
            <li><strong>Gas, propane and oil heat:</strong> HEAR can&apos;t pay to replace it. A DOE notice effective May 29, 2026 limits HEAR in existing homes to replacing electric equipment with more efficient electric equipment, and Texas must follow it when it launches.</li>
            <li><strong>Keeping your current system:</strong> Federal rules do let you keep a gas, propane or oil system and add a heat pump, but Texas hasn&apos;t published its own rules yet.</li>
            <li><strong>Insulation first:</strong> For HEAR, a home that needs insulation or air sealing has to do that work before it gets a heat pump rebate.</li>
            <li><strong>Work done before launch:</strong> HEAR can&apos;t pay for it. HOMES can cover work begun on or after August 16, 2022 if it meets both state and federal rules, so wait for the Texas rules before you count on it.</li>
          </ul>
        </div>
      </section>

      {/* 7. FEDERAL EXPIRED */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Federal tax credits have ended</h2>
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <p className="text-red-900 leading-relaxed">
              <strong>Section 25C</strong>, which paid up to $2,000 a year for a heat pump, and <strong>Section 25D</strong>, the clean energy credit, both ended December 31, 2025. The installation date is what counts, so a system bought in 2025 and installed in 2026 gets no credit. For more details, see our{" "}
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
                federal heat pump tax credit explainer
              </Link>.
            </p>
          </div>
          <p className="text-gray-700 leading-relaxed">
            If your installation was finished by December 31, 2025, you may still be able to claim it on your 2025 tax return.
          </p>
        </div>
      </section>

      {/* 8. STACKING */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What you can combine in Texas</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            For most homes, the answer today is one utility rebate. It comes from the utility that serves your home, and HOMES, HEAR and the federal tax credits can&apos;t add to it right now.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed mb-8">
            <li><strong>Austin Energy:</strong> count the heat pump once, either on its own or in a whole-home project. A whole-home project can add rebates for other work, such as insulation and duct sealing.</li>
            <li><strong>CPS Energy:</strong> ask before you count on both the regular rebate and Casa Verde for the same heat pump.</li>
          </ul>

          <div className="bg-gray-100 rounded-lg p-5">
            <p className="font-semibold text-gray-900 mb-1">What you&apos;ll actually pay</p>
            <p className="text-sm text-gray-700">
              We estimate <strong>$12,000–$18,000</strong> installed for a typical ducted whole-home heat pump. That&apos;s our own estimate, and{" "}
              <Link href="/heat-pumps/cost" className="text-brand-600 hover:underline">our cost guide</Link>{" "}
              explains it. SWEPCO&apos;s full $3,500 would bring that to <strong>$8,500–$14,500</strong>. With no rebate, you pay full price.
            </p>
          </div>
        </div>
      </section>

      {/* 9. LOW-INCOME HELP */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Help for lower-income homes</h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed mb-6">
            <li><strong>Weatherization Assistance Program:</strong> for households at or below 200% of the federal poverty guidelines. It covers insulation, sealing and duct work, and can repair or replace inefficient heating and cooling systems. The Texas Department of Housing and Community Affairs (TDHCA) runs it through local agencies.</li>
            <li><strong>Comprehensive Energy Assistance Program (CEAP):</strong> helps low-income households with energy costs, through local agencies covering all 254 counties.</li>
            <li><strong>CPS Casa Verde (San Antonio):</strong> $345–$930 a ton toward replacing a working heat pump or AC, plus help with other approved work.</li>
            <li><strong>Austin Energy Weatherization Assistance:</strong> free home energy improvements for customers in its Customer Assistance Program, or on its Medically Vulnerable Registry with income under its limit. Homes in the program can also get a rebate and 0% financing on a new air conditioning system. Limits on home size, age and value apply.</li>
            <li><strong>SWEPCO Texas Weatherization:</strong> insulation, LED lighting and air sealing, at no cost for households that meet its income limits.</li>
            <li><strong>Oncor Low-Income Weatherization:</strong> its 2026 money is gone. Oncor says to check back in January 2027.</li>
          </ul>

          <div className="bg-green-50 border border-green-200 rounded-lg p-5">
            <p className="font-semibold text-green-800 mb-1">&#10003; Who gets the most from Texas rebates</p>
            <ul className="text-sm text-green-900 space-y-1">
              <li>SWEPCO customers, with up to $3,500</li>
              <li>Denton Municipal Electric customers, with $2,000–$2,500 for a central heat pump</li>
              <li>Austin Energy customers doing a whole-home project, with $1,000–$1,600 for the heat pump and a 0% loan if they qualify</li>
              <li>Homes replacing an electric furnace or heat strips, where the utility pays extra for it</li>
              <li>CPS Energy customers who qualify for Casa Verde</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 10. CHOOSING A HEAT PUMP */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Choosing a heat pump that qualifies</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            SEER2 measures cooling efficiency, and a higher number is better. A heat pump rated <strong>15.3 SEER2</strong> meets the SEER2 minimum at Austin Energy, CPS Energy, CenterPoint, Garland, Kerrville and Brownsville. GVEC needs 17 and New Braunfels needs 18. Many utilities also set minimums for EER2 or HSPF2, so ask your contractor for the AHRI certificate and compare it with your utility&apos;s list.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Some co-ops still use the older SEER rating, which gives the same system a higher number. Garland, for example, treats 16 SEER and 15.3 SEER2 as the same level.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Considering pairing a heat pump with battery storage?{" "}
            <Link href="/battery" className="text-brand-600 hover:underline">
              See our guide to whether home batteries are worth it in 2026
            </Link>.
          </p>
        </div>
      </section>

      {/* 11. HOW TO APPLY */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How to get a Texas heat pump rebate</h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
              <div>
                <p className="font-semibold text-gray-900">Find your utility</p>
                <p className="text-sm text-gray-700">Check your electric bill for the company that delivers your power, then find it in the table above.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
              <div>
                <p className="font-semibold text-gray-900">Call before you sign</p>
                <p className="text-sm text-gray-700">Ask whether money is left, whether your current system and the new one both qualify, and whether you need a contractor from the utility&apos;s list.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
              <div>
                <p className="font-semibold text-gray-900">Record your old system before it goes</p>
                <p className="text-sm text-gray-700">Take photos and write down the model and serial numbers. If your heat is electric resistance, make sure the paperwork says so, because that can raise the rebate.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">4</div>
              <div>
                <p className="font-semibold text-gray-900">Apply on time</p>
                <p className="text-sm text-gray-700">Some utilities give you only 30 days. Keep the invoice and the AHRI certificate, and ask who sends in the application, you or your contractor.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. WHAT TO WATCH */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What to watch for in Texas</h2>
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">2027 utility rebates</p>
              <p className="text-sm text-gray-600 mt-1">Oncor says to check back in January 2027. AEP Texas, TNMP and Entergy Texas also ended their 2026 programs, so ask them for 2027 amounts before you buy.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Programs with an end date coming up</p>
              <p className="text-sm text-gray-600 mt-1">El Paso Electric and Farmers end their 2026 rebates on December 31, 2026. Magic Valley&apos;s program year ends that day too, and Heart of Texas needs invoices and receipts in the same calendar year as the work. CPS Energy&apos;s current rebates end January 31, 2027.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">HOMES and HEAR</p>
              <p className="text-sm text-gray-600 mt-1">Watch SECO&apos;s website for a launch date, the state&apos;s own rules and the list of approved contractors.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Austin Energy&apos;s 0% loan</p>
              <p className="text-sm text-gray-600 mt-1">The current offer runs through September 30, 2027.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 13. FAQ */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Frequently asked questions</h2>
          <div className="space-y-6">
            {faqJsonLd.mainEntity.map((faq: { name: string; acceptedAnswer: { text: string } }, index: number) => (
              <div key={index} className="border-b border-gray-200 pb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{faq.name}</h3>
                <p className="text-gray-700 leading-relaxed">{faq.acceptedAnswer.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 14. SEE ALSO */}
      <section className="py-8 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-3">See also</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/heat-pumps/states/la" className="text-brand-600 hover:underline">
                Louisiana Heat Pump Rebates 2026
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/nm" className="text-brand-600 hover:underline">
                New Mexico Heat Pump Rebates 2026
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/ok" className="text-brand-600 hover:underline">
                Oklahoma Heat Pump Rebates 2026
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/ar" className="text-brand-600 hover:underline">
                Arkansas Heat Pump Rebates 2026
              </Link>
            </li>
            <li>
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
                Federal Heat Pump Tax Credits Ended &mdash; What It Means
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps" className="text-brand-600 hover:underline">
                All State Heat Pump Incentives
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* 15. SOURCES */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Sources</h2>
          <ul className="space-y-2 text-sm">
            {txIncentive.sources.map((source: { label: string; url: string }, index: number) => (
              <li key={index}>
                <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 16. DISCLAIMER */}
      <section className="py-8">
        <div className="container-narrow">
          <div className="bg-gray-100 rounded-lg p-6">
            <p className="text-gray-500 text-xs leading-relaxed">
              <strong>Disclaimer:</strong> This page covers the main utility and federally funded heat pump incentives available to Texas homeowners in 2026. It does not calculate savings, guarantee eligibility, or represent any incentive program. Rebates vary by utility and can change without notice. Always confirm current amounts and eligibility with your utility and your contractor before making decisions.
            </p>
          </div>
          <p className="text-sm text-gray-600 mt-4">
            See how this state compares &rarr;{" "}
            <Link
              href="/heat-pumps/rebates-by-state"
              className="text-brand-600 hover:underline"
            >
              Heat Pump Rebates by State (2026)
            </Link>
          </p>
          <div className="mt-6 text-center">
            <Link href="/heat-pumps" className="text-brand-600 hover:underline text-sm">
              &#8592; Back to Heat Pumps overview
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

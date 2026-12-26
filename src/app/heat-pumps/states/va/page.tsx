import Link from "next/link";
import type { Metadata } from "next";
import { incentives, formatDate } from "@/data/incentives";
import StatusCard from "@/components/StatusCard";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "Virginia Heat Pump Rebates 2026: Up to $2,000, Depending on Your Utility | Home Energy Basics",
  description:
    "Washington Gas pays up to $2,000 for a dual-fuel heat pump. Dominion pays $1,000–$1,500 to swap baseboard heat for an air-source heat pump through Dec 31, 2026. Federal credits ended; HEAR and HOMES haven't launched.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/va",
  },
  openGraph: {
    title: "Virginia Heat Pump Rebates 2026",
    description:
      "Utility heat pump rebates of up to $2,000 from Washington Gas, Dominion, Appalachian Power and TVA power companies, and where Virginia's HEAR and HOMES programs stand after federal credits expired.",
    url: "https://homeenergybasics.com/heat-pumps/states/va",
    type: "article",
    publishedTime: "2026-03-22T17:32:39-05:00",
    modifiedTime: `${incentives.VA.lastUpdated}T00:00:00Z`,
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Virginia Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-22T17:32:39-05:00",
  dateModified: `${incentives.VA.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/va",
};

export default function VirginiaPage() {
  const vaIncentive = incentives.VA;
  const formattedDate = formatDate(vaIncentive.lastVerified);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What heat pump rebates are available in Virginia in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Virginia\u2019s heat pump rebates in 2026 come from utilities. Washington Gas pays $2,000 for a dual-fuel heat pump with a new 95% AFUE furnace, or $1,400 with an existing 90% AFUE furnace, when it replaces central air conditioning. Dominion Energy\u2019s Home Energy Evaluation program pays $1,000\u2013$1,500 to replace electric baseboard heat with an air-source heat pump and $156\u2013$312 for a heat pump upgrade. Appalachian Power pays $300\u2013$400 for ductless mini-splits. The Dominion and Appalachian Power programs end December 31, 2026, and neither utility has posted 2027 amounts. Federal Section 25C and 25D tax credits ended December 31, 2025, and Virginia\u2019s HEAR and HOMES rebates have not launched.",
        },
      },
      {
        "@type": "Question",
        name: "Is there a federal tax credit for heat pumps in Virginia in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. The federal Section 25C Energy Efficient Home Improvement Credit (up to $2,000 for heat pumps) and Section 25D Residential Clean Energy Credit (30% for geothermal) both expired December 31, 2025 under the One Big Beautiful Bill Act. There is no federal tax credit for heat pumps installed in 2026.",
        },
      },
      {
        "@type": "Question",
        name: "What happened to Virginia\u2019s HOMES and HEAR rebate programs?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Neither has launched. Virginia Energy submitted updated application materials to the U.S. Department of Energy in September 2026 and says it cannot estimate when the rebates will be available. Its proposed budgets are about $75.2 million for HEAR rebates and $75.6 million for HOMES rebates, subject to DOE approval. HEAR would pay up to $8,000 toward a heat pump and up to $14,000 per household, for households earning up to 150% of area median income. HOMES would pay up to $8,000 for projects modeled to save at least 20% of a home\u2019s energy.",
        },
      },
      {
        "@type": "Question",
        name: "Does Washington Gas offer heat pump rebates in Virginia?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Washington Gas pays $2,000 for a dual-fuel heat pump installed with a new 95% AFUE furnace, or $1,400 with an existing 90% AFUE furnace. The heat pump must be rated 15.2 SEER2. You must be replacing an existing central air conditioner; replacing an existing heat pump does not qualify. A Washington Gas network contractor completes the work. The system keeps a gas furnace for backup heat.",
        },
      },
      {
        "@type": "Question",
        name: "Can I stack Virginia heat pump rebates with state and federal programs?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "For a heat pump, the only stack we found right now is a utility rebate plus Charlottesville\u2019s city grant. There is no federal credit, and HEAR and HOMES have not launched. Virginia Energy says the two programs cannot pay for the same heat pump, though a household could use them for different purchases. HEAR is limited to households earning up to 150% of area median income. Under current DOE guidance it cannot pay to replace a non-electric appliance, but it may support a heat pump installed while the home keeps its existing fossil-fuel heating equipment. Virginia has not published how the programs will combine with utility rebates.",
        },
      },
    ],
  };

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
            {" "}/ Virginia
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Virginia Heat Pump Rebates &amp; Incentives (2026)
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Federal tax credits are gone, and Virginia&apos;s HEAR and HOMES rebates have not launched. Virginia Energy sent updated application materials to the U.S. Department of Energy in September 2026 and cannot give a launch date. What you can get now depends on your utility. Washington Gas pays up to <strong>$2,000</strong> for a dual-fuel heat pump that replaces central air conditioning. Dominion Energy pays <strong>$1,000–$1,500</strong> to replace electric baseboard heat with an air-source heat pump. Appalachian Power pays <strong>$300–$400</strong> for ductless mini-splits. Dominion&apos;s and Appalachian Power&apos;s current programs end <strong>December 31, 2026</strong>, and neither has posted 2027 amounts. None of the 11 electric cooperatives we checked lists its own heat pump rebate. Customers of Powell Valley Electric Cooperative and BVU Authority can use TVA&apos;s rebates (see below).
          </p>
          <p className="text-sm text-gray-500">
            {vaIncentive.lastUpdated === vaIncentive.lastVerified ? (
              <>Updated and sources last checked {formattedDate}</>
            ) : (
              <>Updated {formatDate(vaIncentive.lastUpdated)} · Sources last checked {formattedDate}</>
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
          <StatusCard incentive={vaIncentive} />
        </div>
      </section>

      {/* 3. SHORT VERSION */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">The Short Version</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Washington Gas</p>
              <p className="text-sm text-green-900">$2,000 for a dual-fuel heat pump with a new furnace, or $1,400 with an existing furnace. It must replace central air conditioning. The largest single heat pump rebate we found in Virginia.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Dominion Energy (through Dec 31, 2026)</p>
              <p className="text-sm text-green-900">Home Energy Evaluation program: $1,000–$1,500 to replace electric baseboard heat with an air-source heat pump, $156–$312 for a heat pump upgrade, $195 for a mini-split, $39 for a heat pump tune-up. Starts with an assessment by a participating contractor. Dominion says to stay tuned in January for a new program; amounts aren&apos;t posted yet.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Total Potential Savings</p>
              <p className="text-sm text-green-900">Where your utility offers one, a heat pump rebate runs $156–$2,000, depending on the utility and what the heat pump replaces. Many co-op members get none. Heat pump water heater rebates are separate. If HEAR launches, a household below 80% of area median income could get up to $8,000 toward a heat pump, as long as it isn&apos;t replacing gas, propane or oil heat, and up to $14,000 in total.</p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <p className="font-semibold text-red-800 mb-1">✗ Federal Tax Credits Expired</p>
              <p className="text-sm text-red-900">Section 25C ($2,000 for heat pumps) and Section 25D (30% for geothermal) both ended December 31, 2025. No replacement exists in 2026.</p>
            </div>
            <div className="md:col-span-2 bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">⚠ HEAR and HOMES: Not Launched, No Date</p>
              <p className="text-sm text-amber-900">Virginia Energy submitted updated application materials to DOE in September 2026 and cannot estimate a launch date. Its proposed rebate budgets are about $75.2 million for HEAR and $75.6 million for HOMES, subject to DOE approval. HEAR rebates can&apos;t be paid retroactively, and Virginia hasn&apos;t settled how HOMES will treat earlier projects. Do not count on these rebates when budgeting an installation now.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEDERAL EXPIRED — bg-gray-50 */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Federal Tax Credits Have Ended</h2>
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <p className="text-red-900 leading-relaxed">
              The One Big Beautiful Bill Act (signed July 4, 2025) terminated both major residential energy tax credits. <strong>Section 25C</strong> (30% of cost, up to $2,000 for heat pumps) is not allowed for property placed in service after <strong>December 31, 2025</strong>. <strong>Section 25D</strong> (30%, including geothermal heat pumps) is not allowed for expenditures made after December 31, 2025 — expenditures are treated as made when installation is completed, so even if you paid in 2025 but installation finished in 2026, no credit. If your equipment was installed on or before December 31, 2025, you can still claim it on your 2025 tax return using IRS Form 5695.
            </p>
          </div>
          <p className="text-gray-700 leading-relaxed">
            For full details on what changed, see our <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">Federal Heat Pump Tax Credits Ended</Link> guide.
          </p>
        </div>
      </section>

      {/* 5. HEAR / Primary — white */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">High Efficiency Appliance Rebates (HEAR)</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            HEAR is Virginia&apos;s name for the federal High-Efficiency Electric Home Rebates program. Virginia Energy runs it, and its proposed budget is about <strong>$75.2 million</strong> for HEAR rebates, subject to DOE approval. The program has not launched. Virginia Energy submitted updated application materials in September 2026 and says it cannot provide an estimated date. Its FAQ, last updated October 13, 2026, reflects DOE&apos;s updated program notices of May 29, 2026.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Who Would Qualify, and Can You Keep Gas?</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            Only households earning up to 150% of area median income (AMI) are eligible. Under current DOE guidance, HEAR cannot help pay to replace a non-electric appliance, so a heat pump that replaces a gas, propane or oil furnace as the home&apos;s heat would not qualify. HEAR may support a heat pump installed while the home keeps its existing fossil-fuel heating equipment. Heat pump projects need a limited professional energy assessment, and if the home&apos;s insulation and air sealing fall short, the household must also use an insulation rebate.
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Measure</th>
                  <th className="text-left p-3 font-semibold">≤80% AMI</th>
                  <th className="text-left p-3 font-semibold">80–150% AMI</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Heat pump (space)</td>
                  <td className="p-3 font-semibold">Up to $8,000 (up to 100% of cost)</td>
                  <td className="p-3 font-semibold">Up to $8,000 (up to 50% of cost)</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump water heater</td>
                  <td className="p-3 font-semibold">Up to $1,750</td>
                  <td className="p-3 font-semibold">Up to $1,750</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Electrical panel upgrade</td>
                  <td className="p-3 font-semibold">Up to $4,000</td>
                  <td className="p-3 font-semibold">Up to $4,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Insulation / air sealing</td>
                  <td className="p-3 font-semibold">Up to $1,600</td>
                  <td className="p-3 font-semibold">Up to $1,600</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3 text-gray-500">Above 150% AMI</td>
                  <td className="p-3 text-gray-500" colSpan={2}>Not eligible — utility rebates only</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
            The per-household cap is <strong>$14,000</strong> across all measures. The caps above are the federal limits Virginia Energy lists. The share of cost covered (up to 100% below 80% AMI, up to 50% from 80–150% AMI) comes from the federal framework, and Virginia hasn&apos;t published its final rules.
          </p>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
            <p className="font-semibold text-amber-800 mb-1">⚠ Common Mistake: Counting on HEAR Before It Launches</p>
            <p className="text-sm text-amber-900">HEAR rebates are not retroactive. If you install a heat pump before Virginia&apos;s program opens, you cannot claim the rebate later. Virginia Energy also warns against contractors who guarantee eligibility before launch. Budget your project based on currently available utility rebates only.</p>
          </div>
        </div>
      </section>

      {/* 6. HOMES / Secondary — bg-gray-50 */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">HOMES Performance-Based Rebates</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            The Home Owner Managing Energy Savings (HOMES) program would pay up to <strong>$8,000</strong> per household for projects modeled to save at least 20% of a home&apos;s energy. Virginia Energy says it is evaluating higher rebate levels, and that eligibility and amounts will depend on household income and building type. Its proposed budget is about <strong>$75.6 million</strong> for HOMES rebates, subject to DOE approval. Under the federal framework HOMES is open to households at all income levels; Virginia has not finished its eligibility rules. New construction is not eligible under Virginia&apos;s proposed design. HOMES has not launched in Virginia.
          </p>

          <p className="text-gray-700 leading-relaxed">
            HOMES and HEAR cannot pay for the same heat pump, but a household could use one program for the heat pump and the other for a different purchase, such as insulation. Weatherization Assistance Program funding and these rebates also cannot both pay for one heat pump.
          </p>
        </div>
      </section>

      {/* 7. UTILITY PROGRAMS — white */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Utility Rebate Programs</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            With federal credits expired and HEAR and HOMES not launched, utility rebates are the main financial incentive for Virginia homeowners. What you can get depends on which utility serves your home. Dominion Energy&apos;s and Appalachian Power&apos;s current programs both end December 31, 2026.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Dominion Energy Virginia</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Dominion&apos;s heat pump rebates run through its Home Energy Evaluation program (previously Home Retrofit and Home Energy Assessment), which is open to Virginia customers in single-family detached or attached homes. You start with an assessment or audit by a participating contractor, then claim rebates on the upgrades. Fuel switching is not permitted, and Dominion says the program runs until fully subscribed and amounts can change without notice. <strong>The current program ends December 31, 2026.</strong> Dominion says to &ldquo;stay tuned in January&rdquo; for a new program and has not posted its amounts.
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Measure</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                  <th className="text-left p-3 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Replace electric baseboard heat with an air-source heat pump</td>
                  <td className="p-3 font-semibold">$1,000–$1,500</td>
                  <td className="p-3">$1,000 at 15.2 SEER2 &amp; 7.4 HSPF2, rising to $1,500 at 20 SEER2 &amp; 8.9 HSPF2</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump upgrade</td>
                  <td className="p-3 font-semibold">$156–$312</td>
                  <td className="p-3">$156 at 15.2 SEER2 &amp; 7.4 HSPF2, rising to $312 at 20 SEER2 &amp; 8.9 HSPF2</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Mini-split heat pump (upgrade, or replacing baseboard heat)</td>
                  <td className="p-3 font-semibold">$195</td>
                  <td className="p-3">19 SEER2 &amp; 9 HSPF2</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump tune-up</td>
                  <td className="p-3 font-semibold">$39</td>
                  <td className="p-3">Existing heat pump system</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
            The rates above come from Dominion&apos;s measures chart (version v0826). Dominion&apos;s Heat Pump Upgrade application form (version v0625), still linked from its program page, lists the new unit&apos;s range as 16–30 SEER2 and 8.7–20 HSPF2, which is above the chart&apos;s lowest tier. Confirm with your contractor which tier your system qualifies for before counting on the $156 or $1,000 amount. The form also says to apply within <strong>45 days</strong> of the service date.
          </p>

          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>Heat pump water heaters</strong> (not counted in the heat pump totals on this page): Dominion&apos;s Water Energy Savings rebate pays $250 for 40–59 gallons or $400 for 60 gallons or more, and the unit must replace an electric water heater. You can take it as an instant rebate when buying through water.domsavings.com. This program also ends December 31, 2026.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6">
            <strong>Income and Age Qualifying Energy Savings Program</strong> provides no-cost upgrades, which may include electric HVAC systems, to customers at 80% or less of local median income, 60% or less of state median income, or age 60 or older with household income at or below 120% of state median income. <strong>EnergyShare</strong> is a separate bill-payment assistance program of last resort, open regardless of income; it can also provide free home energy upgrades, but it is not a heat pump rebate.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Washington Gas — Dual Fuel Heat Pump Rebate</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Washington Gas&apos;s Virginia rebate is the largest single heat pump rebate we found in the state.
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Configuration</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                  <th className="text-left p-3 font-semibold">Requirements</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Dual-fuel HP + new furnace</td>
                  <td className="p-3 font-semibold">$2,000</td>
                  <td className="p-3">Heat pump 15.2 SEER2 &amp; 7.5 HSPF (as Washington Gas lists it); furnace 95% AFUE</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Dual-fuel HP + existing furnace</td>
                  <td className="p-3 font-semibold">$1,400</td>
                  <td className="p-3">Heat pump 15.2 SEER2 &amp; 7.5 HSPF; furnace 90% AFUE</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-6">
            This is a dual-fuel rebate that pairs a heat pump with gas furnace backup — not a full electrification incentive. You must be replacing an existing central air conditioner; replacing an existing heat pump does not qualify. A Washington Gas network contractor completes the work. A third-party listing, Virginia Energy Sense, shows this rebate as $2,000–$2,600. Washington Gas&apos;s own page shows $2,000 as the top amount, which is what we use.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Appalachian Power (AEP Virginia)</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Appalachian Power&apos;s rebates come through two TakeCharge VA programs, and <strong>both end December 31, 2026</strong>. Efficient Products applications had to be submitted by December 21, 2026. Home Performance customers must schedule and complete their Home Energy Assessment by December 31. On its Efficient Products page, Appalachian Power says it is preparing a new program for 2027 and hasn&apos;t posted details; its Home Performance page doesn&apos;t mention a successor. Home Performance rebates require that assessment and a home heated by electricity. Its income-eligible tier, Home Performance Plus (household income 61–99% of Virginia state median income), adds a rebate on an air-source heat pump. Fuel switching is not permitted.
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Program</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                  <th className="text-left p-3 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Efficient Products — ductless mini-split</td>
                  <td className="p-3 font-semibold">Up to $300</td>
                  <td className="p-3">Application deadline was December 21, 2026</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Home Performance — ductless mini-split</td>
                  <td className="p-3 font-semibold">$300 standard / $400 HP Plus</td>
                  <td className="p-3">Per unit; replacing a heat pump, central AC or electric resistance heat; Home Energy Assessment required</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Home Performance Plus — air-source heat pump</td>
                  <td className="p-3 font-semibold">$250</td>
                  <td className="p-3">HP Plus only; ENERGY STAR, ≥15.2 SEER2 &amp; ≥7.8 HSPF2</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Home Performance — heat pump tune-up</td>
                  <td className="p-3 font-semibold">$35</td>
                  <td className="p-3">Air-source heat pump</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-6">
            If you apply for a mini-split rebate through Home Performance, you can&apos;t also get one through Efficient Products. Home Performance Plus also pays <strong>$1,200</strong> for an ENERGY STAR heat pump water heater.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Electric Cooperatives and City Utilities</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            We checked the energy program pages of NOVEC and the Shenandoah Valley, Southside, Mecklenburg, Central Virginia, BARC, A&amp;N, Northern Neck, Prince George, Community and Craig-Botetourt electric cooperatives. None listed a heat pump rebate. Craig-Botetourt points members to ElecTel energy-efficiency loans, which can cover electric heat pumps. We couldn&apos;t open Rappahannock Electric Cooperative&apos;s program page, so ask REC directly.
          </p>

          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>Harrisonburg Electric Commission</strong>&apos;s Energy Save &amp; Earn program rebates a central heat pump (replacing a heat pump or electric baseboard heat) and a mini-split heat pump, and both the old and new equipment must be electric. Its rebate guide lists $400 for a central heat pump and $175 for a mini-split, but the guide is dated 2020, so confirm the amounts with HEC. Apply within 90 days of purchase. <strong>Danville Utilities</strong> is listed on Virginia Energy Sense with a $75 Home$ave rebate for tune-ups on existing central air conditioners and heat pumps. We couldn&apos;t find it on Danville&apos;s own site, so ask before you book.
          </p>

          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>Columbia Gas</strong> and <strong>Virginia Natural Gas</strong> list no heat pump rebates on their rebate pages; their offers are for gas equipment.
          </p>

          <p className="text-gray-700 leading-relaxed">
            TVA EnergyRight&apos;s list of local power companies includes Powell Valley Electric Cooperative and BVU Authority. TVA EnergyRight pays <strong>$500</strong> (15–16.99 SEER2) or <strong>$800</strong> (17 SEER2 or higher) for a heat pump, <strong>$800</strong> for a ductless mini split and <strong>$1,500</strong> for geothermal. Rebates are for existing homes only, and a Quality Contractor Network member must do the work. If your electric bill comes from a TVA local power company, see our{" "}
            <Link href="/heat-pumps/utilities/tva-energyright" className="text-brand-600 hover:underline">TVA EnergyRight guide</Link>.
          </p>
        </div>
      </section>

      {/* 8. LOCAL PROGRAMS — bg-gray-50 */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Local Programs</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            The one city heat pump grant we found:
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Charlottesville — Residential Retrofit Mini-Grant</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            All Charlottesville households are eligible for up to <strong>$2,000</strong> through the City&apos;s program with the Local Energy Alliance Program (LEAP). The heat pump portion is <strong>$1,000</strong> for an ENERGY STAR or cold-climate heat pump; the rest can go to other measures such as a heat pump water heater, insulation or duct sealing. You must first get a Home Energy Assessment from LEAP or another certified contractor. The grant can be stacked with local, state, federal and utility incentives, and applications are accepted until funds run out.
          </p>
          <p className="text-gray-700 leading-relaxed">
            We did not check every Virginia city and county for this update.
          </p>
        </div>
      </section>

      {/* 9. STACKING — white */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How Programs Stack</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            With federal credits expired and HEAR and HOMES not launched, utility rebates are the main help available now. What you can get depends on your utility. These examples count heat pump rebates only; water heater rebates are separate.
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">Washington Gas customer replacing central AC with a dual-fuel heat pump</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Washington Gas dual-fuel rebate (new furnace): $2,000</li>
                <li>Federal tax credit: $0 (expired)</li>
                <li>HEAR/HOMES: $0 (not launched)</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: $2,000</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">Dominion customer replacing electric baseboard heat with an air-source heat pump (through Dec 31, 2026)</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Dominion Home Energy Evaluation: $1,000–$1,500, by efficiency tier</li>
                <li>Federal tax credit: $0 (expired)</li>
                <li>HEAR/HOMES: $0 (not launched)</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: $1,500</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">Appalachian Power customer with electric heat replacing a heat pump, AC or resistance heat with a mini-split (through Dec 31, 2026)</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Appalachian Power Home Performance mini-split: $300–$400 per unit</li>
                <li>Federal tax credit: $0 (expired)</li>
                <li>HEAR/HOMES: $0 (not launched)</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: $400 per unit (Home Performance Plus)</p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-2">Below 80% AMI — If HEAR Launches</p>
              <ul className="text-sm text-green-900 space-y-1">
                <li>HEAR heat pump: up to $8,000 &mdash; not for replacing gas, propane or oil heat</li>
                <li>HEAR heat pump water heater: up to $1,750</li>
                <li>HEAR electrical panel upgrade: up to $4,000</li>
                <li>Utility rebates: depends on Virginia&apos;s final rules</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Listed items: up to $13,750, under the $14,000 HEAR household cap</p>
            </div>
          </div>

          <div className="bg-gray-100 rounded-lg p-5">
            <p className="font-semibold text-gray-900 mb-1">What You&apos;ll Actually Pay</p>
            <p className="text-sm text-gray-700">On a typical <strong>$10,000–$16,000</strong> heat pump installation, the largest current utility rebate ($2,000 from Washington Gas) brings the cost to <strong>$8,000–$14,000 out of pocket</strong>. Most Virginia homeowners will get less than that, and many co-op members get no rebate. If HEAR launches, a household below 80% AMI could get up to $8,000 toward a heat pump, bringing the same job to <strong>$2,000–$8,000</strong>. That wouldn&apos;t apply if the heat pump replaces gas, propane or oil heat.</p>
          </div>

          <p className="text-sm text-gray-500 mt-4">
            Virginia Energy&apos;s Home Energy Rebates FAQ, last updated October 13, 2026, says HOMES and HEAR are not available yet.
          </p>
        </div>
      </section>

      {/* 10. WEATHERIZATION — bg-gray-50 */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Weatherization Assistance</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Virginia&apos;s Weatherization Assistance Program (WAP), run by the Department of Housing and Community Development (DHCD), installs energy-saving measures for income-qualified households, including repairing and replacing inefficient or unsafe heating and cooling systems. WAP does not help pay utility bills.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Call DHCD at 804-371-7000 or visit <a href="https://www.dhcd.virginia.gov/wx" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">dhcd.virginia.gov/wx</a> for income limits and program details. WAP and the future HEAR or HOMES rebates can&apos;t both pay for the same heat pump.
          </p>

          <div className="bg-green-50 border border-green-200 rounded-lg p-5">
            <p className="font-semibold text-green-800 mb-1">✓ Best Candidates for Virginia Heat Pump Incentives</p>
            <p className="text-sm text-green-900">Washington Gas customers replacing central air conditioning who want gas backup heat ($2,000). Dominion customers replacing electric baseboard heat with an air-source heat pump ($1,000–$1,500 through December 31, 2026, then whatever the 2027 program offers). Income-qualified households through WAP, Dominion&apos;s Income and Age Qualifying program, or Appalachian Power&apos;s Home Performance Plus. Charlottesville residents, who can add the city&apos;s $1,000 heat pump grant.</p>
          </div>
        </div>
      </section>

      {/* 11. CLIMATE — white */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Climate Context</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Virginia spans three IECC climate zones under the 2021 code — Zone 3A (warm-humid) along the southeastern coast, Zone 4A (mixed-humid) covering most of the state, and Zone 5A (cool-humid) in the mountain counties of Highland and Alleghany. The Zone 4A designation across most of Virginia means balanced heating and cooling loads — heat pumps serve both functions efficiently year-round.
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Region</th>
                  <th className="text-left p-3 font-semibold">IECC Zone</th>
                  <th className="text-left p-3 font-semibold">Winter Design Temp</th>
                  <th className="text-left p-3 font-semibold">Cold-Climate HP Needed?</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Norfolk / Virginia Beach</td>
                  <td className="p-3">3A (Warm-Humid)</td>
                  <td className="p-3">~20°F</td>
                  <td className="p-3">No — standard HP works well</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Richmond</td>
                  <td className="p-3">4A (Mixed-Humid)</td>
                  <td className="p-3">~14–17°F</td>
                  <td className="p-3">Standard HP fine; CCHP optional</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Northern Virginia (Dulles)</td>
                  <td className="p-3">4A (Mixed-Humid)</td>
                  <td className="p-3">~12°F</td>
                  <td className="p-3 font-semibold">CCHP recommended</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Roanoke / Western VA</td>
                  <td className="p-3">4A–5A</td>
                  <td className="p-3">~10–14°F</td>
                  <td className="p-3 font-semibold">CCHP recommended</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Highland / Alleghany (mountains)</td>
                  <td className="p-3">5A (Cool-Humid)</td>
                  <td className="p-3">Below 5°F</td>
                  <td className="p-3 font-semibold">Essential</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-6">
            About half of Virginia homes heat with electricity and a little over a third with natural gas, according to EIA&apos;s 2020 home energy survey. Natural gas serves a significant share concentrated in Northern Virginia, while propane and fuel oil account for a smaller share in rural western and central Virginia. The primary conversion opportunities vary by region: gas furnaces in Northern Virginia suburbs, electric resistance systems in Hampton Roads/Tidewater, and propane or oil systems in rural Appalachian communities.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
            <p className="font-semibold text-blue-800 mb-1">Virginia is strong heat pump territory</p>
            <p className="text-sm text-blue-900">With balanced heating and cooling loads across most of the state, standard air-source heat pumps handle the vast majority of Virginia climates effectively. Cold-climate models make the most sense in Northern Virginia and the western mountains. Replacing electric baseboard heat with an air-source heat pump is what earns Dominion&apos;s largest rebate ($1,000–$1,500 through December 31, 2026). For more on battery storage and time-of-use strategies, see our <Link href="/battery" className="text-brand-600 hover:underline">home battery guide</Link>.</p>
          </div>
        </div>
      </section>

      {/* 12. HOW TO APPLY — bg-gray-50 */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How to Apply</h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <p className="font-semibold text-gray-900">Identify your utility</p>
                <p className="text-sm text-gray-700">Check your electric bill for Dominion Energy, Appalachian Power, a cooperative or a city utility. Check your gas bill for Washington Gas, Columbia Gas, or Virginia Natural Gas.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <p className="font-semibold text-gray-900">Visit your utility&apos;s rebate portal</p>
                <p className="text-sm text-gray-700">Dominion: <a href="https://www.domsavings.com" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">domsavings.com</a> · Appalachian Power: <a href="https://takechargeva.com/rebates" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">takechargeva.com</a> · Washington Gas: <a href="https://wgsmartsavings.com/programs-rebates/va/home-heating" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">wgsmartsavings.com</a></p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <p className="font-semibold text-gray-900">Schedule an assessment or find a participating contractor</p>
                <p className="text-sm text-gray-700">Dominion&apos;s Home Energy Evaluation starts with an assessment or audit by a participating contractor. Appalachian Power requires a Home Energy Assessment for Home Performance rebates. Washington Gas requires a network contractor. Ask your contractor about eligibility before signing.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                4
              </div>
              <div>
                <p className="font-semibold text-gray-900">Check for local programs and monitor IRA launch</p>
                <p className="text-sm text-gray-700">Charlottesville residents should also apply for the Residential Retrofit Mini-Grant through LEAP ($1,000 toward a heat pump, up to $2,000 in all). Bookmark <a href="https://www.energy.virginia.gov/energy-efficiency/HomeEnergyRebatesFrequentlyAskedQuestions.shtml" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">Virginia Energy&apos;s Home Energy Rebates FAQ</a> for HOMES and HEAR launch updates.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. WHAT TO WATCH — white */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What to Watch</h2>
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">2027 Utility Programs</p>
              <p className="text-sm text-gray-600 mt-1">Dominion&apos;s Home Energy Evaluation and Water Energy Savings programs and Appalachian Power&apos;s Efficient Products and Home Performance programs all end December 31, 2026. Dominion says to stay tuned in January for a new program. On its Efficient Products page, Appalachian Power says it is preparing a new program for 2027; its Home Performance page doesn&apos;t mention a successor. Neither has posted amounts, so the Dominion and Appalachian Power figures on this page apply only to the current programs.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">HOMES + HEAR Launch Status</p>
              <p className="text-sm text-gray-600 mt-1">Virginia Energy submitted updated application materials to DOE in September 2026 and cannot estimate a launch date. If HEAR launches, it would pay up to $8,000 toward a heat pump for households up to 150% of area median income, but not to replace gas, propane or oil heat.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Dominion Program Availability</p>
              <p className="text-sm text-gray-600 mt-1">Dominion&apos;s rebate chart says the program is available until fully subscribed and that amounts can change without notice.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 14. FAQ — bg-gray-50 */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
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

      {/* 15. SEE ALSO — white */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-3">See also</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/heat-pumps/states/md" className="text-brand-600 hover:underline">
                Maryland Heat Pump Rebates &amp; Incentives
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/nc" className="text-brand-600 hover:underline">
                North Carolina Heat Pump Rebates &amp; Incentives
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/dc" className="text-brand-600 hover:underline">
                Washington DC Heat Pump Rebates &amp; Incentives
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/pa" className="text-brand-600 hover:underline">
                Pennsylvania Heat Pump Rebates &amp; Incentives
              </Link>
            </li>
            <li>
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
                Federal Heat Pump Tax Credits Ended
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

      {/* 16. SOURCES — bg-gray-50 */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Sources</h2>
          <ul className="space-y-2 text-sm">
            {vaIncentive.sources.map((source: { label: string; url: string }, index: number) => (
              <li key={index}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-600 hover:underline"
                >
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 17. DISCLAIMER */}
      <section className="py-8">
        <div className="container-narrow">
          <div className="bg-gray-100 rounded-lg p-6">
            <p className="text-gray-500 text-xs leading-relaxed">
              <strong>Disclaimer:</strong> This page covers the main statewide, utility, and IRA heat pump incentives available to Virginia homeowners in 2026. It does not calculate savings, guarantee eligibility, or represent any incentive program. Virginia&apos;s HOMES and HEAR programs have not yet launched and rebate amounts shown for those programs are based on the federal framework — actual Virginia program details may differ. We verify status regularly but programs can change without notice. Always confirm current amounts and eligibility with your utility provider and your contractor before making decisions.
            </p>
          </div>
              <p className="text-sm text-gray-600 mt-4">
            See how this state compares →{" "}
            <Link
              href="/heat-pumps/rebates-by-state"
              className="text-brand-600 hover:underline"
            >
              Heat Pump Rebates by State (2026)
            </Link>
          </p>
      <div className="mt-6 text-center">
            <Link href="/heat-pumps" className="text-brand-600 hover:underline text-sm">
              ← Back to Heat Pumps overview
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

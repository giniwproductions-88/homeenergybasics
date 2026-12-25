import Link from "next/link";
import type { Metadata } from "next";
import { incentives, formatDate } from "@/data/incentives";
import StatusCard from "@/components/StatusCard";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "New Jersey Heat Pump Rebates 2026: Up to $10,000 to Replace Gas, Oil, or Propane | Home Energy Basics",
  description:
    "All four New Jersey electric utilities pay up to $10,000 to replace gas, oil, or propane heat with a heat pump. See amounts, rules, and who qualifies.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/nj",
  },
  openGraph: {
    title: "New Jersey Heat Pump Rebates 2026",
    description:
      "New Jersey\u2019s electric utilities pay up to $10,000 to replace gas, oil, or propane heat with a heat pump, and $300–$2,000 for a standard rebate.",
    url: "https://homeenergybasics.com/heat-pumps/states/nj",
    type: "article",
    publishedTime: "2026-03-22T15:44:19-05:00",
    modifiedTime: `${incentives.NJ.lastUpdated}T00:00:00Z`,
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What heat pump rebates are available in New Jersey in 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on how you heat now. If you replace gas, oil, or propane heat with a cold-climate heat pump, your electric utility (PSE&G, JCP&L, Atlantic City Electric, or Rockland Electric) pays up to $10,000 or half the project cost, whichever is less. Most of them raise that to $12,000 or 60% for low- and moderate-income homes. If you already heat with electricity, standard rebates from PSE&G, JCP&L, and Atlantic City Electric run $300\u2013$2,000 for an air-source heat pump. The Whole Home program pays $2,000\u2013$7,500 for a package of upgrades, based on your total energy savings. Federal tax credits aren\u2019t available for 2026 installations.",
      },
    },
    {
      "@type": "Question",
      name: "Can I stack NJ Whole Home rebates with utility rebates?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes on the same project, but not twice for the same heat pump. A Whole Home rebate depends on your home\u2019s total energy savings. If your utility\u2019s electrification program pays for the heat pump, the heat pump\u2019s savings are left out of that total. Your insulation, air sealing, and other work can still earn a Whole Home rebate if they save at least 5% on their own. You also can\u2019t claim the same heat pump from both your gas and your electric utility.",
      },
    },
    {
      "@type": "Question",
      name: "What is PSE&G\u2019s Building Decarbonization program?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "PSE&G offers enhanced rebates for customers who fully replace fossil fuel heating with cold-climate heat pumps. The conversion rebate is the lesser of $10,000 or 50% of project cost ($12,000 or 60% for LMI households). Additional rebates cover decommissioning (up to $2,000), re-ducting (up to $2,000), and extra heat pump units ($2,000 each). PSE&G also offers 0% on-bill repayment up to $75,000 with no credit check. JCP&L, Atlantic City Electric, and Rockland Electric run similar electrification programs.",
      },
    },
    {
      "@type": "Question",
      name: "Has New Jersey launched the IRA HEAR/HOMES rebates?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. As of December 25, 2026, New Jersey has not launched consumer-facing HEAR or HOMES rebates. The state received over $185 million in IRA funding, but program design is still in progress. NJ\u2019s plan directs funds toward low-income households through two planned programs \u2014 M-RISE (low-income multifamily housing) and CP-HEAR (an electrification adder to the Comfort Partners program) \u2014 rather than broad single-family rebates. The state expected CP-HEAR to start in early 2027.",
      },
    },
    {
      "@type": "Question",
      name: "Do heat pumps work in New Jersey winters?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. New Jersey\u2019s winter design temperatures are around 10\u00b0F in Newark and Trenton. Modern cold-climate heat pumps maintain effective heating output well below 0\u00b0F. Every NJ utility rebate program includes a cold-climate tier with higher incentives for qualifying equipment.",
      },
    },
    {
      "@type": "Question",
      name: "What is the NJ Comfort Partners program?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Comfort Partners provides free energy efficiency improvements \u2014 including heating system repair or replacement \u2014 to income-eligible households. Eligibility is based on household income at or below 250% of the Federal Poverty Guidelines, or participation in federal/safety-net programs like LIHEAP, SNAP, or Section 8.",
      },
    },
  ],
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "New Jersey Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-22T15:44:19-05:00",
  dateModified: `${incentives.NJ.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/nj",
};

export default function NewJerseyPage() {
  const njIncentive = incentives.NJ;
  const formattedDate = formatDate(njIncentive.lastVerified);
  const formattedUpdated = formatDate(njIncentive.lastUpdated);

  return (
    <>
      <JsonLd data={faqJsonLd} />
      <JsonLd data={articleJsonLd} />

      {/* 1. Hero */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-12">
        <div className="container-narrow">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-brand-600">Home</Link>
            {" "}/{" "}
            <Link href="/heat-pumps" className="hover:text-brand-600">Heat Pumps</Link>
            {" "}/ New Jersey
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            New Jersey Heat Pump Rebates &amp; Incentives (2026)
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            All four New Jersey electric utilities pay up to <strong>$10,000</strong> to replace gas, oil, or propane heat with a cold-climate heat pump. If you already heat with electricity, standard rebates from PSE&amp;G, JCP&amp;L, and Atlantic City Electric run <strong>$300&ndash;$2,000</strong> for an air-source heat pump. The Whole Home program pays up to <strong>$7,500</strong> for a package of upgrades. You can use more than one program on a project, but each heat pump only gets paid for once. This guide covers PSE&amp;G, JCP&amp;L, Atlantic City Electric, Rockland Electric (RECO), New Jersey Natural Gas, Whole Home, and the status of the federal rebates.
          </p>
          <p className="text-sm text-gray-500">
            {njIncentive.lastUpdated === njIncentive.lastVerified ? (
              <>Updated and sources last checked {formattedDate}</>
            ) : (
              <>Updated {formattedUpdated} · Sources last checked {formattedDate}</>
            )}
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Rates and program availability may change after this date.
          </p>
        </div>
      </section>

      {/* 2. Status Card */}
      <section className="py-8">
        <div className="container-narrow">
          <StatusCard incentive={njIncentive} />
        </div>
      </section>

      {/* 3. Short Version */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">The Short Version</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">&#10003; Whole Home: Up to $7,500 Cash Back</p>
              <p className="text-sm text-green-900">Offered through each NJ utility. Cash-back rebates scale with energy savings achieved (5&ndash;33% TES). Plus 0% financing up to $25,000.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">&#10003; Standard Rebates: $300&ndash;$2,000</p>
              <p className="text-sm text-green-900">For homes that already heat with electricity or a heat pump. Atlantic City Electric pays the most, <strong>$2,000</strong> for a cold-climate heat pump. Low- and moderate-income (LMI) homes get more. JCP&amp;L tightened its rules on September 2, 2026.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">&#10003; Replacing Gas, Oil, or Propane: Up to $10,000</p>
              <p className="text-sm text-green-900">PSE&amp;G, JCP&amp;L, Atlantic City Electric, and RECO each pay up to <strong>$10,000</strong> or half the project cost, whichever is less. The heat pump has to cover all of your heating, and the old system has to be shut down for good.</p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <p className="font-semibold text-red-800 mb-1">&#10007; Federal Tax Credits Expired</p>
              <p className="text-sm text-red-900">Section 25C ($2,000) and Section 25D (30% geothermal) both expired December 31, 2025. No replacement legislation exists.</p>
            </div>
            <div className="md:col-span-2 bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">&#9888; $185M IRA Funding Not Yet Launched</p>
              <p className="text-sm text-amber-900">New Jersey received over $185 million for HEAR/HOMES rebates but has not launched consumer-facing programs. NJ&apos;s plan directs funds toward low-income households via M-RISE (multifamily) and a planned Comfort Partners electrification adder (CP-HEAR) rather than broad single-family rebates. The state expected the Comfort Partners part to start in early 2027. Do not sign contracts contingent on HEAR funding.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Federal Expired */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Federal Tax Credits Have Ended</h2>
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <p className="text-red-900 leading-relaxed">
              <strong>Section 25C</strong> (Energy Efficient Home Improvement Credit) and{" "}
              <strong>Section 25D</strong> (Residential Clean Energy Credit) both expired on{" "}
              <strong>December 31, 2025</strong>, under the One Big Beautiful Bill Act. Equipment must have been installed and operational by that date &mdash; a purchase contract alone does not qualify. For details, see our{" "}
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-red-700 underline hover:text-red-900">
                federal heat pump tax credit explainer
              </Link>.
            </p>
          </div>
        </div>
      </section>

      {/* 5. Whole Home / Primary State Program */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">NJ Whole Home Program: Up to $7,500 Cash Back</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            The NJ Whole Home Energy Efficiency Incentive Program (formerly Home Performance with ENERGY STAR) pays for home energy upgrades as a package. Offered through New Jersey&apos;s regulated utilities and delivered by BPI-certified participating contractors, it provides cash-back rebates plus 0% interest on-bill financing for comprehensive home energy upgrades.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            Rebates scale with projected Total Energy Savings (TES): <strong>$2,000</strong> base at 5% TES, plus <strong>$200</strong> per additional percentage point, up to <strong>$7,500</strong> at 33% TES. Eligible measures include air-source and ground-source heat pumps, ductless mini-splits, heat pump water heaters, insulation, and air sealing. A home energy assessment is required, and all work must be performed by a BPI-certified contractor participating in your utility&apos;s program. No income requirements for eligibility. 0% financing up to <strong>$25,000</strong> is available.
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
            <p className="font-semibold text-amber-800 mb-1">&#9888; COOLAdvantage and WARMAdvantage Are Closed</p>
            <p className="text-sm text-amber-900">The former direct rebate programs through njcleanenergy.com closed in 2021. HVAC equipment rebates are now administered by each utility, not through the centralized NJ Clean Energy website.</p>
          </div>
        </div>
      </section>

      {/* 6. PSE&G + Building Decarb */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">PSE&amp;G &mdash; Standard + Building Decarbonization</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            PSE&amp;G serves approximately 2.3 million customers in northern and central New Jersey. It offers both standard HVAC instant rebates and a separate Building Decarbonization program with significantly higher incentives.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Standard HVAC Instant Rebates</h3>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Equipment</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                  <th className="text-left p-3 font-semibold">Minimum Efficiency</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">ASHP &mdash; Tier 1</td>
                  <td className="p-3 font-semibold">$300</td>
                  <td className="p-3">SEER2 &#8805; 15.2, EER2 &#8805; 11.7, HSPF2 &#8805; 7.8</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">ASHP &mdash; Tier 2</td>
                  <td className="p-3 font-semibold">$450</td>
                  <td className="p-3">SEER2 &#8805; 17.1, EER2 &#8805; 11.7, HSPF2 &#8805; 7.8</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Cold-climate ASHP</td>
                  <td className="p-3 font-semibold">$600</td>
                  <td className="p-3">SEER2 &#8805; 15.2, EER2 &#8805; 10, HSPF2 &#8805; 8.1, COP &#8805; 1.75 at 5&#176;F</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump water heater</td>
                  <td className="p-3 font-semibold">$450</td>
                  <td className="p-3">ENERGY STAR certified</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            LMI customers receive an additional <strong>$300</strong> per measure. Rebates are delivered as instant point-of-sale discounts through participating contractors.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">PSE&amp;G Building Decarbonization Program</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            PSE&amp;G offers enhanced rebates for customers who fully replace fossil fuel heating with NEEP-listed cold-climate heat pumps. Requires ACCA Manual J load calculations and Manual S equipment selection.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Incentive</th>
                  <th className="text-left p-3 font-semibold">Standard</th>
                  <th className="text-left p-3 font-semibold">LMI</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Conversion rebate (largest system)</td>
                  <td className="p-3 font-semibold">Lesser of $10,000 or 50%</td>
                  <td className="p-3 font-semibold">Lesser of $12,000 or 60%</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Decommissioning rebate</td>
                  <td className="p-3 font-semibold">Up to $2,000</td>
                  <td className="p-3 font-semibold">Up to $2,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Re-ducting rebate (per Manual D)</td>
                  <td className="p-3 font-semibold">Up to $2,000</td>
                  <td className="p-3 font-semibold">Up to $2,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Additional system rebates</td>
                  <td className="p-3 font-semibold">$2,000 per additional ccASHP</td>
                  <td className="p-3 font-semibold">$2,000 per additional ccASHP</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>0% on-bill repayment</strong> &mdash; no credit check required &mdash; covers up to <strong>$25,000</strong> standard plus an additional <strong>$50,000</strong> for decarbonization projects ($75,000 total). If the account is closed for any reason, including a home sale, the unpaid balance is due to PSE&amp;G within 30 days.
          </p>

          <p className="text-gray-700 leading-relaxed mb-4">
            Partial-displacement paths also qualify: <strong>Dual Heat</strong> (keep the fossil fuel system, add a cold-climate heat pump with integrated controls) pays the lesser of <strong>$5,000</strong> or 50% of project cost ($6,000 or 60% for LMI) plus up to <strong>$1,500</strong> per integrated control unit (limit two). <strong>Hybrid Heat</strong> (replace the cooling system, keep existing heating) pays the lesser of <strong>$2,000</strong> or 30% ($3,000 or 40% for LMI). Replacing a fossil fuel water heater with a heat pump water heater earns a <strong>$750</strong> conversion rebate.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>Ground-source (geothermal)</strong> systems that replace gas heat pay $3,000 per 10,000 BTUh, or $4,000 if they replace oil or propane, up to half the project cost. PSE&amp;G also pays $300 for each new 240-volt circuit (up to four) or $300 for a new electrical panel. LMI homes can get up to $4,000 for a panel and $2,500 for wiring.
          </p>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
            <p className="font-semibold text-blue-800 mb-1">One heat pump, one program</p>
            <p className="text-sm text-blue-900">You can use Building Decarbonization and Whole Home on the same project, but the heat pump&apos;s energy savings don&apos;t count toward Whole Home once decarbonization pays for it. Insulation and air sealing still count if they save at least 5% on their own. So don&apos;t expect to add the full $7,500 on top of the $10,000.</p>
          </div>
        </div>
      </section>

      {/* 7. Other Utility Programs */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Other Electric Utility Rebates</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            PSE&amp;G, JCP&amp;L, and Atlantic City Electric (ACE) each have a standard rebate program and a larger one for replacing gas, oil, or propane heat. For heat pumps, Rockland Electric (RECO) currently lists only the larger program.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">JCP&amp;L (FirstEnergy) &mdash; Central &amp; Western NJ</h3>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Equipment</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                  <th className="text-left p-3 font-semibold">Minimum Efficiency</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Ducted ASHP &mdash; Tier 1</td>
                  <td className="p-3 font-semibold">$500</td>
                  <td className="p-3">SEER2 &#8805; 15.2, EER2 &#8805; 11.7, HSPF2 &#8805; 7.8</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ducted ASHP &mdash; Tier 2</td>
                  <td className="p-3 font-semibold">$750</td>
                  <td className="p-3">SEER2 &#8805; 17.1, EER2 &#8805; 11.7, HSPF2 &#8805; 7.8</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Cold-climate ASHP (ducted)</td>
                  <td className="p-3 font-semibold">$1,000</td>
                  <td className="p-3">SEER2 &#8805; 15.2, EER2 &#8805; 10, HSPF2 &#8805; 8.1, COP &#8805; 1.75 at 5&#176;F</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ductless mini-split</td>
                  <td className="p-3 font-semibold">$750</td>
                  <td className="p-3">SEER2 &#8805; 17.1, EER2 &#8805; 11.7, HSPF2 &#8805; 7.8</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump water heater</td>
                  <td className="p-3 font-semibold">$750</td>
                  <td className="p-3">ENERGY STAR certified</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Geothermal heat pump</td>
                  <td className="p-3 font-semibold">$1,500</td>
                  <td className="p-3">ENERGY STAR certified; replaces a heat pump, electric furnace, or central AC</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            LMI customers receive an additional <strong>$300</strong> per unit. Rebates are post-installation, submitted via CLEAResult. 0% APR financing available through NEIF ($2,500&ndash;$25,000, 36&ndash;84 months).
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-amber-800 mb-1">&#9888; JCP&amp;L changed its rules on September 2, 2026</p>
            <p className="text-sm text-amber-900">To get these rebates, you now have to be replacing an existing heat pump, or your home has to be heated mainly with electricity. Adding a heat pump that covers only part of the heating next to a gas, oil, or propane system no longer qualifies.</p>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            <strong>JCP&amp;L Clean Comfort</strong> is the program for replacing gas, oil, or propane heat. A cold-climate heat pump that covers all of your heating pays up to <strong>$10,000</strong> or half the project cost ($12,000 or 60% for LMI). The old system has to be decommissioned, and JCP&amp;L pays up to $2,000 toward that and up to $2,000 toward re-ducting. If the heat pump can heat the whole home but you keep the old system as backup, with integrated controls, the limit is $5,000 or half. Geothermal pays $4,000 per 10,000 BTUh for gas homes or $5,000 for oil and propane homes, up to half the cost. It covers invoices dated February 1, 2026, through June 30, 2027.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Atlantic City Electric (Exelon) &mdash; Southern NJ &amp; Shore</h3>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Equipment</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                  <th className="text-left p-3 font-semibold">Minimum Efficiency</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">ASHP split &mdash; Tier 1</td>
                  <td className="p-3 font-semibold">$500</td>
                  <td className="p-3">SEER2 &#8805; 15.2, EER2 &#8805; 11.7, HSPF2 &#8805; 7.8</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">ASHP split &mdash; Tier 2</td>
                  <td className="p-3 font-semibold">$750</td>
                  <td className="p-3">SEER2 &#8805; 17.1, EER2 &#8805; 11.7, HSPF2 &#8805; 7.8</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Cold-climate ASHP (ducted or ductless)</td>
                  <td className="p-3 font-semibold">$2,000</td>
                  <td className="p-3">SEER2 &#8805; 15.2, EER2 &#8805; 10, HSPF2 &#8805; 8.1, COP &#8805; 1.75 at 5&#176;F</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Geothermal heat pump</td>
                  <td className="p-3 font-semibold">50% of project cost &mdash; up to $10,000 replacing an air-source heat pump or electric furnace/AC; up to $2,500 replacing an existing geothermal system</td>
                  <td className="p-3">ENERGY STAR certified (open loop EER &#8805; 21.1, COP &#8805; 4.1; closed loop EER &#8805; 17.1, COP &#8805; 3.6); electric heating replacements only; installs July 1, 2026 &ndash; June 30, 2027</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ductless mini-split</td>
                  <td className="p-3 font-semibold">$750</td>
                  <td className="p-3">SEER2 &#8805; 17.1, EER2 &#8805; 11.7, HSPF2 &#8805; 7.8</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump water heater</td>
                  <td className="p-3 font-semibold">$750</td>
                  <td className="p-3">ENERGY STAR certified</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            LMI customers receive an additional <strong>$300</strong> per qualified unit (geothermal excluded). The <strong>$2,000</strong> cold-climate rebate is a limited-time amount. ACE&apos;s website says it runs through June 30, 2027, but its application form says December 31, 2026, so confirm the date before you buy. NEIF 0% financing available up to $25,000.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            <strong>ACE Residential Electrification</strong> is the program for replacing gas, oil, or propane heat. A cold-climate heat pump that covers all of your heating pays up to <strong>$10,000</strong> or half the project cost ($12,000 or 60% for LMI). ACE also pays half the cost of decommissioning the old system and half the cost of re-ducting, up to $2,000 each. Keeping the old system as backup with integrated controls pays up to $5,000 or half. Geothermal pays $3,000 per 10,000 BTUh for gas homes or $4,000 for oil and propane homes, up to half the cost. A participating contractor has to do the work, and ACE needs the application within 90 days of installation.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Rockland Electric (RECO) &mdash; Bergen, Passaic &amp; Sussex Counties</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            RECO&apos;s Clean Heat Program pays half the project cost, up to <strong>$10,000</strong>, for a cold-climate heat pump when the old fossil fuel system is decommissioned. Without decommissioning, the limit is <strong>$5,000</strong>. A hybrid system that works alongside your gas furnace gets 30%, up to <strong>$2,000</strong>. A participating contractor has to do the work. 0% APR financing through NEIF runs $2,500&ndash;$25,000, with 120-month terms for LMI households versus 84 months standard.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">NJ Natural Gas (NJNG) &mdash; Gas Utility</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            NJNG pays for a heat pump in two cases. If you also buy a qualifying gas furnace, boiler, or water heater, a heat pump gets <strong>$500</strong> to <strong>$1,000</strong>. Its Hybrid Heating offer, which pairs a heat pump with your gas system, pays 30% of the cost, up to <strong>$2,000</strong> for a one-zone home (40%, up to $3,000, for LMI) or up to <strong>$4,000</strong> for a two-zone home. Equipment has to be installed by June 30, 2027, and you apply within 120 days of buying it. 0% on-bill repayment up to $25,000 is available. South Jersey Gas and Elizabethtown Gas do not currently offer direct heat pump rebates.
          </p>
        </div>
      </section>

      {/* 8. HEAR/HOMES Status */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">IRA HEAR/HOMES Rebates: Funded But Not Launched</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            New Jersey received over <strong>$185 million</strong> from the DOE under the Inflation Reduction Act: approximately $91.6 million for HOMES (Home Efficiency Rebates), $91.3 million for HEAR (Home Electrification and Appliance Rebates), and $3.5 million for contractor training.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            As of {formattedDate}, these programs have not launched. NJ&apos;s design directs funds toward low-income households through two planned programs: &ldquo;M-RISE,&rdquo; supporting whole-building efficiency projects in low-income multifamily housing, and &ldquo;CP-HEAR,&rdquo; an electrification adder to the existing Comfort Partners program &mdash; rather than broad single-family homeowner rebates. In its June 2026 budget order, the state expected M-RISE in the third quarter of 2026, pending federal approval, and CP-HEAR in early 2027.
          </p>
        </div>
      </section>

      {/* 9. Stacking */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How Programs Stack</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            You can combine programs on one project, but each heat pump gets paid for once. Your gas and electric utilities won&apos;t both pay for it, and a heat pump paid for by an electrification program doesn&apos;t count toward your Whole Home rebate. These examples use an <strong>$18,000</strong> whole-home cold-climate heat pump.
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">You already heat with electricity &mdash; standard rebate</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Atlantic City Electric: $2,000</li>
                <li>JCP&amp;L: $1,000</li>
                <li>PSE&amp;G: $600</li>
                <li>LMI homes: $300 more</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">You pay about $16,000&ndash;$17,400</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">Whole Home package &mdash; heat pump plus insulation and air sealing</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Whole Home rebate at 25% energy savings: $6,000</li>
                <li>0% financing: up to $25,000</li>
                <li>Don&apos;t count on a separate utility rebate for the same heat pump</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">You pay about $12,000, plus the insulation work</p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-2">Replacing gas, oil, or propane heat &mdash; electrification program</p>
              <ul className="text-sm text-green-900 space-y-1">
                <li>Half of $18,000: $9,000 (the limit is $10,000)</li>
                <li>PSE&amp;G, JCP&amp;L, and ACE: up to $2,000 more each for decommissioning and duct work</li>
                <li>Whole Home rebate: only for other work that saves at least 5% on its own</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">You pay about $9,000</p>
              <p className="text-sm text-green-800 mt-1">LMI homes get 60%, up to $12,000, at PSE&amp;G, JCP&amp;L, and ACE. That brings this example to about $7,200.</p>
            </div>
          </div>

          <div className="bg-gray-100 rounded-lg p-5">
            <p className="font-semibold text-gray-900 mb-1">What You&apos;ll Actually Pay</p>
            <p className="text-sm text-gray-700">
              For an $18,000 system, a home replacing gas, oil, or propane heat pays about <strong>$9,000</strong>, or <strong>$7,200</strong> at the LMI rate. A home that already heats with electricity pays about <strong>$16,000&ndash;$17,400</strong> after a standard rebate. Through Whole Home at 25% savings, the heat pump comes to about <strong>$12,000</strong>, plus the other work. 0% financing can spread out the rest.
            </p>
          </div>
        </div>
      </section>

      {/* 10. Income-Qualified Programs */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Income-Qualified Programs and Weatherization</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>Comfort Partners</strong> provides free energy efficiency improvements &mdash; including heating system repair or replacement, insulation, and air sealing &mdash; to households at or below 250% of the Federal Poverty Guidelines, or participating in federal/safety-net programs such as LIHEAP, SNAP, TANF, SSI, or Section 8. The program is active and fully available.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            The <strong>Weatherization Assistance Program (WAP)</strong>, administered by the NJ Department of Community Affairs for households at or below 200% FPL, covers insulation, air sealing, and heating system replacement (including heat pumps when cost-effective). Priority goes to seniors, individuals with disabilities, and families with young children.
          </p>
          <div className="bg-green-50 border border-green-200 rounded-lg p-5">
            <p className="font-semibold text-green-800 mb-1">&#10003; Best Candidates for a Heat Pump in New Jersey</p>
            <p className="text-sm text-green-900">Homes replacing gas, oil, or propane heat, because every electric utility pays up to $10,000. Homes that need a new air conditioner anyway, because one heat pump does both jobs. LMI households, which can get free work through Comfort Partners or a higher utility rebate.</p>
          </div>
        </div>
      </section>

      {/* 11. Climate Context */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Climate Context</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            NJ sits in ASHRAE climate zones 4A (central/southern) and 5A (northern). Modern cold-climate heat pumps maintain effective output well below 0&#176;F &mdash; far colder than NJ experiences.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Location</th>
                  <th className="text-left p-3 font-semibold">ASHRAE 99% Design Temp</th>
                  <th className="text-left p-3 font-semibold">Climate Zone</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Newark</td>
                  <td className="p-3 font-semibold">~10&#176;F</td>
                  <td className="p-3">4A</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Trenton</td>
                  <td className="p-3 font-semibold">~10&#176;F</td>
                  <td className="p-3">4A</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Atlantic City</td>
                  <td className="p-3 font-semibold">~12&#176;F</td>
                  <td className="p-3">4A</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Sussex County (north)</td>
                  <td className="p-3 font-semibold">~5&#176;F</td>
                  <td className="p-3">5A</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            Natural gas is the dominant heating fuel (~72% of NJ households). Heat pumps offer the clearest savings for homes currently using fuel oil or propane. For gas-heated homes, the economics depend on local electricity and gas rates &mdash; but the heat pump&apos;s dual heating and cooling capability changes the comparison. For more on energy storage, see our{" "}
            <Link href="/battery" className="text-brand-600 hover:underline">home battery guide</Link>.
          </p>
        </div>
      </section>

      {/* 12. How to Apply */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How to Apply</h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
              <div>
                <p className="font-semibold text-gray-900">Schedule a Whole Home Energy Assessment</p>
                <p className="text-sm text-gray-700">Contact your utility&apos;s Whole Home program &mdash; PSE&amp;G: homeenergy.pseg.com or 1-855-846-2895; NJNG: savegreen.com; or your electric utility&apos;s efficiency site. A BPI-certified assessor will evaluate your home and identify eligible measures.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
              <div>
                <p className="font-semibold text-gray-900">Check Your Electric Utility&apos;s Rebate Program</p>
                <p className="text-sm text-gray-700">Visit your utility&apos;s energy efficiency website. PSE&amp;G: homeenergy.pseg.com. JCP&amp;L: energysavenj.com/HVAC, or energysavenj.com/CleanComfort if you&apos;re replacing gas, oil, or propane. ACE: homeenergysavings.atlanticcityelectric.com. RECO: oru.com. Confirm current rebate amounts and equipment requirements.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
              <div>
                <p className="font-semibold text-gray-900">Get Quotes From BPI-Certified Contractors</p>
                <p className="text-sm text-gray-700">Whole Home requires a participating BPI-certified contractor. Get 2&ndash;3 quotes. Confirm the contractor is enrolled in both the Whole Home program and your utility&apos;s rebate program. For PSE&amp;G Decarb, confirm Manual J/S requirements.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">4</div>
              <div>
                <p className="font-semibold text-gray-900">Choose Cold-Climate Equipment</p>
                <p className="text-sm text-gray-700">Selecting a cold-climate heat pump (COP &#8805; 1.75 at 5&#176;F, NEEP Product List) unlocks the highest rebate tier at every NJ utility. Both R-410A and R-454B qualify if efficiency thresholds are met.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. What to Watch */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What to Watch</h2>
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">HEAR/HOMES Launch</p>
              <p className="text-sm text-gray-600 mt-1">NJ&apos;s $185 million in IRA rebate funding could add significant incentives for low-income and multifamily households when it launches. Watch the NJ BPU website for announcements.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">IRA Funding Runway</p>
              <p className="text-sm text-gray-600 mt-1">Federal IRA rebate funding is available through September 30, 2031. The OBBBA did not repeal HEAR/HOMES allocations. However, political uncertainty and NJ&apos;s focus on multifamily housing may limit single-family impact.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Utility Program Renewals</p>
              <p className="text-sm text-gray-600 mt-1">NJ utility energy efficiency programs operate on multi-year triennium cycles approved by the BPU. The current programs cover equipment installed through June 30, 2027, and amounts and rules can change after that.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 14. FAQ */}
      <section className="bg-gray-50 py-12">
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

      {/* 15. See Also */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-3">See also</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/heat-pumps/states/ny" className="text-brand-600 hover:underline">
                New York Heat Pump Rebates &amp; Incentives
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/pa" className="text-brand-600 hover:underline">
                Pennsylvania Heat Pump Rebates &amp; Incentives
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/ct" className="text-brand-600 hover:underline">
                Connecticut Heat Pump Rebates &amp; Incentives
              </Link>
            </li>
            <li>
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
                Federal Heat Pump Tax Credits Have Ended &mdash; What to Know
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

      {/* 16. Sources */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Sources</h2>
          <ul className="space-y-2 text-sm">
            {njIncentive.sources.map((source: { label: string; url: string }, index: number) => (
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

      {/* 17. Disclaimer */}
      <section className="py-8">
        <div className="container-narrow">
          <div className="bg-gray-100 rounded-lg p-6">
            <p className="text-gray-500 text-xs leading-relaxed">
              <strong>Disclaimer:</strong> This page covers the main statewide,
              utility, and IRA heat pump incentives available to New Jersey
              homeowners in 2026. It does not calculate savings, guarantee
              eligibility, or represent any incentive program. Utility rebate
              amounts differ by territory (PSE&amp;G vs. JCP&amp;L vs. ACE vs.
              RECO) and PSE&amp;G&apos;s $10,000 rebate requires full
              fossil fuel displacement and Manual J/S documentation. We verify
              status regularly but programs can change without notice. Always
              confirm current amounts and eligibility with your utility and your
              contractor before making decisions.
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

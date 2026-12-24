import Link from "next/link";
import type { Metadata } from "next";
import { incentives, formatDate } from "@/data/incentives";
import StatusCard from "@/components/StatusCard";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "New Hampshire Heat Pump Rebates 2026: Up to $8,000 HEAR + $2,000/Ton NHSaves | Home Energy Basics",
  description:
    "HEAR is open: up to $8,000 for a heat pump, by income. NHSaves up to $2,000/ton, NE Accelerator $650. Federal credits ended. Every NH heat pump incentive.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/nh",
  },
  openGraph: {
    title: "New Hampshire Heat Pump Rebates 2026",
    description:
      "HEAR up to $8,000 by income, NHSaves up to $2,000/ton, and $650 from the NE Accelerator — the complete guide to New Hampshire heat pump incentives after federal credits expired.",
    url: "https://homeenergybasics.com/heat-pumps/states/nh",
    type: "article",
    publishedTime: "2026-03-22T21:37:55-05:00",
    modifiedTime: `${incentives.NH.lastUpdated}T00:00:00Z`,
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What heat pump rebates are available in New Hampshire in 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "NHSaves offers $250 per ton (standard) or up to $2,000 per ton (replacing electric resistance heat, Eversource/Liberty/Unitil as of March 23, 2026). NHEC offers up to $2,000 per ton for electric resistance replacement. The New England Heat Pump Accelerator adds $650 per outdoor unit. Heat pump water heaters receive $900 from NHSaves; the Accelerator offers $300 per HPWH, though NHSaves rules may prevent combining both on one unit. There is no federal tax credit for 2026 installations. HEAR, run as Energy Saver NH, opened to applications in November 2026 and covers up to $8,000 of a heat pump for households at or below 150% of Area Median Income.",
      },
    },
    {
      "@type": "Question",
      name: "Can I stack NHSaves and HEAR rebates in New Hampshire?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "NHSaves rebates (ratepayer-funded) can stack with HEAR (federally funded) since they come from different funding sources. HEAR can\u2019t be combined with another federal grant for the same upgrade, and the NE Heat Pump Accelerator is federally funded, so don\u2019t count on both. Total combined incentives cannot exceed 100% of project cost.",
      },
    },
    {
      "@type": "Question",
      name: "What refrigerant is required for NHSaves rebates in 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Starting in 2026, NHSaves requires R-32 or R-454B refrigerant. R-410A systems are no longer on the NHSaves Heat Pump Qualified Product List and do not qualify for any rebate. Confirm your contractor is installing equipment with an approved refrigerant before signing a contract.",
      },
    },
    {
      "@type": "Question",
      name: "Can I get a HEAR rebate if I heat with oil or propane?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, if you keep your current system. Energy Saver NH says a home can keep its fossil fuel heating system and add a heat pump that still qualifies. HEAR won\u2019t pay for a heat pump that replaces an oil, propane, or gas system, because DOE Program Notice 26-2 ended rebates for fuel switching. Households below 80% of Area Median Income can get up to 100% of the cost, and households from 80% to 150% can get up to 50%, both up to $8,000. Your home must meet the program\u2019s insulation and air sealing standard first. Apply and sign a quote from a Registered Contractor before any work starts, because the rebate comes off the contractor\u2019s price.",
      },
    },
    {
      "@type": "Question",
      name: "Who administers New Hampshire\u2019s heat pump programs?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "NHSaves rebates are administered jointly by New Hampshire\u2019s four electric utilities: Eversource, Liberty, Unitil, and NH Electric Cooperative. The NE Heat Pump Accelerator is administered by the Northeast Energy Efficiency Partnerships (NEEP). HEAR is run by the NH Department of Energy through Energy Saver NH, with Everblue as its contractor.",
      },
    },
  ],
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "New Hampshire Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-22T21:37:55-05:00",
  dateModified: `${incentives.NH.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/nh",
};

export default function NewHampshirePage() {
  const nhIncentive = incentives.NH;
  const formattedDate = formatDate(nhIncentive.lastVerified);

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
            {" "}/ New Hampshire
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            New Hampshire Heat Pump Rebates &amp; Incentives (2026)
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            New Hampshire heat pump incentives have three layers active right now: HEAR rebates of up to <strong>$8,000</strong> for households at or below 150% of Area Median Income, NHSaves utility rebates (up to <strong>$2,000 per ton</strong> for electric resistance replacement), and the <strong>$650</strong> NE Heat Pump Accelerator. Federal tax credits expired December 31, 2025. This guide covers all major New Hampshire heat pump incentives available in 2026, including NHSaves, the NE Accelerator, HEAR, and financing options. Here&apos;s what&apos;s actually available.
          </p>
          <p className="text-sm text-gray-500">
            {nhIncentive.lastUpdated === nhIncentive.lastVerified ? (
              <>Updated and sources last checked {formattedDate}</>
            ) : (
              <>Updated {formatDate(nhIncentive.lastUpdated)} · Sources last checked {formattedDate}</>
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
          <StatusCard incentive={nhIncentive} />
        </div>
      </section>

      {/* 3. Short Version */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">The Short Version</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">&#10003; NHSaves Utility Rebates</p>
              <p className="text-sm text-green-900">$250/ton standard or up to $2,000/ton replacing electric resistance (Eversource/Liberty/Unitil, as of 3/23/2026). NHEC also offers up to $2,000/ton. $900 for heat pump water heaters.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">&#10003; NE Heat Pump Accelerator: $650/Unit</p>
              <p className="text-sm text-green-900">$650 per cold-climate heat pump outdoor unit (limit two per dwelling) plus $300 per HPWH. Instant point-of-sale discount through participating distributors. Stacks with NHSaves for heat pumps.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">&#10003; Total Potential Savings</p>
              <p className="text-sm text-green-900">$1,400 (standard tier, 3-ton system with Accelerator) to $10,650 (5-ton electric-resistance replacement with Accelerator). With HEAR, households below 80% of Area Median Income could reach ~$8,750 by adding a heat pump to an oil or propane home, or ~$14,000 by replacing electric resistance heat.</p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <p className="font-semibold text-red-800 mb-1">&#10007; Federal Tax Credits Expired</p>
              <p className="text-sm text-red-900">Section 25C ($2,000) and Section 25D (30% geothermal) both expired December 31, 2025. No replacement legislation exists.</p>
            </div>
            <div className="md:col-span-2 bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">&#10003; HEAR is open: up to $8,000 for a heat pump</p>
              <p className="text-sm text-green-900">New Hampshire opened HEAR to applications in November 2026 as Energy Saver NH. It covers up to 100% of the cost below 80% of Area Median Income (AMI), or 50% from 80% to 150% AMI. You can keep an oil or propane system and add a heat pump. Work done before you are approved doesn&apos;t qualify. R-410A systems are banned from the NHSaves Qualified Product List for 2026 &mdash; only R-32 or R-454B qualify.</p>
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
              <strong>December 31, 2025</strong>, under the One Big Beautiful Bill Act (Public Law 119-21).
              The 25C credit previously covered up to <strong>$2,000</strong> for qualifying heat pumps.
              The 25D credit covered <strong>30% of installed cost</strong> for geothermal heat pumps
              with no dollar cap. Neither credit is available for systems installed in 2026.
              For details, see our{" "}
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-red-700 underline hover:text-red-900">
                federal heat pump tax credit explainer
              </Link>.
            </p>
          </div>
          <p className="text-gray-700 leading-relaxed">
            Equipment purchased in 2025 but not installed until 2026 does not qualify. The &quot;placed in service&quot; date is when installation was complete and the system was operational. Homeowners who completed geothermal installations before the deadline but lacked sufficient tax liability may carry forward unused Section 25D credit amounts; Section 25C had no carryforward provision.
          </p>
        </div>
      </section>

      {/* 5. NHSaves / Primary Utility Program */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">NHSaves Utility Rebates &mdash; Active Now</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            NHSaves is the umbrella energy efficiency program coordinating across New Hampshire&apos;s four electric utilities: Eversource, Liberty, Unitil, and NH Electric Cooperative. The 2026 program year covers installations through December 30, 2026, with rebate forms due by January 30, 2027.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-blue-800 mb-1">2026 Refrigerant Change</p>
            <p className="text-sm text-blue-900">R-410A is no longer on the NHSaves Heat Pump Qualified Product List. Only systems using <strong>R-32 or R-454B</strong> refrigerant qualify for rebates. Confirm your contractor is installing eligible equipment before signing a contract.</p>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Eversource, Liberty, and Unitil (Identical Structure)</h3>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Equipment</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                  <th className="text-left p-3 font-semibold">Details</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Air-source heat pump &mdash; standard tier</td>
                  <td className="p-3 font-semibold">$250/ton</td>
                  <td className="p-3">Replacing oil, gas, or propane. No pre-approval needed.</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Air-source heat pump &mdash; enhanced tier</td>
                  <td className="p-3 font-semibold">$2,000/ton</td>
                  <td className="p-3">Replacing electric resistance. Pre-verification required at NHSaves.com/GetVerified. Effective 3/23/2026 ($1,250/ton for installs 1/1&ndash;3/22/2026).</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump water heater</td>
                  <td className="p-3 font-semibold">$900</td>
                  <td className="p-3">ENERGY STAR certified, UEF &#8805; 3.30 (or &#8805; 2.80 for 120V/15A).</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Central air conditioner</td>
                  <td className="p-3 font-semibold">$70/ton</td>
                  <td className="p-3">ENERGY STAR certified.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Wi-Fi thermostat (with HP)</td>
                  <td className="p-3 font-semibold">$85</td>
                  <td className="p-3">Limit 1 per zone per account.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            Maximum <strong>5 tons per account</strong> ($1,250 at standard tier / <strong>$10,000</strong> at enhanced tier). Rebate is calculated as AHRI cooling capacity (BTU) &#247; 12,000 &#215; per-ton rate.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">NH Electric Cooperative &mdash; Different Structure</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            NHEC uses an adder system rather than a single enhanced tier. All adders require the heat pump to offset at least 80% of total heating load:
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Tier</th>
                  <th className="text-left p-3 font-semibold">Amount</th>
                  <th className="text-left p-3 font-semibold">Requirement</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Standard</td>
                  <td className="p-3 font-semibold">$250/ton</td>
                  <td className="p-3">Same as other utilities</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">+ Whole-house adder</td>
                  <td className="p-3 font-semibold">+$250/ton</td>
                  <td className="p-3">&#8805;80% heating load, replacing fossil fuel</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">+ Weatherization adder</td>
                  <td className="p-3 font-semibold">+$250/ton</td>
                  <td className="p-3">Also completing Home Energy Performance work same year</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Max for fossil-fuel switchers</td>
                  <td className="p-3 font-semibold">$750/ton</td>
                  <td className="p-3">Standard + whole-house + weatherization</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Electric resistance retrofit</td>
                  <td className="p-3 font-semibold">$2,000/ton</td>
                  <td className="p-3">Separate path, requires &#8805;80% load offset. Pre-verification at NHSaves.com/GetVerified required.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Equipment Requirements (All Utilities)</h3>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Metric</th>
                  <th className="text-left p-3 font-semibold">Ducted</th>
                  <th className="text-left p-3 font-semibold">Ductless</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">SEER2</td>
                  <td className="p-3">&#8805; 15.2</td>
                  <td className="p-3">&#8805; 16.0</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">EER2</td>
                  <td className="p-3">&#8805; 10.0</td>
                  <td className="p-3">&#8805; 9.0</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">HSPF2</td>
                  <td className="p-3">&#8805; 8.1</td>
                  <td className="p-3">&#8805; 9.5</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">COP at 5&#176;F</td>
                  <td className="p-3">&#8805; 1.75</td>
                  <td className="p-3">&#8805; 1.75</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 6. NE Heat Pump Accelerator */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">New England Heat Pump Accelerator &mdash; $650 Per Unit</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Launched February 2026, this <strong>$450 million</strong> five-state regional program (CT, ME, MA, NH, RI) provides instant point-of-sale discounts through participating distributors. It operates as a &quot;midstream&quot; incentive &mdash; distributors receive the payment and pass savings through to contractors and consumers.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Equipment</th>
                  <th className="text-left p-3 font-semibold">Incentive</th>
                  <th className="text-left p-3 font-semibold">Valid Through</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Cold-climate ASHP (&lt;5.4 tons)</td>
                  <td className="p-3 font-semibold">$650/outdoor unit</td>
                  <td className="p-3">Q3 2029</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">ENERGY STAR HPWH</td>
                  <td className="p-3 font-semibold">$300/unit</td>
                  <td className="p-3">Q3 2029</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            Heat pump incentives are limited to <strong>two per dwelling</strong> (or one HPWH incentive). For heat pumps, these <strong>stack with NHSaves rebates</strong> (different funding sources &mdash; ratepayer vs. federal CPRG grants). For water heaters, NHSaves eligibility rules bar units already receiving HPWH incentives through another program &mdash; so the $300 Accelerator discount and the $900 NHSaves rebate may not combine on the same unit. HEAR can&apos;t be combined with another federal grant for the same upgrade, so don&apos;t count on the Accelerator and HEAR together.
          </p>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
            <p className="font-semibold text-amber-800 mb-1">&#9888; Common Mistake: Assuming the Accelerator Applies Automatically</p>
            <p className="text-sm text-amber-900">Not all distributors are enrolled in the Accelerator program yet. Ask your contractor to confirm the $650 discount is applied at purchase. If they&apos;re unfamiliar, point them to nehpa.org.</p>
          </div>
        </div>
      </section>

      {/* 7. HEAR Status */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">HEAR Rebates: Open Since November 2026</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            New Hampshire&apos;s Home Electrification and Appliance Rebates (HEAR) program is open. The NH Department of Energy runs it as Energy Saver NH, with Everblue as its contractor, and began taking applications in mid-November 2026. The state was awarded <strong>$34.7 million</strong>, and about <strong>$27.8 million</strong> of that is for rebates. It is open to existing single-family homes that the owner lives in. Applications for multifamily buildings open in 2027, and new construction isn&apos;t offered yet.
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-amber-800 mb-1">&#9888; You can add a heat pump, but HEAR won&apos;t pay to replace oil, propane, or gas</p>
            <p className="text-sm text-amber-900">Energy Saver NH says a home can keep its fossil fuel heating system and still get a HEAR rebate for a heat pump. It won&apos;t fund removing that system and switching fuels, because DOE Program Notice 26-2 ended rebates for fuel switching. A heat pump can also replace existing electric heating or cooling, including an older heat pump. If you keep your current system, your electricity use may go up.</p>
          </div>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Income Level</th>
                  <th className="text-left p-3 font-semibold">Coverage</th>
                  <th className="text-left p-3 font-semibold">Max HP Rebate</th>
                  <th className="text-left p-3 font-semibold">Household Cap</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Below 80% AMI</td>
                  <td className="p-3">100% of project cost</td>
                  <td className="p-3 font-semibold">$8,000</td>
                  <td className="p-3">$14,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">80&ndash;150% AMI</td>
                  <td className="p-3">50% of project cost</td>
                  <td className="p-3 font-semibold">$8,000</td>
                  <td className="p-3">$14,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Above 150% AMI</td>
                  <td className="p-3 text-gray-500">Not eligible</td>
                  <td className="p-3 text-gray-500">&mdash;</td>
                  <td className="p-3 text-gray-500">&mdash;</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            Before a heat pump goes in, your home must meet the program&apos;s insulation and air sealing standard. If it doesn&apos;t, you use HEAR&apos;s insulation and air sealing rebate (up to <strong>$1,600</strong>) first. HEAR also covers a heat pump water heater (up to <strong>$1,750</strong>), plus an electrical panel (up to <strong>$4,000</strong>) and wiring (up to <strong>$2,500</strong>) when the new equipment needs them.
          </p>
          <p className="text-gray-700 leading-relaxed">
            To apply, check your income at <a href="https://energysavernh.org/" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">energysavernh.org</a>, get a quote from a Registered Contractor, and sign it before work starts. The rebate comes straight off the contractor&apos;s price. Call 1-959-456-0117 with questions.
          </p>
        </div>
      </section>

      {/* 8. Financing */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Financing Options</h2>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Program</th>
                  <th className="text-left p-3 font-semibold">Rate</th>
                  <th className="text-left p-3 font-semibold">Amount</th>
                  <th className="text-left p-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">NHSaves Energy Efficiency Loan (Eastern Bank)</td>
                  <td className="p-3 font-semibold">0% APR</td>
                  <td className="p-3">$1,000&ndash;$15,000, 12&ndash;84 months</td>
                  <td className="p-3 font-semibold">Available</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Eversource Clean Energy Fund Loan (NEIF)</td>
                  <td className="p-3 font-semibold">0% APR</td>
                  <td className="p-3">Up to $10,000, 10-year term</td>
                  <td className="p-3 text-gray-500">Fully subscribed</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed">
            The NHSaves loan requires a Home Energy Performance audit first. The Eversource Clean Energy Fund is currently not accepting new applications.
          </p>
        </div>
      </section>

      {/* 9. Stacking */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How Programs Stack</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            NHSaves (ratepayer-funded) stacks with the NE Accelerator (federal CPRG). HEAR can be used with NHSaves, but not alongside another federal grant for the same upgrade, so don&apos;t count on the Accelerator too. The scenarios below show a typical <strong>3-ton ducted cold-climate system</strong> installed for <strong>$15,000</strong>.
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">Above 150% AMI &mdash; Replacing Oil (Today)</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>NHSaves standard tier (3 &#215; $250): $750</li>
                <li>NE Heat Pump Accelerator (1 outdoor unit): $650</li>
                <li>Federal tax credit: $0 (expired)</li>
                <li>HEAR: $0 (above 150% AMI)</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: ~$1,400</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">80&ndash;150% AMI &mdash; Adding a Heat Pump, Keeping Oil</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>HEAR (50% of the $15,000 cost): $7,500</li>
                <li>NHSaves standard tier (3 &#215; $250): $750</li>
                <li>NE Heat Pump Accelerator: $0 (not counted with HEAR)</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: ~$8,250</p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-2">Below 80% AMI &mdash; Replacing Electric Resistance Heat (Best Case)</p>
              <ul className="text-sm text-green-900 space-y-1">
                <li>HEAR (100% of cost, up to $8,000): $8,000</li>
                <li>NHSaves enhanced tier (3 &#215; $2,000): $6,000</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: ~$14,000</p>
              <p className="text-sm text-green-800 mt-1">Adding a heat pump to an oil or propane home instead: $8,000 + $750 from NHSaves = ~$8,750.</p>
              <p className="text-sm text-green-800 mt-1">NHSaves Income-Eligible services (up to $15,000) may cover remaining costs for lowest-income households through Community Action Agencies.</p>
            </div>
          </div>

          <div className="bg-gray-100 rounded-lg p-5">
            <p className="font-semibold text-gray-900 mb-1">What You&apos;ll Actually Pay</p>
            <p className="text-sm text-gray-700">
              For a 3-ton system installed for $15,000: most homeowners above 150% AMI pay <strong>$13,600 out of pocket</strong> today (NHSaves + Accelerator only). Electric resistance replacements at Eversource/Liberty/Unitil pay as little as <strong>$8,350</strong> ($6,000 enhanced rebate + $650 Accelerator). With HEAR, households below 80% AMI could pay about <strong>$6,250</strong> to add a heat pump to an oil or propane home, or about <strong>$1,000</strong> to replace electric resistance heat. From 80% to 150% AMI, adding a heat pump to an oil or propane home would cost about <strong>$6,750</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* 10. Weatherization */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Income-Eligible Programs and Weatherization</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>NHSaves Income-Eligible Energy Assistance</strong> provides up to <strong>$15,000 in total services</strong> including energy audits, insulation, heating/cooling equipment, and appliance upgrades. Delivered through Community Action Agencies.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            The <strong>Weatherization Assistance Program (WAP)</strong> provides free weatherization services for households at or below <strong>60% of State Median Income</strong>. Recipients of SSI, TANF, LIHEAP, or aid for families with children auto-qualify. Heat pumps can be installed through the Building Weatherization Program if the energy audit demonstrates cost-effectiveness.
          </p>

          <div className="bg-green-50 border border-green-200 rounded-lg p-5">
            <p className="font-semibold text-green-800 mb-1">&#10003; Best Candidates for a Heat Pump in New Hampshire</p>
            <p className="text-sm text-green-900">Homeowners replacing oil or propane heating (58% of NH households &mdash; highest fuel cost savings). Homeowners replacing electric resistance heat ($2,000/ton enhanced rebate at Eversource/Liberty/Unitil). Households at or below 150% AMI, who can get up to $8,000 from HEAR by replacing electric heat or by adding a heat pump alongside oil or propane. Anyone with a failed system who needs immediate replacement &mdash; $1,400+ available today.</p>
          </div>
        </div>
      </section>

      {/* 11. Climate Context */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Climate Context</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            New Hampshire is firmly cold-climate territory, and roughly <strong>58% of households</strong> heat with petroleum fuels (oil and propane), making it one of the most compelling states for heat pump economics.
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
                  <td className="p-3">Manchester</td>
                  <td className="p-3 font-semibold">~&#8722;2&#176;F</td>
                  <td className="p-3">5A</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Concord</td>
                  <td className="p-3 font-semibold">~&#8722;3&#176;F</td>
                  <td className="p-3">6A</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Berlin (northern NH)</td>
                  <td className="p-3 font-semibold">~&#8722;13&#176;F</td>
                  <td className="p-3">6A</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            At NH electricity rates ($0.22&ndash;$0.26/kWh), a cold-climate heat pump costs roughly <strong>$2,000&ndash;$2,300/year</strong> to operate a typical home &mdash; compared to <strong>$2,800&ndash;$3,200/year</strong> for oil or propane. Annual savings of <strong>$500&ndash;$1,200</strong> depending on the fuel being displaced.
          </p>
          <p className="text-gray-700 leading-relaxed">
            For more on how home batteries interact with heat pumps and time-of-use rates, see our{" "}
            <Link href="/battery" className="text-brand-600 hover:underline">home battery guide</Link>.
          </p>
        </div>
      </section>

      {/* 12. How to Apply */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How to Apply</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            HEAR and NHSaves are separate applications. If your household is at or below 150% AMI, start with HEAR, because it has to approve you before any work begins.
          </p>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
              <div>
                <p className="font-semibold text-gray-900">If You Qualify by Income: Apply for HEAR First</p>
                <p className="text-sm text-gray-700">Apply at <a href="https://energysavernh.org/" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">energysavernh.org</a> if your household is at or below 150% of Area Median Income. Once you&apos;re approved, get a quote from a Registered Contractor. Don&apos;t let work start until you have signed a quote that shows the discount.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
              <div>
                <p className="font-semibold text-gray-900">Check Your Utility</p>
                <p className="text-sm text-gray-700">Your electric utility determines your rebate structure. Find your utility on your electric bill or at nhsaves.com. Eversource, Liberty, and Unitil share an identical structure; NHEC uses a different adder-based system.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
              <div>
                <p className="font-semibold text-gray-900">If Replacing Electric Resistance: Pre-Verify</p>
                <p className="text-sm text-gray-700">Go to NHSaves.com/GetVerified before installation to qualify for the enhanced tier ($2,000/ton for electric-resistance replacement at all four utilities &mdash; Eversource, Liberty, Unitil, and NHEC).</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">4</div>
              <div>
                <p className="font-semibold text-gray-900">Choose a Qualifying System</p>
                <p className="text-sm text-gray-700">Confirm the system uses R-32 or R-454B refrigerant and appears on the NHSaves Heat Pump Qualified Product List. Ask your contractor about the NE Accelerator $650 discount at nehpa.org.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">5</div>
              <div>
                <p className="font-semibold text-gray-900">Submit Your Rebate Form</p>
                <p className="text-sm text-gray-700">After installation, file your NHSaves rebate online or by mail. Processing takes 6&ndash;8 weeks. The Accelerator discount should already be applied at purchase.</p>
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
              <p className="font-semibold text-gray-900">HEAR Wait Times</p>
              <p className="text-sm text-gray-600 mt-1">Energy Saver NH says wait times are longer than expected while it reviews applications and trains more contractors. Apply early, and don&apos;t let work start until you have signed a quote that shows the discount.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">NHSaves Rates End December 30, 2026</p>
              <p className="text-sm text-gray-600 mt-1">NHSaves heat pump rebates require installation by December 30, 2026, with the form postmarked by January 30, 2027. NHSaves has not posted its 2027 amounts, so check the new rates before you sign for a 2027 installation.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">IRA Funding Runway</p>
              <p className="text-sm text-gray-600 mt-1">HEAR and HOMES funds remain available until expended or September 30, 2031, though 26-2 narrowed what HEAR itself will pay for. The OBBBA did not repeal IRA rebate allocations. NH&apos;s HOMES program ($34.9 million) has not yet received DOE approval &mdash; no launch date set.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">NE Accelerator Distributor Enrollment</p>
              <p className="text-sm text-gray-600 mt-1">The program is new and not all distributors are enrolled yet. If your contractor doesn&apos;t know about the $650 discount, point them to nehpa.org.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">NHSaves Enhanced Tier Rate Change</p>
              <p className="text-sm text-gray-600 mt-1">As of March 23, 2026, the enhanced tier for electric resistance replacement at Eversource/Liberty/Unitil increased from $1,250/ton to $2,000/ton. NHEC&apos;s electric-resistance retrofit incentive is also $2,000/ton. Confirm your utility&apos;s current rate before installation.</p>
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
              <Link href="/heat-pumps/states/vt" className="text-brand-600 hover:underline">
                Vermont Heat Pump Rebates &amp; Incentives
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/me" className="text-brand-600 hover:underline">
                Maine Heat Pump Rebates &amp; Incentives
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/ma" className="text-brand-600 hover:underline">
                Massachusetts Heat Pump Rebates &amp; Incentives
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
            {nhIncentive.sources.map((source: { label: string; url: string }, index: number) => (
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
              <strong>Disclaimer:</strong> This page covers the main utility,
              regional, and IRA heat pump incentives available to New Hampshire
              homeowners in 2026. It does not calculate savings, guarantee
              eligibility, or represent any incentive program. NHSaves rebate
              amounts differ between utilities (Eversource/Liberty/Unitil vs. NHEC)
              and changed effective March 23, 2026. We verify status regularly but
              programs can change without notice. Always confirm current amounts and
              eligibility with NHSaves, your electric utility, and your contractor
              before making decisions.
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

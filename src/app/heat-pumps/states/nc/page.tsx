// src/app/heat-pumps/states/nc/page.tsx

import Link from "next/link";
import type { Metadata } from "next";
import { incentives, formatDate } from "@/data/incentives";
import StatusCard from "@/components/StatusCard";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "North Carolina Heat Pump Rebates & Incentives (2026) | Energy Saver NC + Duke Energy | Home Energy Basics",
  description:
    "Energy Saver NC pays up to $8,000 (electric homes only) or $16,000 for whole-home work. Duke pays up to $2,500 and Dominion up to $1,500. See who qualifies.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/nc",
  },
  openGraph: {
    title: "North Carolina Heat Pump Rebates 2026",
    description:
      "Energy Saver NC pays up to $8,000 through HEAR or $16,000 through HOMES. Duke Energy pays up to $2,500 and Dominion Energy up to $1,500.",
    url: "https://homeenergybasics.com/heat-pumps/states/nc",
    type: "article",
    publishedTime: "2026-03-23T12:00:17-05:00",
    modifiedTime: `${incentives.NC.lastUpdated}T00:00:00Z`,
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "North Carolina Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-23T12:00:17-05:00",
  dateModified: `${incentives.NC.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/nc",
};

export default function NorthCarolinaPage() {
  const ncIncentive = incentives.NC;
  const formattedVerified = formatDate(ncIncentive.lastVerified);
  const formattedUpdated = formatDate(ncIncentive.lastUpdated);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What heat pump rebates are available in North Carolina in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "There are three main sources. Energy Saver NC pays up to $8,000 for a heat pump through HEAR, for households below 150% of Area Median Income that are replacing electric equipment, and up to $16,000 for whole-home work through HOMES. Duke Energy pays $350\u2013$2,500 depending on the upgrade. Dominion Energy pays $156\u2013$312 to upgrade a heat pump and $1,000\u2013$1,500 to replace electric baseboard heat. Many electric co-ops and city utilities also pay $100\u2013$600. Federal tax credits under Sections 25C and 25D expired December 31, 2025.",
        },
      },
      {
        "@type": "Question",
        name: "Can I stack Energy Saver NC rebates with Duke Energy rebates in North Carolina?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. NC DEQ confirms that households can receive both Energy Saver NC rebates and utility incentives for the same product. Two limits apply: combined rebates for a product cannot exceed the purchase price of that product, and you cannot receive both HEAR and HOMES for the same individual upgrade. In the best case, a household below 80% AMI can reduce out-of-pocket costs to near zero by combining HOMES with HEAR for different appliances plus Duke Energy Smart $aver rebates.",
        },
      },
      {
        "@type": "Question",
        name: "Do I need a cold-climate heat pump in North Carolina?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on where you live. In the Piedmont and coastal areas (Charlotte, Raleigh, Wilmington), standard inverter-driven heat pumps handle winter conditions well, with design temperatures of about 19\u201325\u00b0F. In the western mountains (Asheville, Boone), cold-climate heat pumps are strongly recommended. Asheville\u2019s design temperature drops to 13\u201314\u00b0F, and higher elevations can see single digits. Contractors recommend cold-climate-rated models above 2,500 feet elevation.",
        },
      },
      {
        "@type": "Question",
        name: "Who administers North Carolina\u2019s Energy Saver NC program?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Energy Saver NC is administered by the North Carolina Department of Environmental Quality (NC DEQ) State Energy Office, with contractor APTIM managing day-to-day operations. The program launched January 16, 2025, and became available in all 100 North Carolina counties as of February 10, 2026. Applications are processed through energysavernc.org on a first-come, first-served basis.",
        },
      },
      {
        "@type": "Question",
        name: "Does HEAR cover replacing an existing heat pump in North Carolina?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Ask Energy Saver NC before you plan on it. Since September 1, 2026, HEAR in North Carolina covers upgrades from electric equipment to more efficient electric equipment. But the program\u2019s own HEAR page still says an existing heat pump can\u2019t be replaced, and the state says it\u2019s updating its materials. Call 866-998-8555 to confirm. HEAR no longer pays to replace gas, propane, or oil equipment. For replacing an existing heat pump, you can also look at HOMES, which pays for whole-home energy savings, or at Duke Energy\u2019s rebates of $350\u2013$900.",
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
            {" "}/ North Carolina
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            North Carolina Heat Pump Rebates &amp; Incentives (2026)
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            North Carolina has a statewide rebate program plus utility rebates. Energy Saver NC pays up to <strong>$8,000</strong> for a heat pump through HEAR, or up to <strong>$16,000</strong> for whole-home work through HOMES, for income-eligible households. Since September 1, 2026, HEAR only pays for a heat pump that replaces electric equipment. Duke Energy, Dominion Energy, and many co-ops and city utilities pay their own rebates at any income. This guide covers Energy Saver NC, Duke, Dominion, and the co-op and city programs we could confirm.
          </p>
          <p className="text-sm text-gray-500">
            {ncIncentive.lastUpdated === ncIncentive.lastVerified ? (
              <>Updated and sources last checked {formattedVerified}</>
            ) : (
              <>Updated {formattedUpdated} · Sources last checked {formattedVerified}</>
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
          <StatusCard incentive={ncIncentive} />
        </div>
      </section>

      {/* 3. SHORT VERSION */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">The short version</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Energy Saver NC HEAR: up to $8,000</p>
              <p className="text-sm text-green-900">For households below 150% of Area Median Income (AMI) that are replacing electric equipment. HEAR pays up to $8,000 for a heat pump and up to $1,750 for a heat pump water heater. It no longer pays to replace gas, propane, or oil equipment. The discount comes off your contractor&apos;s price.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Duke Energy Smart $aver: $350–$2,500</p>
              <p className="text-sm text-green-900">Duke Energy Progress and Duke Energy Carolinas share the Smart $aver program: $350–$900 for replacing an existing heat pump, $1,500 for switching from electric resistance, up to $2,500 for dual-fuel, cold-climate, or geothermal conversions, $500–$1,600 for switching a heat pump to a mini-split, plus a flat $500 for heat pump water heaters. Available to all Duke customers regardless of income.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Total potential savings: $2,000–$14,250+ (typical stacked scenarios)</p>
              <p className="text-sm text-green-900">$2,000 (above 150% AMI) to $14,250+ (below 80% AMI). Full electrification packages through HOMES can reach ~$16,000 total incentives for the lowest-income households.</p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <p className="font-semibold text-red-800 mb-1">✗ Federal tax credits expired</p>
              <p className="text-sm text-red-900">Both Section 25C (up to $2,000) and Section 25D (30% of costs) expired December 31, 2025. No federal tax credit is available for heat pumps installed in 2026.</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 md:col-span-2">
              <p className="font-semibold text-amber-800 mb-1">⚠ HEAR no longer pays to replace gas, propane, or oil</p>
              <p className="text-sm text-amber-900">New rules took effect September 1, 2026, for every application that didn&apos;t already have a reservation. HEAR now covers moving from electric equipment to more efficient electric equipment, and the state may also require insulation or air sealing with a heat pump. If you heat with gas, propane, or oil, look at HOMES. The state says to keep applying even if your home has fossil equipment. Replacing an old heat pump? Confirm with Energy Saver NC first, because its pages disagree.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEDERAL EXPIRED */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Federal tax credits have ended</h2>
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <p className="text-red-900 leading-relaxed">
              <strong>Both Section 25C and Section 25D federal tax credits expired on December 31, 2025.</strong> The &quot;One Big Beautiful Bill&quot; Act (signed July 4, 2025) accelerated their termination. Equipment must have been installed by that date to qualify — a heat pump purchased in 2025 but installed in 2026 does not qualify. There is no federal tax credit for residential heat pump installations in 2026. For details, see our{" "}
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
                federal heat pump tax credit explainer
              </Link>.
            </p>
          </div>
          <p className="text-gray-700 leading-relaxed">
            North Carolina has no state-level tax credit for heat pumps either. The state&apos;s Renewable Energy Tax Credit expired in 2016 and has not been reinstated. The incentives that remain are all rebate programs, primarily through Energy Saver NC and utility companies.
          </p>
        </div>
      </section>

      {/* 5. HEAR / PRIMARY PROGRAM */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Energy Saver NC: Home Electrification and Appliance Rebates (HEAR)</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            HEAR is the centerpiece of North Carolina&apos;s heat pump incentive landscape. Administered by NC DEQ&apos;s State Energy Office through contractor APTIM, the program launched January 2025 and is now available in <strong>all 100 counties</strong>. It&apos;s funded by $208 million in IRA funds on a first-come, first-served basis through 2031 or until exhausted.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Income eligibility</h3>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Tier</th>
                  <th className="text-left p-3 font-semibold">Household income</th>
                  <th className="text-left p-3 font-semibold">Coverage</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Tier 1</td>
                  <td className="p-3">Below 80% of Area Median Income (AMI)</td>
                  <td className="p-3 font-semibold">Up to 100% of costs</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Tier 2</td>
                  <td className="p-3">80–150% AMI</td>
                  <td className="p-3 font-semibold">Up to 50% of costs</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Above 150% AMI</td>
                  <td className="p-3">Above 150% AMI</td>
                  <td className="p-3 text-gray-500">Not eligible</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            Enrollment in federal assistance programs (SNAP, LIEAP, Medicaid) auto-qualifies a household for Tier 1. Renters can participate with landlord approval, and multifamily building owners can receive a greater rebate level if over 50% of tenants meet the income eligibility requirements. HEAR rebates are not retroactive — get approved and use a Registered Contractor before work begins.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Maximum HEAR rebate amounts (up to $14,000 total per dwelling)</h3>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Upgrade</th>
                  <th className="text-left p-3 font-semibold">Maximum rebate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">ENERGY STAR heat pump (space heating/cooling)</td>
                  <td className="p-3 font-semibold">$8,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Electrical panel upgrade</td>
                  <td className="p-3 font-semibold">$4,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Electrical wiring</td>
                  <td className="p-3 font-semibold">$2,500</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">ENERGY STAR heat pump water heater</td>
                  <td className="p-3 font-semibold">$1,750</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Insulation, air sealing, ventilation</td>
                  <td className="p-3 font-semibold">$1,600</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">ENERGY STAR heat pump dryer</td>
                  <td className="p-3 font-semibold">$840</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">ENERGY STAR electric range or cooktop</td>
                  <td className="p-3 font-semibold">$840</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
            <p className="font-semibold text-blue-800 mb-1">HEAR is an instant point-of-sale discount</p>
            <p className="text-sm text-blue-900">Unlike most rebate programs, HEAR applies the discount at the time of purchase — you do not pay the full cost and wait for reimbursement. All work must be performed by an Energy Saver NC Registered Contractor — self-installation projects do not qualify. One rebate per appliance type per dwelling.</p>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mt-6">
            <p className="font-semibold text-amber-800 mb-1">⚠ Heating with gas, propane, or oil? HEAR won&apos;t pay to replace it</p>
            <p className="text-sm text-amber-900">Since September 1, 2026, North Carolina&apos;s HEAR rebates can&apos;t be used to replace gas, propane, or oil equipment with electric equipment. The change follows a federal rule, DOE Program Notice 26-2. Replacing electric resistance heat still qualifies. HOMES doesn&apos;t depend on fuel type, so it&apos;s the main state option for a gas, propane, or oil home.</p>
          </div>

          <p className="text-gray-700 leading-relaxed mt-6">
            If you&apos;re replacing broken electric equipment in a hurry, NC DEQ recommends the HEAR pathway — unlike HOMES, HEAR does not require scheduling a full home energy assessment first.
          </p>
        </div>
      </section>

      {/* 6. HOMES / SECONDARY PROGRAM */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Energy Saver NC: Homeowners Managing Efficiency Savings (HOMES)</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            HOMES provides rebates based on modeled whole-home energy savings, verified through a free energy assessment. Unlike HEAR&apos;s per-appliance approach, HOMES rewards the total energy reduction from your project. HOMES is also the one Energy Saver NC pathway that can be retroactive: projects started on or after August 16, 2022, and before January 16, 2025, may qualify if they meet all state and DOE requirements under the modeled approach North Carolina uses.
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Tier</th>
                  <th className="text-left p-3 font-semibold">Income level</th>
                  <th className="text-left p-3 font-semibold">20–34% savings</th>
                  <th className="text-left p-3 font-semibold">35%+ savings</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Tier 1</td>
                  <td className="p-3">Below 80% AMI</td>
                  <td className="p-3 font-semibold">Up to $16,000</td>
                  <td className="p-3 font-semibold">Up to $16,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Tier 2</td>
                  <td className="p-3">80–150% AMI</td>
                  <td className="p-3 font-semibold">Up to $2,000</td>
                  <td className="p-3 font-semibold">Up to $4,000</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
            <p className="font-semibold text-amber-800 mb-1">⚠ You cannot receive both HEAR and HOMES for the same upgrade</p>
            <p className="text-sm text-amber-900">A household can participate in both programs, but not for the same piece of equipment. The optimal strategy for low-income households: use HOMES for the heat pump (higher $16,000 cap) and HEAR for the water heater and other appliances.</p>
          </div>
        </div>
      </section>

      {/* 7. UTILITY PROGRAMS */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Utility rebates</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Utility rebates in North Carolina are available to all customers regardless of income. They&apos;re smaller than Energy Saver NC rebates but stack on top of them.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Duke Energy Progress and Duke Energy Carolinas</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Both Duke utilities share the <strong>Smart $aver</strong> rebate program with identical amounts. There is no assessment prerequisite — Duke&apos;s free Home Energy House Call is optional — and there is no homeowner application to file for HVAC rebates: your contractor completes the work and submits the rebate application. Rebates arrive as a prepaid Mastercard.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Most tiers pay two rates depending on timing: a <strong>Replace on Failure</strong> rate when your existing equipment has failed, and a higher <strong>Early Replacement</strong> rate when you proactively replace a working system. Duke&apos;s own Smart $aver page cross-promotes Energy Saver NC — the programs are designed to stack.
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Upgrade</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Replace existing heat pump (three efficiency tiers)</td>
                  <td className="p-3 font-semibold">$350–$900</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Electric resistance → heat pump or mini-split</td>
                  <td className="p-3 font-semibold">$1,500</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Heat pump → dual-fuel system (adds gas backup)</td>
                  <td className="p-3 font-semibold">$2,000 (Replace on Failure) / $2,500 (Early Replacement)</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump → cold-climate heat pump or ducted mini-split</td>
                  <td className="p-3 font-semibold">$2,100 (Replace on Failure) / $2,400 (Early Replacement)</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump → geothermal (20.7+ EER2)</td>
                  <td className="p-3 font-semibold">$2,300 (Replace on Failure) / $2,500 (Early Replacement)</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump → geothermal, lower tier (19+ EER2)</td>
                  <td className="p-3 font-semibold">$700 (Replace on Failure) / $900 (Early Replacement)</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Mini-split, 18+ SEER2</td>
                  <td className="p-3 font-semibold">$700 (Replace on Failure) / $900 (Early Replacement)</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump → ducted mini-split, 15.2+ SEER2 (duct sealing required)</td>
                  <td className="p-3 font-semibold">$500–$700 (Replace on Failure) / $1,000–$1,200 (Early Replacement)</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump → ductless mini-split, 15.2+ SEER2</td>
                  <td className="p-3 font-semibold">$800–$1,000 (Replace on Failure) / $1,400–$1,600 (Early Replacement)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
            Heat pump water heater rebate: a flat <strong>$500</strong> (ENERGY STAR certified, UEF 3.3 or higher; tankless and standard electric models excluded). The unit must be installed and operable before applying, and your contractor submits the application within 60 days — self-purchased units can use the retail path at smartsaverincentives.com. HVAC systems must be AHRI-matched with an ECM blower motor, and duct sealing is included with replacements. The dual-fuel, cold-climate, mini-split, and geothermal conversion rebates require an existing heat pump with electric resistance strip heat serving at least 1,000 square feet; mini-splits must condition at least 1,000 square feet. A <strong>$125</strong> smart thermostat rebate is also available.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Duke&apos;s rebates differ significantly across the six states it serves — the amounts above are the Duke Energy Progress and Duke Energy Carolinas program, and Florida, Indiana, and Kentucky customers get different rebates entirely. For the full state-by-state breakdown, see our{" "}
            <Link href="/heat-pumps/utilities/duke-energy" className="text-brand-600 hover:underline">
              Duke Energy heat pump rebates guide
            </Link>.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Dominion Energy North Carolina</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Dominion serves northeastern North Carolina, including the Outer Banks and Elizabeth City. Its Home Energy Evaluation Program pays these rebates for an air-source heat pump. It doesn&apos;t allow fuel switching, so a heat pump that replaces gas heat doesn&apos;t qualify.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Minimum efficiency</th>
                  <th className="text-left p-3 font-semibold">Upgrading a heat pump</th>
                  <th className="text-left p-3 font-semibold">Replacing electric baseboard heat</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">15.2 SEER2 / 7.4 HSPF2</td>
                  <td className="p-3 font-semibold">$156</td>
                  <td className="p-3 font-semibold">$1,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">16.2 SEER2 / 7.8 HSPF2</td>
                  <td className="p-3 font-semibold">$195</td>
                  <td className="p-3 font-semibold">$1,200</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">17.1 SEER2 / 7.8 HSPF2</td>
                  <td className="p-3 font-semibold">$234</td>
                  <td className="p-3 font-semibold">$1,300</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">18.1 SEER2 / 8.5 HSPF2</td>
                  <td className="p-3 font-semibold">$273</td>
                  <td className="p-3 font-semibold">$1,400</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">20 SEER2 / 8.9 HSPF2</td>
                  <td className="p-3 font-semibold">$312</td>
                  <td className="p-3 font-semibold">$1,500</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            A mini-split pays $195, and a heat pump water heater pays $234. Dominion says this program ends December 31, 2026, and it plans a new one in January 2027. Call 1-888-366-8280 for the current amounts before you sign a contract.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Electric co-ops and city utilities</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            If a co-op or your city sends your electric bill, use its rebate instead of Duke&apos;s. These are the programs we could confirm. Most need an efficiency rating of at least 15.2 SEER2.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Utility</th>
                  <th className="text-left p-3 font-semibold">Air-source heat pump</th>
                  <th className="text-left p-3 font-semibold">Other rebates</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Piedmont Electric</td>
                  <td className="p-3 font-semibold">Up to $600</td>
                  <td className="p-3">$100 for joining its smart thermostat program</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Brunswick Electric</td>
                  <td className="p-3 font-semibold">$300</td>
                  <td className="p-3">$600 for a cold-climate heat pump, $300 for a heat pump water heater</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Four County EMC</td>
                  <td className="p-3 font-semibold">$100 per ton</td>
                  <td className="p-3">$500 cold-climate, $150 dual-fuel or mini-split, $300 heat pump water heater</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Tideland EMC</td>
                  <td className="p-3 font-semibold">$100–$150</td>
                  <td className="p-3">$400 for geothermal, dual-fuel, or a cold-climate system without heat strips, $350 heat pump water heater</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">South River EMC</td>
                  <td className="p-3 font-semibold">$150–$200</td>
                  <td className="p-3">$300 geothermal. Manufactured homes: $400 to replace an electric furnace</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Central Electric</td>
                  <td className="p-3 font-semibold">$200</td>
                  <td className="p-3">$200 heat pump water heater</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Blue Ridge Energy</td>
                  <td className="p-3 font-semibold">$150, including mini-splits</td>
                  <td className="p-3">$250 geothermal</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">High Point, Gastonia, and Statesville</td>
                  <td className="p-3 font-semibold">$300, or $400 at 17.2+ SEER2</td>
                  <td className="p-3">$500 geothermal</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Concord</td>
                  <td className="p-3 font-semibold">$400</td>
                  <td className="p-3">Mini-splits and dual-fuel systems don&apos;t qualify</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Fayetteville PWC</td>
                  <td className="p-3 font-semibold">$250–$400</td>
                  <td className="p-3">For customers on the time-of-use rate</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">New Bern</td>
                  <td className="p-3 font-semibold">$100 per ton, up to $400</td>
                  <td className="p-3">A load control switch is required</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Apex</td>
                  <td className="p-3 font-semibold">$300</td>
                  <td className="p-3">Needs electric heat strips and a load control switch. $100 for an electric water heater, but heat pump water heaters don&apos;t qualify</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            Deadlines to apply run from 60 days to a year, so check yours before you buy. Jones-Onslow EMC also has a heat pump rebate but doesn&apos;t post the amount. Lumbee River EMC and Laurinburg have programs whose current amounts we couldn&apos;t confirm.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Local power companies in parts of North Carolina distribute TVA power and participate in the region-wide TVA EnergyRight program instead: <strong>$500–$800</strong> for ducted heat pumps by SEER2 tier, <strong>$800</strong> for mini splits, and <strong>$1,500</strong> for geothermal, with installation required through TVA&apos;s Quality Contractor Network. If your electric bill comes from a TVA-served utility, see our{" "}
            <Link href="/heat-pumps/utilities/tva-energyright" className="text-brand-600 hover:underline">complete TVA EnergyRight guide</Link>.
          </p>
        </div>
      </section>

      {/* 8. LOCAL — Asheville ecosystem */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Local programs: Asheville and Buncombe County</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Some cities run their own electric utility and pay the rebates shown above. The Asheville area offers a different kind of help: the <strong>Electrify Asheville-Buncombe County (Electrify ABC)</strong> initiative provides a free navigator service to help homeowners stack rebates and connect with approved contractors. The NC Clean Energy Fund also offers below-market-interest loans for Buncombe County electrification projects.
          </p>
        </div>
      </section>

      {/* 9. STACKING */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How programs stack</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            NC DEQ confirms that households can receive both Energy Saver NC rebates and utility incentives for the same product. Two limits apply: combined rebates for a product cannot exceed the purchase price of that product, and you cannot receive both HEAR and HOMES for the same upgrade. Households above 150% AMI are limited to utility rebates only.
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">Above 150% AMI — electric resistance to ducted heat pump + HPWH (~$15,500 project)</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Energy Saver NC: $0 (not eligible)</li>
                <li>Duke Smart $aver — electric resistance to heat pump: $1,500</li>
                <li>Duke Smart $aver — heat pump water heater: $500</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: ~$2,000</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">80–150% AMI — electric resistance to ducted heat pump + HPWH (~$15,500 project)</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>HEAR — heat pump (50% of $12,000, capped at $8,000): $6,000</li>
                <li>HEAR — HPWH (50% of $3,500, capped at $1,750): $1,750</li>
                <li>Duke Smart $aver — electric resistance to heat pump: $1,500</li>
                <li>Duke Smart $aver — heat pump water heater: $500</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: ~$9,750</p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-2">Below 80% AMI — electric resistance to ducted heat pump + HPWH (~$15,500 project)</p>
              <ul className="text-sm text-green-900 space-y-1">
                <li>HOMES — heat pump (100% of $12,000 costs): $12,000</li>
                <li>Duke Smart $aver — heat pump: $0 (HOMES already covers the product&apos;s full purchase price)</li>
                <li>HEAR — HPWH (100% of $3,500, capped at $1,750): $1,750</li>
                <li>Duke Smart $aver — heat pump water heater: $500</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: ~$14,250</p>
            </div>
          </div>

          <div className="bg-gray-100 rounded-lg p-5">
            <p className="font-semibold text-gray-900 mb-1">What you&apos;ll actually pay</p>
            <p className="text-sm text-gray-700">
              For a typical ~$15,500 electric-resistance-to-heat-pump + water heater project: <strong>~$13,500 out of pocket</strong> for households above 150% AMI, <strong>~$5,750</strong> for 80–150% AMI, or as little as <strong>$1,250 or less</strong> for households below 80% AMI. Adding insulation and air sealing to the project scope can push the lowest-income tier to $0 out of pocket through HOMES.
            </p>
          </div>

          <p className="text-sm text-gray-500 mt-4">
            Note: Duke Smart $aver has no rebate tier for converting a gas furnace to a heat pump — households making that switch rely on HOMES for the heat pump itself, because HEAR no longer covers it. North Carolina has no state tax credit for heat pumps. No state loan program directly reduces the purchase price, though Carolina SURE and Duke Energy&apos;s Improve &amp; Save on-bill financing can help with the remaining balance.
          </p>
        </div>
      </section>

      {/* 10. WEATHERIZATION */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Weatherization and financing</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            North Carolina&apos;s Weatherization Assistance Program (WAP) serves households at or below 200% of the Federal Poverty Level with free energy audits, insulation, air sealing, and HVAC repair or replacement. The program is running. In 2025 it weatherized 838 homes and repaired or replaced 543 heating and cooling systems. For a family of four, the 2026 income limit is $66,000.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Financing options</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>Carolina SURE</strong> (via Clean Energy Fund of the Carolinas): income-based approval with no credit score requirement and no closing costs unless you need cash collateral. <strong>Duke Energy Improve &amp; Save</strong>: on-bill financing at 7.33% over 10 years with no credit check, available to all Duke residential customers.
          </p>
        </div>
      </section>

      {/* 11. CLIMATE */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Climate context: mountains vs. Piedmont vs. coast</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            North Carolina spans IECC Climate Zones 3A, 4A, and 5A, creating meaningfully different heat pump requirements from coast to mountains. Standard heat pumps work well for most of the state, but western mountain residents should invest in cold-climate equipment.
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">City</th>
                  <th className="text-left p-3 font-semibold">Design temp (99%)</th>
                  <th className="text-left p-3 font-semibold">IECC zone</th>
                  <th className="text-left p-3 font-semibold">Recommendation</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Wilmington</td>
                  <td className="p-3 font-semibold">25°F</td>
                  <td className="p-3">3A</td>
                  <td className="p-3">Standard ASHP</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Raleigh</td>
                  <td className="p-3 font-semibold">19–20°F</td>
                  <td className="p-3">4A</td>
                  <td className="p-3">Standard ASHP</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Charlotte</td>
                  <td className="p-3 font-semibold">20–22°F</td>
                  <td className="p-3">3A/4A</td>
                  <td className="p-3">Standard ASHP</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Asheville</td>
                  <td className="p-3 font-semibold">13–14°F</td>
                  <td className="p-3">4A</td>
                  <td className="p-3">Cold-climate ASHP recommended</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Boone / Spruce Pine</td>
                  <td className="p-3 font-semibold">5–10°F</td>
                  <td className="p-3">5A</td>
                  <td className="p-3">Cold-climate ASHP essential</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-green-800 mb-1">✓ Best candidates for a heat pump in North Carolina</p>
            <p className="text-sm text-green-900">
              Homeowners with electric resistance strip heat (covers a large share of NC homes) — the homes HEAR now covers. Propane or fuel oil users in rural and mountain areas — volatile fuel prices make heat pumps especially cost-effective, but HEAR won&apos;t pay for the switch, so plan on HOMES. Households below 150% AMI in any part of the state, where Energy Saver NC can cover 50–100% of costs. Manufactured home residents in eastern NC, where electric resistance heating is common and energy burdens are high.
            </p>
          </div>

          <p className="text-gray-700 leading-relaxed">
            North Carolina&apos;s residential heating is already about 66% electric — but much of that is inefficient electric resistance. Switching to a heat pump can cut electricity use for heating by 50% or more while also providing air conditioning. For mountain residents considering home <Link href="/battery" className="text-brand-600 hover:underline">battery storage</Link>, a heat pump paired with solar and battery can significantly reduce dependence on grid power during winter peaks.
          </p>
        </div>
      </section>

      {/* 12. HOW TO APPLY */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How to apply</h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <p className="font-semibold text-gray-900">Check your income eligibility</p>
                <p className="text-sm text-gray-700">Visit <a href="https://energync.goeverblue.com/forms/prequalification-step-1" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">energysavernc.org</a> to pre-qualify. You&apos;ll need household income and household size. Enrollment in SNAP, LIEAP, or Medicaid auto-qualifies for the highest tier.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <p className="font-semibold text-gray-900">Find a Registered Contractor</p>
                <p className="text-sm text-gray-700">All HEAR and HOMES work must be performed by an Energy Saver NC Registered Contractor. Use the <a href="https://energync.goeverblue.com/find_professional" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">contractor finder</a> to locate one in your area. For HOMES, the contractor will also arrange your free home energy assessment.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <p className="font-semibold text-gray-900">Get the work done — the rebate applies automatically</p>
                <p className="text-sm text-gray-700">HEAR rebates are instant point-of-sale discounts applied at the time of installation. You do not pay the full price and wait for reimbursement. Your contractor handles the rebate paperwork.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                4
              </div>
              <div>
                <p className="font-semibold text-gray-900">Have your contractor submit your Duke Smart $aver rebate (this is separate from Energy Saver NC)</p>
                <p className="text-sm text-gray-700">Duke rebates are a separate process, but there&apos;s no homeowner application to file for HVAC rebates — your contractor completes the work and submits the rebate application. Duke&apos;s free Home Energy House Call assessment is optional, not required. See <a href="https://www.duke-energy.com/home/products/smart-saver" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">Duke&apos;s Smart $aver page</a> for current requirements. Rebate arrives as a prepaid Mastercard.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. WHAT TO WATCH */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What to watch</h2>
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">HEAR rules are still settling</p>
              <p className="text-sm text-gray-600 mt-1">The September 1, 2026 change is in effect, but the state says it&apos;s still updating its materials, and some Energy Saver NC pages show the old rules. Get your eligibility confirmed in writing before work begins.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">IRA funding runway</p>
              <p className="text-sm text-gray-600 mt-1">Energy Saver NC is funded by $208 million in IRA allocations through 2031, but funding is first-come, first-served and finite. Early applicants have an advantage.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Dominion&apos;s new program</p>
              <p className="text-sm text-gray-600 mt-1">Dominion says its current heat pump rebates end December 31, 2026, with a new program planned for January 2027. The amounts could change.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 14. FAQ */}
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

      {/* 15. SEE ALSO */}
      <section className="py-8 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-3">See also</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/heat-pumps/states/va" className="text-brand-600 hover:underline">
                Virginia Heat Pump Rebates 2026
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/ga" className="text-brand-600 hover:underline">
                Georgia Heat Pump Rebates 2026
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/sc" className="text-brand-600 hover:underline">
                South Carolina Heat Pump Rebates &amp; Incentives (2026)
              </Link>
            </li>
            <li>
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
                Federal Heat Pump Tax Credits Ended — What It Means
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

      {/* 16. SOURCES */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Sources</h2>
          <ul className="space-y-2 text-sm">
            {ncIncentive.sources.map((source: { label: string; url: string }, index: number) => (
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
              <strong>Disclaimer:</strong> This page covers the main statewide,
              utility, and IRA heat pump incentives available to North Carolina
              homeowners in 2026. It does not calculate savings, guarantee
              eligibility, or represent any incentive program. Rebate amounts for
              electric cooperatives and municipal utilities vary by provider and
              are shown as examples, not a complete directory. We verify status
              regularly but programs can change without notice. Always confirm
              current amounts and eligibility with Energy Saver NC, Duke Energy,
              and your contractor before making decisions.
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

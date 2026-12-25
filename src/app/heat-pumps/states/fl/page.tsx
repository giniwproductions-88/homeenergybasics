import Link from "next/link";
import type { Metadata } from "next";
import { incentives, formatDate } from "@/data/incentives";
import StatusCard from "@/components/StatusCard";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "Florida Heat Pump Rebates 2026: $40–$1,750 Available (No Federal Credits) | Home Energy Basics",
  description:
    "Duke Energy pays up to $1,000 and Panhandle co-ops up to $1,750 for most homes. FPL pays $200. What Florida homeowners can get in 2026, by utility.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/fl",
  },
  openGraph: {
    title: "Florida Heat Pump Rebates 2026",
    description:
      "Utility rebates of $40–$1,750 are the main incentive after federal credits expired. A guide to Florida heat pump incentives in 2026.",
    url: "https://homeenergybasics.com/heat-pumps/states/fl",
    type: "article",
    publishedTime: "2026-03-23T17:21:12-05:00",
    modifiedTime: `${incentives.FL.lastUpdated}T00:00:00Z`,
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What heat pump rebates are available in Florida in 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Florida heat pump incentives in 2026 come from electric utilities. Duke Energy Florida pays up to $1,000 to replace strip heat with a heat pump. FPL and JEA pay $200. Tampa Electric pays $40 or $550, depending on efficiency. OUC in Orlando pays $45 to $1,150 by system size and SEER2 rating. Lakeland Electric pays $450. Several city utilities pay $100 to $500, and Panhandle co-ops pay about $350 a ton for dual-fuel and mini-split systems, up to $1,750 at Escambia River Electric. Three Panhandle co-ops also pay $400 a ton for heat pumps in manufactured homes. Florida has no state heat pump rebate open and no state tax credit. HEAR (which Florida calls HEEHR) and HOMES have not launched, and the federal Section 25C and 25D tax credits expired December 31, 2025.",
      },
    },
    {
      "@type": "Question",
      name: "Can I stack utility rebates with HEAR or HOMES in Florida?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "If HEAR and HOMES launch in Florida, DOE rules permit combining them with utility rebates on the same project, provided the same equipment cost is not double-counted and total rebates do not exceed total project cost. HEAR and HOMES cannot be combined with each other on the same single upgrade but can cover different measures in a multi-measure project. As of December 2026, only utility rebates are available to stack.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need a cold-climate heat pump in Florida?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Florida's energy code puts the whole state in hot-humid Climate Zones 1A and 2A. Even Jacksonville and Pensacola have winter design temperatures of about 29–32°F, well within the range of a standard heat pump. Cooling efficiency and humidity control matter more here than cold-weather performance.",
      },
    },
    {
      "@type": "Question",
      name: "Which Florida utility offers the best heat pump rebates?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on your home, and you can only use the utility that serves you. Duke Energy Florida pays up to $1,000 for replacing strip heat, plus $500 or $800 for a heat pump water heater. OUC in Orlando goes up to $1,150, but only for a 5-ton system rated 22 SEER2 or higher. A 3-ton system at 16 SEER2 gets $165. In the Panhandle, Escambia River Electric pays up to $1,750 for a large dual-fuel or mini-split system. FPL pays a flat $200 and has no heat pump water heater rebate.",
      },
    },
    {
      "@type": "Question",
      name: "What happened to the federal heat pump tax credit?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The Section 25C Energy Efficient Home Improvement Credit and the Section 25D Residential Clean Energy Credit both expired December 31, 2025. The One Big Beautiful Bill Act (signed July 4, 2025) ended both early. They had been set to run through 2032 (25C) and 2034 (25D). Homeowners who completed qualifying installations by December 31, 2025 can still claim the credit on their 2025 tax return.",
      },
    },
  ],
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Florida Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-23T17:21:12-05:00",
  dateModified: `${incentives.FL.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/fl",
};

export default function FloridaPage() {
  const flIncentive = incentives.FL;
  const { sources } = flIncentive;
  const formattedVerified = formatDate(flIncentive.lastVerified);
  const formattedUpdated = formatDate(flIncentive.lastUpdated);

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
            {" "}/ Florida
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Florida heat pump rebates and incentives in 2026
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Florida has no statewide heat pump rebate open in 2026. Federal tax credits expired December 31, 2025, and the state&apos;s <strong>$346 million</strong> share of HEAR and HOMES money hasn&apos;t launched. What&apos;s left is your electric utility, which may pay <strong>$40–$1,750</strong> toward a heat pump in most homes, depending on who serves you and what you install. This guide covers FPL, Duke Energy, Tampa Electric (TECO), JEA, OUC, and 15 smaller utilities and co-ops we could confirm, plus the status of HEAR and HOMES.
          </p>
          <p className="text-sm text-gray-600 mt-2 mb-6">
            Your rebate depends on the company that sends your electric bill.
          </p>
          <p className="text-sm text-gray-500">
            {flIncentive.lastUpdated === flIncentive.lastVerified ? (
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
          <StatusCard incentive={flIncentive} />
        </div>
      </section>

      {/* 3. SHORT VERSION */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">The short version</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Utility rebates available</p>
              <p className="text-sm text-green-900"><strong>$40–$1,750</strong> for a heat pump in most homes, depending on your utility and system. Duke Energy Florida pays up to <strong>$1,000</strong> to replace strip heat. The top amounts are for large dual-fuel or mini-split systems at Panhandle co-ops. Three of those co-ops pay <strong>$400 a ton</strong> for manufactured homes, which could come to more.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Heat pump water heater rebates</p>
              <p className="text-sm text-green-900"><strong>$175–$800</strong> from Duke Energy, JEA, OUC, Lakeland Electric, several other city utilities, and Clay Electric, a co-op. FPL and Tampa Electric don&apos;t list one.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Current savings potential</p>
              <p className="text-sm text-green-900">Most utilities on this page pay <strong>$550 or less</strong> for a typical heat pump. Households at or below 200% of the federal poverty level can also apply for free weatherization, where an energy audit decides what gets installed.</p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <p className="font-semibold text-red-800 mb-1">✗ Federal tax credits expired</p>
              <p className="text-sm text-red-900">Section 25C and 25D credits ended December 31, 2025, under the One Big Beautiful Bill Act. No replacements have been passed.</p>
            </div>
            <div className="md:col-span-2 bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">⚠ HEAR and HOMES programs not launched</p>
              <p className="text-sm text-amber-900">Florida&apos;s <strong>$346 million</strong> for Home Electrification and Appliance Rebates (HEAR, which the state calls HEEHR) and Home Efficiency Rebates (HOMES) had not launched as of December 2026. The state says a HEEHR pilot comes first, then the full program, with no dates. You can register to be emailed when applications open.</p>
            </div>
            <div className="md:col-span-2 bg-gray-100 border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-1">→ Bottom line</p>
              <p className="text-sm text-gray-700">For most Florida homeowners the rebate covers a small part of the price, so compare quotes and running costs first.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEDERAL EXPIRED */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Federal tax credits ended early</h2>
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <p className="text-red-900 leading-relaxed">
              <strong>Both the Section 25C Energy Efficient Home Improvement Credit and Section 25D Residential Clean Energy Credit expired December 31, 2025.</strong> The One Big Beautiful Bill Act (P.L. 119-21), signed July 4, 2025, ended both early. They had been set to run through 2032 (25C) and 2034 (25D). Section 25C previously covered 30% of heat pump costs up to <strong>$2,000</strong>. Section 25D covered geothermal heat pumps at 30%. Neither credit is available for equipment installed in 2026. For more details, see our{" "}
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
                guide to federal heat pump tax credit changes
              </Link>.
            </p>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            Per IRS Fact Sheet FS-2025-05, the &quot;placed in service&quot; date — meaning completion of installation — determines eligibility, not the purchase or payment date. A Florida homeowner who bought a heat pump in 2025 but had it installed in January 2026 does not qualify.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Homeowners who completed qualifying installations by December 31, 2025 should claim the credit on their 2025 federal tax return using IRS Form 5695. One important distinction: taxpayers with unused 25D credits from qualifying 2025 expenditures can carry those forward to future tax years. Section 25C offers no such carryforward.
          </p>
        </div>
      </section>

      {/* 5. HEAR (PRIMARY IRA PROGRAM) */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Home Electrification and Appliance Rebates (HEAR)</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Florida&apos;s Department of Agriculture and Consumer Services (FDACS) runs the state&apos;s home energy rebates through its Florida Energy Saver Program. The state&apos;s combined share for HEAR and HOMES is about <strong>$346 million</strong>. As of December 2026, neither has launched. The state says a pilot of HEAR, which it calls HEEHR, will come first, then the full program, with HOMES later. It has not published any dates. Registering on the state&apos;s site puts you on an email list. It is not an application.
          </p>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-amber-800 mb-1">⚠ Status: not launched — timeline unknown</p>
            <p className="text-sm text-amber-900">The state has published its planned HEAR amounts (up to <strong>$14,000</strong> per household for those at or below 150% AMI), but nobody can apply yet. Don&apos;t count on these rebates when you plan a purchase.</p>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
            If HEAR does launch, the published rebate structure would be:
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Equipment</th>
                  <th className="text-left p-3 font-semibold">Maximum rebate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Heat pump (space heating/cooling)</td>
                  <td className="p-3 font-semibold">$8,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump water heater</td>
                  <td className="p-3 font-semibold">$1,750</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Electric load service center</td>
                  <td className="p-3 font-semibold">$4,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Electric wiring</td>
                  <td className="p-3 font-semibold">$2,500</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Insulation, air sealing, ventilation</td>
                  <td className="p-3 font-semibold">$1,600</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Electric stove/cooktop or HP clothes dryer</td>
                  <td className="p-3 font-semibold">$840</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
            HEAR eligibility is income-restricted: households below 80% of Area Median Income (AMI) receive up to 100% of project cost; households at 80–150% AMI receive up to 50%; households above 150% AMI are not eligible. Maximum per household: <strong>$14,000</strong>. Rebates would be delivered as point-of-sale discounts through qualified contractors.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Under DOE Program Notice 26-2 (effective May 29, 2026), HEAR no longer pays to replace a gas, propane, or oil heating system. That affects few Florida homes, because about 9 in 10 heat with electricity. Replacing strip heat is the clearest fit. The notice also requires a home to use rebates for insulation and air sealing before a heating or cooling upgrade, unless it already meets a level the state sets. HEAR isn&apos;t retroactive, so work done before the program opens won&apos;t count.
          </p>
        </div>
      </section>

      {/* 6. HOMES (SECONDARY IRA PROGRAM) */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Home Efficiency Rebates (HOMES)</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            HOMES requires verified whole-home energy savings of at least 20%, confirmed through a home energy assessment. Unlike HEAR, HOMES would be open to all income levels, though higher-income households receive substantially smaller rebates. Like HEAR, this program has not launched in Florida.
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Energy savings achieved</th>
                  <th className="text-left p-3 font-semibold">Below 80% AMI</th>
                  <th className="text-left p-3 font-semibold">At or above 80% AMI</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">20–34% reduction</td>
                  <td className="p-3 font-semibold">$4,000 (80% of cost)</td>
                  <td className="p-3 font-semibold">$2,000 (50% of cost)</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">35%+ reduction</td>
                  <td className="p-3 font-semibold">$8,000 (80% of cost)</td>
                  <td className="p-3 font-semibold">$4,000 (50% of cost)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed">
            These are the federal standard amounts, and Florida hasn&apos;t published its own. The IRA prohibits combining HEAR and HOMES rebates on the same single upgrade, though a household could use HEAR for an appliance (e.g., heat pump) and HOMES for whole-home measures (e.g., insulation package). Both programs survived the One Big Beautiful Bill Act — the legislation did not repeal IRA appropriations.
          </p>
        </div>
      </section>

      {/* 7. UTILITY PROGRAMS */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Utility rebate programs</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            With federal credits expired and the state programs not launched, utility rebates are the main incentive for Florida heat pump buyers in 2026. Amounts and rules differ by utility, so start with the one that sends your bill.
          </p>

          {/* FPL */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Florida Power &amp; Light (FPL) — $200 flat rebate</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            FPL delivers power to more than 6 million customer accounts across most of eastern and southern Florida, including the former Gulf Power territory in Northwest Florida. The Residential HVAC Program provides a <strong>$200</strong> instant rebate applied as a credit on the contractor&apos;s invoice. Requirements include a minimum SEER2 of 15.2 (approximately 16 SEER), complete system replacement (condenser, air handler, and coil), and installation by an FPL Participating Independent Contractor (PIC). FPL does not offer rebates for heat pump water heaters, and its program standards exclude window units and single-zone mini splits.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            FPL also pays <strong>$220</strong> to add ceiling insulation where the home now has less than R-8, and On Call bill credits of up to <strong>$55.75</strong> per year for a heat pump, or <strong>$91.75</strong> with a conventional electric water heater and a pool pump. FPL also has a pilot that pays landlords of low-income renters up to <strong>$1,000</strong> toward a new system, but we couldn&apos;t confirm it&apos;s taking applications. For equipment requirements, the two-year re-rebate rule, and how the pieces combine, see our{" "}
            <Link href="/heat-pumps/utilities/fpl" className="text-brand-600 hover:underline">
              FPL heat pump rebates guide
            </Link>.
          </p>

          {/* Duke Energy */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Duke Energy Florida — up to $1,000</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Duke Energy Florida&apos;s Home Energy Improvement (HEI) Program pays the amounts below. You need a free Home Energy Check before work starts, done within the last 24 months. If a failed system has to be replaced in an emergency, you can complete the check within 12 months after installation. In December 2026, Duke&apos;s site said rebates are still available but processing is delayed by system maintenance. For questions, call (800) 254-8535.
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Scenario</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Strip heat to heat pump (higher efficiency, 16 SEER2+)</td>
                  <td className="p-3 font-semibold">$1,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Strip heat to heat pump (standard, 15.2 SEER2+)</td>
                  <td className="p-3 font-semibold">$600</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Replacing existing heat pump</td>
                  <td className="p-3 font-semibold">$500</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Replacing existing AC (straight cool)</td>
                  <td className="p-3 font-semibold">$300</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">80-gallon heat pump water heater</td>
                  <td className="p-3 font-semibold">$800</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">50-gallon heat pump water heater</td>
                  <td className="p-3 font-semibold">$500</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
            Every heat pump rebate here needs at least <strong>15.2 SEER2 and 7.5 HSPF2</strong>, and the $1,000 rebate needs <strong>16 SEER2</strong>. The outdoor unit and the indoor air handler must be replaced at the same time. Heat pump water heaters must be ENERGY STAR certified with a UEF of 3.3 or higher, and that rebate is for single-family homes only. Duke says multifamily and manufactured homes can also get heating and cooling rebates, under separate details. Unlike FPL, Duke lets you choose your own licensed, insured contractor. You submit and track the rebate online after installation.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            Note that Duke&apos;s Florida program is entirely separate from the Smart $aver program its Carolinas, Indiana, and Kentucky customers get — different rebates, different rules. For the full state-by-state breakdown, see our{" "}
            <Link href="/heat-pumps/utilities/duke-energy" className="text-brand-600 hover:underline">
              Duke Energy heat pump rebates guide
            </Link>.
          </p>

          {/* TECO */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Tampa Electric (TECO) — $40 or $550, two tiers</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Tampa Electric pays <strong>$40</strong> for a heat pump rated 15.2 SEER2 or higher and <strong>$550</strong> for one rated 16.2 SEER2 or higher, so one step up in efficiency is worth pricing. The new system must be ducted. <strong>Ductless mini-splits don&apos;t qualify.</strong> Your contractor takes the rebate off your invoice, and the paperwork is due within 90 days after installation. Its heating and cooling page lists no heat pump water heater rebate.
          </p>

          {/* JEA */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">JEA (Jacksonville) — $200 per heat pump, $350 per heat pump water heater</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            JEA pays <strong>$200</strong> each for ENERGY STAR certified heat pumps, central AC, and ductless mini-splits. A split-system heat pump needs at least 16 SEER2, 11.0 EER2, and 8.0 HSPF2. A single-package unit needs 15.2 SEER2, 11.5 EER2, and 7.2 HSPF2. The limit is two rebates per product type per address every seven years. An ENERGY STAR heat pump water heater of 50 gallons or less earns <strong>$350</strong>, one per customer at each address. Apply for either rebate within 90 days of purchase or installation, and no later than October 10, 2027. For a heat pump, a contractor pre-qualified by JEA can take the rebate off your invoice, or you can choose your own contractor and apply yourself.
          </p>

          {/* OUC */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Orlando Utilities Commission (OUC) — $45–$1,150 by size and efficiency</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            OUC pays <strong>$45–$1,150</strong> for a heat pump, based on size and SEER2 rating (minimum 15.2 SEER2, or 16 to 17 SEER2 for systems of 2 tons or less). Typical systems land near the low end. A 3-ton system at 16 SEER2 gets <strong>$165</strong>, and the $1,150 maximum needs a 5-ton system at 22 SEER2 or higher. ENERGY STAR heat pump water heaters earn up to <strong>$500</strong>. Submit your invoice within six months of purchase. OUC&apos;s Efficiency Delivered program also makes up to <strong>$2,500</strong> in home efficiency upgrades and covers up to 85% of the cost, based on income.
          </p>

          {/* Others */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Smaller utilities and co-ops</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            These are the smaller programs we confirmed. A dash means we didn&apos;t find that rebate on the utility&apos;s page.
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Utility</th>
                  <th className="text-left p-3 font-semibold">Heat pump rebate</th>
                  <th className="text-left p-3 font-semibold">Water heater rebate</th>
                  <th className="text-left p-3 font-semibold">Conditions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Lakeland Electric</td>
                  <td className="p-3 font-semibold">$450</td>
                  <td className="p-3 font-semibold">$500</td>
                  <td className="p-3">15.2 SEER2 or higher, replacing an existing system. Mini-splits get $225 per outdoor unit, up to two. Apply within 90 days.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Florida Public Utilities</td>
                  <td className="p-3 font-semibold">$250–$500</td>
                  <td className="p-3 text-gray-500">—</td>
                  <td className="p-3">$250 at 15.0 to 17.6 SEER, $500 at 17.7 SEER or higher. Ducted systems only. Apply within 90 days.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">City of Tallahassee</td>
                  <td className="p-3 font-semibold">$100–$350</td>
                  <td className="p-3 text-gray-500">—</td>
                  <td className="p-3">$100 at 15.2 SEER2 and 7.8 HSPF2, $350 at 16.0 SEER2 and 8.0 HSPF2. Mini-splits qualify. Closed-loop geothermal gets $750. Apply within 90 days of the final inspection.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Fort Pierce Utilities Authority</td>
                  <td className="p-3 font-semibold">$500</td>
                  <td className="p-3 text-gray-500">—</td>
                  <td className="p-3">14.3 SEER2 or higher, up to two systems. No new construction. Apply within 180 days of installation. Runs through September 30, 2027, or until funds run out.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Kissimmee Utility Authority</td>
                  <td className="p-3 font-semibold">$250</td>
                  <td className="p-3 font-semibold">25% of cost, up to $325</td>
                  <td className="p-3">16 SEER, 12.5 EER, and 8.5 HSPF or higher. Home energy audit first. Apply within 60 days.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ocala Electric Utility</td>
                  <td className="p-3 font-semibold">$250</td>
                  <td className="p-3 font-semibold">$450</td>
                  <td className="p-3">ENERGY STAR, 15 SEER and 8.2 HSPF or higher. No new construction. Apply within 90 days of purchase.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Beaches Energy</td>
                  <td className="p-3 font-semibold">$100–$350</td>
                  <td className="p-3 font-semibold">$500</td>
                  <td className="p-3">$100 at 15 SEER, $350 at 16 SEER or higher. Apply within 90 days.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Green Cove Springs</td>
                  <td className="p-3 font-semibold">$350</td>
                  <td className="p-3 text-gray-500">—</td>
                  <td className="p-3">ENERGY STAR certified. One per customer account.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">City of Homestead</td>
                  <td className="p-3 font-semibold">$200–$500</td>
                  <td className="p-3 text-gray-500">—</td>
                  <td className="p-3">ENERGY STAR, by system size. The city&apos;s web page and its form list different amounts, so ask first.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">City of Leesburg</td>
                  <td className="p-3 font-semibold">$500</td>
                  <td className="p-3 font-semibold">$250</td>
                  <td className="p-3">The $500 form is for a central air conditioner, so ask whether your heat pump counts. Ductless units get $100. Apply within 90 days.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Clay Electric (co-op)</td>
                  <td className="p-3 font-semibold">$250</td>
                  <td className="p-3 font-semibold">$175</td>
                  <td className="p-3">15.2 SEER2 or higher, 1 to 5 tons. Bill credit. Apply within 180 days of purchase.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Escambia River Electric (co-op)</td>
                  <td className="p-3 font-semibold">$300–$1,750</td>
                  <td className="p-3 text-gray-500">—</td>
                  <td className="p-3">Dual-fuel and mini-split systems, by size. A 3-ton system gets $900 at 15 SEER or $1,050 at 16 SEER or higher.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">CHELCO (co-op)</td>
                  <td className="p-3 font-semibold">$350/ton</td>
                  <td className="p-3 text-gray-500">—</td>
                  <td className="p-3">Dual-fuel and mini-split systems, 15 SEER or higher, single-family homes. Existing manufactured homes get $400/ton for a standard heat pump. CHELCO must approve the size.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">West Florida Electric (co-op)</td>
                  <td className="p-3 font-semibold">$350/ton</td>
                  <td className="p-3 text-gray-500">—</td>
                  <td className="p-3">Dual-fuel systems. Mini-splits start at $300. Manufactured homes replacing an electric furnace get $400/ton.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Gulf Coast Electric (co-op)</td>
                  <td className="p-3 font-semibold">$400/ton</td>
                  <td className="p-3 text-gray-500">—</td>
                  <td className="p-3">Manufactured homes replacing an electric furnace only.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-6">
            Each rating is shown the way the utility states it, so some use SEER and others SEER2. We also checked Gainesville Regional Utilities and found no heat pump or heat pump water heater rebate for electric homes on its current list. Co-ops that pay by the ton don&apos;t state a maximum on their pages, so ask what your system would get. If your utility isn&apos;t here, ask it directly. Lakeland Electric also offers an interest-free efficiency loan of $500 to $5,000, which puts a lien on your home until it is repaid.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
            <p className="font-semibold text-blue-800 mb-1">In FPL territory, the savings matter more than the rebate</p>
            <p className="text-sm text-blue-900">FPL&apos;s <strong>$200</strong> rebate covers only a small part of a new system, and FPL has no heat pump water heater rebate. The bigger saving is on heating. Tallahassee&apos;s city utility says a heat pump uses about 50–70% less electricity than strip heat in a typical North Florida winter. Homes farther south heat less, so they save less.</p>
          </div>
        </div>
      </section>

      {/* SKIP Section 8 — city utilities are in the utility table above */}

      {/* 9. STACKING */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How programs stack</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            With federal credits expired and HEAR and HOMES not launched, most homeowners can use one heat pump rebate: their electric utility&apos;s. If HEAR and HOMES launch, DOE rules permit combining them with utility rebates on the same project, provided the same equipment cost isn&apos;t counted twice and total rebates don&apos;t exceed the project cost.
          </p>

          <p className="text-gray-700 leading-relaxed mb-4">
            For a typical <strong>$12,000</strong> ducted heat pump installation in Duke Energy Florida territory:
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">Above 150% AMI — ducted heat pump (strip-heat conversion)</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Duke Energy rebate (higher efficiency): $1,000</li>
                <li>Federal tax credit: $0 (expired)</li>
                <li>State tax credit: $0 (none — no state income tax)</li>
                <li>HEAR: $0 (not eligible above 150% AMI)</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: ~$1,000</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">80–150% AMI — ducted heat pump (if HEAR launches)</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>HEAR heat pump rebate (50% of cost): $6,000</li>
                <li>Duke Energy utility rebate: $1,000</li>
                <li>Federal tax credit: $0 (expired)</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: ~$7,000</p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-2">Below 80% AMI — ducted heat pump (if HEAR launches)</p>
              <ul className="text-sm text-green-900 space-y-1">
                <li>HEAR heat pump rebate (100% of cost, capped): $8,000</li>
                <li>Duke Energy utility rebate: $1,000</li>
                <li>Federal tax credit: $0 (expired)</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: ~$9,000</p>
            </div>
          </div>

          <div className="bg-gray-100 rounded-lg p-5 mb-6">
            <p className="font-semibold text-gray-900 mb-1">What you&apos;ll actually pay today</p>
            <p className="text-sm text-gray-700">On a $12,000 ducted heat pump, an FPL or JEA customer pays about <strong>$11,800</strong> after the $200 rebate. A Duke Energy customer replacing strip heat pays about <strong>$11,000</strong> with the top rebate.</p>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-amber-800 mb-1">⚠ The biggest mistake Florida homeowners make</p>
            <p className="text-sm text-amber-900">Counting on HEAR. The state has given no launch date, so if your system is failing, waiting could leave you with higher bills or no cooling. HEAR isn&apos;t retroactive either, so a heat pump you install now won&apos;t qualify later. If your system still works and your income is at or below 150% AMI, weigh that before you buy.</p>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-5">
            <p className="font-semibold text-green-800 mb-1">✓ Best candidates for a heat pump in Florida right now</p>
            <p className="text-sm text-green-900">Homeowners with electric strip heat, especially Duke Energy customers (up to $1,000). Households that need a new air conditioner anyway, because a heat pump both heats and cools. Panhandle co-op members choosing a dual-fuel or mini-split system. Households at or below 200% of the federal poverty level can also apply for free weatherization.</p>
          </div>
        </div>
      </section>

      {/* 10. WEATHERIZATION */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Weatherization Assistance Program (WAP)</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Florida&apos;s Weatherization Assistance Program is run by FloridaCommerce through local agencies. Households at or below 200% of the Federal Poverty Level can get free energy-saving work. An energy audit decides what your home gets, so ask your agency whether heating and cooling work is possible.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            The program is small. The state&apos;s plan for July 2025 through June 2026 covered <strong>280 homes</strong>, at an average of about <strong>$8,500</strong> each. Priority goes to older adults, people with disabilities, families with children, and homes with high energy use or costs. A home that has already been weatherized generally can&apos;t get this help again for 15 years.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Contact your{" "}
            <a href="https://www.energy.gov/cmei/scep/wap/how-apply-weatherization-assistance" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">local weatherization agency</a>{" "}
            to apply, or call the state at (850) 717-8450 to find it. Expect a wait, because funding is limited.
          </p>
        </div>
      </section>

      {/* 11. CLIMATE */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Climate: what Florida weather means for a heat pump</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Florida&apos;s energy code puts seven southern counties in Climate Zone 1A: Broward, Collier, Hendry, Lee, Miami-Dade, Monroe, and Palm Beach. The rest of the state is in Zone 2A. Both are hot and humid, so cooling efficiency and humidity control matter most, and heating is a smaller benefit.
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">City (county)</th>
                  <th className="text-left p-3 font-semibold">Heating design (99%)</th>
                  <th className="text-left p-3 font-semibold">Cooling design (1%)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Miami (Miami-Dade)</td>
                  <td className="p-3">48°F</td>
                  <td className="p-3">92°F</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Tampa (Hillsborough)</td>
                  <td className="p-3">33°F</td>
                  <td className="p-3">95°F</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Orlando (Orange)</td>
                  <td className="p-3">38°F</td>
                  <td className="p-3">93°F</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Jacksonville (Duval)</td>
                  <td className="p-3">32°F</td>
                  <td className="p-3">94°F</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Tallahassee (Leon)</td>
                  <td className="p-3">29°F</td>
                  <td className="p-3">95°F</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Pensacola (Escambia)</td>
                  <td className="p-3">29°F</td>
                  <td className="p-3">95°F</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-6">
            About 9 in 10 Florida households heat with electricity, which can mean a heat pump or strip heat. Strip heat turns one unit of electricity into one unit of heat. A heat pump moves heat instead of making it, so it delivers more heat than the electricity it uses. No city in this table gets cold enough to need a cold-climate heat pump.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-blue-800 mb-1">Florida&apos;s energy code limits strip heat in new homes</p>
            <p className="text-sm text-blue-900">In Climate Zone 2, a new home built to the code&apos;s prescriptive path can&apos;t use electric strip heat as its main heating system. Homes that comply through energy modeling have more choices. The rules for replacing a system in an existing home are different, so ask your contractor or building department.</p>
          </div>

          <p className="text-gray-700 leading-relaxed">
            Variable-speed and inverter-driven heat pumps are particularly valuable in Florida&apos;s humid climate, running longer at lower capacity to remove more moisture. Proper Manual J load calculations are critical — oversized systems short-cycle and fail to dehumidify adequately, leading to mold risk. For homeowners also considering battery storage, see our{" "}
            <Link href="/battery" className="text-brand-600 hover:underline">guide to home batteries in 2026</Link>.
          </p>
        </div>
      </section>

      {/* 12. HOW TO APPLY */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How to apply for Florida heat pump rebates</h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <p className="font-semibold text-gray-900">Identify your electric utility</p>
                <p className="text-sm text-gray-700">Florida has no statewide rebate — programs are run by FPL, Duke Energy, TECO, JEA, OUC, and smaller city utilities and co-ops. Your utility determines your rebate amount and requirements.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <p className="font-semibold text-gray-900">Complete any required pre-install steps</p>
                <p className="text-sm text-gray-700">Duke Energy requires a free Home Energy Check before work starts, done within the last 24 months, though emergency replacements can complete it within 12 months after installation. Kissimmee Utility Authority requires a home energy audit first, and CHELCO must approve the system size. FPL requires a Participating Independent Contractor. Check your own utility&apos;s rules before you sign a contract.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <p className="font-semibold text-gray-900">Confirm equipment meets efficiency thresholds</p>
                <p className="text-sm text-gray-700">Most of the larger utilities start at 15.2 SEER2. Duke Energy&apos;s $1,000 rebate needs 16 SEER2, Tampa Electric&apos;s $550 rebate needs 16.2 SEER2, and JEA needs 16 SEER2 and 8.0 HSPF2 for a split system. Check your exact model before you buy.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                4
              </div>
              <div>
                <p className="font-semibold text-gray-900">Have the system installed by a licensed contractor</p>
                <p className="text-sm text-gray-700">Use a Florida-licensed air-conditioning contractor (Class A, or Class B for systems up to 25 tons), and make sure the job is permitted and inspected. FPL requires a Participating Independent Contractor. Duke Energy lets you choose your own licensed, insured contractor.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                5
              </div>
              <div>
                <p className="font-semibold text-gray-900">Submit your rebate application within the required window</p>
                <p className="text-sm text-gray-700">Deadlines vary. Tampa Electric, JEA, Lakeland, Florida Public Utilities, Beaches Energy, and Ocala allow 90 days. Kissimmee allows 60. Clay Electric and Fort Pierce allow 180. FPL and Tampa Electric rebates come off your contractor&apos;s invoice. JEA&apos;s heat pump rebate can too, if you use a contractor it has pre-qualified. Duke Energy customers submit online after installation. Keep your invoice, permit, and AHRI certificate.</p>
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
              <p className="font-semibold text-gray-900">HEAR/HOMES launch status</p>
              <p className="text-sm text-gray-600 mt-1">The state plans a HEAR pilot first, then the full program, with HOMES later. It has published no dates. Watch floridaenergysaverprogram.fdacs.gov for announcements.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">IRA funding runway</p>
              <p className="text-sm text-gray-600 mt-1">The One Big Beautiful Bill Act repealed federal tax credits but did not rescind IRA appropriations for state-administered rebates. However, political and administrative uncertainty could affect how long remaining IRA funds are available.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Utility rebate changes</p>
              <p className="text-sm text-gray-600 mt-1">The Florida Public Service Commission approves conservation plans for the larger utilities, including FPL, Duke Energy, and Tampa Electric. Most smaller utilities set their own rebates and can change them at any time. Lakeland Electric raised its amounts on July 13, 2026.</p>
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
              <Link href="/heat-pumps/states/ga" className="text-brand-600 hover:underline">
                Georgia Heat Pump Rebates
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/al" className="text-brand-600 hover:underline">
                Alabama Heat Pump Rebates
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/sc" className="text-brand-600 hover:underline">
                South Carolina Heat Pump Rebates
              </Link>
            </li>
            <li>
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
                Federal Heat Pump Tax Credits Ended — What Changed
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
            {sources.map((source: { label: string; url: string }, index: number) => (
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
              utility, and IRA heat pump incentives available to Florida
              homeowners in 2026. It does not calculate savings, guarantee
              eligibility, or represent any incentive program. Florida has no state income tax and therefore no state-level tax credits for energy efficiency.
              We verify status regularly but programs can change
              without notice. Always confirm current amounts and eligibility with
              your utility provider and your contractor before making decisions.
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

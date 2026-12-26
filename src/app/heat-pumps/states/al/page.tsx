import Link from "next/link";
import type { Metadata } from "next";
import { incentives, formatDate } from "@/data/incentives";
import StatusCard from "@/components/StatusCard";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "Alabama Heat Pump Rebates 2026: $500–$800 From TVA + Co-op Rebates | Home Energy Basics",
  description:
    "TVA pays $500–$800 toward a heat pump in north Alabama, and some co-ops pay $300–$400 a ton. Alabama Power’s $1,000 rebate ended December 1, 2026.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/al",
  },
  openGraph: {
    title: "Alabama Heat Pump Rebates 2026: $500–$800 From TVA + Co-op Rebates",
    description:
      "TVA pays $500–$800 toward a heat pump in north Alabama, and some co-ops pay $300–$400 a ton. Alabama Power’s $1,000 rebate ended December 1, 2026.",
    url: "https://homeenergybasics.com/heat-pumps/states/al",
    type: "article",
    publishedTime: "2026-03-23T20:51:10-05:00",
    modifiedTime: `${incentives.AL.lastUpdated}T00:00:00Z`,
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What heat pump rebates are available in Alabama in 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Alabama has no statewide heat pump rebate, so it depends on your electric company. TVA EnergyRight pays $500–$800 for a heat pump ($1,500 for geothermal) in north Alabama homes that already heat with electricity. Some electric co-ops pay about $300–$350 a ton for dual-fuel or mini-split systems in regular homes, and up to $400 a ton for replacing an electric furnace in a manufactured home. Alabama Power\u2019s $1,000 rebate ended December 1, 2026. Federal tax credits (Sections 25C and 25D) expired December 31, 2025, and Alabama\u2019s HEAR and HOMES rebates haven\u2019t opened.",
      },
    },
    {
      "@type": "Question",
      name: "Does Alabama Power still have a heat pump rebate?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Its $1,000 rebate for replacing a gas furnace with a heat pump ended December 1, 2026. If you bought before that date, contact Alabama Power right away, because its rule was to apply within 90 days of purchase. Alabama Power still offers up to $200 for a smart thermostat, $50 for joining Smart Peak Rewards, and $600 for an electric water heater that replaces a gas one.",
      },
    },
    {
      "@type": "Question",
      name: "Can I get a TVA rebate for replacing my gas furnace with a heat pump?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No, going by TVA\u2019s program guidelines from October 2023, which Decatur Utilities still posts for its customers. New all-electric equipment has to replace existing all-electric equipment. The exception is a dual-fuel heat pump that replaces a dual-fuel or all-electric heat pump. If you heat with gas, ask your power company before you sign. HEAR won\u2019t pay to replace a gas furnace when it opens either. Federal rules do let it help with a heat pump if you keep the furnace, but Alabama hasn\u2019t published its own rules yet.",
      },
    },
    {
      "@type": "Question",
      name: "Can I combine heat pump rebates in Alabama?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In TVA territory, yes. A home that already heats with electricity can get up to $1,400 for a 17+ SEER2 heat pump ($800), duct sealing ($300) and attic insulation ($300). You can\u2019t mix rebates from different electric companies, because each one is for that company\u2019s own customers. Alabama hasn\u2019t published rules for combining HEAR with TVA\u2019s rebates.",
      },
    },
    {
      "@type": "Question",
      name: "When will Alabama launch HEAR rebates?",
      acceptedAnswer: {
        "@type": "Answer",
        text: `There is no date. As of ${formatDate(incentives.AL.lastVerified)}, the Alabama Department of Economic and Community Affairs (ADECA) says the program is under development. HEAR could pay up to $8,000 toward a heat pump: up to the full cost for households below 80% of area median income, and up to half the cost at 80–150%. To hear about updates, email rebates@adeca.alabama.gov.`,
      },
    },
    {
      "@type": "Question",
      name: "Does Alabama\u2019s climate work well for heat pumps?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Nearly all Alabama counties are in climate zone 3A, and Mobile and Baldwin counties are in zone 2A. TVA, which covers north Alabama, says heat pumps are very efficient in mild and moderate climates. A heat pump also cools your home, so one system covers both seasons.",
      },
    },
  ],
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Alabama Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-23T20:51:10-05:00",
  dateModified: `${incentives.AL.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/al",
};

export default function AlabamaPage() {
  const alIncentive = incentives.AL;
  const formattedDate = formatDate(alIncentive.lastVerified);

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
            {" "}/ Alabama
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Alabama Heat Pump Rebates &amp; Incentives (2026)
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Alabama has no statewide heat pump rebate, so what you get depends on
            your electric company. In north Alabama, TVA EnergyRight pays{" "}
            <strong>$500–$800</strong> for a heat pump, or <strong>$1,500</strong>{" "}
            for geothermal, if your home already heats with electricity. Some
            electric co-ops pay <strong>$300–$400 a ton</strong> for certain
            systems. Alabama Power&apos;s $1,000 rebate for switching from gas
            ended December 1, 2026. Federal tax credits ended December 31, 2025,
            and the state&apos;s HEAR and HOMES rebates haven&apos;t opened.
          </p>
          <p className="text-sm text-gray-500">
            {alIncentive.lastUpdated === alIncentive.lastVerified ? (
              <>Updated and sources last checked {formattedDate}</>
            ) : (
              <>Updated {formatDate(alIncentive.lastUpdated)} · Sources last checked {formattedDate}</>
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
          <StatusCard incentive={alIncentive} />
        </div>
      </section>

      {/* 3. Short Version */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">The short version</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ TVA EnergyRight: $500–$800</p>
              <p className="text-sm text-green-900">
                For north Alabama homes that already heat with electricity. TVA
                pays $800 for a heat pump rated 17 SEER2 or higher, $500 for one
                rated 15–16.99, $800 for a ductless mini split rated 17 or higher,
                and $1,500 for geothermal. Replacing a gas furnace doesn&apos;t qualify. If you
                heat with gas, ask your power company before you sign. A dual-fuel
                system counts only if it replaces a dual-fuel or all-electric heat
                pump. A Quality Contractor Network member must do the work. TVA
                also takes $900 off a heat pump water heater with a coupon.
              </p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Electric co-ops: $300–$400 a ton</p>
              <p className="text-sm text-green-900">
                Baldwin, Central Alabama, Covington, Pioneer and Wiregrass pay
                about $300–$350 a ton in a regular home, but only for dual-fuel
                or mini-split systems. In a manufactured home, replacing an
                electric furnace with a heat pump pays up to $400 a ton. Other
                co-ops differ, so ask yours before you buy.
              </p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <p className="font-semibold text-red-800 mb-1">✗ Alabama Power&apos;s $1,000 rebate has ended</p>
              <p className="text-sm text-red-900">
                The rebate for replacing a gas furnace with a heat pump ended
                December 1, 2026. If you bought before that date, contact Alabama
                Power right away, because its rule was to apply within 90 days of
                purchase. It still offers up to $200 for a smart thermostat, $50
                for joining Smart Peak Rewards, and $600 for an electric water
                heater that replaces a gas one.
              </p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ What that adds up to today</p>
              <p className="text-sm text-green-900">
                <strong>TVA:</strong> up to $1,400 for a 17+ SEER2 heat pump, duct
                sealing and attic insulation. <strong>Co-op, 3-ton system:</strong>{" "}
                $900–$1,050 in a regular home, or up to $1,200 in a manufactured
                home. <strong>Alabama Power:</strong> nothing toward the heat pump
                itself.
              </p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <p className="font-semibold text-red-800 mb-1">✗ Federal tax credits expired</p>
              <p className="text-sm text-red-900">
                The Section 25C credit (up to $2,000 a year for heat pumps) and
                the Section 25D credit (30% for geothermal) ended December 31,
                2025.
              </p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">⚠ HEAR rebates haven&apos;t opened</p>
              <p className="text-sm text-amber-900">
                HEAR could pay up to $8,000 toward a heat pump for households
                earning up to 150% of area median income, but Alabama hasn&apos;t
                set a date. It won&apos;t pay to replace gas, propane or oil
                equipment, and a home with poor insulation may have to fix that
                first. Alabama hasn&apos;t published rules for combining HEAR with
                TVA&apos;s rebates. For updates, email rebates@adeca.alabama.gov.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Federal Expired */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Federal tax credits are gone
          </h2>
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <p className="text-red-900 leading-relaxed">
              The <strong>Section 25C Energy Efficient Home Improvement Credit</strong> and
              the <strong>Section 25D Residential Clean Energy Credit</strong> both
              ended December 31, 2025, under the One Big Beautiful Bill Act (P.L. 119-21).
              Heat pumps installed in 2026 receive <strong>no federal tax credit</strong>.
              Buying in 2025 isn&apos;t enough if the installation finished in 2026. If you
              earned a 25D credit in an earlier year and couldn&apos;t use all of it, you can
              still carry the rest forward on your tax return.
            </p>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            Before they ended, Section 25C paid <strong>30% of costs, up to $2,000 a
            year</strong> for qualifying heat pumps, and Section 25D paid{" "}
            <strong>30% of the cost with no yearly limit</strong> for geothermal heat
            pumps.
          </p>
          <p className="text-gray-700 leading-relaxed">
            <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
              Full details on what changed with federal heat pump tax credits →
            </Link>
          </p>
        </div>
      </section>

      {/* 5. HEAR/HOMES (both pending — combined) */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            HEAR and HOMES: not open in Alabama yet
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            The Inflation Reduction Act created two rebate programs that states run:
            the Home Electrification and Appliance Rebates (HEAR) and the Home
            Efficiency Rebates (HOMES). <strong>Alabama has not opened either one</strong>.
            The Alabama Department of Economic and Community Affairs (ADECA) is
            developing them. The federal money stays available through September 30,
            2031.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            HEAR (when it opens)
          </h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            HEAR comes off the price when you buy, instead of on your taxes. For heat
            pumps, the federal limits are:
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Household income</th>
                  <th className="text-left p-3 font-semibold">Heat pump rebate</th>
                  <th className="text-left p-3 font-semibold">Share of cost covered</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Below 80% of area median income (AMI)</td>
                  <td className="p-3 font-semibold">Up to $8,000</td>
                  <td className="p-3">Up to 100%</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">80–150% AMI</td>
                  <td className="p-3 font-semibold">Up to $8,000</td>
                  <td className="p-3">Up to 50%</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3 text-gray-500">Above 150% AMI</td>
                  <td className="p-3 text-gray-500">—</td>
                  <td className="p-3 text-gray-500">Not eligible</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            HEAR also has separate limits of <strong>$1,750</strong> for a heat pump
            water heater, <strong>$4,000</strong> for an electrical panel,{" "}
            <strong>$2,500</strong> for wiring, and <strong>$1,600</strong> for
            insulation, air sealing and ventilation. The most one household can get is{" "}
            <strong>$14,000</strong>.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            The federal rules changed on May 29, 2026, and Alabama has to follow the
            new ones before it opens. HEAR can pay to replace electric equipment with
            more efficient electric equipment, but it won&apos;t pay to replace a gas,
            propane or oil system. The federal rules do let you keep that system and
            add a heat pump. Insulation and air sealing come first, unless your home
            already meets the level the state sets.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            HOMES (when it opens)
          </h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            HOMES pays for whole-home projects based on how much energy they save. The
            federal limits, when savings are estimated up front, are:
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Energy savings</th>
                  <th className="text-left p-3 font-semibold">Income below 80% AMI</th>
                  <th className="text-left p-3 font-semibold">Everyone else</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">35% or more</td>
                  <td className="p-3">Up to $8,000 or 80% of the cost, whichever is less</td>
                  <td className="p-3">Up to $4,000 or 50% of the cost, whichever is less</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">20% to under 35%</td>
                  <td className="p-3">Up to $4,000 or 80% of the cost, whichever is less</td>
                  <td className="p-3">Up to $2,000 or 50% of the cost, whichever is less</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
            <p className="font-semibold text-amber-800 mb-1">⚠ No opening date</p>
            <p className="text-sm text-amber-900">
              As of {formattedDate}, ADECA says the program is under development and
              the date hasn&apos;t been determined. To hear about updates, send your
              name and email to rebates@adeca.alabama.gov or call 334-353-3004.
            </p>
          </div>
        </div>
      </section>

      {/* 6. Alabama Power */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Alabama Power: no heat pump rebate now
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Alabama Power serves much of the state. Until December 1, 2026, it paid
            $1,000 when a customer replaced a gas furnace with a heat pump. That offer
            has ended, and its rebate pages no longer list a heat pump rebate.
          </p>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-amber-800 mb-1">⚠ Bought before December 1, 2026?</p>
            <p className="text-sm text-amber-900">
              Contact Alabama Power right away. Its rule was to finish the application
              within 90 days of buying the heat pump. If you&apos;re still inside those 90
              days, you may have time.
            </p>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">Here&apos;s what it still offers:</p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Offer</th>
                  <th className="text-left p-3 font-semibold">Amount</th>
                  <th className="text-left p-3 font-semibold">Main rules</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Heat pump water heater</td>
                  <td className="p-3 font-semibold">$600</td>
                  <td className="p-3">Must replace a gas water heater</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Standard electric tank water heater</td>
                  <td className="p-3 font-semibold">$600</td>
                  <td className="p-3">Must replace a gas water heater, 30 gallons or larger, not tankless</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Smart thermostat</td>
                  <td className="p-3 font-semibold">Up to $200</td>
                  <td className="p-3">Model on Alabama Power&apos;s list, apply within one year of purchase</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Smart Peak Rewards</td>
                  <td className="p-3 font-semibold">$50</td>
                  <td className="p-3">For enrolling a smart thermostat</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            The water heater rebates are for existing single-family homes. Apartments,
            mobile and manufactured homes, and homes less than a year old don&apos;t
            qualify. You must own the property, and the home can&apos;t have had an Alabama
            Power water heater rebate in the past eight years. The water heater must have
            been bought and installed within the last 90 days. The thermostat rebate is
            limited to one per account, and apartments don&apos;t qualify.
          </p>

          <p className="text-gray-700 leading-relaxed">
            Alabama Power&apos;s <strong>Smart Financing</strong> loans cover heat pumps,
            dual-fuel systems and mini splits, up to <strong>$25,000</strong>. You
            don&apos;t have to be an Alabama Power customer. The pages we read
            don&apos;t list the interest rate, so get it in writing before you sign.
          </p>
        </div>
      </section>

      {/* 7. TVA EnergyRight + Rural cooperatives */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            TVA EnergyRight and electric co-op rebates
          </h2>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            TVA EnergyRight (north Alabama)
          </h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            TVA&apos;s rebates come through your local power company. In north Alabama
            that includes Huntsville Utilities, Decatur Utilities, Florence Utilities
            and Joe Wheeler EMC. If one of TVA&apos;s local power companies sends your
            electric bill, these are your rebates. They&apos;re for existing homes, not
            new construction. In a building with three or more units, ask first, because
            some of these rebates aren&apos;t offered there.
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Equipment</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                  <th className="text-left p-3 font-semibold">Main rules</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Heat pump, 17+ SEER2</td>
                  <td className="p-3 font-semibold">$800</td>
                  <td className="p-3">Replaces electric equipment</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump, 15–16.99 SEER2</td>
                  <td className="p-3 font-semibold">$500</td>
                  <td className="p-3">Replaces electric equipment</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ductless mini split, 17+ SEER2</td>
                  <td className="p-3 font-semibold">$800</td>
                  <td className="p-3">Replaces electric equipment</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Geothermal heat pump</td>
                  <td className="p-3 font-semibold">$1,500</td>
                  <td className="p-3">Keeps the same heating fuel, or serves a newly finished area</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump water heater</td>
                  <td className="p-3 font-semibold">$900</td>
                  <td className="p-3">Get the coupon before you buy. ENERGY STAR model on TVA&apos;s list, participating retailer, limit two per address, installed within 60 days of purchase</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Duct sealing and insulation</td>
                  <td className="p-3 font-semibold">$300</td>
                  <td className="p-3">Duct system must be brought to TVA standards</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Attic insulation</td>
                  <td className="p-3 font-semibold">$300</td>
                  <td className="p-3">Must meet TVA standards</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Wall insulation</td>
                  <td className="p-3 font-semibold">$300</td>
                  <td className="p-3">Must meet TVA standards</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Air sealing</td>
                  <td className="p-3 font-semibold">$300</td>
                  <td className="p-3">Must meet TVA standards</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">HVAC tune-up</td>
                  <td className="p-3 font-semibold">$50</td>
                  <td className="p-3">Done by a Quality Contractor Network member</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Smart Thermostat Rewards</td>
                  <td className="p-3 font-semibold">$65 to join, or up to $100 off a new thermostat</td>
                  <td className="p-3">Then $20–$65 a year. Not every power company takes part</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-amber-800 mb-1">⚠ Heat with gas? Ask before you sign</p>
            <p className="text-sm text-amber-900">
              TVA&apos;s program guidelines from October 2023, which Decatur Utilities
              still posts for its customers, say &quot;the new all-electric equipment must
              replace existing all-electric equipment.&quot; So replacing a gas furnace
              with a heat pump doesn&apos;t qualify. The exception is a dual-fuel heat pump
              that replaces a dual-fuel or all-electric heat pump. The TVA rebate pages we
              read don&apos;t mention this rule, so check with your power company first. The
              rule covers heating and cooling equipment and water heaters. We found no fuel
              rule for TVA&apos;s duct, insulation and air sealing rebates, so ask about
              those too.
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-blue-800 mb-1">TVA lets you combine upgrades</p>
            <p className="text-sm text-blue-900">
              A home that already heats with electricity can get up to{" "}
              <strong>$1,400</strong> for a 17+ SEER2 heat pump, duct sealing and attic
              insulation. If your income is limited, look at TVA&apos;s Home Uplift
              first. It gives eligible customers an average of{" "}
              <strong>$10,000</strong> in free home energy upgrades, but only some power
              companies offer it.
            </p>
          </div>

          <p className="text-gray-700 leading-relaxed mb-6">
            For everything except the water heater coupon and thermostat rewards, a TVA
            Quality Contractor Network member must do the work. The contractor sends in
            the rebate, and TVA emails you a code to claim it. The water heater coupon
            comes from the EnergyRight Marketplace, and you use it in the store or online.
            Coupons are first come, first served.
            If your water heater runs on gas, ask your power company whether the coupon
            covers it. Some power companies also offer $0 down financing from $2,500 to
            $20,000, and you may qualify with a credit score of 625 or higher. If you only
            need cooling, TVA pays $200–$400 for central air conditioning.
          </p>

          <div className="bg-gray-100 rounded-lg p-5 mb-6">
            <p className="font-semibold text-gray-900 mb-1">Huntsville Utilities: $1,000 for switching to natural gas</p>
            <p className="text-sm text-gray-700">
              Huntsville Utilities pays <strong>$1,000</strong> when a natural gas
              customer converts an electric or propane heating system to natural gas, and
              a dual-fuel heat pump counts. New homes can get $1,000 too. Be careful if you have an electric furnace.
              TVA pays for dual fuel only when it replaces a dual-fuel or all-electric
              heat pump. We couldn&apos;t confirm whether you can get both rebates, so
              ask Huntsville Utilities first.
            </p>
          </div>

          <p className="text-gray-700 leading-relaxed mb-6">
            For TVA&apos;s rebates across the whole region, financing and Home Uplift, see our{" "}
            <Link href="/heat-pumps/utilities/tva-energyright" className="text-brand-600 hover:underline">TVA EnergyRight guide</Link>.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Electric co-ops
          </h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Alabama has 22 electric co-ops. Eight buy their power from TVA and are on its
            rebate list: Arab, Cherokee, Cullman, Franklin, Joe Wheeler,
            Marshall-DeKalb, North Alabama and Sand Mountain. If one of those is yours,
            use the TVA table above.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            The other co-ops set their own rules, and the type of home matters. At the
            co-ops whose rules we could read, a regular (site-built) home gets a rebate
            only for a dual-fuel or mini-split system. An ordinary heat pump gets one only
            when it replaces an electric furnace in a manufactured home.
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Co-op</th>
                  <th className="text-left p-3 font-semibold">Regular home</th>
                  <th className="text-left p-3 font-semibold">Manufactured home, replacing an electric furnace</th>
                  <th className="text-left p-3 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Baldwin EMC</td>
                  <td className="p-3">About $350/ton for dual fuel. Mini split: $300/ton at 15 SEER, $350/ton at 16</td>
                  <td className="p-3">Up to $400/ton</td>
                  <td className="p-3">Whole system must be replaced. Needs a Manual J load calculation and an inspection</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Central Alabama EC</td>
                  <td className="p-3">$350/ton for dual fuel or a 15+ SEER mini split</td>
                  <td className="p-3">$400/ton</td>
                  <td className="p-3">Needs a load calculation, plus a skirting inspection for manufactured homes. Loans of $2,000–$20,000 if a heat pump is included</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Covington EC</td>
                  <td className="p-3">$350/ton for 15+ SEER dual fuel. Mini split: $300/ton at 15 SEER, $350/ton at 16+</td>
                  <td className="p-3">Up to $400/ton</td>
                  <td className="p-3">Needs a Manual J load calculation, the AHRI certificate and the invoice. In a manufactured home: 14+ SEER, and all the equipment must be replaced</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Pioneer EC (Greenville)</td>
                  <td className="p-3">Up to $350/ton for dual fuel. Mini split: up to $300/ton at 15 SEER, $350/ton at 16+</td>
                  <td className="p-3">Up to $400/ton</td>
                  <td className="p-3">Contact the co-op before you buy</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Wiregrass EC</td>
                  <td className="p-3">$300/ton at 15 SEER, $350/ton at 16 SEER, dual fuel or mini split</td>
                  <td className="p-3">$400/ton</td>
                  <td className="p-3">—</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Coosa Valley EC</td>
                  <td className="p-3">Has a dual-fuel and mini-split rebate. Ask for the amount</td>
                  <td className="p-3">$400/ton</td>
                  <td className="p-3">In a regular home: 15+ SEER, and at least 1 SEER better than your old unit</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Dixie EC</td>
                  <td className="p-3">Has a dual-fuel and mini-split rebate. Ask for the amount</td>
                  <td className="p-3">Up to $400/ton</td>
                  <td className="p-3">Starts with a free energy audit</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Pea River EC</td>
                  <td className="p-3">Ask</td>
                  <td className="p-3">$400/ton</td>
                  <td className="p-3">—</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">South Alabama EC</td>
                  <td className="p-3">Ask</td>
                  <td className="p-3">Up to $400/ton</td>
                  <td className="p-3">Ask which heating systems you can replace</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
            For a 3-ton system, that&apos;s <strong>$900–$1,050</strong> in a regular home
            or up to <strong>$1,200</strong> in a manufactured home. If you&apos;re buying
            a new manufactured home, Coosa Valley, Covington, Dixie, Pea River and Pioneer say
            they&apos;ll cover the extra cost of a heat pump over an electric furnace, paid
            to the dealer. Baldwin and Central Alabama pay up to $400–$700, depending on
            size. Those two also pay for dual-fuel and mini-split systems in manufactured
            homes.
          </p>
          <p className="text-sm text-gray-500">
            Not on this list? Call your co-op. We couldn&apos;t check every one, and
            amounts can change. PowerSouth, which supplies the 14 co-ops outside TVA,
            described a $400-a-ton rebate for manufactured homes across its member co-ops
            in 2019, so ask if it&apos;s still offered. Several also have water heater rebates or low-interest
            loans, so ask about those too.
          </p>
        </div>
      </section>

      {/* 9. Stacking */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            What you can combine in Alabama
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Your rebates come from the one electric company that serves your home, so you
            can&apos;t mix offers from different companies. Alabama has no statewide heat pump
            rebate to add. If your co-op is one of the eight that buy from TVA, use the TVA
            example.
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">TVA customer, home already heats with electricity</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Heat pump, 17+ SEER2: $800</li>
                <li>Duct sealing: $300</li>
                <li>Attic insulation: $300</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Total: up to $1,400</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">Customer of a co-op outside TVA, 3-ton system</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Regular home, dual fuel or mini split at $300–$350 a ton: $900–$1,050</li>
                <li>Manufactured home, replacing an electric furnace at up to $400 a ton: up to $1,200</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Total: $900–$1,050, or up to $1,200 in a manufactured home</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">Alabama Power customer</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Heat pump: $0 (the $1,000 rebate ended December 1, 2026)</li>
                <li>Smart thermostat: up to $200</li>
                <li>Smart Peak Rewards: $50</li>
              </ul>
              <p className="font-semibold text-gray-900 mt-2">Toward the heat pump itself: $0</p>
            </div>
          </div>

          <p className="text-gray-700 leading-relaxed mb-6">
            When HEAR opens, it could add up to <strong>$8,000</strong> toward a heat pump
            for households earning up to 150% of area median income. Alabama hasn&apos;t
            published rules for combining HEAR with TVA&apos;s rebates, so don&apos;t plan
            on getting both yet. Federal law doesn&apos;t let HEAR and HOMES both pay for
            the same upgrade.
          </p>

          <div className="bg-gray-100 rounded-lg p-5">
            <p className="font-semibold text-gray-900 mb-1">What you&apos;ll actually pay</p>
            <p className="text-sm text-gray-700">
              We estimate <strong>$12,000–$18,000</strong> installed for a typical ducted
              whole-home heat pump. That&apos;s our own estimate, and{" "}
              <Link href="/heat-pumps/cost" className="text-brand-600 hover:underline">our cost guide</Link>{" "}
              explains it. After TVA&apos;s $800, that&apos;s about{" "}
              <strong>$11,200–$17,200</strong>. Co-op members can take off $900–$1,050 for
              a 3-ton dual-fuel or mini-split system in a regular home. Alabama Power
              customers pay full price. TVA&apos;s duct and insulation rebates aren&apos;t
              subtracted here, because that work costs extra.
            </p>
          </div>
        </div>
      </section>

      {/* 10. Weatherization */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Weatherization Assistance Program
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Alabama&apos;s Weatherization Assistance Program helps low-income households
            cut their energy costs. ADECA runs it through local agencies in all 67
            counties. Your household income can&apos;t be more than{" "}
            <strong>200% of the federal poverty level</strong>, which is $66,000 for a
            family of four in 2026.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            An energy audit decides what work your home gets. The program can repair or
            replace a main heating system that&apos;s unsafe or doesn&apos;t work, but
            don&apos;t count on a heat pump. Elderly people, people with disabilities and
            families with young children get priority. Apply through the agency that
            serves your county, not through ADECA.
          </p>

          <div className="bg-green-50 border border-green-200 rounded-lg p-5">
            <p className="font-semibold text-green-800 mb-1">✓ Who gets the most from Alabama&apos;s rebates</p>
            <ul className="text-sm text-green-900 space-y-1">
              <li>TVA customers whose homes already heat with electricity</li>
              <li>Co-op members buying a dual-fuel or mini-split system</li>
              <li>Co-op members replacing an electric furnace in a manufactured home</li>
              <li>Lower-income households that qualify for Home Uplift (TVA customers) or weatherization (any utility)</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 11. Climate */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Alabama&apos;s climate and heat pumps
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Nearly all Alabama counties are in climate zone 3A. Mobile and Baldwin counties,
            on the Gulf Coast, are in zone 2A. TVA, which covers north Alabama, says heat
            pumps are very efficient in mild and moderate climates. A heat pump also cools
            your home, so one system covers both seasons.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Considering pairing a heat pump with battery storage?{" "}
            <Link href="/battery" className="text-brand-600 hover:underline">
              See our guide to whether home batteries are worth it in 2026
            </Link>.
          </p>
        </div>
      </section>

      {/* 12. How to Apply */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            How to apply for Alabama heat pump rebates
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            The steps depend on which electric company serves your home.
          </p>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <p className="font-semibold text-gray-900">Check your electric bill</p>
                <p className="text-sm text-gray-700">
                  See whether your bill comes from a TVA power company (such as Huntsville
                  Utilities or Decatur Utilities), an electric co-op, Alabama Power or a
                  city utility outside TVA. That decides which rebates you can get. We
                  didn&apos;t find a heat pump rebate on the Riviera Utilities or Dothan
                  pages we read, so city customers should ask before buying.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <p className="font-semibold text-gray-900">Call before you sign</p>
                <p className="text-sm text-gray-700">
                  Ask whether your current heating system, your type of home and the new
                  system all qualify. For TVA, choose a Quality Contractor Network member.
                  For a co-op, ask whether you need a load calculation or an inspection.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <p className="font-semibold text-gray-900">Install it and send in the rebate</p>
                <p className="text-sm text-gray-700">
                  Keep your receipts, the AHRI certificate and the model numbers. For TVA,
                  your contractor sends in the rebate, then you watch for an email with your
                  code. For a co-op, ask for its form and deadline. If you bought a heat pump
                  for Alabama Power&apos;s old rebate before December 1, 2026, contact Alabama
                  Power right away.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                4
              </div>
              <div>
                <p className="font-semibold text-gray-900">Sign up for ADECA updates</p>
                <p className="text-sm text-gray-700">
                  If your household earns up to 150% of area median income, email
                  rebates@adeca.alabama.gov to hear when HEAR opens. Don&apos;t count on a
                  HEAR rebate for work you finish before the program opens.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. What to Watch */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            What to watch for
          </h2>
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">HEAR and HOMES opening</p>
              <p className="text-sm text-gray-600 mt-1">
                This would be the biggest change for Alabama homeowners. There&apos;s no
                date yet. The federal money is available through September 30, 2031, so
                Alabama has to open its programs before then.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Alabama&apos;s own HEAR rules</p>
              <p className="text-sm text-gray-600 mt-1">
                Watch for whether you can combine HEAR with TVA or co-op rebates, and how
                much insulation your home needs first.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Alabama Power&apos;s remaining offers</p>
              <p className="text-sm text-gray-600 mt-1">
                Its water heater and thermostat rebates are limited-time offers that it can
                end at any time. We haven&apos;t seen a new heat pump rebate to replace the
                one that ended.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">TVA and co-op amounts</p>
              <p className="text-sm text-gray-600 mt-1">
                Rebate amounts can change. Confirm the current amount with your power
                company or contractor before you sign.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 14. FAQ */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Frequently asked questions
          </h2>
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
              <Link href="/heat-pumps/states/tn" className="text-brand-600 hover:underline">
                Tennessee Heat Pump Rebates
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/fl" className="text-brand-600 hover:underline">
                Florida Heat Pump Rebates
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/ms" className="text-brand-600 hover:underline">
                Mississippi Heat Pump Rebates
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

      {/* 16. Sources */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Sources</h2>
          <ul className="space-y-2 text-sm">
            {alIncentive.sources.map((source: { label: string; url: string }, index: number) => (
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
              <strong>Disclaimer:</strong> This page covers the main utility
              and IRA heat pump incentives available to Alabama homeowners in 2026.
              It does not calculate savings, guarantee eligibility, or represent
              any incentive program. Alabama has no statewide rebate program —
              incentives vary by electric utility territory. We verify status
              regularly but programs can change without notice. Always confirm
              current amounts and eligibility with your electric utility and
              contractor before making decisions.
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

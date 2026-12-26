import Link from "next/link";
import type { Metadata } from "next";
import { incentives, formatDate } from "@/data/incentives";
import StatusCard from "@/components/StatusCard";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "Mississippi Heat Pump Rebates 2026: $500–$1,100 From Entergy | Home Energy Basics",
  description:
    "Entergy pays $500–$1,100 for a ducted heat pump. TVA pays $500–$800 if your home already heats with electricity. Mississippi Power pays $160–$200 a ton.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/ms",
  },
  openGraph: {
    title: "Mississippi Heat Pump Rebates 2026: $500–$1,100 From Entergy",
    description:
      "Entergy pays $500–$1,100 for a ducted heat pump. TVA pays $500–$800 if your home already heats with electricity. Mississippi Power pays $160–$200 a ton.",
    url: "https://homeenergybasics.com/heat-pumps/states/ms",
    type: "article",
    publishedTime: "2026-03-24T20:44:57-05:00",
    modifiedTime: `${incentives.MS.lastUpdated}T00:00:00Z`,
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Mississippi Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-24T20:44:57-05:00",
  dateModified: `${incentives.MS.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/ms",
};

export default function MississippiPage() {
  const msIncentive = incentives.MS;
  const formattedDate = formatDate(msIncentive.lastVerified);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What heat pump rebates are available in Mississippi in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on your electric company. Entergy Mississippi pays $500\u2013$1,100 for a ducted heat pump and $140 or $165 a ton for a ductless mini split. TVA EnergyRight pays $500\u2013$800 for a heat pump ($1,500 for geothermal) in homes that already heat with electricity. Mississippi Power pays $160\u2013$200 a ton. Four electric co-ops list $400 for a first heat pump in an existing home, though two of those amounts are from 2023. Federal tax credits (Sections 25C and 25D) expired December 31, 2025, and Mississippi\u2019s HEAR and HOMES rebates haven\u2019t opened.",
        },
      },
      {
        "@type": "Question",
        name: "Can I get a rebate for replacing my gas furnace with a heat pump?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Not from TVA, going by its program guidelines from October 2023, which Decatur Utilities in Alabama still posts for its customers. New all-electric equipment has to replace existing all-electric equipment. The exception is a dual-fuel heat pump that replaces a dual-fuel or all-electric heat pump. If you heat with gas, ask your power company before you sign. Other utilities may still pay. Entergy and Mississippi Power don\u2019t list a rule about your old heating fuel, so ask them to confirm that you qualify. Singing River Electric lists $400 for replacing a gas furnace, and Coast Electric listed $400 in 2023. HEAR won\u2019t pay to replace a gas furnace when it opens. Federal rules do let it help with a heat pump if you keep the furnace, but Mississippi hasn\u2019t published its own rules yet.",
        },
      },
      {
        "@type": "Question",
        name: "Can I combine heat pump rebates in Mississippi?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "In TVA territory, yes. A home that already heats with electricity can get up to $1,400 for a 17+ SEER2 heat pump ($800), duct sealing ($300) and attic insulation ($300). You can\u2019t mix rebates from different electric companies, because each one is for that company\u2019s own customers. Outside TVA, ask your utility whether you can add its insulation or duct rebates to a heat pump rebate. Mississippi hasn\u2019t published rules for combining HEAR with utility rebates.",
        },
      },
      {
        "@type": "Question",
        name: "Are there rebates for heat pump water heaters in Mississippi?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, from three programs. TVA takes $900 off with a coupon you get before you buy. If your water heater runs on gas, ask your power company whether the coupon covers it. Entergy Mississippi pays up to $750 on select ENERGY STAR models. Mississippi Power pays $350 when you replace an existing water heater with a heat pump model of 55 gallons or less. These are separate from the heat pump rebates for heating and cooling.",
        },
      },
      {
        "@type": "Question",
        name: "When will Mississippi\u2019s HEAR rebates open?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "There\u2019s no date yet. The Mississippi Development Authority describes a Home Energy Rebates program led by local utilities, but its page gives no launch date, rebate amounts or way to apply. The federal money is available through September 30, 2031. Don\u2019t count on a HEAR rebate for work you finish before the program opens.",
        },
      },
      {
        "@type": "Question",
        name: "Do heat pumps work well in Mississippi\u2019s climate?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. The five counties on or near the Gulf Coast are in climate zone 2A, and the rest of Mississippi is in zone 3A. TVA, which serves part of the state, says heat pumps are very efficient in mild and moderate climates. A heat pump also cools your home, so one system covers both seasons.",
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
            {" "}/ Mississippi
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Mississippi Heat Pump Rebates &amp; Incentives (2026)
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Mississippi&apos;s statewide rebates haven&apos;t opened, so what you get depends on
            your electric company. Entergy Mississippi pays <strong>$500–$1,100</strong> for a
            ducted heat pump. TVA EnergyRight pays <strong>$500–$800</strong>, or{" "}
            <strong>$1,500</strong> for geothermal, if your home already heats with electricity.
            Mississippi Power pays <strong>$160–$200 a ton</strong>, and some electric co-ops
            pay <strong>$400</strong>. Federal tax credits ended December 31, 2025.
          </p>
          <p className="text-sm text-gray-500">
            {msIncentive.lastUpdated === msIncentive.lastVerified ? (
              <>Updated and sources last checked {formattedDate}</>
            ) : (
              <>Updated {formatDate(msIncentive.lastUpdated)} · Sources last checked {formattedDate}</>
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
          <StatusCard incentive={msIncentive} />
        </div>
      </section>

      {/* 3. SHORT VERSION */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Short version</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Entergy Mississippi: $500–$1,100</p>
              <p className="text-sm text-green-900">
                For a ducted heat pump. The more efficient it is, the more you get. Ductless
                mini splits pay $140 or $165 a ton. A participating trade ally (a contractor in
                Entergy&apos;s program) must do the work, and the paperwork is due within 30 days
                of installation.
              </p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ TVA EnergyRight: $500–$800</p>
              <p className="text-sm text-green-900">
                For homes that already heat with electricity. TVA pays $800 for a heat pump
                rated 17 SEER2 or higher, $500 for one rated 15–16.99, $800 for a ductless mini
                split rated 17 or higher, and $1,500 for geothermal. Replacing a gas furnace
                doesn&apos;t qualify. If you heat with gas, ask your power company before you
                sign. A dual-fuel system counts only if it replaces a dual-fuel or all-electric
                heat pump. A Quality Contractor Network member must do the work.
              </p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Mississippi Power: $160–$200 a ton</p>
              <p className="text-sm text-green-900">
                That&apos;s $480–$600 for a 3-ton heat pump. Send in the paperwork within 90 days
                of purchase. Each home can get up to three HVAC
                rebates every 10 years.
              </p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Electric co-ops: some pay $400</p>
              <p className="text-sm text-green-900">
                Southwest, Singing River, Coast and Pearl River Valley list $400 for a first heat
                pump in an existing home and $150 for another one. Each has its own rules, and
                the Coast and Pearl River Valley amounts are from 2023, so confirm them. Dixie
                Electric and Southern Pine also have programs. Ask them for the amount.
              </p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Heat pump water heaters are separate</p>
              <p className="text-sm text-green-900">
                TVA takes $900 off with a coupon, Entergy pays up to $750, and Mississippi Power
                pays $350.
              </p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <p className="font-semibold text-red-800 mb-1">✗ Federal tax credits expired</p>
              <p className="text-sm text-red-900">
                The Section 25C credit (up to $2,000 a year for heat pumps) and the Section 25D
                credit (30% for geothermal) ended December 31, 2025.
              </p>
            </div>
            <div className="md:col-span-2 bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">⚠ HEAR rebates haven&apos;t opened</p>
              <p className="text-sm text-amber-900">
                Under the federal limits, HEAR could pay up to $8,000 toward a heat pump for
                households earning up to 150% of area median income, but Mississippi hasn&apos;t
                set a date or its own amounts. It won&apos;t pay to replace gas, propane or oil
                equipment, and a home with poor insulation may have to fix that first. Mississippi
                hasn&apos;t published rules for combining HEAR with utility rebates.
              </p>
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
              The <strong>Section 25C</strong> Energy Efficient Home Improvement Credit and{" "}
              <strong>Section 25D</strong> Residential Clean Energy Credit both ended{" "}
              <strong>December 31, 2025</strong>, under the One Big Beautiful Bill Act. A system
              you paid for in 2025 but had installed in 2026 doesn&apos;t qualify, because the
              IRS goes by when the installation was finished.{" "}
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
                Full details on the federal credit expiration →
              </Link>
            </p>
          </div>
          <p className="text-gray-700 leading-relaxed">
            The HEAR and HOMES rebates below are separate from those tax credits. Their federal
            money is available through September 30, 2031, but Mississippi hasn&apos;t opened
            either one.
          </p>
        </div>
      </section>

      {/* 5. HEAR / PRIMARY — white py-12 */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">HEAR rebates: not open in Mississippi yet</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            HEAR stands for Home Electrification and Appliance Rebates. The Department of Energy now
            calls it High-Efficiency Electric Home Rebates (HEEHR). It&apos;s a federal program that
            states run, and Mississippi&apos;s share is <strong>$52,237,320</strong>. The Mississippi Development Authority (MDA) describes a
            &quot;Home Energy Rebates&quot; (HER) program led by local utilities, but its page gives
            no launch date, rebate amounts or way to apply.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            The amounts below are the <strong>federal limits</strong>, not Mississippi&apos;s
            amounts. Mississippi hasn&apos;t said what it will pay.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Household income</th>
                  <th className="text-left p-3 font-semibold">Federal limit for a heat pump</th>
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
            HEAR also has separate federal limits of <strong>$1,750</strong> for a heat pump water
            heater, <strong>$4,000</strong> for an electrical panel, <strong>$2,500</strong> for
            wiring, and <strong>$1,600</strong> for insulation, air sealing and ventilation. The
            most one household can get is <strong>$14,000</strong>.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            The federal rules changed on May 29, 2026, and Mississippi has to follow the new ones
            before it opens. HEAR can pay to replace electric equipment with more efficient
            electric equipment, but it won&apos;t pay to replace a gas, propane or oil system. The
            federal rules do let you keep that system and add a heat pump. Insulation and air
            sealing come first, unless your home already meets the level the state sets.
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
            <p className="font-semibold text-amber-800 mb-1">⚠ Don&apos;t wait for HEAR if your system is failing</p>
            <p className="text-sm text-amber-900">
              There&apos;s no opening date, and your utility&apos;s rebate may be available now.
              Don&apos;t count on a HEAR rebate for work you finish before the program opens.
            </p>
          </div>
        </div>
      </section>

      {/* 6. HOMES / SECONDARY — bg-gray-50 py-12 */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">HOMES rebates: not open yet either</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            HOMES pays for whole-home projects based on how much energy they save. Mississippi&apos;s
            share is <strong>$52,543,050</strong>. Any income can qualify, but lower-income
            households get more. The federal limits, when savings are estimated up front, are:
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
          <p className="text-gray-700 leading-relaxed">
            Mississippi hasn&apos;t published its own HOMES amounts or rules.
          </p>
        </div>
      </section>

      {/* 7. UTILITY PROGRAMS — white py-12 */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Utility rebate programs</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Your rebate comes from the company that sends your electric bill. If yours isn&apos;t
            listed here, call and ask what it offers before you buy.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            Entergy and Mississippi Power haven&apos;t posted 2027 amounts. If your project runs
            into the new year, confirm the amount before you sign.
          </p>

          {/* Entergy Mississippi */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Entergy Mississippi</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            The rebates are for ENERGY STAR certified equipment. A participating trade ally has to
            install the system and send in the application.
            Entergy&apos;s 2025 terms say the paperwork must arrive{" "}
            <strong>within 30 days of installation</strong>, so ask your contractor to send it
            right away. The rebates are for a limited time, while funds last.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Type</th>
                  <th className="text-left p-3 font-semibold">Minimum rating</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Split heat pump, tier 1</td>
                  <td className="p-3">15.20 SEER2 and 7.8 HSPF2</td>
                  <td className="p-3 font-semibold">$500</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Split heat pump, tier 2</td>
                  <td className="p-3">16.15 SEER2 and 8.0 HSPF2</td>
                  <td className="p-3 font-semibold">$750</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Split heat pump, tier 3</td>
                  <td className="p-3">18.05 SEER2 and 8.0 HSPF2</td>
                  <td className="p-3 font-semibold">$1,100</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Single-package heat pump, tier 1</td>
                  <td className="p-3">14.30 SEER2 and 7.2 HSPF2</td>
                  <td className="p-3 font-semibold">$500</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Single-package heat pump, tier 2</td>
                  <td className="p-3">15.20 SEER2 and 7.4 HSPF2</td>
                  <td className="p-3 font-semibold">$750</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Single-package heat pump, tier 3</td>
                  <td className="p-3">17.10 SEER2 and 7.4 HSPF2</td>
                  <td className="p-3 font-semibold">$1,100</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ductless mini split, tier 1</td>
                  <td className="p-3">16.0 SEER2 and 9.0 HSPF2</td>
                  <td className="p-3 font-semibold">$140/ton</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ductless mini split, tier 2</td>
                  <td className="p-3">18.0 SEER2 and 9.0 HSPF2</td>
                  <td className="p-3 font-semibold">$165/ton</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-8">
            Entergy also offers a home energy audit at no additional cost, plus incentives for
            duct sealing, air sealing and ceiling insulation. Its 2025 terms list duct sealing, and
            heat pump tune-ups in single-family homes, at no additional cost to you, because
            Entergy pays the contractor. For questions, call 844-523-9980.
          </p>

          {/* TVA EnergyRight */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">TVA EnergyRight</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            TVA&apos;s rebates come through your local power company. In Mississippi that includes
            Tupelo Water &amp; Light, Oxford Utilities, Columbus Light &amp; Water, Starkville
            Utilities and 14 electric co-ops, listed below. TVA&apos;s rebate page has the full
            list of its power companies. If one of them sends your electric bill, these are your
            rebates. They&apos;re for existing
            homes, not new construction. In a building with three or more units, ask first,
            because some of these rebates aren&apos;t offered there.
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
              </tbody>
            </table>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-amber-800 mb-1">⚠ Heat with gas? Ask before you sign</p>
            <p className="text-sm text-amber-900">
              TVA&apos;s program guidelines from October 2023, which Decatur Utilities in Alabama
              still posts for its customers, say &quot;the new all-electric equipment must replace
              existing all-electric equipment.&quot; So replacing a gas furnace with a heat pump
              doesn&apos;t qualify. The exception is a dual-fuel heat pump that replaces a
              dual-fuel or all-electric heat pump. TVA&apos;s own rebate pages don&apos;t mention
              this rule, so check with your power company first. The rule covers heating and
              cooling equipment and water heaters. Ask whether it affects the duct, insulation and
              air sealing rebates too.
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-blue-800 mb-1">TVA lets you combine upgrades</p>
            <p className="text-sm text-blue-900">
              A home that already heats with electricity can get up to <strong>$1,400</strong> for
              a 17+ SEER2 heat pump, duct sealing and attic insulation. If your income is limited,
              look at TVA&apos;s Home Uplift first. It gives eligible customers an average of{" "}
              <strong>$10,000</strong> in free home energy upgrades, but only some power companies
              offer it. It&apos;s for single-family homes and some manufactured homes. Call
              1-888-986-7262 to ask whether you qualify.
            </p>
          </div>

          <p className="text-gray-700 leading-relaxed mb-6">
            A TVA Quality Contractor Network member must do the work. The contractor sends in the
            rebate, and TVA emails you a code to claim it. Some power companies also offer $0 down
            financing from $2,500 to $20,000, and you may qualify with a credit score of 625 or
            higher. The equipment secures the loan. Tallahatchie Valley Electric Power Association lists a low-interest heat pump
            loan for its members.
          </p>
          <p className="text-gray-700 leading-relaxed mb-8">
            For TVA&apos;s rebates across the whole region, financing and Home Uplift, see our{" "}
            <Link href="/heat-pumps/utilities/tva-energyright" className="text-brand-600 hover:underline">TVA EnergyRight guide</Link>.
          </p>

          {/* Mississippi Power */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Mississippi Power</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Mississippi Power pays by the ton. Send in the form, your invoice and the
            system&apos;s AHRI certificate <strong>within 90 days of purchase</strong>. Funding is
            limited, and rebates are first come, first served. Each home can get
            up to three HVAC rebates every 10 years.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Expect to be asked for a W-9 tax form before you&apos;re paid. The money comes as a
            digital gift card, unless you ask for a bill credit when you apply. Mississippi Power
            can also inspect the work, and you could lose the rebate if you don&apos;t allow an
            inspection within 90 days.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Equipment</th>
                  <th className="text-left p-3 font-semibold">Minimum rating</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Heat pump</td>
                  <td className="p-3">14.3 SEER2</td>
                  <td className="p-3 font-semibold">$160/ton</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Heat pump</td>
                  <td className="p-3">16.15 SEER2</td>
                  <td className="p-3 font-semibold">$200/ton</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ductless heat pump</td>
                  <td className="p-3">16.15 SEER2</td>
                  <td className="p-3 font-semibold">$200/ton</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            At $200 a ton, a 3-ton system gets <strong>$600</strong> and a 5-ton system gets{" "}
            <strong>$1,000</strong>. The unit has to be 65,000 BTU or less, which is a little over
            5 tons.
          </p>
          <p className="text-gray-700 leading-relaxed mb-8">
            Mississippi Power also pays 30 cents a square foot for added ceiling insulation and 20
            cents for wall insulation in single-family homes, and it has duct and air sealing
            incentives. It says rebates are often available when you switch from gas to geothermal,
            but it doesn&apos;t post the amount. Call 855-693-8326 to ask.
          </p>

          {/* Electric co-ops */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Electric co-ops</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            These 14 co-ops are on TVA&apos;s list, so use the TVA table above: 4-County, Alcorn
            County, Central, East Mississippi, Monroe County, Natchez Trace, North East
            Mississippi, Northcentral, Pontotoc, Prentiss County, Tallahatchie Valley, Tippah,
            Tishomingo County and Tombigbee.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Outside TVA, these six have programs for existing homes, called Comfort Advantage:
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Co-op</th>
                  <th className="text-left p-3 font-semibold">Heat pump rebate</th>
                  <th className="text-left p-3 font-semibold">Main rules</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Southwest Electric</td>
                  <td className="p-3 font-semibold">$400 for the first, $150 for a second. $150 each if under 24,000 BTU</td>
                  <td className="p-3">Rules since October 1, 2026: at least 16 SEER2 or 16 SEER, in your primary home. Two heat pumps at most. New homes don&apos;t qualify. Call 601-437-1345</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Singing River Electric</td>
                  <td className="p-3 font-semibold">$400 for the first, $150 for each extra. $900 for a geothermal water source system</td>
                  <td className="p-3">Replaces an electric or gas furnace in a home you own. At least 14 SEER. Manufactured homes don&apos;t qualify. The form is from 2023, so confirm the amount at 601-947-4211</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Coast Electric</td>
                  <td className="p-3 font-semibold">$400 for the first, $150 for each extra (2023 amounts)</td>
                  <td className="p-3">Replaces gas heat, an electric furnace or a heat pump under 12 SEER. At least 14 SEER, or geothermal. Confirm the amount at 228-539-5732 (Harrison County) or 601-889-5113 (Hancock and Pearl River counties)</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Pearl River Valley Electric</td>
                  <td className="p-3 font-semibold">$400 for the first, $150 for each extra (2023 amounts)</td>
                  <td className="p-3">At least 14.3 SEER2 or 15 SEER, in a home that isn&apos;t already a Comfort Advantage home. Confirm the amount at 855-277-8372</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Dixie Electric</td>
                  <td className="p-3">Has a heat pump incentive. Ask for the amount</td>
                  <td className="p-3">New homes and replacements. Call (601) 425-2535</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Southern Pine Electric</td>
                  <td className="p-3">Has an incentive program. Ask for the amount</td>
                  <td className="p-3">New homes and renovations. A co-op representative has to check the home. Call 800-231-5240</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-8">
            Building a new home? Singing River pays $300 or $500, depending on which Comfort
            Advantage standard the home meets. Coast Electric listed $500 in 2023, and so did
            Pearl River Valley for a heat pump rated at least 15.2 SEER2 or 16 SEER. Singing River
            and Coast also list extra money for geothermal in a new home, so ask about that.
            Magnolia Electric Power pays an incentive for new all-electric homes that meet its
            standards, including a high-efficiency heat pump. It doesn&apos;t post the amount, so
            call 601-684-4011 before construction starts. If your co-op or city utility isn&apos;t
            named on this page, call and ask before you buy.
          </p>

          {/* Heat pump water heaters */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Heat pump water heater rebates</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            These are separate from the heat pump amounts above.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Utility</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                  <th className="text-left p-3 font-semibold">Main rules</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">TVA EnergyRight</td>
                  <td className="p-3 font-semibold">$900</td>
                  <td className="p-3">Get the coupon before you buy. ENERGY STAR model on TVA&apos;s list, participating retailer, limit two per address, installed within 60 days of purchase. Coupons are first come, first served</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Entergy Mississippi</td>
                  <td className="p-3 font-semibold">Up to $750</td>
                  <td className="p-3">Select ENERGY STAR models, while funds last. Apply online or by mail. The 2025 form says within 30 days of purchase</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Mississippi Power</td>
                  <td className="p-3 font-semibold">$350</td>
                  <td className="p-3">Replaces an existing water heater. ENERGY STAR model, 55 gallons or less, with an Energy Factor of at least 2.0. Send the form within 90 days of purchase</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed">
            TVA&apos;s 2023 guidelines say a new electric water heater has to replace an electric
            one. If yours runs on gas, ask your power company whether the coupon covers it.
          </p>
        </div>
      </section>

      {/* 9. STACKING — bg-gray-50 py-12 */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What you can combine in Mississippi</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Your rebates come from the one electric company that serves your home, so you
            can&apos;t mix offers from different companies. These examples leave out water heaters.
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">Entergy Mississippi customer</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Split heat pump, 18.05 SEER2 and 8.0 HSPF2: $1,100</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Total: $1,100</p>
            </div>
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
              <p className="font-semibold text-gray-900 mb-2">Mississippi Power customer, 3-ton system</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Heat pump, 16.15 SEER2 or higher, at $200 a ton: $600</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Total: $600</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">Southwest Electric member replacing two heat pumps</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>First heat pump, 24,000 BTU or larger: $400</li>
                <li>Second heat pump, any size: $150</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Total: $550</p>
            </div>
          </div>

          <p className="text-gray-700 leading-relaxed mb-6">
            When HEAR opens, it could add up to <strong>$8,000</strong> toward a heat pump for
            households earning up to 150% of area median income. That&apos;s the federal limit.
            Mississippi hasn&apos;t published rules for combining HEAR with utility rebates, so
            don&apos;t plan on getting both yet. Federal law doesn&apos;t let HEAR and HOMES both
            pay for the same upgrade.
          </p>

          <div className="bg-gray-100 rounded-lg p-5">
            <p className="font-semibold text-gray-900 mb-1">What you&apos;ll actually pay</p>
            <p className="text-sm text-gray-700">
              We estimate <strong>$12,000–$18,000</strong> installed for a typical ducted
              whole-home heat pump. That&apos;s our own estimate, and{" "}
              <Link href="/heat-pumps/cost" className="text-brand-600 hover:underline">our cost guide</Link>{" "}
              explains it. After Entergy&apos;s $1,100, that&apos;s about{" "}
              <strong>$10,900–$16,900</strong>. After TVA&apos;s $800, it&apos;s about{" "}
              <strong>$11,200–$17,200</strong>. With Mississippi Power&apos;s $600 for a 3-ton
              system, it&apos;s about <strong>$11,400–$17,400</strong>. With a $400 co-op rebate,
              it&apos;s about <strong>$11,600–$17,600</strong>. Entergy, TVA and Mississippi Power pay
              these amounts only for higher-efficiency models, which may cost more. TVA&apos;s duct and insulation
              rebates aren&apos;t subtracted here, because that work costs extra.
            </p>
          </div>
        </div>
      </section>

      {/* 10. WEATHERIZATION — white py-12 */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Weatherization Assistance Program</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Mississippi&apos;s Weatherization Assistance Program helps low-income households cut
            their energy costs. The Mississippi Department of Human Services (MDHS) runs it through
            six local agencies that cover all 82 counties. Your household income has to be within{" "}
            <strong>200% of the federal poverty guidelines</strong>, which is $31,920 for one person
            or <strong>$66,000</strong> for a family of four in 2026.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            The work can include insulation, air sealing, duct improvements, and furnace repair or
            replacement. Heat pumps aren&apos;t on the state&apos;s list, so don&apos;t count on
            one. Priority goes to people 60 and older, people with disabilities, households with
            children 5 and under, and homes with high energy use or costs. Start with a
            pre-application at{" "}
            <a href="https://access.ms.gov" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">access.ms.gov</a>.
            Your local agency then sets up an appointment. For questions, call 1-800-421-0762.
          </p>
          <div className="bg-green-50 border border-green-200 rounded-lg p-5">
            <p className="font-semibold text-green-800 mb-1">✓ Who gets the most from Mississippi&apos;s rebates</p>
            <ul className="text-sm text-green-900 space-y-1">
              <li>Entergy customers buying a high-efficiency ducted heat pump</li>
              <li>TVA customers whose homes already heat with electricity</li>
              <li>Mississippi Power customers who need a larger system, because the rebate goes by the ton</li>
              <li>Lower-income households that qualify for Home Uplift (TVA customers) or weatherization (any utility)</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 11. CLIMATE — bg-gray-50 py-12 */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Mississippi&apos;s climate and heat pumps</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Hancock, Harrison, Jackson, Pearl River and Stone counties, on or near the Gulf Coast,
            are in climate zone 2A. The rest of Mississippi is in zone 3A. TVA, which serves part of
            the state, says heat pumps are very efficient in mild and moderate climates. A heat
            pump also cools your home, so one system covers both seasons.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            In a 2020 federal survey, <strong>56%</strong> of Mississippi homes heated mainly with
            electricity, <strong>32%</strong> with natural gas and <strong>10%</strong> with
            propane. Your current heating fuel matters, because TVA&apos;s heat pump rebates and
            HEAR&apos;s rules both depend on what you&apos;re replacing.
          </p>
          <p className="text-gray-700 leading-relaxed">
            For homeowners considering pairing a heat pump with battery storage, see our{" "}
            <Link href="/battery" className="text-brand-600 hover:underline">
              guide to home batteries in 2026
            </Link>.
          </p>
        </div>
      </section>

      {/* 12. HOW TO APPLY — white py-12 */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How to apply</h2>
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
                  See whether it comes from Entergy, Mississippi Power, one of TVA&apos;s local
                  power companies, another electric co-op or a city utility. That decides which
                  rebates you can get. If your utility isn&apos;t on this page, call and ask.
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
                  Confirm the current amount, and ask whether your current heating system, your type
                  of home and the new system all qualify. For Entergy, choose a participating trade
                  ally. For TVA, choose a Quality Contractor Network member. TVA suggests asking for
                  a Manual J load calculation, so the system is the right size.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <p className="font-semibold text-gray-900">Install it and send in the paperwork on time</p>
                <p className="text-sm text-gray-700">
                  Keep your invoice, the AHRI certificate and the model numbers. Entergy: your trade
                  ally applies, and the paperwork is due within 30 days of installation. Mississippi
                  Power: within 90 days of purchase. TVA: your contractor sends in the rebate, then
                  you watch for an email with your code. For a co-op, ask for its form and deadline.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                4
              </div>
              <div>
                <p className="font-semibold text-gray-900">Check on HEAR from time to time</p>
                <p className="text-sm text-gray-700">
                  If your household earns up to 150% of area median income, look for
                  &quot;Home Energy Rebates&quot; on MDA&apos;s Office of Energy page, linked in the
                  sources below, to see whether the program has opened.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. WHAT TO WATCH — bg-gray-50 py-12 */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What to watch</h2>
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">HEAR and HOMES opening</p>
              <p className="text-sm text-gray-600 mt-1">
                There&apos;s no date yet. The federal money is available through September 30,
                2031.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Mississippi&apos;s own HEAR rules</p>
              <p className="text-sm text-gray-600 mt-1">
                Watch for the state&apos;s amounts, whether you can combine HEAR with your
                utility&apos;s rebate, and how much insulation your home needs first.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">2027 amounts from Entergy and Mississippi Power</p>
              <p className="text-sm text-gray-600 mt-1">
                Neither has posted them. Both programs have limited funding, so confirm the current
                amount before you sign.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">TVA and co-op amounts</p>
              <p className="text-sm text-gray-600 mt-1">
                Rebate amounts can change. Confirm the current amount with your power company or
                contractor before you sign.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 14. FAQ — white py-12 */}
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

      {/* 15. SEE ALSO — bg-gray-50 py-8 */}
      <section className="py-8 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-3">See also</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/heat-pumps/states/al" className="text-brand-600 hover:underline">
                Alabama Heat Pump Rebates &amp; Incentives
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/tn" className="text-brand-600 hover:underline">
                Tennessee Heat Pump Rebates &amp; Incentives
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/la" className="text-brand-600 hover:underline">
                Louisiana Heat Pump Rebates &amp; Incentives
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/ar" className="text-brand-600 hover:underline">
                Arkansas Heat Pump Rebates &amp; Incentives
              </Link>
            </li>
            <li>
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
                Federal Heat Pump Tax Credits Have Ended
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps" className="text-brand-600 hover:underline">
                All State Heat Pump Incentives
              </Link>
            </li>
            <li>
              <Link href="/battery" className="text-brand-600 hover:underline">
                Are Home Batteries Worth It in 2026?
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* 16. SOURCES — white py-12 */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Sources</h2>
          <ul className="space-y-2 text-sm">
            {msIncentive.sources.map((source: { label: string; url: string }, index: number) => (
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

      {/* 17. DISCLAIMER — white py-8 */}
      <section className="py-8">
        <div className="container-narrow">
          <div className="bg-gray-100 rounded-lg p-6">
            <p className="text-gray-500 text-xs leading-relaxed">
              <strong>Disclaimer:</strong> This page covers the main statewide,
              utility, and IRA heat pump incentives available to Mississippi
              homeowners in 2026. It does not calculate savings, guarantee
              eligibility, or represent any incentive program. Rebates depend on
              which electric company serves your address. We verify status regularly but programs can change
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

// src/app/heat-pumps/states/mn/page.tsx

import Link from "next/link";
import type { Metadata } from "next";
import { incentives, formatDate } from "@/data/incentives";
import StatusCard from "@/components/StatusCard";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "Minnesota Heat Pump Rebates 2026: Up to $2,600 With Xcel, HEAR Expected Early 2027 | Home Energy Basics",
  description:
    "Xcel and CenterPoint pay up to $2,600 together. HEAR won federal approval, with applications expected in early 2027. Every Minnesota heat pump incentive.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/mn",
  },
  openGraph: {
    title: "Minnesota Heat Pump Rebates 2026",
    description:
      "Xcel and CenterPoint pay up to $2,600 together. HEAR and a $4,000 state rebate are approved, with applications expected in early 2027.",
    url: "https://homeenergybasics.com/heat-pumps/states/mn",
    type: "article",
    publishedTime: "2026-02-18T18:04:10-06:00",
    modifiedTime: `${incentives.MN.lastUpdated}T00:00:00Z`,
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Minnesota Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-02-18T18:04:10-06:00",
  dateModified: `${incentives.MN.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/mn",
};

export default function MinnesotaPage() {
  const mnIncentive = incentives.MN;
  const formattedDate = formatDate(mnIncentive.lastVerified);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What heat pump rebates are available in Minnesota in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Utility rebates are the primary incentive. Xcel Energy offers up to $2,000 for cold-climate air-source heat pumps (plus a $600 insulation bonus). CenterPoint offers $1,100 for ducted heat pumps paired with a gas furnace. Minnesota Power offers $1,000 for cold-climate heat pumps. Otter Tail Power pays up to $800 per ton for cold-climate heat pumps. City utilities in Rochester, Austin, and Owatonna pay $1,500 for ducted heat pumps, and Connexus Energy, East Central Energy, and Lake Country Power pay up to $1,000. Federal 25C/25D tax credits ended December 31, 2025. The state HEAR program and a $4,000 state heat pump rebate are approved, with applications expected in early 2027 for households below 80% AMI.",
        },
      },
      {
        "@type": "Question",
        name: "Can I combine Xcel and CenterPoint heat pump rebates in Minnesota?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. If you have Xcel electric service and CenterPoint gas service, a cold-climate dual-fuel system can earn $2,000 combined: $900 from Xcel and $1,100 from CenterPoint. Xcel's $2,000 ducted rebate is only for homes that buy their gas from Xcel. The system must meet both programs' requirements, including CenterPoint's dual-fuel pairing with a 92%+ AFUE gas furnace with switchover at 40°F or lower.",
        },
      },
      {
        "@type": "Question",
        name: "Has Minnesota's HEAR rebate program launched?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Not statewide yet. The U.S. Department of Energy approved it in November 2026, and the state is running a pilot with 5 to 10 households in Crow Wing, Morrison, and Todd counties. It expects to open applications in early 2027 for single-family households below 80% of Area Median Income. Rebates are not retroactive, so don't buy a heat pump before you are approved. A separate state rebate of up to $4,000 opens at the same time.",
        },
      },
      {
        "@type": "Question",
        name: "Does CenterPoint rebate heat pumps that replace gas heating?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. CenterPoint's sole heat pump rebate requires the heat pump to be paired with a high-efficiency gas furnace as a dual-fuel system. The heat pump must switch to the gas furnace at 40°F or lower. Mini-splits, ground-source systems, and full-electric replacements are not eligible.",
        },
      },
      {
        "@type": "Question",
        name: "What is the Minneapolis Green Cost Share program?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It is a city program that has added bonus rebates on top of Xcel and CenterPoint rebates for 1-4 unit homes in Minneapolis. In 2026 a cold-climate heat pump could earn up to $5,000 in a Green Zone or $1,000 elsewhere. The 2026 deadline was December 15, 2026, so check with the Center for Energy and Environment for 2027 funding.",
        },
      },
      {
        "@type": "Question",
        name: "Who administers Minnesota's heat pump rebate programs?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Utility rebates are administered directly by Xcel Energy, CenterPoint Energy, Minnesota Power, Otter Tail Power, city utilities, and electric co-ops. Minneapolis city rebates are administered through the Center for Energy and Environment (CEE). Save Energy Minnesota (HEAR + state HP rebate) is administered by the Minnesota Department of Commerce. Weatherization assistance is coordinated through local community action agencies.",
        },
      },
    ],
  };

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
            {" "}/ Minnesota
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Minnesota Heat Pump Rebates &amp; Incentives (2026)
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Federal heat pump tax credits ended December 31, 2025. What&apos;s available now is utility money: up to <strong>$2,000</strong> from Xcel Energy, <strong>$1,100</strong> from CenterPoint for a dual-fuel system, <strong>$1,000</strong> from Minnesota Power, and up to <strong>$800 per ton</strong> from Otter Tail Power. City utilities in Rochester, Austin, and Owatonna pay <strong>$1,500</strong> for a ducted system, and some electric co-ops pay up to <strong>$1,000</strong>. A home with Xcel electricity and CenterPoint gas can reach <strong>$2,600</strong> with Xcel&apos;s insulation bonus. Save Energy Minnesota (HEAR plus a <strong>$4,000</strong> state rebate) won federal approval in November 2026, with applications expected in early 2027 for households below 80% of Area Median Income. This guide covers all major Minnesota heat pump incentives available in 2026, including Xcel Energy, CenterPoint Energy, Minnesota Power, Otter Tail Power, city utilities, electric co-ops, Minneapolis Green Cost Share, and Save Energy Minnesota. Here&apos;s what&apos;s actually available.
          </p>
          <p className="text-sm text-gray-500">
            {mnIncentive.lastUpdated === mnIncentive.lastVerified ? (
              <>Updated and sources last checked {formattedDate}</>
            ) : (
              <>Updated {formatDate(mnIncentive.lastUpdated)} · Sources last checked {formattedDate}</>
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
          <StatusCard incentive={mnIncentive} />
        </div>
      </section>

      {/* 3. Short Version */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">The Short Version</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Xcel Energy rebates</p>
              <p className="text-sm text-green-900">Up to $2,000 for cold-climate heat pumps, plus a $600 insulation bonus. If your gas comes from another utility, the ducted rebate is $900. $400–$500 for heat pump water heaters.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ CenterPoint: $1,100 for dual-fuel</p>
              <p className="text-sm text-green-900">Paid when a ducted heat pump works with a 92%+ AFUE gas furnace. 2026 applications are due December 31, 2026. Minneapolis has also offered city bonus rebates, but its 2026 deadline was December 15.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5 md:col-span-2">
              <p className="font-semibold text-green-800 mb-1">✓ City utilities and co-ops: up to $1,500 for ducted systems</p>
              <p className="text-sm text-green-900">Rochester, Austin, and Owatonna pay $1,500 for a ducted system. Moorhead pays $150–$1,050. Connexus Energy, East Central Energy, and Lake Country Power pay up to $1,000.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Total potential savings</p>
              <p className="text-sm text-green-900">$900–$2,600 today for a ducted cold-climate system with Xcel electricity, depending on who supplies your gas and whether you earn the insulation bonus. Once HEAR opens, households below 80% AMI could reach ~$14,000 on a $15,000 system.</p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <p className="font-semibold text-red-800 mb-1">✗ Federal tax credits expired</p>
              <p className="text-sm text-red-900">Both Section 25C ($2,000) and Section 25D (30% geothermal) ended December 31, 2025. No replacement exists.</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 md:col-span-2">
              <p className="font-semibold text-amber-800 mb-1">⚠ HEAR approved, applications expected early 2027</p>
              <p className="text-sm text-amber-900">Minnesota won federal approval in November 2026 and is testing the program with 5 to 10 households. Statewide applications come next, for single-family households below 80% AMI. Rebates are not retroactive, so don&apos;t buy before you are approved.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Federal Expired */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Federal Tax Credits: Gone for 2026</h2>
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <p className="text-red-900 leading-relaxed">
              The <strong>Section 25C Energy Efficient Home Improvement Credit</strong> and <strong>Section 25D Residential Clean Energy Credit</strong> apply only to qualifying property placed in service through December 31, 2025. The One Big Beautiful Bill Act (signed July 4, 2025) accelerated their expiration by nine years. Equipment purchased in 2025 but not installed until 2026 does not qualify. See our{" "}
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
                federal heat pump tax credit explainer
              </Link>{" "}
              for full details.
            </p>
          </div>
          <p className="text-gray-700 leading-relaxed">
            Before expiration, Minnesota homeowners could claim <strong>$2,000</strong> for a heat pump or <strong>30%</strong> of geothermal system costs under Section 25D. Those credits are now zero for any installation completed in 2026 or later.
          </p>
        </div>
      </section>

      {/* 5. HEAR / Primary — Save Energy Minnesota */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Save Energy Minnesota: Approved, Expected Early 2027</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            The U.S. Department of Energy approved Minnesota&apos;s HEAR program in November 2026. The state now calls it the High-Efficiency Electric Home Rebate (HEEHR). It is starting with a pilot of 5 to 10 low-income households in Crow Wing, Morrison, and Todd counties. You can&apos;t apply for the pilot, because the local agency contacts households directly. The state expects to open applications statewide in early 2027 for single-family households below 80% of Area Median Income (AMI). It hasn&apos;t given a date for households at 80–150% AMI. A separate whole-home program, HOMES, will come later.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Home Electrification and Appliance Rebates (HEAR)</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            HEAR will take the rebate off your bill at installation. It covers heat pumps, heat pump water heaters, electric stoves, wiring, insulation, and electrical panels. Heat pump rebates will reach up to <strong>$8,000</strong> per unit.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Income Tier</th>
                  <th className="text-left p-3 font-semibold">HP Rebate Cap</th>
                  <th className="text-left p-3 font-semibold">Household Cap</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Below 80% AMI</td>
                  <td className="p-3 font-semibold">Up to $8,000</td>
                  <td className="p-3 font-semibold">$14,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">80–150% AMI</td>
                  <td className="p-3 font-semibold">Up to $4,000</td>
                  <td className="p-3 font-semibold">$7,000</td>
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
            Minnesota set its moderate-income (80&ndash;150% AMI) rebate levels below the federal maximum &mdash; <strong>$4,000</strong> for a heat pump rather than $8,000 &mdash; to direct more funding to households below 80% AMI. The full <strong>$8,000</strong> heat pump rebate applies only to households below 80% AMI.
          </p>

          <p className="text-gray-700 leading-relaxed mb-4">
            You can keep a gas, propane, or oil heating system and add a heat pump, and the state says that qualifies. HEAR won&apos;t pay to replace that system. The heat pump must be ENERGY STAR certified and cold-climate rated, and your home must meet the state&apos;s insulation and air sealing standard first. HEAR can pay up to <strong>$1,600</strong> toward that work below 80% AMI, or up to <strong>$800</strong> at 80–150% AMI.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">MN Residential Heat Pump Rebate</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            A separate state rebate pays up to <strong>$4,000</strong> for a cold-climate air-source heat pump, and it is designed to stack with HEAR. You must be approved for a HEAR heat pump rebate first, own and live in the home, and have had an energy audit in the last 18 months. It pays <strong>$4,000</strong> or whatever cost is left after your other rebates, whichever is less. It opens at the same time as HEAR.
          </p>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
            <p className="font-semibold text-amber-800 mb-1">⚠ No retroactive rebates</p>
            <p className="text-sm text-amber-900">Federal guidelines do not allow retroactive rebates. Any heat pump installed before you are approved will not qualify for HEAR or the state HP rebate. The Department of Commerce does not recommend delaying necessary repairs, but if your system still works and you may qualify by income, waiting could save up to $12,000 below 80% AMI.</p>
          </div>
        </div>
      </section>

      {/* 7. Utility Programs */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Utility Rebates for 2026</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Utility rebates are the primary incentive available to Minnesota homeowners today. Your electric utility (Xcel Energy, Minnesota Power, Otter Tail Power, a city utility, or a co-op) and gas utility (CenterPoint, Xcel Gas, or propane) determine which rebates you can access.
          </p>

          {/* Xcel Energy */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Xcel Energy — Statewide (Electric Service Areas)</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Xcel Energy offers Minnesota&apos;s broadest utility heat pump rebate program, covering ducted systems, ductless mini-splits, ground-source, and heat pump water heaters. Rebate amounts depend on equipment type and your fuel relationship with Xcel.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Equipment</th>
                  <th className="text-left p-3 font-semibold">Combo / Gas Customer</th>
                  <th className="text-left p-3 font-semibold">Electric Only</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Central ASHP</td>
                  <td className="p-3 font-semibold">$1,600</td>
                  <td className="p-3 font-semibold">$500</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Cold-climate ASHP</td>
                  <td className="p-3 font-semibold">$2,000</td>
                  <td className="p-3 font-semibold">$900</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ductless mini-split</td>
                  <td className="p-3 font-semibold" colSpan={2}>$1,600</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Cold-climate mini-split</td>
                  <td className="p-3 font-semibold" colSpan={2}>$2,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ground-source (geothermal)</td>
                  <td className="p-3 font-semibold" colSpan={2}>$500/heating ton</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump water heater</td>
                  <td className="p-3 font-semibold" colSpan={2}>$400 (ENERGY STAR) / $500 (with Demand Mgmt)</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Electrical panel upgrade</td>
                  <td className="p-3 font-semibold" colSpan={2}>Up to $1,500 (Xcel electric customers)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            &quot;Combo&quot; customers have both Xcel electric and Xcel gas. &quot;Electric Only&quot; customers have Xcel electric but get their heating fuel elsewhere: gas from another utility such as CenterPoint, propane, or fuel oil. They receive less for ducted systems but the same amount for mini-splits. Central ASHP and ground-source rebates require installation by an Xcel participating contractor. Mini-split rebates do not require a participating contractor.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-blue-800 mb-1">Insulation bonus: $600 extra</p>
            <p className="text-sm text-blue-900">Xcel offers a $600 bonus if you install qualifying insulation and air sealing followed by a qualifying heat pump within two years. Applied automatically when you submit the heat pump rebate. That brings a cold-climate ASHP to $2,600 total for Combo/Gas customers.</p>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-amber-800 mb-1">⚠ These amounts end December 31, 2026</p>
            <p className="text-sm text-amber-900">Xcel requires installation and invoicing by December 31, 2026, and accepts applications through September 30, 2027. CenterPoint&apos;s 2026 applications are due December 31, 2026. Minnesota Power&apos;s 2026 heat pump rebates also run through December 31. We haven&apos;t found 2027 amounts for any of them, so confirm the rate before you sign for a 2027 installation. City utilities and co-ops set their own deadlines, listed below.</p>
          </div>

          <p className="text-gray-700 leading-relaxed mb-6">
            All equipment must be listed on the{" "}
            <a href="https://www.ahridirectory.org" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">AHRI directory</a>. Cold-climate systems must also appear on the{" "}
            <a href="https://ashp.neep.org" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">NEEP cold-climate product list</a>{" "}
            with COP ≥ 1.75 at 5°F and capacity at 5°F ≥ 70% of 47°F rated capacity.
          </p>

          <p className="text-sm text-gray-600 mb-6">
            Xcel serves customers in several states, and its rebate amounts differ by
            territory. See our{" "}
            <Link
              href="/heat-pumps/utilities/xcel-energy"
              className="text-brand-600 hover:underline"
            >
              complete Xcel Energy heat pump rebate guide
            </Link>
            .
          </p>

          {/* CenterPoint Energy */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">CenterPoint Energy — Dual-Fuel Only</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            CenterPoint is a natural gas utility, and its rebate reflects that. CenterPoint offers one heat pump rebate: <strong>$1,100</strong> for ducted air-source heat pumps installed alongside a high-efficiency gas furnace as a dual-fuel system.
          </p>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-amber-800 mb-1">⚠ Common mistake: assuming CenterPoint covers full replacement</p>
            <p className="text-sm text-amber-900">CenterPoint does not rebate mini-splits, ground-source systems, or any heat pump that replaces gas heating entirely. The heat pump must be programmed to switch to the gas furnace at 40°F or lower. The gas furnace must be 92%+ AFUE. If you&apos;re going full-electric, CenterPoint&apos;s rebate does not apply.</p>
          </div>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Scenario</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                  <th className="text-left p-3 font-semibold">Requirements</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Existing home</td>
                  <td className="p-3 font-semibold">$1,100</td>
                  <td className="p-3">HSPF2 ≥ 7.8; paired with ≥ 92% AFUE gas furnace</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">New construction</td>
                  <td className="p-3 font-semibold">$400</td>
                  <td className="p-3">Same efficiency requirements; paired with new gas furnace</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Minnesota Power */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Minnesota Power — Northeastern MN</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Minnesota Power serves northeastern Minnesota (Duluth, Iron Range, Grand Rapids). Their rebate program covers ducted and ductless ASHPs, geothermal, and heat pump water heaters. All require a participating contractor; standard units must be ENERGY STAR certified, and cold-climate units must operate efficiently down to 5°F. Rebates cannot exceed 75% of project cost.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Equipment</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                  <th className="text-left p-3 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Ducted ASHP (standard)</td>
                  <td className="p-3 font-semibold">$400</td>
                  <td className="p-3">ENERGY STAR certified; participating contractor required</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ductless ASHP (standard)</td>
                  <td className="p-3 font-semibold">$400</td>
                  <td className="p-3">ENERGY STAR certified; participating contractor required</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Cold-climate ASHP (ducted or ductless)</td>
                  <td className="p-3 font-semibold">$1,000</td>
                  <td className="p-3">Purchases Jan 1–Dec 31, 2026; ccASHP rated to 5°F</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ground-source (geothermal)</td>
                  <td className="p-3 font-semibold">$800–$1,000/ton</td>
                  <td className="p-3">$1,000/ton with a certified Master Installer, $800/ton otherwise; up to 50% of installation cost</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump water heater</td>
                  <td className="p-3 font-semibold">$300</td>
                  <td className="p-3">Must replace electric water heater</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Otter Tail Power */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Otter Tail Power — Western Minnesota</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Otter Tail Power pays by the ton, so larger systems earn more. A 3-ton cold-climate ducted system earns <strong>$2,400</strong>, or <strong>$3,000</strong> with a certified quality installation.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Equipment</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                  <th className="text-left p-3 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Cold-climate heat pump (ducted)</td>
                  <td className="p-3 font-semibold">$800/ton</td>
                  <td className="p-3">SEER2 ≥ 16.0, HSPF2 ≥ 8.0</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Cold-climate heat pump (ductless)</td>
                  <td className="p-3 font-semibold">$600/ton</td>
                  <td className="p-3">SEER2 ≥ 16.0, HSPF2 ≥ 8.0</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Standard heat pump</td>
                  <td className="p-3 font-semibold">$300/ton</td>
                  <td className="p-3">SEER2 ≥ 14.3, HSPF2 ≥ 7.5</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ground-source (geothermal)</td>
                  <td className="p-3 font-semibold">$1,200/ton</td>
                  <td className="p-3">Residential</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Quality installation bonus</td>
                  <td className="p-3 font-semibold">$200/ton</td>
                  <td className="p-3">Certified contractor required</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump water heater</td>
                  <td className="p-3 font-semibold">$200</td>
                  <td className="p-3">—</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* City utilities */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">City Utilities — Rochester, Austin, Owatonna, Moorhead, and More</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            If your city runs its own electric utility, you use its rebates instead of Xcel&apos;s. Rochester Public Utilities, Austin Utilities, and Owatonna Public Utilities pay the same amounts. They must receive applications for 2026 purchases by March 31, 2027.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Equipment</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                  <th className="text-left p-3 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Ducted heat pump</td>
                  <td className="p-3 font-semibold">$1,500</td>
                  <td className="p-3">SEER2 ≥ 16.2, HSPF2 ≥ 7.8. Must be your main heating and cooling system, or switch to backup heat at 30°F or lower</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Mini-split, home with working electric heat</td>
                  <td className="p-3 font-semibold">$900–$2,200</td>
                  <td className="p-3">Depends on size and efficiency; up to 50% of equipment cost</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Mini-split, new home or failed heating system</td>
                  <td className="p-3 font-semibold">$800–$2,000</td>
                  <td className="p-3">Same rules</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Mini-split, home with working gas heat</td>
                  <td className="p-3 font-semibold">$100–$200</td>
                  <td className="p-3">Same rules</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ground-source (geothermal)</td>
                  <td className="p-3 font-semibold">$200/ton</td>
                  <td className="p-3">Up to $200/ton more for higher efficiency; up to 50% of equipment cost</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            Another 25 Minnesota city utilities offer rebates through Bright Energy Solutions, including Moorhead, Alexandria, Willmar, Marshall, Hutchinson, Worthington, and Detroit Lakes. Moorhead pays <strong>$600–$1,050</strong> for a heat pump with gas or propane backup, or <strong>$150–$350</strong> with electric backup. Mini-splits earn <strong>$250–$400</strong> per outdoor unit, geothermal <strong>$200 per ton</strong>, and heat pump water heaters <strong>$200</strong>. A certified Quality Install contractor adds <strong>$100</strong>. Check your own city&apos;s page for its amounts.
          </p>

          {/* Electric co-ops */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Electric Co-ops</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Minnesota&apos;s co-ops run their own rebates. We checked these eight. If yours isn&apos;t here, call it and ask for its heat pump rebate form. At Dakota Electric, Wright-Hennepin, East Central, and Lake Country, the higher ducted amount is for equipment on the CEE Tier 1 list, which your contractor can check.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Co-op</th>
                  <th className="text-left p-3 font-semibold">Air-source heat pump</th>
                  <th className="text-left p-3 font-semibold">Geothermal and water heater</th>
                  <th className="text-left p-3 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Connexus Energy (north metro)</td>
                  <td className="p-3 font-semibold">Ducted $630–$850, cold-climate ducted $1,000, ductless $500</td>
                  <td className="p-3">$400/ton new, $600/ton with a Master Installer; water heater $100</td>
                  <td className="p-3">Applications due December 31, 2026. A qualified installer files the ducted application</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Dakota Electric (south metro)</td>
                  <td className="p-3 font-semibold">Ducted $600 or $800; ductless over 1 ton $400 or $600</td>
                  <td className="p-3">$400/ton, $500/ton with a Master Installer; water heater $500</td>
                  <td className="p-3">Registered contractor required for ducted. First-time dual-fuel enrollment adds $300</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Minnesota Valley Electric (southwest metro)</td>
                  <td className="p-3 font-semibold">Ducted $500, ductless $300</td>
                  <td className="p-3">$200/ton, up to 5 tons; water heater $600</td>
                  <td className="p-3">Air-source heat pumps must be on a metered off-peak program</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Wright-Hennepin (west metro)</td>
                  <td className="p-3 font-semibold">Ducted $580 or $630; certified contractor required</td>
                  <td className="p-3">Geothermal up to $1,950</td>
                  <td className="p-3">Other options: $150/ton, up to $675, if the co-op can manage the unit, or $400 if it can&apos;t and you heat mainly with fossil fuel. Those two can&apos;t be combined</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">East Central Energy (Braham area)</td>
                  <td className="p-3 font-semibold">Ducted $750 or $1,000; ductless $200 up to 1 ton, $500 above</td>
                  <td className="p-3">$400/ton</td>
                  <td className="p-3">Ends when funds run out. 0% financing may be available</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Lake Country Power (northeastern Minnesota)</td>
                  <td className="p-3 font-semibold">Ducted $750 or $1,000, ductless $500</td>
                  <td className="p-3">$400/ton; water heater $500</td>
                  <td className="p-3">Ducted needs a certified installer and a separate meter. Heat pump electric rate is 7.64¢/kWh</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">MiEnergy (southeastern Minnesota)</td>
                  <td className="p-3 font-semibold">$200/ton, ducted or ductless</td>
                  <td className="p-3">$400/ton</td>
                  <td className="p-3">Runs through December 31, 2026. Send paperwork within 3 months of installation</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Lake Region Electric (Pelican Rapids area)</td>
                  <td className="p-3 text-gray-500">Closed for 2026. Paid $750 or $1,000 ducted</td>
                  <td className="p-3 text-gray-500">Closed for 2026</td>
                  <td className="p-3 text-gray-500">The 2026 deadline was December 1. Ask about 2027</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed">
            Dakota Electric&apos;s rebate page lists <strong>$600 or $800</strong> for ducted systems, but its February 2026 flyer says <strong>$750 to $1,000</strong>. Confirm the amount before you sign.
          </p>
        </div>
      </section>

      {/* 8. Local Programs — Minneapolis */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Minneapolis Green Cost Share</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Minneapolis has offered bonus rebates through its Green Cost Share program, on top of Xcel and CenterPoint rebates. The Center for Energy and Environment (CEE) runs them for 1–4 unit homes in the city. The 2026 deadline was December 15, 2026. The city still lists the program, but we couldn&apos;t confirm 2027 funding, so check with CEE at 612-335-5858 before you count on it.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Location</th>
                  <th className="text-left p-3 font-semibold">Cold-climate heat pump</th>
                  <th className="text-left p-3 font-semibold">All projects combined</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Minneapolis — Green Zone</td>
                  <td className="p-3 font-semibold">Up to $5,000</td>
                  <td className="p-3">Up to $20,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Minneapolis — elsewhere</td>
                  <td className="p-3 font-semibold">Up to $1,000</td>
                  <td className="p-3">Up to $6,000</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed">
            These are the 2026 amounts. Combined city + utility rebate cannot exceed total project cost. Check if you&apos;re in a Green Zone at{" "}
            <a href="https://www.minneapolismn.gov/government/programs-initiatives/environmental-programs/green-cost-share/" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">minneapolismn.gov</a>.
          </p>
        </div>
      </section>

      {/* 9. Stacking */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How Programs Stack</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Homes with Xcel electricity and either Xcel or CenterPoint gas will see <strong>$2,000–$2,600</strong> in utility rebates today, depending on the Xcel insulation bonus. Once Save Energy Minnesota opens, income-qualifying households could see <strong>$10,000–$14,000</strong>. Below are realistic scenarios for a 3-ton cold-climate ducted system at <strong>$15,000</strong> installed cost in Xcel + CenterPoint territory.
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">Above 150% AMI — Utilities Only (Available Now)</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Xcel cold-climate ASHP (Electric Only rate): $900</li>
                <li>CenterPoint dual-fuel: $1,100</li>
                <li>Xcel insulation bonus (if eligible): $600</li>
                <li>Federal tax credit: $0</li>
                <li>HEAR / state HP rebate: not eligible above 150% AMI</li>
                <li>Same total if Xcel supplies both: $2,000 + $600</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: ~$2,600</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">80–150% AMI — Once HEAR Opens to This Group (No Date Yet)</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Xcel cold-climate ASHP (Electric Only rate): $900</li>
                <li>CenterPoint dual-fuel: $1,100</li>
                <li>HEAR heat pump (80–150% AMI cap): up to $4,000</li>
                <li>MN State HP Rebate: up to $4,000</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: ~$10,000</p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-2">Below 80% AMI — Once HEAR Opens (Expected Early 2027)</p>
              <ul className="text-sm text-green-900 space-y-1">
                <li>Xcel cold-climate ASHP (Electric Only rate): $900</li>
                <li>CenterPoint dual-fuel: $1,100</li>
                <li>HEAR (up to $8,000 per HP, $14,000 household cap): up to $8,000</li>
                <li>MN State HP Rebate: up to $4,000</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: ~$14,000</p>
            </div>
          </div>

          <div className="bg-gray-100 rounded-lg p-5">
            <p className="font-semibold text-gray-900 mb-1">What you&apos;ll actually pay</p>
            <p className="text-sm text-gray-700">On a $15,000 installed system: <strong>$12,400 to $13,000 out of pocket</strong> with today&apos;s utility rebates, if Xcel supplies your electricity and Xcel or CenterPoint supplies your gas. Once HEAR opens, a household below 80% Area Median Income (AMI) could pay about <strong>$1,000</strong>. At 80–150% AMI it could be about <strong>$5,000</strong>, but the state hasn&apos;t said when that group can apply.</p>
          </div>

          <p className="text-gray-700 leading-relaxed mt-6 mb-4">
            Final stacking rules between HEAR, the state HP rebate, and utility rebates have not been confirmed. The state program is &quot;designed to be stacked&quot; per the Department of Commerce, and the state rebate shrinks if your other rebates already cover most of the cost. No state loan program or state tax credit for heat pumps exists in Minnesota. If a city utility or co-op supplies your electricity, use its rebate in place of Xcel&apos;s in these examples, and ask whether it combines with CenterPoint&apos;s.
          </p>

          <div className="bg-green-50 border border-green-200 rounded-lg p-5">
            <p className="font-semibold text-green-800 mb-1">✓ Best candidates for installing now</p>
            <p className="text-sm text-green-900">Homeowners with failed or failing HVAC systems who can&apos;t wait for HEAR. Homes with Xcel electricity and either Xcel or CenterPoint gas that also qualify for the insulation bonus ($2,600 available today for a ducted cold-climate system). Propane or fuel oil users in Minnesota Power territory where operating cost savings are highest. Households below 80% AMI with a working system should consider waiting for HEAR.</p>
          </div>
        </div>
      </section>

      {/* 10. Weatherization */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Weatherization Assistance</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Minnesota&apos;s Weatherization Assistance Program (WAP) provides free energy upgrades — insulation, air sealing, and sometimes heating system repairs — for income-qualifying households. WAP is administered through local community action agencies and does not need to be repaid.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Eligibility is generally at or below 200% of the federal poverty level. Contact your local community action agency or call the Minnesota Department of Commerce energy helpline. Weatherization improvements can reduce heating costs and improve comfort, making a future heat pump installation more effective. If you pair WAP upgrades with a heat pump later, the combined savings are significant — especially in Minnesota&apos;s cold climate where proper insulation and air sealing directly affect heat pump performance.
          </p>
        </div>
      </section>

      {/* 11. Climate Context */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Climate Context: Cold-Climate Territory</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Minnesota is one of the coldest states in the lower 48, making cold-climate heat pump specifications essential. About <strong>66%</strong> of Minnesota homes heat with natural gas, with propane and fuel oil significant in rural areas outside the gas pipeline network. This is why the dual-fuel approach (heat pump + gas furnace) is particularly popular and why CenterPoint&apos;s program specifically targets this configuration.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Location</th>
                  <th className="text-left p-3 font-semibold">Design Temp (99%)</th>
                  <th className="text-left p-3 font-semibold">Climate Zone</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Minneapolis–St. Paul</td>
                  <td className="p-3">-12°F</td>
                  <td className="p-3">6A (Cold, Moist)</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Duluth</td>
                  <td className="p-3">-21°F</td>
                  <td className="p-3">7 (Very Cold)</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">International Falls</td>
                  <td className="p-3">-31°F</td>
                  <td className="p-3">7 (Very Cold)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            Cold-climate heat pumps qualifying for Xcel&apos;s top-tier rebate must have a COP ≥ 1.75 at 5°F — but Minnesota&apos;s design temperatures go well below that. Backup heat (typically a gas furnace in a dual-fuel setup) remains essential for reliable comfort during the coldest stretches.
          </p>
          <p className="text-gray-700 leading-relaxed">
            For homeowners considering battery storage alongside a heat pump, see our{" "}
            <Link href="/battery" className="text-brand-600 hover:underline">guide to home batteries in 2026</Link>.
          </p>
        </div>
      </section>

      {/* 12. How to Apply */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How to Apply</h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
              <div>
                <p className="font-semibold text-gray-900">Identify your utilities</p>
                <p className="text-sm text-gray-700">Your electric utility (Xcel Energy, Minnesota Power, Otter Tail Power, a city utility, or a co-op) and gas utility (CenterPoint, Xcel Gas, or propane) determine which rebates you can access.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
              <div>
                <p className="font-semibold text-gray-900">For Xcel central/ground-source: use a participating contractor</p>
                <p className="text-sm text-gray-700">Find one at <a href="https://hvacree.net/Xcel/Public_Search.cfm" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">HVACree.net/Xcel</a>. Mini-split rebates do not require a participating contractor.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
              <div>
                <p className="font-semibold text-gray-900">Confirm cold-climate specs for top-tier rebate</p>
                <p className="text-sm text-gray-700">For the $2,000 rebate, verify your system is on the <a href="https://ashp.neep.org" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">NEEP cold-climate product list</a> with COP ≥ 1.75 at 5°F.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">4</div>
              <div>
                <p className="font-semibold text-gray-900">Submit rebates after installation</p>
                <p className="text-sm text-gray-700">Xcel: apply at <a href="https://www.xcelenergy.com/digital_application" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">xcelenergy.com/digital_application</a> (deadline: Sept 30 of the following year). CenterPoint: submitted with your dealer on form CNP-1375 by December 31 of the installation year. Minnesota Power: contractor files on your behalf (8–10 weeks processing). Rochester, Austin, and Owatonna: applications must arrive by March 31, 2027. Connexus: December 31, 2026. For other co-ops and cities, check the rebate form.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">5</div>
              <div>
                <p className="font-semibold text-gray-900">Minneapolis residents: apply through CEE for city bonus</p>
                <p className="text-sm text-gray-700">The 2026 round closed December 15, 2026. The Green Cost Share bonus is applied after your utility rebate qualifies. Contact CEE at <a href="https://www.mncee.org/minneapolis-bonus-rebate-program" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">mncee.org</a>.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. What to Watch */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What to Watch</h2>
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Save Energy Minnesota launch</p>
              <p className="text-sm text-gray-600 mt-1">Approved in November 2026, with statewide applications expected in early 2027 for households below 80% AMI. Monitor <a href="https://mn.gov/commerce/energy/consumer/energy-programs/save-energy-mn.jsp" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">mn.gov/commerce</a> for the official announcement. Work done before you are approved doesn&apos;t qualify for HEAR.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">MN Residential Heat Pump Rebate ($4,000)</p>
              <p className="text-sm text-gray-600 mt-1">Designed to stack with HEAR. It opens at the same time as HEAR, and you need HEAR approval first.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">IRA funding runway</p>
              <p className="text-sm text-gray-600 mt-1">Federal HEAR and HOMES funding was appropriated under the IRA. If political conditions change or funding is redirected, programs that have not fully opened could be affected. Monitor federal developments alongside state announcements.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Minneapolis Green Cost Share funding</p>
              <p className="text-sm text-gray-600 mt-1">The 2026 deadline was December 15, 2026. Check with CEE for 2027 funding before committing to a project timeline.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 14. FAQ */}
      <section className="py-12">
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
      <section className="py-8 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-3">See also</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/heat-pumps/states/wi" className="text-brand-600 hover:underline">Wisconsin Heat Pump Rebates &amp; Incentives (2026)</Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/ia" className="text-brand-600 hover:underline">Iowa Heat Pump Rebates &amp; Incentives (2026)</Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/nd" className="text-brand-600 hover:underline">North Dakota Heat Pump Rebates &amp; Incentives (2026)</Link>
            </li>
            <li>
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">Why Federal Heat Pump Tax Credits Ended</Link>
            </li>
            <li>
              <Link href="/heat-pumps" className="text-brand-600 hover:underline">All State Heat Pump Incentives</Link>
            </li>
          </ul>
        </div>
      </section>

      {/* 16. Sources */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Sources</h2>
          <ul className="space-y-2 text-sm">
            {mnIncentive.sources.map((source: { label: string; url: string }, index: number) => (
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
              <strong>Disclaimer:</strong> This page covers the main statewide, utility, and IRA heat pump incentives available to Minnesota homeowners in 2026. It does not calculate savings, guarantee eligibility, or represent any incentive program. Not every Minnesota co-op or city utility is listed here, and yours may have its own rebate. We verify status regularly but programs can change without notice. Always confirm current amounts and eligibility with your utility, the Minnesota Department of Commerce, and your contractor before making decisions.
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

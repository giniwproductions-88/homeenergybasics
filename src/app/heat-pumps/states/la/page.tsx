import Link from "next/link";
import type { Metadata } from "next";
import { incentives, formatDate } from "@/data/incentives";
import StatusCard from "@/components/StatusCard";
import JsonLd from "@/components/JsonLd";
import SourceList from "@/components/SourceList";

export const metadata: Metadata = {
  title:
    "Louisiana Heat Pump Rebates 2026: What Each Utility Pays | Home Energy Basics",
  description:
    "Entergy Louisiana lists no heat pump rebate. SWEPCO pays up to $3,500 and New Orleans pays $200\u2013$500. Cleco\u2019s 2026 work ended December 18. See the rules.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/la",
  },
  openGraph: {
    title: "Louisiana Heat Pump Rebates 2026",
    description:
      "What SWEPCO, Entergy Louisiana, New Orleans, Cleco, and Claiborne Electric pay for a heat pump, and where the state\u2019s HEAR rebates stand.",
    url: "https://homeenergybasics.com/heat-pumps/states/la",
    type: "article",
    publishedTime: "2026-03-24",
    modifiedTime: `${incentives.LA.lastUpdated}T00:00:00Z`,
    section: "Heat Pumps",
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Louisiana Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-24",
  dateModified: `${incentives.LA.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/la",
};

export default function LouisianaPage() {
  const laIncentive = incentives.LA;
  const formattedDate = formatDate(laIncentive.lastVerified);
  const sources = laIncentive.sources;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What heat pump rebates are available in Louisiana in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on your electric company. SWEPCO pays up to $3,500 for a heat pump through an approved contractor. Energy Smart in New Orleans pays $200\u2013$250 for a heat pump and $250 or $500 for a mini-split, through December 31, 2026, or while funds last. The Claiborne Electric co-op pays up to $500 per unit. Entergy Louisiana lists no heat pump rebate. Cleco\u2019s 2026 heat pump work ended December 18, 2026, and it hasn\u2019t posted 2027 dates or amounts. The federal 25C and 25D tax credits ended December 31, 2025.",
        },
      },
      {
        "@type": "Question",
        name: "Does Entergy Louisiana offer a heat pump rebate?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Not for heating and cooling. As of December 26, 2026, Entergy Louisiana\u2019s rebate list doesn\u2019t include a heating and cooling heat pump. It does list up to $400 for a heat pump water heater, but only if the water heater you have now is electric. If you live in Orleans Parish, your program is Energy Smart, which does pay for heat pumps.",
        },
      },
      {
        "@type": "Question",
        name: "Can I combine a utility rebate with HEAR or HOMES in Louisiana?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Not yet. HEAR and HOMES haven\u2019t opened in Louisiana, and the state hasn\u2019t published rules on combining them with a utility rebate. Federal guidance encourages states to combine HEAR with other programs, but each state writes its own rules. HEAR and HOMES can\u2019t pay for the same upgrade.",
        },
      },
      {
        "@type": "Question",
        name: "Can a Louisiana home with gas heat get a HEAR rebate?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Under the federal rules that took effect May 29, 2026, HEAR won\u2019t pay to replace gas, propane, or oil heat. A home may keep that system and add a heat pump. HEAR also won\u2019t pay to replace a gas or propane water heater. Louisiana has to follow those rules before it opens HEAR, and it can set stricter ones. HOMES pays for whole-house energy savings, and the May 29 rule doesn\u2019t apply to it.",
        },
      },
      {
        "@type": "Question",
        name: "When will HEAR and HOMES open in Louisiana?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The state hasn\u2019t given a date. As of December 26, 2026, its rebate page, still on the agency\u2019s old website, says the programs are in progress. The Louisiana Department of Conservation and Energy, called the Department of Energy and Natural Resources until October 1, 2025, is in charge, and it plans to work with the Office of Community Development. The two programs are expected to bring over $200 million in rebates to the state.",
        },
      },
      {
        "@type": "Question",
        name: "Do heat pumps suit Louisiana\u2019s climate?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. A heat pump cools like a central air conditioner in summer and reverses to heat in winter. Louisiana\u2019s energy code puts the whole state in Climate Zone 2A, which is hot and humid, and winter design temperatures run from about 25\u00b0F in Shreveport to about 31\u00b0F in Baton Rouge. Size matters: a heat pump that\u2019s too big runs in short bursts and takes less moisture out of the air.",
        },
      },
    ],
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://homeenergybasics.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Heat Pumps",
        item: "https://homeenergybasics.com/heat-pumps",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: "Louisiana",
        item: "https://homeenergybasics.com/heat-pumps/states/la",
      },
    ],
  };

  return (
    <>
      <JsonLd data={faqJsonLd} />
      <JsonLd data={breadcrumbJsonLd} />
      <JsonLd data={articleJsonLd} />

      {/* 1. Hero */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-12">
        <div className="container-narrow">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-brand-600">Home</Link>
            {" "}/{" "}
            <Link href="/heat-pumps" className="hover:text-brand-600">Heat Pumps</Link>
            {" "}/ Louisiana
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Louisiana Heat Pump Rebates &amp; Incentives (2026)
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            What you can get depends on your electric company. <strong>Entergy Louisiana</strong>, the state&apos;s largest electric utility, lists no rebate for a heating and cooling heat pump right now. It does pay up to <strong>$400</strong> for a heat pump water heater that replaces an electric one. SWEPCO pays up to <strong>$3,500</strong> for a heat pump, Energy Smart in New Orleans pays <strong>$200–$500</strong>, and the Claiborne Electric co-op pays up to <strong>$500</strong> per unit.
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            <strong>Cleco&apos;s 2026 heat pump work ended December 18, 2026.</strong> Rebate requests must reach Cleco by December 31, 2026, and no 2027 dates or amounts are posted. The federal tax credits ended December 31, 2025, and the state&apos;s HEAR rebates haven&apos;t opened.
          </p>
          <p className="text-sm text-gray-500">
            {laIncentive.lastUpdated === laIncentive.lastVerified ? (
              <>Updated and sources last checked {formattedDate}</>
            ) : (
              <>Updated {formatDate(laIncentive.lastUpdated)} · Sources last checked {formattedDate}</>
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
          <StatusCard incentive={laIncentive} />
        </div>
      </section>

      {/* 3. Short Version */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">The Short Version</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <p className="font-semibold text-red-800 mb-1">✗ Entergy Louisiana: no heat pump rebate</p>
              <p className="text-sm text-red-900">Its rebate list has nothing for a heating and cooling heat pump. It pays up to <strong>$400</strong> for a heat pump water heater, only if yours is electric now.</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">⚠ Cleco: 2026 heat pump work has ended</p>
              <p className="text-sm text-amber-900">The last day for work was December 18, 2026. Rebate requests, including those for water heaters and geothermal systems, must reach Cleco by December 31, 2026. No 2027 dates or amounts are posted.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ SWEPCO: up to $3,500</p>
              <p className="text-sm text-green-900">For a heat pump installed by an approved contractor, who takes the rebate off your price. A heat pump water heater has its own rebate of <strong>$1,650</strong>.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ New Orleans (Energy Smart): $200–$500</p>
              <p className="text-sm text-green-900"><strong>$200–$250</strong> for a heat pump, <strong>$250 or $500</strong> for a mini-split, and <strong>$1,000</strong> for a heat pump water heater. Through December 31, 2026, or while funds last.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Claiborne Electric co-op: up to $500 per unit</p>
              <p className="text-sm text-green-900"><strong>$100 a ton</strong> for a new home or a switch from gas heat, or <strong>$50 a ton</strong> (up to $250) if you&apos;re replacing electric heat.</p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <p className="font-semibold text-red-800 mb-1">✗ Federal tax credits ended</p>
              <p className="text-sm text-red-900">Section 25C (up to $2,000 a year) and Section 25D (30% for geothermal) both ended December 31, 2025. Systems installed in 2026 get no credit.</p>
            </div>
            <div className="md:col-span-2 bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">⚠ HEAR and HOMES haven&apos;t opened</p>
              <p className="text-sm text-amber-900">Louisiana expects to offer over <strong>$200 million</strong> through these two programs, but it hasn&apos;t given an opening date. HEAR could pay up to <strong>$8,000</strong> for a heat pump, depending on your income. It won&apos;t pay to replace gas, propane, or oil heat, but a home may keep that system and add a heat pump under the federal rules.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Federal Expired */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Federal Tax Credits Have Expired</h2>
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <p className="text-red-900 leading-relaxed">
              The <strong>Section 25C Energy Efficient Home Improvement Credit</strong> (up to $2,000 a year for heat pumps) and the <strong>Section 25D Residential Clean Energy Credit</strong> (30% of the cost of a geothermal heat pump) both ended December 31, 2025. The One Big Beautiful Bill Act ended them early. What counts is when the installation is finished, so <strong>a system you paid for in 2025 but had installed in 2026 doesn&apos;t qualify</strong>.
            </p>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            That leaves utility rebates for now, and the HEAR and HOMES rebates once Louisiana opens them. To see what other states offer, visit our{" "}
            <Link href="/heat-pumps" className="text-brand-600 hover:underline">heat pump incentives hub</Link>.
          </p>
          <p className="text-sm text-gray-500">
            <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
              Full details on the federal credit expiration →
            </Link>
          </p>
        </div>
      </section>

      {/* 5. HEAR / Primary — IRA rebates (not yet launched) */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">HEAR Rebates (Not Open Yet)</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            HEAR, which the U.S. Department of Energy now calls High-Efficiency Electric Home Rebates, helps low- and middle-income homes pay for heat pumps and related work. The Louisiana Department of Conservation and Energy runs it here. That&apos;s the new name, since October 1, 2025, of the Department of Energy and Natural Resources.
          </p>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-amber-800 mb-1">⚠ You can&apos;t apply yet</p>
            <p className="text-sm text-amber-900">As of December 26, 2026, the state&apos;s rebate page, still on the agency&apos;s old website, says the program is in progress and gives no opening date.</p>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">If you heat with gas, propane, or oil</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Federal rules changed on May 29, 2026. HEAR won&apos;t pay to <strong>replace</strong> gas, propane, or oil heat. A home may <strong>keep</strong> that system and add a heat pump. The rule covers water heaters too, so HEAR won&apos;t pay to replace a gas or propane one. If your home needs insulation or air sealing, that work has to come first. New homes can still qualify.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            Louisiana has to follow these rules before it opens the program. It can also set stricter ones, and it hasn&apos;t published its own rules yet.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">The most HEAR can pay under federal limits</h3>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Measure</th>
                  <th className="text-left p-3 font-semibold">Maximum rebate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Heat pump (HVAC)</td>
                  <td className="p-3 font-semibold">$8,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump water heater</td>
                  <td className="p-3 font-semibold">$1,750</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Electrical panel upgrade</td>
                  <td className="p-3 font-semibold">$4,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Insulation, air sealing, ventilation</td>
                  <td className="p-3 font-semibold">$1,600</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Electric wiring</td>
                  <td className="p-3 font-semibold">$2,500</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Most a household can get in total</td>
                  <td className="p-3 font-semibold">$14,000</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Income eligibility</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            The limits use your Area Median Income (AMI). Below <strong>80% AMI</strong>, HEAR can cover up to the full cost, within the limits above. From <strong>80% to 150% AMI</strong>, it can cover up to half. Above <strong>150% AMI</strong>, you don&apos;t qualify.
          </p>
        </div>
      </section>

      {/* 6. HOMES / Secondary */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">HOMES Rebates (Not Open Yet)</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            HOMES pays for energy savings across the whole house. It has no upper income limit, and the May 29 rule about gas, propane, and oil heat applies only to HEAR. Louisiana hasn&apos;t opened HOMES either. These are the federal amounts for savings estimated before the work starts:
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Energy savings</th>
                  <th className="text-left p-3 font-semibold">Rebate (80% AMI and above)</th>
                  <th className="text-left p-3 font-semibold">Rebate (below 80% AMI)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">20% to 34%</td>
                  <td className="p-3 font-semibold">Up to $2,000 (half the cost at most)</td>
                  <td className="p-3 font-semibold">Up to $4,000 (80% of the cost at most)</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">35% or more</td>
                  <td className="p-3 font-semibold">Up to $4,000 (half the cost at most)</td>
                  <td className="p-3 font-semibold">Up to $8,000 (80% of the cost at most)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
            HEAR and HOMES can&apos;t both pay for the same upgrade.
          </p>
        </div>
      </section>

      {/* 7. Utility Programs */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Utility Rebate Programs</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Utility rebates are the main help for a Louisiana heat pump right now. Your electric bill shows which company you have. No 2027 amounts are posted yet for any of the programs below. SWEPCO and Claiborne Electric don&apos;t give an end date for theirs, so confirm the amount before you buy.
          </p>

          {/* Entergy Louisiana */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Entergy Louisiana — No Heat Pump Rebate, Up to $400 for a Water Heater</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Entergy Louisiana serves about 1.1 million electric customers in 58 of the state&apos;s 64 parishes. Its rebate list has nothing for a heating and cooling heat pump or a new central air conditioner.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            It does pay up to <strong>$400</strong> for a heat pump water heater, but only if the water heater you have now is electric. If yours runs on gas or propane, it doesn&apos;t qualify. Apply online with your receipt. Some stores take Entergy discounts off at the register, so ask whether yours does for water heaters. Entergy doesn&apos;t post a deadline for 2026. Its 2025 form gave 45 days from purchase, so apply right away.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            Entergy also helps pay for A/C tune-ups, ceiling insulation, air sealing, and duct sealing. It doesn&apos;t publish the amounts, and says its incentives may cover the full cost. Homes that meet the LIHEAP energy-assistance income limits can get this work at no cost.
          </p>

          {/* SWEPCO */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">SWEPCO — Up to $3,500 (Northwest and Central Louisiana)</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            SWEPCO pays up to <strong>$3,500</strong> for a qualifying heat pump or air conditioner, whether it&apos;s a new system or a replacement. You have to use a SWEPCO-approved contractor, who shows the rebate in your quote and takes it off the invoice.
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-4">
            <p className="font-semibold text-amber-800 mb-1">⚠ Get your SWEPCO amount in writing</p>
            <p className="text-sm text-amber-900">SWEPCO doesn&apos;t publish its rates, its efficiency minimums, or an end date. It also doesn&apos;t say whether replacing gas heat qualifies. Ask an approved contractor what your system will get before you sign.</p>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>Heat pump water heater: $1,650.</strong> This is a separate rebate, for up to two ENERGY STAR water heaters per address. Homeowners and renters both qualify. Apply online within 30 days of installation, with a receipt from this year. SWEPCO pays with a prepaid gift card, never for more than you paid, and says to allow three to five weeks. Activate the card within seven months, then spend it within four months. Rebates are first come, first served until the money runs out.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            SWEPCO also helps pay for insulation and air sealing. Households that meet its income limits may get that work free. If you&apos;re building a home, ask your builder about SWEPCO&apos;s New Homes Program, which pays approved builders.
          </p>

          {/* Entergy New Orleans */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Energy Smart (Entergy New Orleans) — $200–$500</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            If you live in Orleans Parish, your program is Energy Smart, not Entergy Louisiana. The New Orleans City Council created it and Entergy New Orleans runs it. The 2026 rebates run through <strong>December 31, 2026</strong>, or while funds last. The work has to be done, or the water heater or dryer bought, by that date. The heating and cooling rebates are for replacing a system you have now, with an ENERGY STAR certified model.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Equipment</th>
                  <th className="text-left p-3 font-semibold">Efficiency requirement</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Heat pump</td>
                  <td className="p-3">SEER2 15.2+, HSPF2 7.1+</td>
                  <td className="p-3 font-semibold">$200</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump</td>
                  <td className="p-3">SEER2 16+, HSPF2 7.7+</td>
                  <td className="p-3 font-semibold">$225</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump</td>
                  <td className="p-3">SEER2 17+, HSPF2 7.8+</td>
                  <td className="p-3 font-semibold">$250</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Mini-split replacing a heat pump</td>
                  <td className="p-3">SEER2 17+, HSPF2 7.7+</td>
                  <td className="p-3 font-semibold">$250</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Mini-split replacing electric strip heat</td>
                  <td className="p-3">SEER2 17+, HSPF2 7.7+</td>
                  <td className="p-3 font-semibold">$500</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Heat pump water heater</td>
                  <td className="p-3">ENERGY STAR certified</td>
                  <td className="p-3 font-semibold">$1,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump clothes dryer</td>
                  <td className="p-3">ENERGY STAR certified, 4.4 cubic feet or larger</td>
                  <td className="p-3 font-semibold">$300</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            For heating and cooling, send the form within <strong>45 days</strong> of the installation, along with the invoice and the equipment&apos;s AHRI certificate from your installer. For a water heater or dryer, apply within 45 days of buying it, and no later than February 14, 2027, for anything bought in 2026. That form says its rebate can&apos;t be combined with another Entergy New Orleans offer, so if you&apos;re also buying a heat pump, ask whether you can get both. Call 504-229-6868.
          </p>

          {/* Cleco */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Cleco Power Wise — 2026 Heat Pump Work Has Ended</h3>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-4">
            <p className="font-semibold text-amber-800 mb-1">⚠ Too late to start a 2026 heat pump job</p>
            <p className="text-sm text-amber-900">The work had to be done by <strong>December 18, 2026</strong>, or sooner if the money ran out. Cleco&apos;s manual says rebate requests must arrive by <strong>December 31, 2026</strong>, but contractors may have an earlier cutoff. If your job is done, ask your contractor today whether the request is in. Cleco hasn&apos;t posted 2027 dates or amounts, so check with it before you schedule new work.</p>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            Cleco serves towns such as Pineville, Opelousas, New Iberia, DeRidder, Slidell, and Mandeville. These were its 2026 heat pump amounts. They show what the program paid, not what it will pay in 2027.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">2026 heat pump rebate</th>
                  <th className="text-left p-3 font-semibold">Standard</th>
                  <th className="text-left p-3 font-semibold">Income-qualified</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">14.3 to 15.2 SEER2</td>
                  <td className="p-3 font-semibold">$350 a ton</td>
                  <td className="p-3 font-semibold">$450 a ton</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">15.3 to 16.1 SEER2</td>
                  <td className="p-3 font-semibold">$400 a ton</td>
                  <td className="p-3 font-semibold">$500 a ton</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">16.2 to 17.1 SEER2</td>
                  <td className="p-3 font-semibold">$500 a ton</td>
                  <td className="p-3 font-semibold">$600 a ton</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">17.2 SEER2 or higher</td>
                  <td className="p-3 font-semibold">$600 a ton</td>
                  <td className="p-3 font-semibold">$700 a ton</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Replacing an electric furnace, same size or smaller</td>
                  <td className="p-3 font-semibold">$3,000 per system</td>
                  <td className="p-3 font-semibold">$3,500 per system</td>
                </tr>
              </tbody>
            </table>
          </div>
          <ul className="list-disc pl-6 text-gray-700 leading-relaxed mb-4 space-y-1">
            <li><strong>Gas homes:</strong> you had to keep gas as the backup heat, so the new system had to be a dual-fuel heat pump.</li>
            <li><strong>Income-qualified:</strong> Cleco decides this by your address, using federal maps of lower-income areas.</li>
            <li><strong>Other rules:</strong> existing homes only, through an approved contractor, at 14.3 SEER2, 10.8 EER2, and 7.5 HSPF2 or better. Mini-splits got the same rates. There was no new-construction rebate in 2026.</li>
          </ul>
          <p className="text-gray-700 leading-relaxed mb-6">
            <strong>Water heater and geothermal rebates</strong> have a later cutoff, <strong>December 31, 2026</strong>. The equipment must be installed and your request must reach Cleco by that date, and within 60 days of purchase. The 2026 amounts are <strong>$400</strong> for a heat pump water heater and <strong>$1,500</strong> for a complete geothermal heat pump system. The geothermal rebate is limited to one per address.
          </p>

          {/* Co-ops and city utilities */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Electric Co-ops and City Utilities</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>Claiborne Electric</strong>, a co-op with offices in Homer and Farmerville, pays its members for a new heat pump:
          </p>
          <ul className="list-disc pl-6 text-gray-700 leading-relaxed mb-4 space-y-1">
            <li><strong>$100 a ton, up to $500 per unit,</strong> if you&apos;re building a new home or switching from gas to electric heat</li>
            <li><strong>$50 a ton, up to $250 per unit,</strong> if you&apos;re replacing electric heat</li>
          </ul>
          <p className="text-gray-700 leading-relaxed mb-4">
            You can get the rebate for more than one unit. The co-op&apos;s page has no date on it, so call its Homer office at 318-927-3504 to confirm before you buy. It also helps members who are building a new home pay for an electric water heater tank.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            These co-ops show no heat pump rebate on their energy or member-service pages: DEMCO, SLECA, SLEMCO, Beauregard Electric, Washington-St. Tammany Electric, Jefferson Davis Electric, Pointe Coupee Electric, Northeast Louisiana Power, Panola-Harrison Electric, Concordia Electric, and Ashley-Chicot Electric. The utility pages for Lafayette, Houma, Alexandria, Ruston, Natchitoches, Minden, Morgan City, Abbeville, New Roads, and Vidalia show none either. A small utility may not post everything online, so call yours before you buy.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Atmos Energy, a gas utility, has Louisiana rebates for gas equipment and thermostats, not heat pumps.
          </p>
        </div>
      </section>

      {/* 9. Stacking */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How Programs Stack</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            There&apos;s little to combine right now. Your home has one electric company, the federal tax credits have ended, and HEAR and HOMES aren&apos;t open. The state hasn&apos;t said whether HEAR can be combined with a utility rebate, so don&apos;t add the two together yet. HEAR and HOMES can&apos;t pay for the same upgrade.
          </p>
          <div className="space-y-4 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">SWEPCO customer, any income</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Heat pump: up to $3,500</li>
                <li>Heat pump water heater, a separate purchase: $1,650</li>
                <li>Federal tax credit: $0 (ended)</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Toward the heat pump: up to $3,500</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">New Orleans customer (Energy Smart), any income</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Heat pump: $200–$250, or a mini-split: $250 or $500</li>
                <li>Heat pump water heater, a separate purchase: $1,000</li>
                <li>Federal tax credit: $0 (ended)</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Toward the heat pump: $200–$500</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">Entergy Louisiana customer, any income</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Heat pump: $0</li>
                <li>Heat pump water heater, a separate purchase: up to $400 if it replaces an electric one</li>
                <li>Federal tax credit: $0 (ended)</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Toward the heat pump: $0</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">Below 80% AMI, once HEAR opens</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Heat pump: up to $8,000, as long as it isn&apos;t replacing gas, propane, or oil heat</li>
                <li>Heat pump water heater, a separate purchase: up to $1,750, as long as it isn&apos;t replacing a gas or propane one</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Toward the heat pump: up to $8,000 from HEAR</p>
            </div>
          </div>

          <div className="bg-gray-100 rounded-lg p-5 mb-4">
            <p className="font-semibold text-gray-900 mb-1">What you&apos;ll actually pay</p>
            <p className="text-sm text-gray-700 mb-2">
              We estimate <strong>$12,000–$18,000</strong> for a typical ducted heat pump, installed. After the rebate, that leaves:
            </p>
            <ul className="text-sm text-gray-700 space-y-1 mb-2">
              <li>SWEPCO, if you get the full $3,500: <strong>$8,500–$14,500</strong></li>
              <li>Claiborne Electric, if you get the full $500 (a 5-ton system in a new home, or replacing gas heat): <strong>$11,500–$17,500</strong></li>
              <li>New Orleans, with the $250 rebate: <strong>$11,750–$17,750</strong></li>
              <li>Entergy Louisiana, and Cleco until it posts a 2027 rebate: <strong>$12,000–$18,000</strong></li>
            </ul>
            <p className="text-sm text-gray-700">
              A heat pump water heater is a separate purchase, and its rebate comes off the water heater&apos;s price, not the heat pump&apos;s.
            </p>
          </div>
          <p className="text-xs text-gray-400">
            See our{" "}
            <Link href="/heat-pumps/cost" className="text-brand-600 hover:underline">heat pump cost guide</Link>{" "}
            for what goes into that price.
          </p>
        </div>
      </section>

      {/* 10. Weatherization */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Weatherization &amp; Low-Income Programs</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            The Louisiana Housing Corporation runs the state&apos;s Weatherization Assistance Program (WAP) for households at or below <strong>200% of the federal poverty level</strong>. The latest table the state has posted ran through June 30, 2026, and set the limit at <strong>$64,300</strong> for a family of four. The federal poverty guideline has gone up since then, and 200% of the 2026 figure is <strong>$66,000</strong>, so ask which limit applies now.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            The work can include insulation, air sealing, weather-stripping, and duct sealing. The state&apos;s 2025 plan also allows a heating system that&apos;s unsafe, broken, or missing to be replaced in some homes.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            There&apos;s a waiting list, and help isn&apos;t guaranteed. Older adults, people with disabilities, families with children, and homes with high energy use or costs move up the list. A home weatherized with federal money in the past 15 years usually can&apos;t get it again.
          </p>
          <div className="bg-green-50 border border-green-200 rounded-lg p-5">
            <p className="font-semibold text-green-800 mb-1">✓ Who can get the most help</p>
            <ul className="text-sm text-green-900 space-y-1">
              <li><strong>SWEPCO customers</strong> buying a heat pump through an approved contractor: up to $3,500</li>
              <li><strong>New Orleans homes with electric strip heat</strong> that switch to a mini-split: $500</li>
              <li><strong>Claiborne Electric members</strong> building a home or switching from gas: up to $500 per unit</li>
              <li><strong>Lower-income households</strong>: weatherization from the state, and insulation and sealing from Entergy Louisiana or SWEPCO if you meet their income limits</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 11. Climate */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Climate Context</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Louisiana&apos;s energy code puts the whole state in Climate Zone 2A, which is hot and humid. The new code planned for January 1, 2027, keeps every parish in 2A. A heat pump cools like a central air conditioner and reverses to heat in winter, so one system does both jobs.
          </p>
          <div className="overflow-x-auto mb-2">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">City (parish)</th>
                  <th className="text-left p-3 font-semibold">Winter design temperature</th>
                  <th className="text-left p-3 font-semibold">Summer design temperature</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">New Orleans (Orleans)</td>
                  <td className="p-3">30°F</td>
                  <td className="p-3">93°F</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Baton Rouge (East Baton Rouge)</td>
                  <td className="p-3">31°F</td>
                  <td className="p-3">94°F</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Shreveport (Caddo)</td>
                  <td className="p-3">25°F</td>
                  <td className="p-3">98°F</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mb-6">
            Source:{" "}
            <a href="https://www.energystar.gov/sites/default/files/Design%20Temperature%20Limit%20Reference%20Guide%20(2019%20Ed)%20-%20ENERGY%20STAR%20Single-Family%20New%20Homes_Rev11.pdf#page=51" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">
              ENERGY STAR design temperatures by county, 2019 edition
            </a>
            . These are the 99% winter and 1% summer temperatures used to size a system. The guide lists them by parish and can use a nearby weather station, so your own town may differ by a few degrees.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-blue-800 mb-1">Pick the right size for humidity</p>
            <p className="text-sm text-blue-900">A heat pump that&apos;s too big runs in short bursts and takes less moisture out of the air. A variable-speed model can run longer at low speed, which removes more. Ask your installer for a Manual J load calculation, and choose a size that matches it.</p>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
            About 62% of Louisiana homes use electricity as their main heating fuel and about 33% use natural gas, according to a 2020 federal survey. A heat pump moves heat instead of making it, so it&apos;s a more efficient way to use electricity than a furnace with electric strips. New split-system heat pumps have to be rated at least 14.3 SEER2 and 7.5 HSPF2 under federal rules.
          </p>
          <p className="text-gray-700 leading-relaxed">
            For homeowners considering whole-home electrification alongside a heat pump, see our guide to{" "}
            <Link href="/battery" className="text-brand-600 hover:underline">home batteries and whether they&apos;re worth it in 2026</Link>.
          </p>
        </div>
      </section>

      {/* 12. How to Apply */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How to Apply</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            The steps depend on your utility. Check the rules before you sign a contract, because some rebates only work with certain contractors.
          </p>

          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <p className="font-semibold text-gray-900">Identify your electric utility</p>
                <p className="text-sm text-gray-700">Look for Entergy Louisiana, Entergy New Orleans, SWEPCO, Cleco, or your co-op or city on your electric bill. That decides which rebate you can get.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <p className="font-semibold text-gray-900">Check the dates and the contractor list</p>
                <p className="text-sm text-gray-700">SWEPCO only pays if one of its approved contractors does the heat pump work, and Cleco&apos;s 2026 program worked the same way. Energy Smart&apos;s 2026 rebates end December 31, 2026. Cleco customers who are counting on a heat pump rebate should wait for its 2027 rules.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <p className="font-semibold text-gray-900">Get the model and the amount in writing</p>
                <p className="text-sm text-gray-700">Ask your contractor to put the exact model, its SEER2 and HSPF2 ratings, and the rebate in your quote. Ask for the AHRI certificate too. Energy Smart needs it.</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                4
              </div>
              <div>
                <p className="font-semibold text-gray-900">Send the paperwork on time</p>
                <p className="text-sm text-gray-700">SWEPCO&apos;s water heater form is due within 30 days of installation. Energy Smart gives you 45 days. Cleco gives you 60 days, but 2026 requests must also arrive by December 31, 2026.</p>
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
              <p className="font-semibold text-gray-900">2027 utility amounts</p>
              <p className="text-sm text-gray-600 mt-1">Cleco&apos;s 2026 heat pump work is over and Energy Smart&apos;s 2026 rebates end December 31, 2026. As of December 26, 2026, no Louisiana utility on this page had posted 2027 heat pump amounts.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">HEAR and HOMES opening</p>
              <p className="text-sm text-gray-600 mt-1">Watch the state&apos;s Home Energy Rebates page for an opening date, the income rules, and whether a utility rebate can be added on top. It&apos;s still on the agency&apos;s old site, denr.louisiana.gov. The agency&apos;s new site is dce.louisiana.gov.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">State rules for utility programs</p>
              <p className="text-sm text-gray-600 mt-1">The Louisiana Public Service Commission has new mandatory rules for the efficiency programs run by investor-owned electric utilities. Those programs began January 1, 2026, on four-year budgets. Electric co-ops can choose to take part.</p>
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
              <Link href="/heat-pumps/states/tx" className="text-brand-600 hover:underline">
                Texas Heat Pump Rebates &amp; Incentives (2026)
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/ms" className="text-brand-600 hover:underline">
                Mississippi Heat Pump Rebates
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/ar" className="text-brand-600 hover:underline">
                Arkansas Heat Pump Rebates
              </Link>
            </li>
            <li>
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
                Federal Heat Pump Tax Credits — What Expired and Why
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
          <SourceList sources={sources} />
        </div>
      </section>

      {/* 17. Disclaimer */}
      <section className="py-8">
        <div className="container-narrow">
          <div className="bg-gray-100 rounded-lg p-6">
            <p className="text-gray-500 text-xs leading-relaxed">
              <strong>Disclaimer:</strong> This page covers the main state, utility, and co-op heat pump rebates for Louisiana homeowners in 2026. It does not calculate savings, guarantee eligibility, or represent any incentive program. Louisiana&apos;s incentive landscape is primarily utility-driven, and program availability varies significantly by service territory. Entergy New Orleans (Energy Smart) operates under separate rules from Entergy Louisiana. We verify status regularly but programs can change without notice. Always confirm current amounts and eligibility with your electric utility and your contractor before making decisions.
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

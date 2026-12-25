import Link from "next/link";
import type { Metadata } from "next";
import { incentives, formatDate } from "@/data/incentives";
import StatusCard from "@/components/StatusCard";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "New York Heat Pump Rebates 2026: Up to $14,000, or $40,000 Geothermal | Home Energy Basics",
  description:
    "NYS Clean Heat now pays the most to weatherized homes: up to $14,000 for air-source heat pumps and $40,000 for geothermal. See amounts by utility.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/ny",
  },
  openGraph: {
    title: "New York Heat Pump Rebates 2026",
    description:
      "NYS Clean Heat pays up to $14,000 for air-source heat pumps and $40,000 for geothermal. Amounts by utility, plus help based on income.",
    url: "https://homeenergybasics.com/heat-pumps/states/ny",
    type: "article",
    publishedTime: "2026-03-21T23:25:20-05:00",
    modifiedTime: `${incentives.NY.lastUpdated}T00:00:00Z`,
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What heat pump rebates are available in New York in 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "NYS Clean Heat pays $2,500 to $14,000 for an air-source heat pump in a single-family home of 1,000 square feet or more. The amount depends on your utility, whether you remove the old fossil heating system, whether your home is weatherized, and whether you live in a disadvantaged community. Geothermal pays $15,000 to $40,000 in an existing home. PSEG Long Island pays $4,000 to $7,500 for an air-source system, and many village and city electric utilities have their own rebates. EmPower+ helps households under 80% of State or Area Median Income and can cover the whole cost for some. New York also has a 25% geothermal tax credit, up to $10,000. Federal 25C and 25D tax credits expired December 31, 2025.",
      },
    },
    {
      "@type": "Question",
      name: "Can I stack NYS Clean Heat rebates with HEAR in New York?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Not on the same project. New York\u2019s HEAR money runs through EmPower+, where it pays up to $1,600 for insulation, air sealing, and ventilation, and only on projects without a heat pump or heat pump water heater. EmPower+ also says one project can\u2019t get both EmPower+ and Clean Heat money. If your income is under 80% of State or Area Median Income, compare the two. Other customers of the six Clean Heat utilities can use Clean Heat, which pays up to 70% of the project cost, or 85% in a disadvantaged community or in Central Hudson territory.",
      },
    },
    {
      "@type": "Question",
      name: "What is the NYS Clean Heat Weatherized Tier?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It\u2019s a higher Clean Heat rebate for homes that are already well insulated, in effect since September 1, 2026. A home qualifies in one of three ways: it was built in 2011 or later, it already had insulation work done through an approved utility or NYSERDA program, or its heating load per square foot is low enough. For a single-family home of 1,000 square feet or more that removes its old fossil heating system, the weatherized amount is $5,000 more at the upstate utilities and $3,000 more at Con Edison. By March 1, 2028, weatherization will be required for every Clean Heat rebate, and that standard hasn\u2019t been published.",
      },
    },
    {
      "@type": "Question",
      name: "What is EmPower+ and how does it connect to HEAR?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "EmPower+ is NYSERDA\u2019s program for owners and renters in one- to four-family homes with income under 80% of the State or Area Median Income, whichever is higher. At or below 60%, it covers up to $12,000 upstate or $14,000 downstate. From 60% to 80%, it pays half the cost, up to $6,000 upstate or $7,000 downstate. The Sustainable Futures Program can add up to $10,000 for a heat pump, $5,000 for a heat pump water heater, $5,000 for an electrical panel, and $2,500 for wiring. Federal HEAR money in EmPower+ pays up to $1,600 for insulation, air sealing, and ventilation, and only on projects without a heat pump or heat pump water heater. Homes that heat with natural gas generally can\u2019t get a heat pump through EmPower+, and every home has to meet a minimum insulation level first.",
      },
    },
    {
      "@type": "Question",
      name: "Do all heat pumps qualify for New York incentives?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. An air-source heat pump must be a cold-climate model on the NEEP product list or meet the same criteria. Air-to-water units have their own state list. The system has to cover at least 100% of the home\u2019s design heating load, and anything over 120% needs a written justification. A NYS Clean Heat Participating Contractor has to do the work. Heat pump water heaters are the exception: any contractor licensed in New York can install one.",
      },
    },
    {
      "@type": "Question",
      name: "Who administers New York\u2019s heat pump programs?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Six electric utilities run NYS Clean Heat with NYSERDA: Con Edison, National Grid, NYSEG, RG&E, Central Hudson, and Orange & Rockland. PSEG Long Island runs its own program. Homes served by a village or city electric utility can\u2019t use Clean Heat, but many of those utilities have their own rebates. NYSERDA runs EmPower+ and the federal HEAR money. You claim the state geothermal credit on your New York income tax return with Form IT-267.",
      },
    },
  ],
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "New York Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-21T23:25:20-05:00",
  dateModified: `${incentives.NY.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/ny",
};

export default function NewYorkPage() {
  const nyIncentive = incentives.NY;
  const formattedDate = formatDate(nyIncentive.lastVerified);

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
            {" "}/ New York
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            New York Heat Pump Rebates &amp; Incentives (2026)
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            NYS Clean Heat pays up to <strong>$14,000</strong> for an air-source heat pump and up to <strong>$40,000</strong> for geothermal. Since September 1, 2026, the highest amounts go to homes that are already weatherized, and most other homes get less than they did before. Households under 80% of State or Area Median Income can get more help through EmPower+. This guide covers the six Clean Heat utilities, PSEG Long Island, village and co-op utilities, EmPower+, and the state geothermal tax credit.
          </p>
          <p className="text-sm text-gray-500">
            {nyIncentive.lastUpdated === nyIncentive.lastVerified ? (
              <>Updated and sources last checked {formattedDate}</>
            ) : (
              <>Updated {formatDate(nyIncentive.lastUpdated)} · Sources last checked {formattedDate}</>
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
          <StatusCard incentive={nyIncentive} />
        </div>
      </section>

      {/* 3. Short Version */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">The Short Version</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">&#10003; NYS Clean Heat: up to $14,000</p>
              <p className="text-sm text-green-900">Six utilities pay $7,000&ndash;$9,000 for a single-family home of 1,000 square feet or more that replaces and removes its fossil heating system, or $10,000&ndash;$14,000 if the home is weatherized. Keeping the old system pays less. Geothermal pays $15,000&ndash;$40,000 in an existing home.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">&#10003; EmPower+ for lower incomes</p>
              <p className="text-sm text-green-900">For households under 80% of State or Area Median Income, whichever is higher. At or below 60%, it covers up to $12,000 upstate or $14,000 downstate. From 60% to 80%, it pays half the cost, up to $6,000 or $7,000. The Sustainable Futures Program can add up to $10,000 for a heat pump.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">&#10003; Weatherized homes get more</p>
              <p className="text-sm text-green-900">A home qualifies if it was built in 2011 or later, already had approved insulation work, or has a low enough heating load. When you remove the old system, that usually adds $5,000 upstate or $3,000 at Con Edison. Ask about it before you sign a contract.</p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <p className="font-semibold text-red-800 mb-1">&#10007; Federal Tax Credits Expired</p>
              <p className="text-sm text-red-900">Section 25C (up to $2,000) and Section 25D (30% for geothermal) ended December 31, 2025. New York&apos;s own 25% geothermal tax credit, up to $10,000, is still open.</p>
            </div>
            <div className="md:col-span-2 bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">&#9888; Gas-heated homes: EmPower+ generally won&apos;t pay for a heat pump</p>
              <p className="text-sm text-amber-900">EmPower+ looks at your current heating fuel, and homes with natural gas heat generally don&apos;t qualify for a heat pump. About 6 in 10 New York homes heat with gas. Clean Heat has no such limit, so a gas-heated home can use it at any income.</p>
            </div>
            <div className="md:col-span-2 bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">&#9888; Weatherization will be required by March 1, 2028</p>
              <p className="text-sm text-amber-900">By then, every Clean Heat rebate will require a weatherized home, at a standard the state hasn&apos;t published. Until then, a home that isn&apos;t weatherized can still get the lower, standard amount.</p>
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
              <strong>Section 25C</strong> (up to $2,000/year for heat pumps) and <strong>Section 25D</strong> (30% for geothermal) both expired <strong>December 31, 2025</strong> under the One Big Beautiful Bill Act. No federal tax credit is available for 2026 installations. New York&apos;s Clean Heat rebates are still open: up to $14,000 for air-source and $40,000 for geothermal. For details, see our{" "}
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-red-700 underline hover:text-red-900">
                federal heat pump tax credit explainer
              </Link>.
            </p>
          </div>
          <p className="text-gray-700 leading-relaxed">
            If you completed an installation by December 31, 2025, you can still claim the credit on your 2025 return using IRS Form 5695. Unused Section 25D credits may carry forward to future tax years.
          </p>
        </div>
      </section>

      {/* 5. NYS Clean Heat / Primary */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">NYS Clean Heat: the main program</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            NYS Clean Heat is the main heat pump rebate for New York homeowners. Six electric utilities run it with NYSERDA: Con Edison, National Grid, NYSEG, RG&amp;E, Orange &amp; Rockland, and Central Hudson. It covers existing homes with one to four units. New homes can only get the geothermal and water heater rebates. These amounts come from the current program manual, which took effect September 1, 2026.
          </p>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-amber-800 mb-1">&#9888; You must use a participating contractor</p>
            <p className="text-sm text-amber-900">If a NYS Clean Heat Participating Contractor doesn&apos;t install the system, you get nothing. Heat pump water heaters are the exception. At Con Edison, the rebate comes off your invoice. Upstate, it&apos;s either a discount or a check after installation, so ask which. An air-source heat pump must be a cold-climate model, and any system has to cover your home&apos;s full heating load.</p>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">If you remove your old fossil heating system</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            This pays the most. The heat pump has to become the only heating system. DAC means a disadvantaged community, which you can look up by address on <a href="https://www.nyserda.ny.gov/ny/Disadvantaged-Communities" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">NYSERDA&apos;s map</a>.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Single-family home</th>
                  <th className="text-left p-3 font-semibold">Standard</th>
                  <th className="text-left p-3 font-semibold">Weatherized</th>
                  <th className="text-left p-3 font-semibold">Standard, DAC</th>
                  <th className="text-left p-3 font-semibold">Weatherized, DAC</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Con Edison</td>
                  <td className="p-3 font-semibold">$7,000</td>
                  <td className="p-3 font-semibold">$10,000</td>
                  <td className="p-3 font-semibold">$8,000</td>
                  <td className="p-3 font-semibold">$11,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">National Grid</td>
                  <td className="p-3 font-semibold">$7,000</td>
                  <td className="p-3 font-semibold">$12,000</td>
                  <td className="p-3 font-semibold">$9,000</td>
                  <td className="p-3 font-semibold">$14,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">NYSEG and RG&amp;E</td>
                  <td className="p-3 font-semibold">$7,000</td>
                  <td className="p-3 font-semibold">$12,000</td>
                  <td className="p-3 font-semibold">$8,000</td>
                  <td className="p-3 font-semibold">$13,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Orange &amp; Rockland</td>
                  <td className="p-3 font-semibold">$7,000</td>
                  <td className="p-3 font-semibold">$12,000</td>
                  <td className="p-3 font-semibold">$9,000</td>
                  <td className="p-3 font-semibold">$14,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Central Hudson</td>
                  <td className="p-3 font-semibold">$7,000</td>
                  <td className="p-3 font-semibold">$12,000</td>
                  <td className="p-3 text-gray-500">Same</td>
                  <td className="p-3 text-gray-500">Same</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">If you keep your old system as backup</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            The heat pump still has to cover your whole heating load, and you can&apos;t install a new gas, oil, or propane system with it. Con Edison requires controls that run the two systems together, and it has no weatherized rate here.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Single-family home</th>
                  <th className="text-left p-3 font-semibold">Standard</th>
                  <th className="text-left p-3 font-semibold">Weatherized</th>
                  <th className="text-left p-3 font-semibold">Standard, DAC</th>
                  <th className="text-left p-3 font-semibold">Weatherized, DAC</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Con Edison</td>
                  <td className="p-3 font-semibold">$2,500</td>
                  <td className="p-3 text-gray-500">&mdash;</td>
                  <td className="p-3 font-semibold">$4,500</td>
                  <td className="p-3 text-gray-500">&mdash;</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">National Grid</td>
                  <td className="p-3 font-semibold">$4,000</td>
                  <td className="p-3 font-semibold">$8,000</td>
                  <td className="p-3 font-semibold">$6,000</td>
                  <td className="p-3 font-semibold">$10,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">NYSEG and RG&amp;E</td>
                  <td className="p-3 font-semibold">$4,000</td>
                  <td className="p-3 font-semibold">$8,000</td>
                  <td className="p-3 font-semibold">$5,000</td>
                  <td className="p-3 font-semibold">$9,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Orange &amp; Rockland</td>
                  <td className="p-3 font-semibold">$4,000</td>
                  <td className="p-3 font-semibold">$8,000</td>
                  <td className="p-3 font-semibold">$6,000</td>
                  <td className="p-3 font-semibold">$10,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Central Hudson</td>
                  <td className="p-3 font-semibold">$4,000</td>
                  <td className="p-3 font-semibold">$8,000</td>
                  <td className="p-3 text-gray-500">Same</td>
                  <td className="p-3 text-gray-500">Same</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Geothermal in an existing home</h3>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Single-family home</th>
                  <th className="text-left p-3 font-semibold">Standard</th>
                  <th className="text-left p-3 font-semibold">Weatherized</th>
                  <th className="text-left p-3 font-semibold">Standard, DAC</th>
                  <th className="text-left p-3 font-semibold">Weatherized, DAC</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Con Edison (whole building)</td>
                  <td className="p-3 font-semibold">$25,000</td>
                  <td className="p-3 font-semibold">$30,000</td>
                  <td className="p-3 font-semibold">$35,000</td>
                  <td className="p-3 font-semibold">$40,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">National Grid</td>
                  <td className="p-3 font-semibold">$18,000</td>
                  <td className="p-3 font-semibold">$23,000</td>
                  <td className="p-3 font-semibold">$23,000</td>
                  <td className="p-3 font-semibold">$28,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">NYSEG and RG&amp;E</td>
                  <td className="p-3 font-semibold">$15,000</td>
                  <td className="p-3 font-semibold">$20,000</td>
                  <td className="p-3 font-semibold">$16,000</td>
                  <td className="p-3 font-semibold">$21,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Orange &amp; Rockland</td>
                  <td className="p-3 font-semibold">$18,000</td>
                  <td className="p-3 font-semibold">$23,000</td>
                  <td className="p-3 font-semibold">$20,000</td>
                  <td className="p-3 font-semibold">$25,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Central Hudson</td>
                  <td className="p-3 font-semibold">$15,000</td>
                  <td className="p-3 font-semibold">$20,000</td>
                  <td className="p-3 text-gray-500">Same</td>
                  <td className="p-3 text-gray-500">Same</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            At Con Edison, the old heating system has to come out. A new single-family home gets $8,000 to $20,000 for geothermal, depending on the utility. The state&apos;s 25% geothermal tax credit is separate.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Apartments, small homes, add-ons, and water heaters</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            For air-source systems, apartments get about half the amounts above. So do single-family homes under 1,000 square feet, except at Con Edison. If you already have a cold-climate heat pump that heats part of a single-family home, adding enough to heat all of it pays $3,000 to $4,000. A heat pump water heater gets <strong>$1,250</strong>, or <strong>$1,300</strong> at Con Edison.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Clean Heat pays up to <strong>70% of the project cost</strong>. The limit is <strong>85%</strong> in a disadvantaged community or anywhere in Central Hudson territory.
          </p>
        </div>
      </section>

      {/* 6. More Utilities */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Long Island, village, and co-op utilities</h2>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">PSEG Long Island</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            PSEG Long Island runs its own program. For a whole-house cold-climate heat pump in a single-family home, it pays <strong>$4,000</strong> at market rate, <strong>$5,000</strong> in a disadvantaged community or below 80% of Area Median Income, and <strong>$7,500</strong> below 60%. The system has to cover 100&ndash;120% of the home&apos;s heating load, and a participating contractor has to sell and install it. An old fossil system can stay only as backup. A heat pump water heater gets up to <strong>$1,200</strong>. If you use EmPower+, PSEG Long Island&apos;s Home Comfort rebates are subtracted from your EmPower+ limit.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Geothermal, per dwelling</th>
                  <th className="text-left p-3 font-semibold">Market rate</th>
                  <th className="text-left p-3 font-semibold">DAC or moderate income</th>
                  <th className="text-left p-3 font-semibold">Low income</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">First geothermal system</td>
                  <td className="p-3 font-semibold">$12,000</td>
                  <td className="p-3 font-semibold">$15,000</td>
                  <td className="p-3 font-semibold">$24,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Replacing an existing geothermal system</td>
                  <td className="p-3 font-semibold">$6,000</td>
                  <td className="p-3 font-semibold">$7,500</td>
                  <td className="p-3 font-semibold">$12,000</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Village and city electric utilities</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Homes served by a village or city electric utility can&apos;t use Clean Heat. 38 of those utilities belong to the Independent Energy Efficiency Program (IEEP), which has its own rebates for existing homes. Each utility chooses which ones to offer, so confirm with yours before you buy. We confirmed these amounts at Solvay, Endicott, and Springville, for equipment bought on or after October 1, 2026.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Equipment</th>
                  <th className="text-left p-3 font-semibold">IEEP rebate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Cold-climate central heat pump</td>
                  <td className="p-3 font-semibold">$3,200</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Cold-climate mini-split for the whole heating load</td>
                  <td className="p-3 font-semibold">$3,200</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Cold-climate mini-split for part of the heating load</td>
                  <td className="p-3 font-semibold">$1,600, up to two</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Hybrid system with gas or propane backup (95% AFUE or better)</td>
                  <td className="p-3 font-semibold">$4,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ground-source heat pump</td>
                  <td className="p-3 font-semibold">$6,000 per unit</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump water heater</td>
                  <td className="p-3 font-semibold">$1,250</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            Install the equipment and apply within six months of purchase. A certified contractor has to install the heat pump, and each customer can apply once a year. One application can cover more than one item, such as two mini-splits. Anything over $3,275 needs approval first, and you can&apos;t use other state program money for the same equipment. IEEP&apos;s number is (833) 239-0164.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Rural electric co-ops</h3>
          <p className="text-gray-700 leading-relaxed">
            Otsego Electric Cooperative pays up to <strong>$2,500</strong> for an air-source or ground-source heat pump, or half that if the old system stays as backup. Its yearly budget is limited, so call (607) 293-6622 before you buy. We couldn&apos;t confirm current amounts at New York&apos;s other electric co-ops, so call yours.
          </p>
        </div>
      </section>

      {/* 7. EmPower+ / HEAR */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">EmPower+ for households under 80% of median income</h2>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-amber-800 mb-1">&#9888; Check these two rules first</p>
            <p className="text-sm text-amber-900 mb-2"><strong>Heating fuel.</strong> Homes that heat with natural gas generally can&apos;t get a heat pump through EmPower+. Homes that heat with oil, propane, kerosene, wood, or electric resistance can. The old system also has to be more than five years old.</p>
            <p className="text-sm text-amber-900"><strong>Insulation.</strong> The program manual sets minimum levels before it approves a heat pump in a one- to four-family home: attic R-40 on average, outside walls R-11, rim joists and above-ground foundation walls R-14, and a tested air leakage rate of 10 air changes per hour or less (14 for homes under 1,000 square feet). If your home falls short, EmPower+ can pay for insulation first.</p>
          </div>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Share of State or Area Median Income, whichever is higher</th>
                  <th className="text-left p-3 font-semibold">60% or less</th>
                  <th className="text-left p-3 font-semibold">Over 60%, under 80%</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Share of the cost covered</td>
                  <td className="p-3 font-semibold">100%</td>
                  <td className="p-3 font-semibold">50%</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Limit upstate</td>
                  <td className="p-3 font-semibold">$12,000</td>
                  <td className="p-3 font-semibold">$6,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Limit downstate</td>
                  <td className="p-3 font-semibold">$14,000</td>
                  <td className="p-3 font-semibold">$7,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Extra for an air-source or ground-source heat pump</td>
                  <td className="p-3 font-semibold">$10,000</td>
                  <td className="p-3 font-semibold">$10,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Extra for a heat pump water heater</td>
                  <td className="p-3 font-semibold">$5,000</td>
                  <td className="p-3 font-semibold">$5,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Extra for an electrical panel</td>
                  <td className="p-3 font-semibold">$5,000</td>
                  <td className="p-3 font-semibold">$5,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Extra for wiring</td>
                  <td className="p-3 font-semibold">$2,500</td>
                  <td className="p-3 font-semibold">$2,500</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            Downstate means Dutchess and Ulster counties and every county south of them. The extra amounts come from the state&apos;s Sustainable Futures Program.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            <strong>New for oil and propane homes:</strong> on December 18, 2026, NYSERDA told contractors about an EmPower+ offer that aims to cover the full cost for most customers who switch from delivered fuel to heat pumps for heating and hot water. Weatherization comes first. Low-income households can apply now, and contractors can start submitting projects in early January 2027. NYSERDA plans to add moderate-income households in 2027.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            Federal HEAR money in EmPower+ pays up to <strong>$1,600</strong> for insulation, air sealing, and ventilation, and only on projects without a heat pump or heat pump water heater. NYSERDA&apos;s separate Appliance Upgrade Program has rebates for heat pump clothes dryers, but you can&apos;t use it and EmPower+ at the same time. New York hasn&apos;t launched its federal HOMES rebates.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
            <p className="font-semibold text-blue-800 mb-1">EmPower+ and Clean Heat: choose one</p>
            <p className="text-sm text-blue-900">EmPower+ says one project can&apos;t get money from both programs. If your income qualifies, compare them first. EmPower+ can cover the whole cost, but it leaves out most gas-heated homes.</p>
          </div>
        </div>
      </section>

      {/* 8. Weatherized Tier */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How a home qualifies for the weatherized amount</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Your home only has to meet one of these three tests. Your contractor sends in the proof.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Test</th>
                  <th className="text-left p-3 font-semibold">What counts</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Newer home</td>
                  <td className="p-3">Built in 2011 or later</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Past insulation work</td>
                  <td className="p-3">Air sealing plus one other insulation measure through Con Edison Weather Ready &amp; Sealed, NYSEG or RG&amp;E Home Insulation and Air Sealing, or O&amp;R Sealed Comfort Plan. Attic or roof insulation through National Grid Total Home Comfort. Package A, B, or C from NYSERDA Comfort Home.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Low heating load</td>
                  <td className="p-3">Upstate: below 30 BTU per hour per square foot for homes under 1,000 square feet, 25 for 1,000 to 1,999, and 20 for 2,000 or more. Con Edison: 27, 22, and 16.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed">
            If your home doesn&apos;t qualify yet, price the insulation first. Upstate, it can raise the rebate from $7,000 to $12,000 when you remove the old system. Ask which insulation package counts before you start. This tier is a bridge to March 1, 2028, when weatherization becomes a condition of every Clean Heat rebate.
          </p>
        </div>
      </section>

      {/* 9. Stacking */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What you could pay on a $20,000 project</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            These examples are for a single-family home of 1,000 square feet or more that replaces and removes its old fossil heating system.
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">Con Edison, outside a disadvantaged community</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Standard: $7,000</li>
                <li>Weatherized: $10,000</li>
                <li>Limit: 70% of the cost, or $14,000</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">You pay about $13,000, or $10,000 weatherized</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">National Grid, in a disadvantaged community</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Standard: $9,000</li>
                <li>Weatherized: $14,000</li>
                <li>Limit: 85% of the cost, or $17,000</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">You pay about $11,000, or $6,000 weatherized</p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-2">EmPower+, at or below 60% of median income</p>
              <ul className="text-sm text-green-900 space-y-1">
                <li>Up to $12,000 upstate or $14,000 downstate</li>
                <li>Up to $10,000 more for the heat pump, plus extra for electrical work</li>
                <li>Can&apos;t be combined with Clean Heat</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">You may pay nothing</p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-2">EmPower+, over 60% and under 80% of median income</p>
              <ul className="text-sm text-green-900 space-y-1">
                <li>Half the cost, up to $6,000 upstate or $7,000 downstate</li>
                <li>Up to $10,000 more for the heat pump, plus extra for electrical work</li>
                <li>Can&apos;t be combined with Clean Heat</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Ask your contractor for the exact split in writing</p>
            </div>
          </div>

          <div className="bg-gray-100 rounded-lg p-5">
            <p className="font-semibold text-gray-900 mb-1">What you&apos;ll actually pay</p>
            <p className="text-sm text-gray-700">Outside a disadvantaged community, a $20,000 project costs about <strong>$13,000</strong> after the standard rebate, or <strong>$8,000 to $10,000</strong> if your home is weatherized. In a disadvantaged community, it&apos;s about <strong>$11,000 to $12,000</strong>, or <strong>$6,000 to $9,000</strong> weatherized. Central Hudson pays the same either way. If you keep the old system, standard rebates drop to $4,000&ndash;$6,000 upstate and $2,500&ndash;$4,500 at Con Edison. On Long Island, the rebate is $4,000&ndash;$7,500.</p>
          </div>
        </div>
      </section>

      {/* 10. Weatherization / All-Electric Act */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Free weatherization and the all-electric law</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>Weatherization:</strong> EmPower+ includes a free home energy assessment. New York&apos;s Weatherization Assistance Program also does free energy work for income-eligible homeowners and some renters through local providers. For general questions, call (518) 474-5700.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>All-Electric Buildings Act:</strong> New York passed a law requiring all-electric equipment in most new buildings of seven stories or fewer. It was due to start at the end of 2025, but the state agreed in court to suspend it. A federal appeals court upheld the law in June 2026. The Department of State&apos;s latest notice, dated July 2, 2026, says the rule still isn&apos;t in effect. It covers new buildings only. If you&apos;re building a home, ask your building department for the current rule.
          </p>

          <div className="bg-green-50 border border-green-200 rounded-lg p-5">
            <p className="font-semibold text-green-800 mb-1">&#10003; Best Candidates for a Heat Pump in New York</p>
            <p className="text-sm text-green-900">Homes built in 2011 or later, or already insulated through an approved program, because they get the higher Clean Heat amounts. Households under 80% of median income that heat with oil, propane, or electric resistance, because EmPower+ can cover much or all of the cost. Homes in a disadvantaged community, where most Clean Heat utilities pay $1,000 to $2,000 more.</p>
          </div>
        </div>
      </section>

      {/* 11. Climate Context */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Climate Context</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            New York has three climate zones: 4A (New York City, Long Island, and Westchester), 5A, and 6A (the Adirondacks and other northern areas). Clean Heat only pays for cold-climate air-source heat pumps.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Location (county)</th>
                  <th className="text-left p-3 font-semibold">Heating design temperature (99%)</th>
                  <th className="text-left p-3 font-semibold">Climate zone</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">New York City (New York)</td>
                  <td className="p-3 font-semibold">9&#176;F</td>
                  <td className="p-3">4A</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Long Island (Suffolk)</td>
                  <td className="p-3 font-semibold">7&#176;F</td>
                  <td className="p-3">4A</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Rochester (Monroe)</td>
                  <td className="p-3 font-semibold">6&#176;F</td>
                  <td className="p-3">5A</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Buffalo (Erie)</td>
                  <td className="p-3 font-semibold">5&#176;F</td>
                  <td className="p-3">5A</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Syracuse (Onondaga)</td>
                  <td className="p-3 font-semibold">0&#176;F</td>
                  <td className="p-3">5A</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Albany (Albany)</td>
                  <td className="p-3 font-semibold">-3&#176;F</td>
                  <td className="p-3">5A</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Adirondacks (Essex)</td>
                  <td className="p-3 font-semibold">-12&#176;F</td>
                  <td className="p-3">6A</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed">
            About 6 in 10 New York homes heat with natural gas, 1 in 5 with oil or another petroleum fuel, and 1 in 6 with electricity, according to the U.S. Energy Information Administration. For more on energy storage, see our{" "}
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
                <p className="font-semibold text-gray-900">Find a participating contractor</p>
                <p className="text-sm text-gray-700">cleanheat.ny.gov lists them. Ask whether the rebate comes off your bill or arrives later as a check. On Long Island, use PSEG Long Island&apos;s list. If you have a village, city, or co-op utility, call it first.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
              <div>
                <p className="font-semibold text-gray-900">Check your income before you sign</p>
                <p className="text-sm text-gray-700">If your income may be under 80% of State or Area Median Income, look at EmPower+ first. Apply at nyserda.ny.gov or call 1-866-NYSERDA. One project can&apos;t use both EmPower+ and Clean Heat.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
              <div>
                <p className="font-semibold text-gray-900">Ask which rate your home qualifies for</p>
                <p className="text-sm text-gray-700">When you remove the old system, the weatherized rate usually pays $3,000 to $5,000 more. Have your contractor confirm in writing which rate applies and what proof it needs.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">4</div>
              <div>
                <p className="font-semibold text-gray-900">Look at a state loan for the rest</p>
                <p className="text-sm text-gray-700">NYSERDA&apos;s Green Jobs&ndash;Green New York loans go up to $25,000 and are only available through participating contractors.</p>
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
              <p className="font-semibold text-gray-900">New EmPower+ offer for oil and propane homes</p>
              <p className="text-sm text-gray-600 mt-1">Contractors can start submitting projects in early January 2027, and NYSERDA plans to explain the process on January 8. Ask an EmPower+ contractor what it covers for your home.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Federal rebate money</p>
              <p className="text-sm text-gray-600 mt-1">HEAR and HOMES money stays available until it&apos;s spent or until September 30, 2031. DOE&apos;s May 2026 rules (Program Notice 26-2) ended HEAR rebates for replacing gas, oil, or propane equipment. EmPower+ pays for heat pumps with other money, so its heat pump help continues.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Weatherization requirement in 2028</p>
              <p className="text-sm text-gray-600 mt-1">By March 1, 2028, weatherization becomes a condition of every Clean Heat rebate. The program says the current weatherized tier is a bridge to that rule, and the final standard will be announced later.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">State geothermal tax credit</p>
              <p className="text-sm text-gray-600 mt-1">New York&apos;s credit is 25% of the cost, up to $10,000 for systems placed in service on or after July 1, 2025. Claim it with Form IT-267 for your New York residence. Unused credit carries forward for up to five years. It&apos;s refundable if your federal adjusted gross income is $90,000 or less, or $180,000 or less if you&apos;re married and filing jointly.</p>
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
              <Link href="/heat-pumps/states/nj" className="text-brand-600 hover:underline">
                New Jersey Heat Pump Rebates &amp; Incentives
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/ct" className="text-brand-600 hover:underline">
                Connecticut Heat Pump Rebates &amp; Incentives
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/pa" className="text-brand-600 hover:underline">
                Pennsylvania Heat Pump Rebates &amp; Incentives
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/vt" className="text-brand-600 hover:underline">
                Vermont Heat Pump Rebates &amp; Incentives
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
            {nyIncentive.sources.map((source: { label: string; url: string }, index: number) => (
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
              utility, and IRA heat pump incentives available to New York
              homeowners in 2026. It does not calculate savings, guarantee
              eligibility, or represent any incentive program. NYS Clean Heat
              rebate amounts vary by utility territory, DAC status, project
              category, and Weatherized Tier qualification. EmPower+ eligibility
              requires a verified income under 80% of State or Area
              Median Income. We verify status
              regularly but programs can change without notice. Always confirm
              current amounts and eligibility with your utility, NYSERDA, and
              your contractor before making decisions.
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

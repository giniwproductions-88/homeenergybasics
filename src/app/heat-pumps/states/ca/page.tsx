import Link from "next/link";
import type { Metadata } from "next";
import { incentives, formatDate } from "@/data/incentives";
import StatusCard from "@/components/StatusCard";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "California Heat Pump Rebates 2026: $3,000–$4,000 SMUD + LADWP $2,500/Ton | Home Energy Basics",
  description:
    "State rebates are closed, but local utilities still pay: up to $3,000 from SMUD, $2,500 per ton from LADWP, and $10,000 in Santa Clara. See rebates by area.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/ca",
  },
  openGraph: {
    title: "California Heat Pump Rebates 2026",
    description:
      "California\u2019s state heat pump rebates are closed, but SMUD, LADWP, and many city and local power agencies still pay. See rebates by area.",
    url: "https://homeenergybasics.com/heat-pumps/states/ca",
    type: "article",
    publishedTime: "2026-01-20T22:24:13-06:00",
    modifiedTime: `${incentives.CA.lastUpdated}T00:00:00Z`,
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "California Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-01-20T22:24:13-06:00",
  dateModified: `${incentives.CA.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/ca",
};

export default function CaliforniaPage() {
  const caIncentive = incentives.CA;
  const formattedDate = formatDate(caIncentive.lastVerified);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What heat pump rebates are available in California in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on who supplies your electricity. The state rebate programs, TECH Clean California and HEEHRA, are closed for single-family homes, but many local programs still pay. SMUD pays up to $3,000 for a heat pump and up to $4,000 for a heat pump water heater. LADWP pays up to $2,500 per ton. Silicon Valley Power in Santa Clara pays up to $10,000. Palo Alto, San Jos\u00e9, Alameda, Burbank, Riverside, and several local power agencies have their own rebates. Low-income homes in selected communities can get a heat pump installed free through the state. In much of Southern California, the GO ZERO program pays $500\u2013$1,000, or up to $2,000 in overburdened communities. Federal tax credits ended December 31, 2025.",
        },
      },
      {
        "@type": "Question",
        name: "Can I stack utility rebates with future state programs in California?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Often, yes, when more than one program is open to you. For example, South Coast AQMD says its GO ZERO rebate can be combined with other incentives. Some local programs cap the total at your project cost, so ask before you buy. HEEHRA Phase II and the part of HOMES that\u2019s open to every income level haven\u2019t started, so don\u2019t count on them.",
        },
      },
      {
        "@type": "Question",
        name: "Why are California heat pump rebates so limited right now?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "California\u2019s statewide programs were massively oversubscribed. TECH Clean California single-family incentives closed to new reservations on November 14, 2025. HEEHRA single-family rebates were fully reserved statewide by February 24, 2026, and the state says all of Phase I was fully reserved as of August 31, 2026. Federal tax credits expired December 31, 2025 under the One Big Beautiful Bill Act. HEEHRA Phase II ($152 million) is funded but has not launched. The first part of HOMES opened in November 2026, but only through free installs for low-income homes in selected communities.",
        },
      },
      {
        "@type": "Question",
        name: "Which California utilities offer the best heat pump rebates?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "For a heat pump that replaces gas heat, Silicon Valley Power in Santa Clara pays $3,000 per ton, up to $10,000. LADWP pays $1,500\u2013$2,500 per ton for ductless systems and $1,000\u2013$1,250 per ton for ducted ones. SMUD pays $3,000 for a variable-stage system or $2,000 for a two-stage one. PG&E and SDG&E don\u2019t list a heat pump rebate of their own, but some of their customers get power from a local agency that does. Enter your ZIP code at incentives.switchison.org to check.",
        },
      },
      {
        "@type": "Question",
        name: "What refrigerant requirements apply to California heat pump rebates in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "New heat pumps no longer use R-410A. For home systems made or imported since January 1, 2025, the EPA limits the refrigerant\u2019s Global Warming Potential (GWP) to 700, and R-410A is over 2,000, so new models use R-32 or R-454B. In May 2026, the EPA dropped its January 1, 2026 installation deadline, so R-410A systems made or imported before 2025 can still be installed. California\u2019s HEEHRA program required the newer refrigerants, but it\u2019s closed. Each local program sets its own rules, so ask before you buy an R-410A system.",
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
            {" "}/ California
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            California Heat Pump Rebates &amp; Incentives (2026)
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            California&apos;s statewide heat pump rebates are closed for single-family homes, so what you can get depends on where you live. SMUD pays up to <strong>$3,000</strong> for a heat pump, LADWP pays up to <strong>$2,500 per ton</strong>, and Santa Clara pays up to <strong>$10,000</strong>. Many other cities and local power agencies pay $1,000 or more. Federal tax credits ended December 31, 2025. Low-income homes in selected communities can get a heat pump installed free through the state. HEEHRA Phase II ($152 million), the next round of federally funded rebates, hasn&apos;t opened. This guide covers the state programs and the local rebates we could confirm.
          </p>
          <p className="text-sm text-gray-500">
            {caIncentive.lastUpdated === caIncentive.lastVerified ? (
              <>Updated and sources last checked {formattedDate}</>
            ) : (
              <>Updated {formatDate(caIncentive.lastUpdated)} · Sources last checked {formattedDate}</>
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
          <StatusCard incentive={caIncentive} />
        </div>
      </section>

      {/* 3. Short Version */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            The Short Version
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ SMUD (Sacramento) &#8212; Boosted February 2026</p>
              <p className="text-sm text-green-900">Up to $3,000 for gas-to-electric heat pump HVAC, $4,000 for gas-to-electric heat pump water heaters, $1,000 for electric-to-electric upgrades. Must use SMUD Contractor Network.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ LADWP (Los Angeles) &#8212; Active</p>
              <p className="text-sm text-green-900">Up to $2,500/ton for high-efficiency ductless heat pumps ($1,000&#8211;$1,250/ton central ducted) and up to $2,500 for heat pump water heaters. No income qualification required.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Other local programs &#8212; up to $10,000</p>
              <p className="text-sm text-green-900">Santa Clara, Palo Alto, San Jos&#233;, Alameda, Burbank, Riverside, San Francisco, and several local power agencies pay their own rebates. Most only pay when you replace gas heat, and some need your application before the work starts. See the table below.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Free heat pumps &#8212; low-income homes in selected communities</p>
              <p className="text-sm text-green-900">The state&apos;s Equitable Building Decarbonization program installs a heat pump, a heat pump water heater, or both at no cost. Your income has to be at or below 80% of the area median, and your home has to use gas, propane, or another fossil fuel for heat or hot water. See the communities below.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ GoGreen Financing &#8212; Statewide</p>
              <p className="text-sm text-green-900">Low-interest loans for heat pumps and electrification, available statewide regardless of your utility. This is financing, not a rebate &#8212; but it&apos;s the one option open to every California homeowner while statewide rebates are exhausted.</p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <p className="font-semibold text-red-800 mb-1">✗ Federal Tax Credits &#8212; Expired</p>
              <p className="text-sm text-red-900">Section 25C (up to $2,000) and Section 25D (30% for geothermal) both expired December 31, 2025. No federal tax credit is available for heat pumps installed in 2026.</p>
            </div>
            <div className="md:col-span-2 bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">⚠ TECH &amp; HEEHRA Phase I &#8212; Closed</p>
              <p className="text-sm text-amber-900">TECH Clean California&apos;s single-family incentives closed in November 2025. The state says HEEHRA Phase I was fully reserved as of August 31, 2026, and no more reservations will be issued. HEEHRA Phase II ($152M) hasn&apos;t opened and has no start date. Its rebates won&apos;t be retroactive.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Federal Expired */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Federal Tax Credits Are Gone
          </h2>
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <p className="text-red-900 leading-relaxed">
              <strong>Section 25C</strong> (up to $2,000 for air-source heat pumps) and <strong>Section 25D</strong> (30% for geothermal heat pumps, solar, and battery storage) both expired December 31, 2025 under the One Big Beautiful Bill Act. No federal tax credit is available for heat pump systems installed in 2026. If your system was installed by December 31, 2025, you can still claim the credit on your 2025 federal tax return (IRS Form 5695). Read more about <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">what the federal heat pump tax credit expiration means</Link>.
            </p>
          </div>
          <p className="text-gray-700 leading-relaxed">
            The loss of federal credits is especially significant in California, where the statewide rebates are also gone. Most California homeowners are now left with local rebates from a utility, a power agency, or an air district &#8212; a sharp change from 2024 when federal credits, TECH, HEEHRA, and utility programs could all stack.
          </p>
        </div>
      </section>

      {/* 5. HEEHRA / Primary (California's IRA HEAR equivalent) */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            HEEHRA Phase I &#8212; Fully Reserved
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            The Home Electrification and Appliance Rebates (HEEHRA) program &#8212; California&apos;s version of the IRA-funded HEAR program &#8212; was administered through TECH Clean California. It provided up to <strong>$8,000</strong> per heat pump for households below 80% of Area Median Income (AMI) and up to <strong>$4,000</strong> for households at 80&#8211;150% AMI.
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-amber-800 mb-1">⚠ Current Status: Closed</p>
            <p className="text-sm text-amber-900">The California Energy Commission says HEEHRA Phase I was fully reserved as of August 31, 2026, and no more reservations will be issued. Single-family money had already run out by February 24, 2026. The Commission also warns that scammers are using the program&apos;s name. Don&apos;t give financial information to anyone who offers to file this rebate for you.</p>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            TECH Clean California single-family heat pump HVAC and heat pump water heater incentives closed to new sales and reservations on November 14, 2025, after the budget was nearly fully reserved statewide. Commercial incentives were exhausted earlier in 2025.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            HEEHRA Phase II &#8212; $152 Million (Not Yet Launched)
          </h3>
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-blue-800 mb-1">Phase II Design in Progress</p>
            <p className="text-sm text-blue-900">HEEHRA Phase II will expand on Phase I with additional funding for income-eligible households. It is expected to cover heat pump HVAC, heat pump water heaters, cooktops, dryers, and other electric appliances. Administered by the California Energy Commission (CEC) through TECH Clean California. No launch date has been announced. Rebates will not be retroactive &#8212; do not begin a project expecting Phase II reimbursement.</p>
          </div>
        </div>
      </section>

      {/* 6. HOMES / Secondary */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            HOMES Program &#8212; Open Only Through Free Installs
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            HOMES is the second federally funded rebate program, worth about $291 million in California. The U.S. Department of Energy approved the first part of it in November 2026. For now, that money only reaches homes through the state&apos;s Equitable Building Decarbonization Direct Install Program, which does the work for free instead of paying a rebate.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            That program gets about 60% of the rebate money. The other 40% is for Pay for Performance, which will be open to every income level. It hasn&apos;t been approved to start. In November 2026, the state was still choosing a company to run it.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Free heat pumps for low-income homes
          </h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Every home the program serves gets a heat pump for heating and cooling, a heat pump water heater, or both. It can also include insulation, wiring, and other electric appliances. The state says all of the work is free to the homeowner. To qualify:
          </p>
          <ul className="list-disc pl-6 text-gray-700 space-y-1 mb-6">
            <li>Your household income has to be at or below 80% of the area median.</li>
            <li>Your home has to have been built before 2020.</li>
            <li>Gas, propane, or another fossil fuel has to be your main source of heat or hot water.</li>
            <li>Your home has to be in one of the program&apos;s communities, and it focuses on certain neighborhoods in each one. Central California makes an exception for mobile and manufactured homes.</li>
          </ul>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Region and where to apply</th>
                  <th className="text-left p-3 font-semibold">First communities</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">
                    Northern California{" "}
                    <span className="block text-gray-500">
                      <a href="https://aea.us.org/ebd-northern/" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">aea.us.org/ebd-northern</a>
                    </span>
                  </td>
                  <td className="p-3">Contra Costa refinery corridor, East and West Oakland, East Palo Alto, Humboldt County, Morgan Hill and Gilroy, North and South Sacramento, Richmond, and east San Francisco</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">
                    Central California{" "}
                    <span className="block text-gray-500">
                      <a href="https://ebd.energycenter.org/" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">ebd.energycenter.org</a>
                    </span>
                  </td>
                  <td className="p-3">Bakersfield, Fresno, Los Banos, and Modesto. Mobile and manufactured homes can qualify anywhere in the region</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">
                    Southern California{" "}
                    <span className="block text-gray-500">
                      <a href="https://socalebd.org/" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">socalebd.org</a> or <span className="whitespace-nowrap">1-424-285-6602</span>
                    </span>
                  </td>
                  <td className="p-3">36 areas, including Carson, Chula Vista, Compton, El Centro, Fullerton, Lancaster, Moreno Valley, Oceanside, Pomona, San Bernardino, Santa Ana, and Victorville</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            Single-family homes, manufactured homes, and apartment buildings can qualify, and so can rentals, though your landlord may have to start the application. The state expected to start taking applications from more communities in late 2026.
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
            <p className="font-semibold text-amber-800 mb-1">⚠ Wait for Approval Before You Start</p>
            <p className="text-sm text-amber-900">HOMES and HEEHRA Phase II won&apos;t pay for a heat pump you&apos;ve already installed. If you&apos;re counting on either one, wait until you&apos;re approved before you begin your project.</p>
          </div>
        </div>
      </section>

      {/* 7. Utility Programs */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Utility Rebates &#8212; The Primary Path in 2026
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            With the statewide rebates gone, your utility service area is the most important factor in determining what&apos;s available. California has over 60 electric utilities, each running their own programs. Availability and amounts vary significantly.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            SMUD (Sacramento) &#8212; Heat Pump Rebates Boosted February 2026
          </h3>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Upgrade Type</th>
                  <th className="text-left p-3 font-semibold">Rebate Amount</th>
                  <th className="text-left p-3 font-semibold">Requirements</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Gas-to-electric heat pump water heater</td>
                  <td className="p-3 font-semibold">Up to $4,000</td>
                  <td className="p-3">NEEA Tier III/IV, UEF &#8805; 2.87</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Gas-to-electric heat pump HVAC</td>
                  <td className="p-3 font-semibold">$3,000 variable-stage, $2,000 two-stage</td>
                  <td className="p-3">Two-stage systems need at least 15.2 SEER2</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Electric-to-electric HVAC or HPWH upgrade</td>
                  <td className="p-3 font-semibold">$1,000</td>
                  <td className="p-3">Same efficiency requirements</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Go Electric rebates</td>
                  <td className="p-3 font-semibold">Up to $5,500</td>
                  <td className="p-3">Gas-to-electric conversion required; up to $2,000 of it for a subpanel and circuits</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            Must use a participating contractor in the SMUD Contractor Network. Rebates are subject to funding availability on a first-come, first-served basis. A SMUD customer doing a full gas-to-electric HVAC + HPWH conversion can reach <strong>~$9,000</strong> in combined SMUD rebates, counting $2,000 for a subpanel and circuits. For the full breakdown &#8212; water heater size tiers, Go Electric circuit rules, induction rebates and SMUD&apos;s published installation costs &#8212; see our{" "}
            <Link href="/heat-pumps/utilities/smud" className="text-brand-600 hover:underline">
              SMUD heat pump rebates guide
            </Link>
            .
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            LADWP (Los Angeles) &#8212; Boosted November 2025
          </h3>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Upgrade Type</th>
                  <th className="text-left p-3 font-semibold">Rebate Amount</th>
                  <th className="text-left p-3 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Heat pump HVAC &#8212; ductless mini/multi-split</td>
                  <td className="p-3 font-semibold">$1,500&#8211;$2,500/ton</td>
                  <td className="p-3">Top rate requires &gt;20.5 SEER2; 3-ton top-tier ductless = up to $7,500</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump HVAC &#8212; central ducted</td>
                  <td className="p-3 font-semibold">$1,000&#8211;$1,250/ton</td>
                  <td className="p-3">Tiered by SEER2/HSPF2; 3-ton ducted = $3,000&#8211;$3,750</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump water heater</td>
                  <td className="p-3 font-semibold">$1,500&#8211;$2,500/unit</td>
                  <td className="p-3">Tiered by gallon capacity and UEF</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            Universal &#8212; no income qualification. Building permit required. Applications must be postmarked within 12 months of the purchase date. New construction and ADUs are not eligible. LADWP&apos;s online application was unavailable when we checked on December 25, 2026, so plan to mail the form. You can also apply for South Coast AQMD&apos;s GO ZERO rebate, listed below.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Other local programs
          </h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            Many cities and local power agencies pay their own rebates, including in areas where PG&amp;E, SCE, or SDG&amp;E delivers the power. PG&amp;E and SDG&amp;E don&apos;t list a heat pump rebate of their own. If your bill shows another company as your electricity supplier, look for that name here. You can also check your ZIP code with the <a href="https://incentives.switchison.org/" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">Switch Is On incentive finder</a>.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Program</th>
                  <th className="text-left p-3 font-semibold">Heat pump rebate</th>
                  <th className="text-left p-3 font-semibold">Heat pump water heater</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">
                    Silicon Valley Power{" "}
                    <span className="block text-gray-500">Santa Clara</span>
                  </td>
                  <td className="p-3 font-semibold">$3,000 per ton, up to $10,000, replacing a gas furnace. $1,000 replacing electric resistance heat</td>
                  <td className="p-3 text-gray-500">&#8212;</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">
                    City of Palo Alto Utilities{" "}
                    <span className="block text-gray-500">Palo Alto</span>
                  </td>
                  <td className="p-3 font-semibold">$2,500 replacing gas or other fossil fuel heat ($5,000 if income-eligible)</td>
                  <td className="p-3 font-semibold">$3,500 replacing gas, $500 replacing electric</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">
                    Silicon Valley Clean Energy{" "}
                    <span className="block text-gray-500">Most of Santa Clara County outside San Jos&#233;, Santa Clara, and Palo Alto</span>
                  </td>
                  <td className="p-3 font-semibold">$2,000 replacing a gas furnace, $500 replacing electric resistance ($1,000 more if income-qualified)</td>
                  <td className="p-3 font-semibold">$2,500 replacing gas, $1,000 replacing electric</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">
                    San Jos&#233; Clean Energy{" "}
                    <span className="block text-gray-500">San Jos&#233;</span>
                  </td>
                  <td className="p-3 font-semibold">$1,000 replacing gas ($2,500 for income-based applicants)</td>
                  <td className="p-3 font-semibold">$2,500 ($3,500 for income-based applicants)</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">
                    Alameda Municipal Power{" "}
                    <span className="block text-gray-500">City of Alameda</span>
                  </td>
                  <td className="p-3 font-semibold">Up to $2,000 replacing a gas furnace</td>
                  <td className="p-3 font-semibold">Up to $2,000 replacing gas</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">
                    MCE{" "}
                    <span className="block text-gray-500">Marin and Napa counties and parts of Contra Costa and Solano</span>
                  </td>
                  <td className="p-3 font-semibold">Up to $400 per 500 square feet</td>
                  <td className="p-3 font-semibold">$3,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">
                    CleanPowerSF{" "}
                    <span className="block text-gray-500">San Francisco</span>
                  </td>
                  <td className="p-3 font-semibold">$1,200 in bill credits over two years ($600 more with CARE or FERA)</td>
                  <td className="p-3 font-semibold">Same</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">
                    Sonoma Clean Power{" "}
                    <span className="block text-gray-500">Sonoma and Mendocino counties</span>
                  </td>
                  <td className="p-3 font-semibold">$1,000. With CARE or FERA, half the remaining cost, up to $10,000</td>
                  <td className="p-3 text-gray-500">&#8212;</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">
                    Burbank Water and Power{" "}
                    <span className="block text-gray-500">Burbank</span>
                  </td>
                  <td className="p-3 font-semibold">$1,000 per ton, up to $2,500, replacing gas ($5,000 limit for low-income homes)</td>
                  <td className="p-3 font-semibold">$1,500 replacing gas</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">
                    Riverside Public Utilities{" "}
                    <span className="block text-gray-500">Riverside</span>
                  </td>
                  <td className="p-3 font-semibold">$750 per ton</td>
                  <td className="p-3 text-gray-500">&#8212;</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">
                    South Coast AQMD GO ZERO{" "}
                    <span className="block text-gray-500">Much of Los Angeles, Orange, Riverside, and San Bernardino counties</span>
                  </td>
                  <td className="p-3 font-semibold">$500&#8211;$1,000 replacing gas or propane ($1,000&#8211;$2,000 in overburdened communities)</td>
                  <td className="p-3 font-semibold">Same</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-amber-800 mb-1">⚠ Some programs won&apos;t pay if you install first</p>
            <p className="text-sm text-amber-900">Palo Alto, Silicon Valley Clean Energy, and San Jos&#233; Clean Energy need to approve your application before the work starts. MCE pays only through a participating contractor and won&apos;t pay for finished work.</p>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            GO ZERO&apos;s current amounts apply to equipment installed on or after September 4, 2026. On December 25, 2026, its website showed more than 97% of the single-family money still available. WestLight Energy, formerly Peninsula Clean Energy, also has a rebate in San Mateo County, so check its site for the current amount.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            SCE customers in disadvantaged or low-income communities can use <strong>Home Performance Plus</strong>. It pays $667 per ton for a ducted heat pump that replaces a gas furnace and an old air conditioner, or $600 to $1,144.80 per ton for a ductless system that replaces a gas wall furnace. The 2026 program closes at the end of the year and is due to relaunch in 2027 with updated offerings.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            California Energy Smart Homes Program
          </h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            For homeowners going fully electric (capping their gas meter), Energy Smart Homes offered at least <strong>$4,250</strong> in incentives, with bonuses for variable-capacity heat pumps, thermal energy storage, and load management that could push totals above <strong>$12,000</strong>. However, as of <strong>April 20, 2026</strong>, the program&apos;s 2026 funding is fully subscribed &#8212; no new applications are being funded this year. The program is slated to continue through 2027, but future funding availability has not been confirmed. When funded, it applies to existing home alterations, not just new construction.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            GoGreen Financing
          </h3>
          <p className="text-gray-700 leading-relaxed">
            California&apos;s GoGreen Financing program was expanded with $30 million in new state funding. It provides low-interest loans for energy efficiency and electrification upgrades, including heat pumps. This is a financing option, not a rebate &#8212; but it can help bridge the gap when upfront incentives are limited.
          </p>
        </div>
      </section>

      {/* 9. Stacking */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            How Programs Stack in California
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            California&apos;s stacking picture is unusual in 2026 because most statewide rebates are gone. Stacking right now depends almost entirely on where you live. When HEEHRA Phase II and the rest of HOMES launch, stacking will improve significantly &#8212; both are expected to be stackable with utility incentives.
          </p>
          <div className="space-y-4 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">SMUD Customer &#8212; Gas-to-Electric Full Conversion</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>SMUD heat pump HVAC rebate: $3,000</li>
                <li>SMUD heat pump water heater rebate: $4,000</li>
                <li>SMUD Go Electric rebates (subpanel and circuits): $2,000</li>
                <li>Federal tax credits: $0 (expired)</li>
                <li>TECH/HEEHRA: $0 (exhausted)</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: ~$9,000, counting $2,000 for a subpanel and circuits</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">LADWP Customer &#8212; 3-Ton Heat Pump HVAC + HPWH</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>LADWP heat pump HVAC (top-tier ductless, 3 tons &#215; $2,500): $7,500</li>
                <li>LADWP heat pump HVAC (typical central ducted, 3 tons &#215; $1,000&#8211;$1,250): $3,000&#8211;$3,750</li>
                <li>LADWP heat pump water heater (tiered): $1,500&#8211;$2,500</li>
                <li>Federal tax credits: $0 (expired)</li>
                <li>TECH/HEEHRA: $0 (exhausted)</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: ~$4,500 (central ducted) to ~$10,000 (top-tier ductless)</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">PG&amp;E / SCE / SDG&amp;E Area &#8212; No Income Qualification</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Rebate from PG&amp;E, SCE, or SDG&amp;E itself: usually $0</li>
                <li>City or local power agency rebate: $0 to $10,000, depending on your address</li>
                <li>Federal tax credits: $0 (expired)</li>
                <li>TECH/HEEHRA: $0 (closed)</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Check the table above for your area. With no local program, it&apos;s $0 for now</p>
            </div>
          </div>
          <div className="bg-gray-100 rounded-lg p-5 mb-6">
            <p className="font-semibold text-gray-900 mb-1">What You&apos;ll Actually Pay</p>
            <p className="text-sm text-gray-700">A typical whole-home heat pump HVAC installation in California costs <strong>$8,000&#8211;$16,000</strong> before incentives, though SMUD&apos;s median for replacing gas heat is <strong>$19,193</strong>. SMUD customers replacing gas heat pay roughly <strong>$16,200</strong> after the $3,000 rebate, based on SMUD&apos;s median installed cost. LADWP customers may pay roughly <strong>$3,500&#8211;$11,500</strong> with a typical central ducted system, or as little as <strong>$0&#8211;$6,000</strong> with a top-tier ductless system. PG&amp;E, SCE, and SDG&amp;E customers with no local program may pay the full <strong>$8,000&#8211;$16,000</strong>.</p>
          </div>
          <p className="text-sm text-gray-500">
            No state tax credit for heat pumps is available in California. GoGreen Financing provides low-interest loans but is not a rebate.
          </p>
        </div>
      </section>

      {/* 10. Weatherization */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Weatherization &amp; Income-Eligible Programs
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            California operates several weatherization and low-income energy programs that may cover heat pump installations at no cost for qualifying households. The free installs described in the HOMES section above are the main one for heat pumps.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>PG&amp;E Energy Savings Assistance Program</strong> provides no-cost heat pump water heater and furnace upgrades for income-eligible homeowners in PG&amp;E territory. Participants must live in a home at least five years old and meet income guidelines. Check the current income limits with PG&amp;E before planning around it.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>Community Action Agencies</strong> administer California&apos;s Weatherization Assistance Program (WAP) with federal DOE and LIHEAP funding. Eligible households can receive free weatherization services and in some cases heating system replacements.
          </p>
          <p className="text-gray-700 leading-relaxed">
            The TECH Clean California Low-Income Leveraging Pilot helped 520 households access electrification by partnering with existing efficiency programs.
          </p>
        </div>
      </section>

      {/* 11. Climate */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Climate Context: Why Heat Pumps Work Well in California
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            California&apos;s mild climate makes it one of the best states for air-source heat pumps. Most of the state falls within IECC Climate Zone 3, meaning standard (non-cold-climate) heat pumps can handle the heating season efficiently. The primary use case in California is cooling, where heat pumps are equally or more efficient than traditional central air conditioning.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">City</th>
                  <th className="text-left p-3 font-semibold">ASHRAE 99% Design Temp</th>
                  <th className="text-left p-3 font-semibold">Cold-Climate HP Needed?</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Los Angeles</td>
                  <td className="p-3">43&#176;F</td>
                  <td className="p-3 text-gray-500">No</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">San Francisco</td>
                  <td className="p-3">40&#176;F</td>
                  <td className="p-3 text-gray-500">No</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Sacramento</td>
                  <td className="p-3">32&#176;F</td>
                  <td className="p-3 text-gray-500">No (standard ASHP sufficient)</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">San Diego</td>
                  <td className="p-3">44&#176;F</td>
                  <td className="p-3 text-gray-500">No</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            In California&apos;s inland valleys (Sacramento, Central Valley), summer cooling loads are the bigger concern. Heat pumps replace both a furnace and an air conditioner in one system, simplifying the equipment and reducing maintenance costs. The primary fuel being displaced is natural gas &#8212; most California homes heat with gas furnaces.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Homeowners considering a heat pump alongside rooftop solar or battery storage should read our <Link href="/battery" className="text-brand-600 hover:underline">home battery guide</Link> &#8212; battery economics changed significantly in 2026 with the expiration of the federal Section 25D credit.
          </p>
        </div>
      </section>

      {/* 12. How to Apply */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            How to Find and Claim California Heat Pump Rebates
          </h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <p className="font-semibold text-gray-900">Identify your electric utility</p>
                <p className="text-sm text-gray-700">Check your electricity bill for your utility provider. California has investor-owned utilities (PG&amp;E, SCE, SDG&amp;E), municipal utilities (SMUD, LADWP), and community choice aggregators. Your utility and your address decide which rebates you can get. GO ZERO, for example, comes from the South Coast air district, not a utility.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <p className="font-semibold text-gray-900">Check the Switch Is On incentive finder</p>
                <p className="text-sm text-gray-700">Visit <a href="https://incentives.switchison.org/" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">incentives.switchison.org</a> and enter your ZIP code. This CPUC-partnered tool shows all available rebates for your location.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <p className="font-semibold text-gray-900">Choose a qualified contractor</p>
                <p className="text-sm text-gray-700">For utility-specific programs (like SMUD), you need a contractor in their network. SMUD publishes average installation costs by system type on their rebate page. Request multiple bids.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                4
              </div>
              <div>
                <p className="font-semibold text-gray-900">Verify equipment eligibility and refrigerant</p>
                <p className="text-sm text-gray-700">Most new heat pumps use R-32 or R-454B. Older R-410A systems can still be installed, but ask your rebate program whether it pays for one. Check its efficiency requirements too.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                5
              </div>
              <div>
                <p className="font-semibold text-gray-900">Explore financing if needed</p>
                <p className="text-sm text-gray-700">GoGreen Financing offers low-interest loans. Some utilities offer their own financing. Income-eligible households should contact their local Community Action Agency for additional support.</p>
              </div>
            </div>
          </div>

          <div className="mt-8 bg-amber-50 border border-amber-200 rounded-lg p-5">
            <p className="font-semibold text-amber-800 mb-1">⚠ Common Mistake: Assuming HEEHRA Is Still Available</p>
            <p className="text-sm text-amber-900">Many websites still advertise $8,000 HEEHRA rebates in California. HEEHRA is fully reserved statewide. Anyone who says they can get you a HEEHRA rebate for a single-family home in California right now is not being accurate. The California Energy Commission has issued warnings about scam contacts. Never provide financial information to unsolicited callers.</p>
          </div>

          <div className="mt-4 bg-green-50 border border-green-200 rounded-lg p-5">
            <p className="font-semibold text-green-800 mb-1">✓ Best Candidates for Installing Now</p>
            <p className="text-sm text-green-900">SMUD customers (up to $9,000 combined for full conversion, counting $2,000 for a subpanel and circuits), LADWP customers (up to $10,000 for HVAC + HPWH), low-income homes in the free-install communities, homes replacing gas heat in the local program areas listed above, and homeowners whose existing heating system is failing and cannot afford to wait for HEEHRA Phase II or the rest of HOMES.</p>
          </div>
        </div>
      </section>

      {/* 13. What to Watch */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            What to Watch
          </h2>
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">The Rest of HOMES</p>
              <p className="text-sm text-gray-600 mt-1">Pay for Performance, the part of HOMES that will be open to every income level, hasn&apos;t been approved to start. The state began looking for a company to run it in October 2026. There&apos;s no launch date.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">HEEHRA Phase II ($152 Million)</p>
              <p className="text-sm text-gray-600 mt-1">Phase II funding is separate from the exhausted Phase I budget. The CEC is in the design phase. When launched, this will provide additional income-qualified rebates for heat pump HVAC, water heaters, and other electric appliances.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">IRA Funding Runway</p>
              <p className="text-sm text-gray-600 mt-1">Both HOMES and HEEHRA Phase II are funded through the IRA. Political uncertainty and potential federal funding freezes could affect timeline or availability. So far, only the free installs are open.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Refrigerant Transition</p>
              <p className="text-sm text-gray-600 mt-1">New heat pumps use R-32 or R-454B instead of R-410A. The EPA had planned to stop installations of leftover R-410A systems on January 1, 2026, but it dropped that deadline in May 2026. Equipment availability and pricing may still shift as the old stock runs out.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 14. FAQ */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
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
              <Link href="/heat-pumps/states/or" className="text-brand-600 hover:underline">
                Oregon Heat Pump Rebates &amp; Incentives
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/nv" className="text-brand-600 hover:underline">
                Nevada Heat Pump Rebates &amp; Incentives
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/az" className="text-brand-600 hover:underline">
                Arizona Heat Pump Rebates &amp; Incentives
              </Link>
            </li>
            <li>
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
                Federal Heat Pump Tax Credits Ended &#8212; What It Means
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

      {/* 16. Sources */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Sources</h2>
          <ul className="space-y-2 text-sm">
            {caIncentive.sources.map((source: { label: string; url: string }, index: number) => (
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
              <strong>Disclaimer:</strong> This page covers the main statewide, utility, and IRA heat pump incentives available to California homeowners in 2026. It does not calculate savings, guarantee eligibility, or represent any incentive program. California has dozens of utilities and overlapping programs &#8212; your specific situation depends on your service area, income, home type, and timing. We verify status regularly but programs can change without notice. Always confirm current amounts and eligibility with your utility, the California Energy Commission, and your contractor before making decisions.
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

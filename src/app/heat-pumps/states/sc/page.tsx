import Link from "next/link";
import type { Metadata } from "next";
import { incentives, formatDate } from "@/data/incentives";
import StatusCard from "@/components/StatusCard";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "South Carolina Heat Pump Rebates 2026: What You Can Actually Get ($300–$2,500 + HEAR Coming) | Home Energy Basics",
  description:
    "Duke pays $350\u2013$2,500 and Dominion pays $1,500 to replace an electric furnace. Federal credits ended. See South Carolina rebates by utility, plus the 25% geothermal credit.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/sc",
  },
  openGraph: {
    title: "South Carolina Heat Pump Rebates 2026",
    description:
      "Utility rebates of $300–$2,500, a 25% geothermal tax credit, and where the state\u2019s HEAR and HOMES rebates stand.",
    url: "https://homeenergybasics.com/heat-pumps/states/sc",
    type: "article",
    publishedTime: "2026-03-23T20:13:51-05:00",
    modifiedTime: `${incentives.SC.lastUpdated}T00:00:00Z`,
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What heat pump rebates are available in South Carolina in 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "South Carolina homeowners can access utility rebates of $300\u2013$2,500 from Duke Energy, Dominion Energy, and Santee Cooper for air-source heat pumps. A state geothermal tax credit covers 25% of the cost, and you can use up to $3,500 of it a year. Federal HEAR rebates (up to $8,000 for heat pumps) and HOMES rebates (up to $8,000 for whole-home efficiency) haven\u2019t launched, and the state hasn\u2019t given a date. Federal Section 25C and 25D tax credits expired December 31, 2025.",
      },
    },
    {
      "@type": "Question",
      name: "Can I stack utility rebates with HEAR and HOMES rebates in South Carolina?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, when HEAR and HOMES launch, utility rebates can stack with both programs. However, HEAR and HOMES cannot be applied to the same individual upgrade \u2014 they must cover different measures within the same home. Total combined incentives cannot exceed the project cost. Utility rebates from Duke Energy, Dominion, or Santee Cooper can be claimed alongside either federal rebate program.",
      },
    },
    {
      "@type": "Question",
      name: "Do most South Carolina homes qualify for HEAR heat pump rebates?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Most likely yes, on the equipment test. About 71% of South Carolina homes already heat with electricity, and under DOE Program Notice 26-2 \u2014 effective May 29, 2026, which South Carolina\u2019s program must follow when it launches \u2014 HEAR covers upgrades from existing electric equipment to more efficient electric equipment. Replacing electric resistance heat or an older heat pump qualifies; replacing a gas, propane, or oil system no longer does. That puts most SC homes inside the rule, subject to the 150% AMI income limit. A home with gas, propane, or oil heat can still keep that system and add a heat pump under the federal rules.",
      },
    },
    {
      "@type": "Question",
      name: "Which South Carolina utility offers the best heat pump rebates?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on what you\u2019re replacing. Duke Energy and Dominion Energy both pay $1,500 to replace an electric furnace with a heat pump. Duke also pays $2,000\u2013$2,500 to convert an existing heat pump to a dual-fuel, cold-climate, or geothermal system. A lower geothermal tier pays $700 or $900. For heat pump water heaters, Dominion pays $750 and Duke pays $500. Santee Cooper pays $300\u2013$400 for a standard heat pump and up to $700 for a hybrid heat pump, and it has loans of up to $20,000.",
      },
    },
    {
      "@type": "Question",
      name: "Who administers South Carolina\u2019s HEAR and HOMES rebate programs?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The South Carolina Energy Office, part of the Office of Regulatory Staff (energy.sc.gov), administers both the Home Electrification and Appliance Rebates (HEAR) and Home Efficiency Rebates (HOMES) programs. South Carolina\u2019s total allocation exceeds $137 million. As of December 25, 2026, neither has launched, and the state hasn\u2019t announced a date.",
      },
    },
  ],
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "South Carolina Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-23T20:13:51-05:00",
  dateModified: `${incentives.SC.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/sc",
};

export default function SouthCarolinaPage() {
  const scIncentive = incentives.SC;
  const formattedVerified = formatDate(scIncentive.lastVerified);
  const formattedUpdated = formatDate(scIncentive.lastUpdated);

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
            {" "}/ South Carolina
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            South Carolina Heat Pump Rebates &amp; Incentives (2026)
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            South Carolina heat pump incentives are limited in 2026 but not nonexistent. With federal tax credits gone and state HEAR/HOMES rebate programs still pending launch, most homeowners rely on <strong>utility rebates worth $300–$2,500</strong> from Duke Energy, Dominion Energy, or Santee Cooper, plus a <strong>25% geothermal tax credit</strong>. This guide covers all major South Carolina heat pump incentives available in 2026, including utility rebates, pending federal rebates, electric cooperative programs, and the state geothermal credit. Here&apos;s what&apos;s actually available.
          </p>
          <p className="text-sm text-gray-500">
            {scIncentive.lastUpdated === scIncentive.lastVerified ? (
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

      {/* 2. Status Card */}
      <section className="py-8">
        <div className="container-narrow">
          <StatusCard incentive={scIncentive} />
        </div>
      </section>

      {/* 3. Short Version */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">The short version</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Utility rebates are active now</p>
              <p className="text-sm text-green-900">Duke Energy, Dominion Energy SC, and Santee Cooper offer <strong>$300–$2,500</strong> for air-source heat pumps and <strong>$400–$750</strong> for heat pump water heaters. Available to all income levels.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ SC geothermal tax credit: 25% of the cost</p>
              <p className="text-sm text-green-900">South Carolina&apos;s income tax credit covers <strong>25% of the cost</strong> of a geothermal heat pump. You can use up to <strong>$3,500 a year</strong>, or half your state income tax if that&apos;s less, and carry the rest forward for up to 10 years. Air-source heat pumps don&apos;t qualify.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Potential savings: up to $3,000 today, $14,250 later, plus HOMES</p>
              <p className="text-sm text-green-900">Up to about $3,000 today at any income (Duke pays $2,500 to convert a working heat pump and $500 for a heat pump water heater), and up to $14,250 below 80% AMI when HEAR and HOMES launch. Full electrification packages can reach ~$14,250, plus up to $8,000 from HOMES for other upgrades, for income-qualified households upgrading existing electric equipment.</p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <p className="font-semibold text-red-800 mb-1">✗ Federal tax credits expired</p>
              <p className="text-sm text-red-900">Section 25C ($2,000/year for heat pumps) and Section 25D (30% for geothermal) both expired December 31, 2025. No placed-in-service exception applies to 2026 installations.</p>
            </div>
            <div className="md:col-span-2 bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">⚠ HEAR/HOMES rebates have not launched in South Carolina</p>
              <p className="text-sm text-amber-900">South Carolina&apos;s $137 million in federally funded HEAR and HOMES rebates still aren&apos;t available, and the state&apos;s page gives no launch date. When they launch they will do so under DOE Program Notice 26-2, which limits HEAR to upgrades from existing electric equipment — and about 71% of SC homes already heat with electricity, so most households fall inside that rule rather than outside it. HEAR could cover up to <strong>$8,000</strong> for a heat pump, subject to the income limits.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Federal Expired */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Federal tax credits have expired</h2>
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <p className="text-red-900 leading-relaxed">
              <strong>Both Section 25C and Section 25D tax credits expired December 31, 2025</strong> after the One Big Beautiful Bill Act (Public Law 119-21) accelerated their termination. The IRA had originally extended these credits through 2032 and 2034 respectively. Section 25C provided up to <strong>$2,000 per year</strong> for heat pumps and heat pump water heaters. Section 25D provided <strong>30% of costs with no cap</strong> for geothermal heat pumps. Neither credit is available for equipment installed in 2026, regardless of when it was purchased or contracted.
            </p>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            The operative date is when the equipment is installed, not purchased. South Carolina homeowners who contracted for a heat pump in 2025 but had it installed in 2026 receive no credit. The only exception involves Section 25D carryforward: taxpayers who earned but could not fully use a 25D credit from installations completed before January 1, 2026 may carry unused amounts forward.
          </p>
          <p className="text-gray-700 leading-relaxed">
            For full details, see our{" "}
            <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
              guide to the federal heat pump tax credit expiration
            </Link>.
          </p>
        </div>
      </section>

      {/* 5. HEAR / Primary — pending */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Home Electrification and Appliance Rebates (HEAR)</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            The SC Energy Office (within the Office of Regulatory Staff) administers HEAR, which is funded through the IRA with approximately <strong>$69 million</strong> allocated to South Carolina. As of December 25, 2026, it hasn&apos;t launched. The state&apos;s page says the rebates aren&apos;t available yet and gives no launch date.
          </p>

          <div className="bg-green-50 border border-green-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-green-800 mb-1">✓ Why South Carolina is unusually well positioned for HEAR</p>
            <p className="text-sm text-green-900">About 71% of SC homes already heat with electricity. Under DOE Program Notice 26-2 — which South Carolina&apos;s program must follow when it launches — HEAR covers upgrades from existing electric equipment to more efficient electric equipment. Electric resistance heat and older heat pumps are exactly that case, so the state&apos;s high electric-heating share puts most households inside HEAR&apos;s equipment rule rather than outside it. HEAR won&apos;t pay to replace gas (23% of homes) or propane (3.5%) heat, but the federal rules let those homes keep that system and add a heat pump.</p>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">HEAR rebate amounts (when program launches)</h3>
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
                <tr className="border-b">
                  <td className="p-3">Electric stove/cooktop/range/oven</td>
                  <td className="p-3 font-semibold">$840</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump clothes dryer</td>
                  <td className="p-3 font-semibold">$840</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3 font-semibold">Household cap</td>
                  <td className="p-3 font-semibold">$14,000</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Income eligibility</h3>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Income tier</th>
                  <th className="text-left p-3 font-semibold">Cost coverage</th>
                  <th className="text-left p-3 font-semibold">Heat pump example</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Below 80% of Area Median Income (AMI)</td>
                  <td className="p-3 font-semibold">100% of costs</td>
                  <td className="p-3 font-semibold">Up to $8,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">80–150% AMI</td>
                  <td className="p-3 font-semibold">50% of costs</td>
                  <td className="p-3 font-semibold">Up to $8,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Above 150% AMI</td>
                  <td className="p-3 text-gray-500">Not eligible</td>
                  <td className="p-3 text-gray-500">$0</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed">
            HEAR is a point-of-sale rebate applied by contractors at purchase. It is not retroactive — projects completed before program launch do not qualify. HEAR rebates are not taxable income per IRS Announcement 2024-19. The program runs through September 30, 2031 or until funds are depleted.
          </p>
        </div>
      </section>

      {/* 6. HOMES / Secondary */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Home Efficiency Rebates (HOMES)</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            HOMES is the second IRA-funded rebate program, with approximately <strong>$68 million</strong> allocated to South Carolina. Unlike HEAR, HOMES is available to <strong>all income levels</strong> and pays on whole-home energy savings rather than on what equipment you are replacing. That makes HOMES the route for homes that want to replace gas, propane, or oil heat, which HEAR won&apos;t pay for, and for anyone above 150% AMI, since HEAR is income-limited. South Carolina&apos;s program materials advertise HOMES rebates ranging up to <strong>$16,000</strong> for income-qualified households achieving the deepest whole-home energy savings; the amounts in the table below reflect the standard modeled-savings caps, with final rebate tiers to be confirmed at launch.
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Income tier</th>
                  <th className="text-left p-3 font-semibold">20%+ energy savings</th>
                  <th className="text-left p-3 font-semibold">35%+ energy savings</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Below 80% AMI</td>
                  <td className="p-3 font-semibold">Up to $4,000 (80% of costs)</td>
                  <td className="p-3 font-semibold">Up to $8,000 (80% of costs)</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">80–150% AMI</td>
                  <td className="p-3 font-semibold">Up to $2,000 (50% of costs)</td>
                  <td className="p-3 font-semibold">Up to $4,000 (50% of costs)</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Above 150% AMI</td>
                  <td className="p-3 font-semibold">Up to $2,000 (50% of costs)</td>
                  <td className="p-3 font-semibold">Up to $4,000 (50% of costs)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
            HOMES requires a home energy assessment by an approved contractor. Eligible upgrades include insulation, air sealing, HVAC systems, windows and doors, duct sealing, and smart thermostats. HOMES rebates are not taxable income. Retroactive rebates may be available under limited DOE-defined circumstances for projects completed before launch.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
            <p className="font-semibold text-blue-800 mb-1">Where HOMES matters more than HEAR in South Carolina</p>
            <p className="text-sm text-blue-900">With 71% of SC homes on electric heat, HEAR&apos;s electric-to-electric rule reaches most households — so for them HEAR is likely to be the larger rebate. HOMES is the better route for homes that want to replace gas, propane, or oil heat, which HEAR no longer pays for, and for households above 150% AMI, who fall outside HEAR&apos;s income limit regardless of equipment.</p>
          </div>
        </div>
      </section>

      {/* 7. Utility Programs */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Utility rebate programs</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Utility rebates are the primary active incentives for South Carolina homeowners right now. Four major utilities serve the state, each with different programs, amounts, and requirements.
          </p>
          <p className="text-sm text-gray-500 mb-6">
            Duke Energy&apos;s Smart $aver program pays up to $2,500 to convert an existing heat pump. Duke and Dominion Energy SC both pay $1,500 to replace an electric furnace. Dominion pays the most for a heat pump water heater, at $750.
          </p>

          {/* Duke Energy — shared Smart $aver (DEC + DEP) */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Duke Energy Progress and Duke Energy Carolinas — Smart $aver</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Duke Energy Carolinas serves the Upstate (Greenville, Spartanburg, Anderson); Duke Energy Progress serves parts of the Pee Dee, Florence, and some coastal areas. Both share the <strong>Smart $aver</strong> rebate program with identical amounts — the same program Duke runs in North Carolina. There is no assessment prerequisite (Duke&apos;s free Home Energy House Call is optional), and there is no homeowner application to file for HVAC rebates: your Smart $aver participating contractor completes the work and submits the rebate application within 60 days. Rebates arrive as a prepaid Mastercard.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Most tiers pay two rates depending on timing: a <strong>Replace on Failure</strong> rate when your existing equipment has failed, and a higher <strong>Early Replacement</strong> rate when you proactively replace a working system.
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
            Heat pump water heater rebate: a flat <strong>$500</strong> (ENERGY STAR certified, UEF 3.3 or higher; tankless and standard electric models excluded; the unit must be installed and operable before applying, and self-purchased units can use the retail path at smartsaverincentives.com). HVAC systems must be AHRI-matched with an ECM blower motor, and duct sealing is included with replacements. The dual-fuel, cold-climate, mini-split, and geothermal conversion rebates require an existing heat pump with electric resistance strip heat serving at least 1,000 square feet; mini-splits must condition at least 1,000 square feet. A <strong>$125</strong> smart thermostat rebate is also available.
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-amber-800 mb-1">⚠ Some Greenwood customers don&apos;t qualify</p>
            <p className="text-sm text-amber-900">Duke&apos;s pages for both its heating rebates and its water heater rebate say some customers in Greenwood aren&apos;t eligible. If you live there, call Duke before you buy.</p>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            Duke&apos;s rebates differ significantly across the six states it serves — South Carolina and North Carolina share these amounts, while Florida, Indiana, and Kentucky customers get different programs entirely. For the full state-by-state breakdown, see our{" "}
            <Link href="/heat-pumps/utilities/duke-energy" className="text-brand-600 hover:underline">
              Duke Energy heat pump rebates guide
            </Link>.
          </p>

          {/* Dominion Energy SC */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Dominion Energy South Carolina — EnergyWise</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Serves the Columbia metro, Aiken, and Lowcountry areas (formerly SCE&amp;G). Application within 90 days of installation; rebate paid by check in 4–6 weeks. Ground-source heat pumps and ductless mini-splits are not eligible.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Measure</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                  <th className="text-left p-3 font-semibold">Minimum efficiency</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">All-electric furnace → heat pump</td>
                  <td className="p-3 font-semibold">$1,500</td>
                  <td className="p-3">ENERGY STAR qualified</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump — Tier 2 (16 SEER2)</td>
                  <td className="p-3 font-semibold">$500</td>
                  <td className="p-3">16.0 SEER2 / 7.2 HSPF2</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump — Tier 1 (15.2 SEER2)</td>
                  <td className="p-3 font-semibold">$400</td>
                  <td className="p-3">15.2 SEER2 / 7.2 HSPF2</td>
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
            Dominion Energy SC doesn&apos;t pay for <strong>fuel switching</strong>, so a heat pump that replaces gas heat doesn&apos;t qualify. Replacing an electric furnace does, and it pays the most. HEAR will also cover only electric-to-electric upgrades when it launches, so a Dominion customer replacing electric equipment may be able to use both.
          </p>

          {/* Santee Cooper */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Santee Cooper — EmpowerHome</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            South Carolina&apos;s state-owned utility serves residential customers directly in parts of Berkeley, Georgetown, and Horry counties. Also provides wholesale power to 20 electric cooperatives.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Measure</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                  <th className="text-left p-3 font-semibold">Minimum efficiency</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Heat pump, standard</td>
                  <td className="p-3 font-semibold">$300</td>
                  <td className="p-3">Split: 15.2 SEER2 / 7.8 HSPF2. Packaged: 14.4 / 6.9</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump, higher efficiency</td>
                  <td className="p-3 font-semibold">$400</td>
                  <td className="p-3">Split: 16.3 SEER2 / 8.0 HSPF2. Packaged: 15.2 / 6.9</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Hybrid heat pump</td>
                  <td className="p-3 font-semibold">$500 or $700</td>
                  <td className="p-3">16.7 SEER2 / 8.3 HSPF2, or 19.3 / 8.7</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Geothermal, single-family homes</td>
                  <td className="p-3 font-semibold">$600</td>
                  <td className="p-3">ENERGY STAR certified</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Mini-split HP — Tier 1</td>
                  <td className="p-3 font-semibold">$40 per ½ ton</td>
                  <td className="p-3">15.3 SEER2 / 7.8 HSPF2</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Mini-split HP — Tier 2</td>
                  <td className="p-3 font-semibold">$80 per ½ ton</td>
                  <td className="p-3">18.4 SEER2 / 8.7 HSPF2</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump water heater</td>
                  <td className="p-3 font-semibold">$400</td>
                  <td className="p-3">ENERGY STAR certified</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            Maximum 3 qualifying HP units per address. Trade Ally contractor required for HP installations (not required for HPWH). Santee Cooper doesn&apos;t pay for <strong>fuel switching</strong>: a new heat pump has to replace an electric system or a hybrid heat pump, not gas heat. The 2027 program runs December 1, 2026 through November 30, 2027, or until the money runs out. Santee Cooper also offers <strong>low-interest loans up to $20,000</strong> for qualifying equipment, with payments added to the monthly electric bill. The rate was 5.0% in December 2026. Don&apos;t start work until Santee Cooper approves your proposal.
          </p>

          {/* Electric Cooperatives */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Electric cooperatives</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            South Carolina&apos;s 20 distribution cooperatives set rebate programs independently. Most co-ops emphasize dual-fuel systems (heat pump plus gas furnace backup). Four of them (Aiken, Black River, Santee, and Tri-County) offer <strong>Help My House</strong>, a loan of up to $15,000 for whole-house work, including heating and cooling. You repay it on your electric bill, and you pay for the energy audit.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Cooperative</th>
                  <th className="text-left p-3 font-semibold">Dual-fuel HP</th>
                  <th className="text-left p-3 font-semibold">Geothermal HP</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Palmetto Electric</td>
                  <td className="p-3 font-semibold">$700/system</td>
                  <td className="p-3 font-semibold">$200/ton (max $1,000)</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Berkeley Electric</td>
                  <td className="p-3 font-semibold">$500–$1,000</td>
                  <td className="p-3 font-semibold">$250/ton (max $1,250)</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Laurens Electric</td>
                  <td className="p-3 font-semibold">$100–$500</td>
                  <td className="p-3 text-gray-500">—</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">York Electric</td>
                  <td className="p-3 font-semibold">$700 + $200/add&apos;l</td>
                  <td className="p-3 text-gray-500">—</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Blue Ridge Electric</td>
                  <td className="p-3">Loan only, $1,000–$15,000</td>
                  <td className="p-3 text-gray-500">—</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">City utilities</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>Rock Hill</strong> runs its own electric utility. It pays <strong>$400</strong> when you replace your heating system with an electric heat pump rated 16 SEER or better, and $225 for a new 40-gallon electric water heater. You need a mechanical permit and the city&apos;s load management device, and you apply within six months. The city also has a 6% loan for up to 60 months. Call 803-325-2640.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Camden, Bennettsville, Union, Westminster, and Clinton have no home heat pump rebate, according to the state&apos;s 2025 utility report.
          </p>
        </div>
      </section>

      {/* Skip section 8 — no local programs in SC */}

      {/* 9. Stacking */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How incentives stack in South Carolina</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            HOMES and HEAR rebates cannot be applied to the same individual upgrade but can be strategically combined across different measures within the same home. Both can stack with utility rebates. Total combined incentives cannot exceed project cost. South Carolina has no state air-source heat pump tax credit and no state loan program for homeowners.
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">Above 150% AMI — today, utility rebates only (Duke territory, electric resistance to heat pump + HPWH)</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>HEAR / HOMES: $0 (not launched)</li>
                <li>Duke Smart $aver — electric resistance to heat pump: $1,500</li>
                <li>Duke Smart $aver — heat pump water heater: $500</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: ~$2,000</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">80–150% AMI — ducted heat pump + HPWH</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>HEAR heat pump rebate (electric-to-electric, 50% of cost): $4,000–$7,500</li>
                <li>HEAR HPWH rebate (50% of cost): up to $1,750</li>
                <li>HOMES (35%+ savings, for other upgrades): up to $4,000</li>
                <li>Utility rebate (Dominion Energy SC): $1,500 HP + $750 HPWH</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: ~$11,500, plus up to $4,000 from HOMES for other upgrades</p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-2">Below 80% AMI — full electrification package (electric-to-electric)</p>
              <ul className="text-sm text-green-900 space-y-1">
                <li>HEAR heat pump: $8,000</li>
                <li>HEAR HPWH: $1,750</li>
                <li>HEAR electrical panel: $4,000</li>
                <li>HEAR household cap applies: $14,000</li>
                <li>HOMES (35%+ savings, for other upgrades): up to $8,000</li>
                <li>Duke Smart $aver — HPWH: $500 (Duke has no rebate tier for gas-furnace-to-heat-pump conversions)</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: ~$14,250, plus up to $8,000 from HOMES for other upgrades</p>
            </div>
          </div>

          <div className="bg-gray-100 rounded-lg p-5 mb-4">
            <p className="font-semibold text-gray-900 mb-1">What you&apos;ll actually pay</p>
            <p className="text-sm text-gray-700">A typical heat pump installation in South Carolina costs <strong>$8,000–$15,000</strong>. With only utility rebates (the current reality), expect <strong>$5,500–$14,700 out of pocket</strong>. When HEAR/HOMES launch, income-qualified homeowners upgrading existing electric equipment could pay <strong>$0–$6,000</strong>. Most SC homeowners in 2026 will fall in the <strong>$7,000–$12,000</strong> range unless they qualify for future federal rebates. Pairing with <Link href="/battery" className="text-brand-600 hover:underline">a home battery</Link> or time-of-use rates can further offset ongoing energy costs.</p>
          </div>
          <p className="text-sm text-gray-500">
            South Carolina has no state air-source heat pump tax credit and no state residential loan program. The 25% geothermal tax credit applies only to ground-source systems.
          </p>
        </div>
      </section>

      {/* 10. Weatherization */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Weatherization Assistance Program</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            The SC Office of Economic Opportunity (OEO) administers the Weatherization Assistance Program through eight Community Action Agencies covering all 46 counties. WAP provides <strong>free</strong> insulation, air sealing, duct sealing, HVAC repair or replacement, and energy-efficient lighting to qualifying homeowners.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Eligibility requires household income at or below <strong>200% of federal poverty guidelines</strong>. SSI and TANF recipients automatically qualify. Priority goes to elderly residents (60+), persons with disabilities, families with children under 18, and high energy-burden households.
          </p>

          <div className="bg-green-50 border border-green-200 rounded-lg p-5">
            <p className="font-semibold text-green-800 mb-1">✓ Best candidates for SC incentives in 2026</p>
            <p className="text-sm text-green-900">Homes replacing electric resistance (strip heat) or an older heat pump &mdash; the case HEAR will cover when it launches, and the majority of SC housing stock. Low-income households below 200% FPG (WAP) or below 150% AMI (HEAR, when it launches). Duke and Dominion customers replacing an electric furnace, who get $1,500 from either one. Geothermal system installers (state tax credit still active).</p>
          </div>
        </div>
      </section>

      {/* 11. Climate */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">South Carolina climate and heat pump performance</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            All 46 South Carolina counties fall within IECC Climate Zone 3A (Warm-Humid). The state is cooling-dominant along the coast and approaches mixed climate in the Upstate, but standard air-source heat pumps handle both conditions well. Cold-climate heat pump ratings are unnecessary in South Carolina — even Greenville&apos;s design temperature of about 22–24°F is far above the ~5°F threshold where cold-climate models become relevant.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">ASHRAE design temperatures</h3>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">City</th>
                  <th className="text-left p-3 font-semibold">99% heating (°F)</th>
                  <th className="text-left p-3 font-semibold">1% cooling (°F)</th>
                  <th className="text-left p-3 font-semibold">Climate type</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Charleston</td>
                  <td className="p-3">28–30</td>
                  <td className="p-3">93</td>
                  <td className="p-3">Cooling-dominant</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Columbia</td>
                  <td className="p-3">24–26</td>
                  <td className="p-3">96–97</td>
                  <td className="p-3">Cooling-dominant</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Greenville</td>
                  <td className="p-3">22–24</td>
                  <td className="p-3">93–94</td>
                  <td className="p-3">Mixed, near-balanced</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Myrtle Beach</td>
                  <td className="p-3">27–29</td>
                  <td className="p-3">92–93</td>
                  <td className="p-3">Cooling-dominant</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
            About <strong>71% of South Carolina homes already heat with electricity</strong>, followed by utility gas (23%) and propane (3.5%). Dual-fuel systems (heat pump plus gas furnace backup) are popular in the Upstate but reflect historical practice more than thermal necessity — a high-efficiency heat pump (16+ SEER2, 9+ HSPF2) handles 95%+ of SC heating hours without backup.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Pairing a heat pump with a <Link href="/battery" className="text-brand-600 hover:underline">home battery system</Link> can further reduce energy costs, especially for homeowners on time-of-use rates or with solar panels.
          </p>
        </div>
      </section>

      {/* 12. How to Apply */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How to apply for South Carolina heat pump rebates</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            The process varies by utility. For most SC homeowners, the utility rebate is the only active incentive right now. Here&apos;s the general process for Duke Energy (the largest provider in the state):
          </p>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <p className="font-semibold text-gray-900">Check your utility&apos;s prerequisites</p>
                <p className="text-sm text-gray-700">No pre-installation assessment is required for Duke Energy Smart $aver rebates — Duke&apos;s free Home Energy House Call is optional. Dominion Energy SC and Santee Cooper do not require a pre-assessment either.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <p className="font-semibold text-gray-900">Get quotes from qualified contractors</p>
                <p className="text-sm text-gray-700">Confirm equipment meets the minimum efficiency requirements for your utility (typically 15.2+ SEER2 / 7.2+ HSPF2). Duke Energy (both Progress and Carolinas) requires a Smart $aver participating contractor. Santee Cooper requires a Trade Ally contractor.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <p className="font-semibold text-gray-900">Install the equipment and submit your rebate application</p>
                <p className="text-sm text-gray-700">Filing deadlines vary: Duke Energy&apos;s contractor submits the application within 60 days of installation, Dominion Energy SC requires 90 days, and Santee Cooper requires 30 business days. Your contractor may submit on your behalf depending on the program.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                4
              </div>
              <div>
                <p className="font-semibold text-gray-900">Receive your rebate</p>
                <p className="text-sm text-gray-700">Duke Energy pays via prepaid Mastercard. Dominion Energy pays by check in 4–6 weeks. Santee Cooper pays by check in 6–8 weeks.</p>
              </div>
            </div>
          </div>

          <div className="mt-6 bg-amber-50 border border-amber-200 rounded-lg p-5">
            <p className="font-semibold text-amber-800 mb-1">⚠ Common mistake: assuming Dominion or Santee Cooper allows fuel switching</p>
            <p className="text-sm text-amber-900">Dominion Energy SC and Santee Cooper won&apos;t pay for fuel switching. If you&apos;re replacing a gas furnace with a heat pump, their rebates don&apos;t apply, and HEAR won&apos;t cover it either. Replacing an all-electric furnace does qualify at Dominion, for $1,500. If you heat with gas, check whether your cooperative has a dual-fuel rebate, or look to HOMES when it launches, because it doesn&apos;t depend on fuel type.</p>
          </div>
        </div>
      </section>

      {/* 13. What to Watch */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What to watch in South Carolina</h2>
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">HEAR/HOMES launch date</p>
              <p className="text-sm text-gray-600 mt-1">South Carolina&apos;s $137 million in IRA-funded rebates are still in development. When they launch, income-qualified homeowners upgrading existing electric equipment could access up to $14,000 in HEAR rebates plus HOMES rebates. Monitor energy.sc.gov/rebates for updates.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">IRA funding runway</p>
              <p className="text-sm text-gray-600 mt-1">The One Big Beautiful Bill Act rescinded some unobligated IRA funds. South Carolina&apos;s HEAR/HOMES allocations were already obligated to the state but final disbursement and program design may be affected by federal policy changes. Programs are currently authorized through September 30, 2031.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Duke Energy SC incentive changes</p>
              <p className="text-sm text-gray-600 mt-1">Duke Energy increased SC rebates effective August 2025 with SC Public Service Commission approval. Further changes are possible as Duke files updated demand-side management plans. Duke also runs income-qualified assistance programs whose amounts and eligibility change — verify current terms with Duke directly.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">SC geothermal credit end date</p>
              <p className="text-sm text-gray-600 mt-1">The state&apos;s 25% geothermal tax credit is set to end on January 1, 2032. With the federal 25D credit gone, it&apos;s the only tax credit left for geothermal installations in South Carolina.</p>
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
              <Link href="/heat-pumps/states/va" className="text-brand-600 hover:underline">
                Virginia Heat Pump Rebates
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/nc" className="text-brand-600 hover:underline">
                North Carolina Heat Pump Rebates 2026
              </Link>
            </li>
            <li>
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
                Federal Heat Pump Tax Credits Ended — What to Know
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
            {scIncentive.sources.map((source: { label: string; url: string }, index: number) => (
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
              utility, and IRA heat pump incentives available to South Carolina
              homeowners in 2026. It does not calculate savings, guarantee
              eligibility, or represent any incentive program. Electric cooperative rebates vary by co-op and may change without notice — contact your cooperative directly for current offers.
              We verify status regularly but programs can change
              without notice. Always confirm current amounts and eligibility with
              the SC Energy Office, your utility provider, and your contractor before making decisions.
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

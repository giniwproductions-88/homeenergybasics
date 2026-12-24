import Link from "next/link";
import type { Metadata } from "next";
import { incentives, formatDate } from "@/data/incentives";
import StatusCard from "@/components/StatusCard";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "Tennessee Heat Pump Rebates 2026: $500–$800 From TVA + $900 Off Water Heaters | Home Energy Basics",
  description:
    "TVA pays $500–$800 toward a heat pump, $1,500 for geothermal, and $900 off a heat pump water heater. HEAR has not launched in Tennessee.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/tn",
  },
  openGraph: {
    title: "Tennessee Heat Pump Rebates 2026: $500–$800 From TVA + $900 Off Water Heaters",
    description:
      "TVA pays $500–$800 toward a heat pump, $1,500 for geothermal, and $900 off a heat pump water heater. HEAR has not launched in Tennessee.",
    url: "https://homeenergybasics.com/heat-pumps/states/tn",
    type: "article",
    publishedTime: "2026-03-23T19:16:59-05:00",
    modifiedTime: `${incentives.TN.lastUpdated}T00:00:00Z`,
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What heat pump rebates are available in Tennessee in 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "TVA EnergyRight rebates are the only heat pump rebate open to most Tennessee homeowners in 2026. TVA pays $500 for 15–16.99 SEER2 heat pumps, $800 for 17+ SEER2 heat pumps or ductless mini splits, and $1,500 for geothermal. It also takes $900 off a heat pump water heater. Federal tax credits (Sections 25C and 25D) expired December 31, 2025. Tennessee\u0027s HEAR rebates (up to $8,000 for qualifying households upgrading existing electric equipment) have not launched.",
      },
    },
    {
      "@type": "Question",
      name: "Can I stack TVA EnergyRight and HEAR rebates in Tennessee?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Probably, once HEAR launches, but Tennessee has not published its rules for combining rebates. For a household below 80% of Area Median Income replacing existing electric heating, this could mean up to $800 from TVA plus $8,000 from HEAR, or $8,800 toward a heat pump. Total rebates cannot exceed the project cost.",
      },
    },
    {
      "@type": "Question",
      name: "Can I get a TVA rebate for replacing my gas furnace with a heat pump?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. The equipment you replace must be electric, such as an older heat pump, an electric furnace, or electric resistance heat. EPB and MTE both say gas units don\u0027t qualify. HEAR will not fill that gap: under DOE Program Notice 26-2, effective May 29, 2026, it no longer pays to replace gas heating. Gas-heated households should look to HOMES, which has no fuel rule but has not launched.",
      },
    },
    {
      "@type": "Question",
      name: "When will Tennessee\u0027s IRA rebate programs launch?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "There is no launch date. The U.S. Department of Energy gave Tennessee a conditional award in January 2025. As of December 2026, the Tennessee Department of Environment and Conservation (TDEC) says it still needs full federal approval and a signed agreement, and must then finish contracting with TVA. Tennessee was allocated $83.4 million for HEAR and $83.7 million for HOMES. Be careful with anyone offering these rebates now: TDEC warns that current offers are not part of its program.",
      },
    },
    {
      "@type": "Question",
      name: "Do all Tennessee utilities offer the same heat pump rebates?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes for TVA\u0027s rebates, which are the same at every participating local power company: $500–$800 for air-source heat pumps, $1,500 for geothermal, and $900 off a heat pump water heater. Appalachian Power customers in the Kingsport area can\u0027t get them. We found no Tennessee utility adding its own heat pump rebate. Financing and Home Uplift depend on whether your power company takes part.",
      },
    },
  ],
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Tennessee Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-23T19:16:59-05:00",
  dateModified: `${incentives.TN.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/tn",
};

export default function TennesseePage() {
  const tnIncentive = incentives.TN;
  const formattedDate = formatDate(tnIncentive.lastVerified);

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
            {" "}/ Tennessee
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Tennessee Heat Pump Rebates &amp; Incentives (2026)
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            TVA EnergyRight rebates of <strong>$500–$800</strong> for air-source heat pumps (and <strong>$1,500</strong> for geothermal) are the only heat pump rebate open to most Tennessee homeowners right now. TVA also takes <strong>$900</strong> off a heat pump water heater. Federal tax credits expired December 31, 2025, and the state&apos;s HEAR rebates of up to <strong>$8,000</strong> have not launched. This guide covers all major Tennessee heat pump incentives available in 2026, including TVA EnergyRight, HEAR, HOMES, and utility-specific programs. Here&apos;s what&apos;s actually available.
          </p>
          <p className="text-sm text-gray-500">
            {tnIncentive.lastUpdated === tnIncentive.lastVerified ? (
              <>Updated and sources last checked {formattedDate}</>
            ) : (
              <>Updated {formatDate(tnIncentive.lastUpdated)} · Sources last checked {formattedDate}</>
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
          <StatusCard incentive={tnIncentive} />
        </div>
      </section>

      {/* 3. SHORT VERSION */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">The short version</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ TVA EnergyRight rebates are active</p>
              <p className="text-sm text-green-900">$500–$800 depending on efficiency, $1,500 for geothermal, and $900 off a heat pump water heater, through TVA&apos;s local power companies. The heat pump rebate requires replacing existing electric equipment, so gas conversions don&apos;t qualify.</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">⚠ HEAR rebates: up to $8,000, not open yet</p>
              <p className="text-sm text-amber-900">HEAR is expected to cover up to $8,000 of a heat pump: 100% of the cost below 80% of Area Median Income (AMI), or 50% at 80–150% AMI. It requires existing electric equipment. Tennessee has only conditional federal approval and no launch date.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Potential stacked savings once HEAR launches</p>
              <p className="text-sm text-green-900">$800 (above 150% AMI) to $8,800+ (below 80% AMI). Full electrification packages can reach ~$14,800 total incentives for income-qualified households.</p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <p className="font-semibold text-red-800 mb-1">✗ Federal tax credits expired</p>
              <p className="text-sm text-red-900">Section 25C ($2,000/year for heat pumps) and Section 25D (30% for geothermal) both ended December 31, 2025. No federal heat pump tax credit exists in 2026. <Link href="/federal-heat-pump-tax-credit-expired" className="underline">Full details</Link>.</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 md:col-span-2">
              <p className="font-semibold text-amber-800 mb-1">⚠ TVA rebates do not cover gas-to-electric conversions</p>
              <p className="text-sm text-amber-900">TVA&apos;s heat pump rebate only covers replacing electric equipment. HEAR won&apos;t fill that gap when it launches, because it has the same rule. If you heat with gas, look at HOMES, which has no fuel rule but has not launched either.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEDERAL EXPIRED */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Federal tax credits have expired</h2>
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <p className="text-red-900 leading-relaxed">
              <strong>Section 25C</strong> (Energy Efficient Home Improvement Credit) expired for property placed in service after <strong>December 31, 2025</strong>. This credit offered up to $2,000 per year for qualifying heat pumps. It carries no carryforward — unused credit from 2025 is permanently lost. <strong>Section 25D</strong> (Residential Clean Energy Credit) also expired December 31, 2025. Unlike 25C, Section 25D allows carryforward of unused credit from qualifying pre-2026 installations. Both expirations were accelerated by the One Big Beautiful Bill Act (signed July 4, 2025).
            </p>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            Tennessee homeowners who completed heat pump installations by December 31, 2025 can still claim these credits on their 2025 tax returns (Form 5695). The &quot;placed in service&quot; standard requires equipment to have been installed and operational — purchasing in 2025 with installation in 2026 does not qualify.
          </p>
          <p className="text-gray-700 leading-relaxed">
            For full details on what changed, see{" "}
            <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
              Federal Heat Pump Tax Credits Ended
            </Link>.
          </p>
        </div>
      </section>

      {/* 5. TVA ENERGYRIGHT (Primary — active program) */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">TVA EnergyRight rebates</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Since Tennessee has no state income tax, there are no state-level heat pump tax credits. The Tennessee Valley Authority&apos;s (TVA) EnergyRight program is the primary active rebate for Tennessee homeowners. The program operates through 153 local power companies across TVA&apos;s service territory.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Current TVA EnergyRight rebate menu</h3>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">System type</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                  <th className="text-left p-3 font-semibold">Key requirements</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">High-efficiency HP (17+ SEER2, air source or dual fuel)</td>
                  <td className="p-3 font-semibold">$800</td>
                  <td className="p-3">17+ SEER2, QCN contractor</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Standard efficiency HP (air source or dual fuel)</td>
                  <td className="p-3 font-semibold">$500</td>
                  <td className="p-3">15–16.99 SEER2, QCN contractor</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ductless mini-split (17+ SEER2)</td>
                  <td className="p-3 font-semibold">$800</td>
                  <td className="p-3">17+ SEER2, QCN contractor</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Geothermal heat pump</td>
                  <td className="p-3 font-semibold">$1,500</td>
                  <td className="p-3">QCN contractor required</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump water heater</td>
                  <td className="p-3 font-semibold">$900</td>
                  <td className="p-3">ENERGY STAR model, coupon used at a participating retailer, limit two per address</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Attic insulation, wall insulation, or air sealing</td>
                  <td className="p-3 font-semibold">$300 each</td>
                  <td className="p-3">QCN contractor</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">HVAC tune-up (existing HP or central AC)</td>
                  <td className="p-3 font-semibold">$50</td>
                  <td className="p-3">QCN contractor</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Duct sealing, repair, insulation, or replacement</td>
                  <td className="p-3 font-semibold">$300</td>
                  <td className="p-3">Complete duct system must be brought to TVA standards</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-6">
            The top air-source tier pays <strong>$800</strong> for 17+ SEER2 equipment (ducted, dual fuel, or ductless mini-split). Geothermal systems earn the program&apos;s largest rebate at <strong>$1,500</strong>. Apart from the water heater coupon, a Quality Contractor Network (QCN) member must do the work. TVA says its rebates are for existing homes only, not new construction.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            For the water heater, request the <strong>$900</strong> coupon on TVA&apos;s EnergyRight Marketplace, then use it in-store or online at a participating retailer. You must be served by a TVA local power company. EPB says the coupon only covers replacing an electric water heater, so check with your power company first if yours runs on gas.
          </p>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-amber-800 mb-1">⚠ No gas-to-electric conversions</p>
            <p className="text-sm text-amber-900">The equipment you replace must be electric. EPB says you must replace an existing electric HVAC system with another qualifying electric system, and MTE says natural gas units don&apos;t qualify. HEAR isn&apos;t a way around this, because it also requires existing electric equipment. HOMES has no fuel rule, but it has not launched.</p>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Financing and low-income support</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            TVA offers <strong>$0-down, fixed-rate financing</strong> of <strong>$2,500–$20,000</strong> through participating local power companies, repaid on your power bill. You need a credit score of 625 or above, and the loan is secured by the equipment. TVA doesn&apos;t publish the interest rate, so ask your power company.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            For income-qualified households, TVA&apos;s <strong>Home Uplift program</strong> provides an average of <strong>$10,000 in free energy upgrades</strong>, including new or repaired HVAC, insulation, appliances, and electric water heaters. Your local power company has to take part, and you can&apos;t have had a similar TVA-funded upgrade at the home in the past 20 years. Apply online or call 1-888-986-7262.
          </p>

          <div className="bg-green-50 border border-green-200 rounded-lg p-5">
            <p className="font-semibold text-green-800 mb-1">✓ Best candidates for TVA EnergyRight rebates</p>
            <p className="text-sm text-green-900">Homeowners replacing existing electric heating: an older heat pump, an electric furnace, or electric resistance heat. Homes on electric resistance heat gain the most, because a heat pump uses less electricity for the same heat. Propane homes can save on fuel, but they don&apos;t qualify for TVA&apos;s heat pump rebate.</p>
          </div>

          <p className="text-gray-700 leading-relaxed mt-6">
            For the full region-wide rebate menu, financing terms, and Home Uplift details, see our{" "}
            <Link href="/heat-pumps/utilities/tva-energyright" className="text-brand-600 hover:underline">complete TVA EnergyRight guide</Link>.
          </p>
        </div>
      </section>

      {/* 6. HEAR + HOMES (Pending IRA programs) */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">IRA rebate programs: HEAR and HOMES</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            The Home Electrification and Appliance Rebates (HEAR) and Home Owner Managing Energy Savings (HOMES) programs — funded by the Inflation Reduction Act and not affected by the One Big Beautiful Bill Act — are Tennessee&apos;s largest pending incentive opportunity. The Tennessee Department of Environment and Conservation (TDEC), Office of Energy Programs, is the administering agency. In January 2025 the U.S. Department of Energy (DOE) gave Tennessee a conditional award. As of {formattedDate}, the programs have not launched and there is no launch date. TDEC says it still needs full DOE approval and a signed agreement, and must then finish contracting with TVA. Its page states: &ldquo;Funding for the Tennessee IRA Home Energy Rebate Programs is not yet available.&rdquo; Tennessee was allocated <strong>$83.4 million</strong> for HEAR and <strong>$83.7 million</strong> for HOMES.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">HEAR rebate structure (when launched)</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            HEAR provides point-of-sale rebates applied at time of purchase. Amounts depend on household income relative to Area Median Income (AMI):
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Income tier</th>
                  <th className="text-left p-3 font-semibold">Heat pump rebate</th>
                  <th className="text-left p-3 font-semibold">HPWH rebate</th>
                  <th className="text-left p-3 font-semibold">Household cap</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Below 80% AMI</td>
                  <td className="p-3 font-semibold">100% of cost, up to $8,000</td>
                  <td className="p-3 font-semibold">100% of cost, up to $1,750</td>
                  <td className="p-3 font-semibold">$14,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">80–150% AMI</td>
                  <td className="p-3 font-semibold">50% of cost, up to $8,000</td>
                  <td className="p-3 font-semibold">50% of cost, up to $1,750</td>
                  <td className="p-3 font-semibold">$14,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3 text-gray-500">Above 150% AMI</td>
                  <td className="p-3 text-gray-500">—</td>
                  <td className="p-3 text-gray-500">—</td>
                  <td className="p-3 text-gray-500">Not eligible</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            Under DOE Program Notice 26-2 (effective May 29, 2026), HEAR no longer pays to replace a gas, propane, or oil heating system. TDEC&apos;s page follows that rule: purchases must upgrade existing electric equipment to more efficient electric equipment. TDEC also lists electrical panel upgrades ($4,000), insulation and air sealing ($1,600), and wiring ($2,500). Its list has no stoves or dryers. TDEC says it can&apos;t pay HEAR rebates for work done before the program opens.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">HOMES rebate structure (when launched)</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            HOMES is performance-based, requiring a whole-house energy assessment. Rebates range from <strong>$2,000–$4,000</strong> (up to 50% of the project cost) for households at or above 80% AMI and <strong>$4,000–$8,000</strong> (up to 80% of the project cost) for households below 80% AMI, depending on whether the retrofit achieves 20% or 35%+ energy reduction. HEAR and HOMES cannot be combined on the same upgrade but can fund different measures in the same home. TDEC says HOMES only covers projects started on or after August 16, 2022. Don&apos;t count on a rebate for work you do now, because Tennessee hasn&apos;t published its final rules.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
            <p className="font-semibold text-blue-800 mb-1">Tennessee&apos;s IRA funds survived the OBBBA</p>
            <p className="text-sm text-blue-900">The One Big Beautiful Bill Act ended the federal tax credits but did not repeal the IRA&apos;s state-run rebate programs. Tennessee&apos;s $83.4 million HEAR allocation is available until it runs out or September 30, 2031.</p>
          </div>
        </div>
      </section>

      {/* 7. UTILITY PROGRAMS */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How Tennessee utilities handle heat pump rebates</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            TVA&apos;s rebate amounts are the same at every participating local power company, and we found no Tennessee utility adding its own heat pump rebate. TVA&apos;s rebates don&apos;t reach the Kingsport area. Appalachian Power serves it, and the company says it has no energy efficiency programs for Tennessee customers. Among TVA power companies, what differs is the support each one offers, and whether it also sells gas.
          </p>

          <div className="space-y-4 mb-6">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Nashville Electric Service (NES)</p>
              <p className="text-sm text-gray-600 mt-1">Nashville&apos;s electric utility is a TVA local power company, so its customers use the TVA rebates above. TVA has also funded its Home Uplift program.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Memphis Light, Gas and Water (MLGW)</p>
              <p className="text-sm text-gray-600 mt-1">Memphis&apos;s utility sells electricity, gas, and water. It is a TVA local power company, so its electric customers can use the TVA rebates above. TVA has also funded its Home Uplift program.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Knoxville Utilities Board (KUB)</p>
              <p className="text-sm text-gray-600 mt-1">Knoxville&apos;s utility sells both electricity and natural gas. Its electric customers can use the TVA rebates above. KUB also pays rebates for replacing electric appliances with natural gas ones, so compare both before you decide.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Chattanooga Electric Power Board (EPB)</p>
              <p className="text-sm text-gray-600 mt-1">Chattanooga&apos;s electric utility publishes detailed rebate rules. It offers a free Home Energy Checkup before the work and a free Quality Assurance Checkup afterward. Call 423-648-3641.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Middle Tennessee Electric (MTE)</p>
              <p className="text-sm text-gray-600 mt-1">MTE uses the TVA rebates above. It says the unit you replace must use electricity as its primary heating source, and that renters need their landlord&apos;s permission.</p>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
            <p className="font-semibold text-blue-800 mb-1">Some utilities also pay you to switch to gas</p>
            <p className="text-sm text-blue-900">KUB pays rebates for replacing electric appliances with natural gas ones. Chattanooga Gas pays $500–$1,000 to replace an electric heat pump with a gas furnace. TVA&apos;s rebates work in the other direction and only cover electric equipment.</p>
          </div>
        </div>
      </section>

      {/* 9. STACKING */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How programs stack</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            TVA&apos;s rebates come through your power company, while HEAR and HOMES are run by the state. TDEC has not published rules for combining them, so the HEAR and HOMES lines below are estimates. Total rebates can&apos;t exceed the project cost, and today only TVA&apos;s rebates are available. If you also replace an electric water heater, the <strong>$900</strong> coupon is on top of these totals.
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">Above 150% AMI — ducted heat pump system (~$12,000–$18,000 installed)</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>TVA EnergyRight (17+ SEER2 tier): $800</li>
                <li>HEAR: not eligible</li>
                <li>HOMES (if 35%+ energy reduction, when launched): up to $4,000</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: ~$4,800</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">80–150% AMI — ducted heat pump system (~$12,000–$18,000 installed)</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>TVA EnergyRight (17+ SEER2 tier): $800</li>
                <li>HEAR (50% of cost, when launched): $6,000–$8,000</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: ~$8,800</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-2">Below 80% AMI — ducted heat pump system (~$12,000–$18,000 installed)</p>
              <ul className="text-sm text-green-900 space-y-1">
                <li>TVA EnergyRight (17+ SEER2 tier): $800</li>
                <li>HEAR (100% of costs, when launched): up to $8,000</li>
                <li>Additional HEAR for panel, insulation, wiring: up to $6,000</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: ~$14,800 (full electrification package)</p>
            </div>
          </div>

          <div className="bg-gray-100 rounded-lg p-5">
            <p className="font-semibold text-gray-900 mb-1">What you&apos;ll actually pay</p>
            <p className="text-sm text-gray-700">For a typical ducted heat pump installation (<strong>$12,000–$18,000</strong>), expect to pay <strong>$11,200–$17,200 out of pocket</strong> today (TVA rebate only). Once HEAR launches, out-of-pocket costs for income-qualifying households upgrading existing electric equipment could drop to <strong>$3,200–$9,200</strong> depending on income tier and system cost; gas-heated households will not reach HEAR. Tennessee has no state tax credits, no state loan program, and no widely available local rebate programs were found to add on top.</p>
          </div>
        </div>
      </section>

      {/* 10. WEATHERIZATION */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Weatherization assistance</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            The Tennessee Weatherization Assistance Program (WAP), administered by the Tennessee Housing Development Agency (THDA), covers all 95 counties through local agencies and governments. Households at or below 200% of the federal poverty level can get free work such as air sealing, duct sealing, and insulation. An energy audit decides what your home gets.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Service depends on available funding, so contact the agency for your county early and ask about its waiting list. A tighter, better-insulated home needs less heat, which can allow a smaller heat pump.
          </p>
        </div>
      </section>

      {/* 11. CLIMATE */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Climate context</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Under the 2018 energy code Tennessee uses for houses, most of the state is in IECC Climate Zone 4A (Mixed-Humid), with Memphis and part of West Tennessee in the warmer Zone 3A. Standard air-source heat pumps perform well across the entire state.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">ASHRAE winter design temperatures</h3>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">City</th>
                  <th className="text-left p-3 font-semibold">99% design temp</th>
                  <th className="text-left p-3 font-semibold">Climate zone</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Nashville</td>
                  <td className="p-3 font-semibold">13°F</td>
                  <td className="p-3">4A</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Memphis</td>
                  <td className="p-3 font-semibold">18°F</td>
                  <td className="p-3">3A</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Knoxville</td>
                  <td className="p-3 font-semibold">13°F</td>
                  <td className="p-3">4A</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Chattanooga</td>
                  <td className="p-3 font-semibold">15°F</td>
                  <td className="p-3">4A</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-6">
            These temperatures are well above the thresholds where modern heat pumps lose significant efficiency. Modern variable-speed units maintain strong heating output at these design temperatures, covering most of Tennessee without requiring specialized cold-climate equipment. Eastern mountain communities at higher elevations may see design temperatures 5–10°F colder and benefit most from cold-climate-rated units.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6">
            Tennessee&apos;s average residential electricity rate of approximately <strong>12–13¢/kWh</strong> is roughly 27% below the national average. This cheap electricity dramatically improves heat pump operating economics. A household switching from propane at $3.00/gallon to a heat pump at 13¢/kWh can cut heating costs by 40–60%. For more on the economics of electrification, see our{" "}
            <Link href="/battery" className="text-brand-600 hover:underline">guide to home batteries</Link>.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
            <p className="font-semibold text-blue-800 mb-1">Cheap electricity makes heat pumps compelling even without large rebates</p>
            <p className="text-sm text-blue-900">TVA&apos;s rates are lower than about 80% of the top 100 U.S. utilities. At 12–13¢/kWh, the payback calculus already favors heat pumps for most homeowners replacing aging equipment — incentives accelerate rather than enable the transition. The primary heating fuels being displaced vary: natural gas dominates Nashville and Memphis, while electric resistance and propane are common in rural Tennessee.</p>
          </div>
        </div>
      </section>

      {/* 12. HOW TO APPLY */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How to apply</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            TVA&apos;s heat pump rebates are processed through the contractor. You don&apos;t submit the application yourself. Here&apos;s how the process works:
          </p>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <p className="font-semibold text-gray-900">Find a TVA Quality Contractor Network (QCN) member</p>
                <p className="text-sm text-gray-700">Search the{" "}
                  <a href="https://energyright.com/residential/rebates/heat-pump/" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">TVA EnergyRight contractor directory</a>. Only QCN contractors can submit rebate applications.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <p className="font-semibold text-gray-900">Complete a Manual J load calculation and system design</p>
                <p className="text-sm text-gray-700">TVA&apos;s own guidance recommends requesting a Manual J load calculation — the contractor performs this as part of the project, and it ensures the system is properly sized for your home.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <p className="font-semibold text-gray-900">Install qualifying equipment</p>
                <p className="text-sm text-gray-700">System must meet the efficiency requirements for your target tier (15–16.99 SEER2 for $500, 17+ SEER2 for $800).</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                4
              </div>
              <div>
                <p className="font-semibold text-gray-900">Contractor submits rebate through TVA EnergyRight</p>
                <p className="text-sm text-gray-700">Your contractor completes the upgrade and submits the rebate to TVA EnergyRight for processing. Watch for an email from TVA EnergyRight with a redemption code, then claim your rebate online. MTE says the contractor has 90 days after the work is finished to submit, you then have 60 days to claim, and most checks arrive 4–6 weeks after that.</p>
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
              <p className="font-semibold text-gray-900">HEAR launch timeline</p>
              <p className="text-sm text-gray-600 mt-1">Tennessee&apos;s HEAR and HOMES programs are not yet launched, with no confirmed date. Watch the TDEC Home Energy Rebate Programs page for updates. Once live, these rebates — especially HEAR&apos;s $8,000 for low-income households — will dramatically change the incentive landscape.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">IRA funding runway</p>
              <p className="text-sm text-gray-600 mt-1">Tennessee&apos;s $83.4 million HEAR allocation is available until it runs out or September 30, 2031. The state still needs full federal approval before it can open the program.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">TVA EnergyRight rebate schedule changes</p>
              <p className="text-sm text-gray-600 mt-1">Between September and December 2026, TVA cut its attic insulation rebate from $500 to $300. The heat pump amounts did not change. TVA&apos;s fiscal year starts October 1, so check current amounts with your contractor before you start a project.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Chattanooga Gas counter-incentives</p>
              <p className="text-sm text-gray-600 mt-1">Chattanooga Gas pays new customers $1,000, and existing customers $500, to replace an electric heat pump with a gas furnace. The 2026 program ends December 31, 2026. Compare long-term operating costs before you accept a gas conversion rebate.</p>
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
              <Link href="/heat-pumps/states/nc" className="text-brand-600 hover:underline">
                North Carolina Heat Pump Rebates 2026
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/ky" className="text-brand-600 hover:underline">
                Kentucky Heat Pump Rebates 2026
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/al" className="text-brand-600 hover:underline">
                Alabama Heat Pump Rebates 2026
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/ms" className="text-brand-600 hover:underline">
                Mississippi Heat Pump Rebates 2026
              </Link>
            </li>
            <li>
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
                Federal Heat Pump Tax Credits Ended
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
            {tnIncentive.sources.map((source: { label: string; url: string }, index: number) => (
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
              <strong>Disclaimer:</strong> This page covers the main statewide, utility, and IRA heat pump incentives available to Tennessee homeowners in 2026. It does not calculate savings, guarantee eligibility, or represent any incentive program. Tennessee&apos;s unique TVA structure means rebates flow through local power companies — not all 153 distributors may participate in every program at the same time. We verify status regularly but programs can change without notice. Always confirm current amounts and eligibility with TVA EnergyRight, TDEC, and your contractor before making decisions.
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

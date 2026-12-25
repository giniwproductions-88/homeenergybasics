import Link from "next/link";
import type { Metadata } from "next";
import { incentives, formatDate } from "@/data/incentives";
import StatusCard from "@/components/StatusCard";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "Georgia Heat Pump Rebates 2026: Up to $16,000 HER + Georgia Power HEIP | Home Energy Basics",
  description:
    "HER covers up to $16,000 and Georgia Power up to $1,850. HEAR no longer covers heat pumps. What Georgia homeowners can still get in 2026.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/ga",
  },
  openGraph: {
    title: "Georgia Heat Pump Rebates 2026",
    description:
      "HER rebates up to $16,000, Georgia Power HEIP up to $1,850, EMC rebates $100\u2013$600 \u2014 a guide to Georgia heat pump incentives now that HEAR no longer covers heat pumps.",
    url: "https://homeenergybasics.com/heat-pumps/states/ga",
    type: "article",
    publishedTime: "2026-03-23T11:16:55-05:00",
    modifiedTime: `${incentives.GA.lastUpdated}T00:00:00Z`,
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What heat pump rebates are available in Georgia in 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Georgia\u2019s main heat pump incentives in 2026 are the IRA-funded HER whole-home program (up to $4,000 for households at or above 80% AMI, up to $16,000 for income-qualified households), Georgia Power\u2019s HEIP rebates (up to $1,850 for its Home Comfort Bundle, $1,500 for replacing an electric furnace with a heat pump, $1,200 for a heat pump water heater, and $500 for a ductless mini split, capped at $2,500 per customer per year), and co-op and city utility rebates of about $100 to $600 for a heat pump. The HEAR program no longer covers heat pumps. It has reopened only for electrical wiring (up to $2,500) and panel upgrades (up to $4,000) done alongside an HER project. Federal Section 25C and 25D tax credits expired December 31, 2025.",
      },
    },
    {
      "@type": "Question",
      name: "Can I stack HEAR, HER, and utility rebates in Georgia?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, but not on the same upgrade. GEFA allows stacking HER and HEAR with utility rebates (Georgia Power HEIP or EMC rebates) as long as each program covers a different improvement, and HEAR and HER cannot be combined on the same piece of equipment. HEAR now pays only for electrical wiring and panel upgrades done alongside an HER project, so the practical heat pump stack today is HER plus a utility rebate \u2014 for example, HER for a heat pump and a utility rebate for a heat pump water heater. If your HER project needs electrical work and your household earns less than 150% of Area Median Income, HEAR can help pay for that part.",
      },
    },
    {
      "@type": "Question",
      name: "Does Georgia\u2019s climate work well for heat pumps?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Atlanta\u2019s winter design temperature is 21.7\u00b0F, so the air outside is rarely colder than that, and a standard heat pump can handle most Georgia winters. A heat pump also replaces your air conditioner, so one system covers both seasons.",
      },
    },
    {
      "@type": "Question",
      name: "Who administers Georgia\u2019s HEAR and HER rebate programs?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The Georgia Environmental Finance Authority (GEFA) administers both the HEAR and HER programs through its Division of Energy Resources. Applications are processed through energyrebates.georgia.gov, and all projects require a GEFA-approved contractor. The helpline is (877) 348-5237.",
      },
    },
    {
      "@type": "Question",
      name: "Can I still get a HEAR rebate to replace my gas furnace with a heat pump?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Georgia\u2019s HEAR program no longer pays for heat pumps. GEFA stopped accepting fuel-switching projects on August 10, 2026, after U.S. Department of Energy Program Notice 26-2, and paused all new applications on August 14, 2026. HEAR has since reopened only for electrical wiring and panel upgrades done alongside an HER project. A gas-to-heat-pump project can instead qualify for HER whole-home rebates \u2014 which are fuel-neutral and remain open. Georgia Power\u2019s $1,500 conversion rebate applies only when you replace an electric furnace. Its $500 mini split rebate doesn\u2019t list that condition, and gas-heated homes can also use its insulation and air sealing bundles. Several co-ops pay for switching from gas, including GreyStone, Snapping Shoals, Diverse Power, Southern Rivers, Walton, Mitchell, Habersham, and Jefferson Energy.",
      },
    },
  ],
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Georgia Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-23T11:16:55-05:00",
  dateModified: `${incentives.GA.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/ga",
};

export default function GeorgiaPage() {
  const gaIncentive = incentives.GA;
  const formattedDate = formatDate(gaIncentive.lastVerified);
  const sources = gaIncentive.sources;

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
            {" "}/ Georgia
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Georgia heat pump rebates and incentives in 2026
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Georgia homeowners can still access <strong>$2,000 to $18,500</strong> in rebates in 2026 {"\u2014"} but the landscape shifted twice: federal tax credits expired December 31, 2025, and Georgia&apos;s HEAR program, paused in August 2026, has <strong>reopened without heat pump rebates</strong>. The main incentives still open are Georgia&apos;s IRA-funded HER whole-home program, plus utility rebates from Georgia Power, co-ops, and city utilities. This guide covers the main Georgia heat pump incentives in 2026: HER, the HEAR changes, Georgia Power&apos;s HEIP, and the co-op and city programs we could confirm.
          </p>
          <p className="text-sm text-gray-500">
            {gaIncentive.lastUpdated === gaIncentive.lastVerified ? (
              <>Updated and sources last checked {formattedDate}</>
            ) : (
              <>Updated {formatDate(gaIncentive.lastUpdated)} · Sources last checked {formattedDate}</>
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
          <StatusCard incentive={gaIncentive} />
        </div>
      </section>

      {/* 3. SHORT VERSION */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">The short version</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ HER whole-home rebates up to $16,000</p>
              <p className="text-sm text-green-900">The Home Efficiency Rebates program rewards whole-home energy reductions and is <strong>fuel-neutral and still open</strong>. All income levels qualify: up to <strong>$4,000</strong> for households at or above 80% AMI, up to <strong>$16,000</strong> for income-qualified households achieving 35%+ energy savings.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Utility rebates up to $2,500 a year</p>
              <p className="text-sm text-green-900">Georgia Power pays up to <strong>$1,500</strong> to replace an electric furnace with a heat pump, <strong>$500</strong> for a ductless mini split, <strong>$1,200</strong> for a heat pump water heater, and <strong>$1,850</strong> for its Home Comfort Bundle, capped at <strong>$2,500 per customer per year</strong>. Co-op and city utility heat pump rebates run from about <strong>$100 to $600</strong>.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Total potential: $2,000{"\u2013"}$18,500</p>
              <p className="text-sm text-green-900"><strong>$2,000{"\u2013"}$6,500</strong> at or above 80% AMI, or <strong>$10,000{"\u2013"}$18,500</strong> under 80% AMI. The low end is HER&apos;s 20% savings tier alone. The high end is its 35% tier plus Georgia Power&apos;s $2,500 yearly limit. HER also can&apos;t pay more than 50% of the project cost at or above 80% AMI, or 98% under it.</p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <p className="font-semibold text-red-800 mb-1">✗ Federal tax credits expired</p>
              <p className="text-sm text-red-900">Both Section 25C ($2,000/year for heat pumps) and Section 25D (30% for geothermal) expired December 31, 2025 under the One Big Beautiful Bill Act. No replacement has been enacted.</p>
            </div>
            <div className="md:col-span-2 bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">⚠ HEAR no longer covers heat pumps</p>
              <p className="text-sm text-amber-900">Georgia&apos;s HEAR program has reopened for single-family homes, but it pays only for electrical wiring (up to <strong>$2,500</strong>) and panel upgrades (up to <strong>$4,000</strong>) done alongside an HER project. For a heat pump, use HER, which is open to every income level.</p>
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
              <strong>Both Section 25C and Section 25D federal tax credits expired on December 31, 2025.</strong> The One Big Beautiful Bill Act (signed July 4, 2025) ended both credits early. They had been set to run through 2032 (25C) and 2034 (25D). Section 25C had provided up to <strong>$2,000/year</strong> for air-source heat pumps. Section 25D had provided <strong>30% with no cap</strong> for geothermal heat pumps. Neither is available for systems installed in 2026 or later. <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">Read more about what changed</Link>.
            </p>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            The &quot;placed in service&quot; rule is critical for Georgia homeowners in the transition period. Per IRS guidance, the <strong>installation date</strong> {"\u2014"} not the payment date {"\u2014"} controls eligibility. A heat pump installed by December 31, 2025 but paid for in January 2026 qualifies for the 2025 credit. A heat pump paid for in 2025 but installed in 2026 does not. Section 25D does permit carryforward of unused credit amounts to future tax years.
          </p>
        </div>
      </section>

      {/* 5. HEAR */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Home Electrification and Appliance Rebates (HEAR) {"\u2014"} wiring and panels only</h2>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-amber-800 mb-1">⚠ Reopened for wiring and panels only</p>
            <p className="text-sm text-amber-900">Georgia paused new HEAR applications on August 14, 2026. The program has since reopened for single-family homes with two rebates: electrical wiring and electrical panel upgrades. Both must be done with an eligible Home Efficiency Rebates (HER) project, so every application now starts with an HER energy audit by a program-approved contractor. The multifamily and do-it-yourself options will not reopen.</p>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            HEAR is for households earning less than 150% of their county&apos;s Area Median Income (AMI). The Georgia Environmental Finance Authority (GEFA) runs the program through <a href="https://energyrebates.georgia.gov" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">energyrebates.georgia.gov</a>. If you already have an approved HEAR reservation, call (877) 348-5237 with questions.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">HEAR rebate amounts</h3>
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
                  <td className="p-3">Electrical panel upgrade</td>
                  <td className="p-3 font-semibold">$4,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Electric wiring</td>
                  <td className="p-3 font-semibold">$2,500</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Income tiers</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Households under 80% AMI can receive up to <strong>100% of the cost</strong>, and households from 80% to under 150% AMI up to <strong>50%</strong>, up to the maximums above. Households at 150% AMI or more are <strong>not eligible</strong> for HEAR. The <strong>$14,000</strong> household maximum includes any HEAR money you already reserved or received.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
            <p className="font-semibold text-blue-800 mb-1">Why HEAR no longer helps with a heat pump</p>
            <p className="text-sm text-blue-900">DOE Program Notice 26-2, effective May 29, 2026, ended HEAR rebates for replacing gas or propane equipment. Georgia&apos;s reopened program is narrower still: it leaves out heat pumps, whatever you heat with now. For a heat pump, <strong>HER is your program</strong>.</p>
          </div>
        </div>
      </section>

      {/* 6. HER (SECONDARY) */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Home Efficiency Rebates (HER)</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            HER takes a whole-home, performance-based approach. Unlike HEAR, <strong>all income levels qualify</strong>, but the amounts depend on your income. Projects must save at least <strong>20%</strong> of the home&apos;s energy. A program-approved contractor starts with a home energy assessment, then plans the work. Ask about the assessment fee first, because the state says it may be added to your final bill.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">HER rebate amounts by income</h3>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Income tier</th>
                  <th className="text-left p-3 font-semibold">{"\u2265"}20% energy savings</th>
                  <th className="text-left p-3 font-semibold">{"\u2265"}35% energy savings</th>
                  <th className="text-left p-3 font-semibold">Share of cost covered</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Under 80% AMI</td>
                  <td className="p-3 font-semibold">Up to $10,000</td>
                  <td className="p-3 font-semibold">Up to $16,000</td>
                  <td className="p-3">Up to 98%</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">At or above 80% AMI</td>
                  <td className="p-3 font-semibold">Up to $2,000</td>
                  <td className="p-3 font-semibold">Up to $4,000</td>
                  <td className="p-3">Up to 50%</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
            Eligible improvements include heat pump HVAC, heat pump water heaters, insulation, air sealing, duct sealing, and window/door upgrades. If your HER project needs new wiring or a panel, HEAR can help pay for that part if your household earns less than 150% of AMI. HEAR and HER <strong>can&apos;t pay for the same upgrade</strong>.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
            <p className="font-semibold text-blue-800 mb-1">HER is now Georgia&apos;s primary heat pump program</p>
            <p className="text-sm text-blue-900">With federal credits gone and HEAR no longer covering heat pumps, HER is the most valuable tool for Georgia homeowners at every income level {"\u2014"} and because it is fuel-neutral, it remains the path for gas- and propane-heated homes. The tradeoff: it requires a whole-home approach with documented energy savings rather than a simple equipment swap. Pair a heat pump with insulation and air sealing to hit the 20% savings threshold. The state&apos;s dashboard showed $31.5 million in HER funds available on December 21, 2026.</p>
          </div>
        </div>
      </section>

      {/* 7. UTILITY PROGRAMS */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Utility rebates: Georgia Power, co-ops, and city utilities</h2>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Georgia Power {"\u2014"} Home Energy Improvement Program (HEIP)</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            Georgia Power&apos;s current HEIP rebates run from <strong>August 1, 2026 through December 31, 2028</strong>. They pay <strong>50% of the cost</strong> up to each cap, with a limit of <strong>$2,500 per customer per year</strong>. Apply within 60 days of your paid-in-full invoice. The mini split and heat pump water heater rebates pay the same 50%, but your installer takes the discount off at the sale.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Improvement</th>
                  <th className="text-left p-3 font-semibold">HEIP rebate (50% of cost, up to cap)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Conversion to air-source heat pump (electric furnace replacement only)</td>
                  <td className="p-3 font-semibold">Up to $1,500</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ductless mini split heat pump, ENERGY STAR certified (discount at the sale)</td>
                  <td className="p-3 font-semibold">Up to $500</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump water heater, ENERGY STAR certified (discount at the sale)</td>
                  <td className="p-3 font-semibold">Up to $1,200</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Combination heat pump for water and space heating</td>
                  <td className="p-3 font-semibold">Up to $500</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Conversion to ground-source heat pump</td>
                  <td className="p-3 font-semibold">Up to $300</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Home Comfort Bundle, also called Home Comfort Trio (attic insulation + air sealing + duct sealing + assessment)</td>
                  <td className="p-3 font-semibold">Up to $1,850 electric-heated / $1,550 gas-heated</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Basic Comfort Duo (attic insulation + air sealing + assessment)</td>
                  <td className="p-3 font-semibold">Up to $1,150 electric-heated / $950 gas-heated</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            The <strong>$1,500 conversion rebate applies only when the heat pump replaces an electric furnace</strong>, and your installer must attest to that in writing. The new system must also be listed in the AHRI directory, which your installer can check. The $500 mini split rebate also needs an AHRI listing, but Georgia Power doesn&apos;t say it has to replace an electric furnace. If you heat with gas or propane, look to HER for a whole-house heat pump. You can also use the insulation and air sealing bundles at the lower gas-heated amounts.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            Two details to confirm before you buy. Georgia Power&apos;s website lists <strong>$1,200</strong> for a heat pump water heater, but its terms sheet still says $800, so get the discount in writing from your installer. If you heat with electricity, the Home Comfort Bundle and the Basic Comfort Duo both require attic insulation that is now below R-19. The Home Comfort Bundle also requires ducts that run mostly through unconditioned space, such as an attic or crawlspace. Georgia Power lists neither limit for gas-heated homes.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Co-op (EMC) and city utility rebates</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            Georgia&apos;s Electric Membership Cooperatives (EMCs) and city utilities set their own rebates, and we found no statewide list. These are the ones we confirmed. Several require a call or a contract before installation, and several don&apos;t pay for dual-fuel systems.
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
                  <td className="p-3">Jackson EMC</td>
                  <td className="p-3 font-semibold">$400</td>
                  <td className="p-3 text-gray-500">{"\u2014"}</td>
                  <td className="p-3">15.2 SEER2 or higher, ENERGY STAR, all-electric only, home at least 3 years old. Contact them before installation.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">GreyStone Power</td>
                  <td className="p-3 font-semibold">$300{"\u2013"}$600</td>
                  <td className="p-3 font-semibold">$400</td>
                  <td className="p-3">Replacing gas only. Dual fuel is allowed. $600 needs 16 SEER or higher. Request within 90 days.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Sawnee EMC</td>
                  <td className="p-3 font-semibold">$100/ton</td>
                  <td className="p-3 font-semibold">$200</td>
                  <td className="p-3">16.2 SEER2 or higher, with a load management switch.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Central Georgia EMC</td>
                  <td className="p-3 font-semibold">$400</td>
                  <td className="p-3 font-semibold">$100</td>
                  <td className="p-3">14.3 SEER2 or higher, with a load management switch, no dual fuel. A mini split without the switch gets $200. Ends December 31, 2026.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Walton EMC</td>
                  <td className="p-3 font-semibold">$200</td>
                  <td className="p-3 font-semibold">$200</td>
                  <td className="p-3">The heat pump must replace fossil fuel heat, with no dual fuel.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Cobb EMC</td>
                  <td className="p-3 font-semibold">Up to $500</td>
                  <td className="p-3 font-semibold">Up to $500</td>
                  <td className="p-3">One incentive every five years, for a new HVAC system, a water heater, or other upgrades.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Coweta-Fayette EMC</td>
                  <td className="p-3 font-semibold">$100</td>
                  <td className="p-3 font-semibold">$250</td>
                  <td className="p-3">Bought within the last 12 months.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Snapping Shoals EMC</td>
                  <td className="p-3 font-semibold">$50/ton, up to $250</td>
                  <td className="p-3 font-semibold">$350</td>
                  <td className="p-3">15.2 SEER2 or higher. Replacing gas pays $75/ton, up to $375. Apply within 90 days of purchase.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Diverse Power</td>
                  <td className="p-3 font-semibold">Up to $300</td>
                  <td className="p-3 font-semibold">$150</td>
                  <td className="p-3">$75/ton at 15 SEER or higher, $50/ton at 14 SEER. Replacing gas, propane, or oil pays up to $500, and a heat pump water heater replacing gas pays $500.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Southern Rivers Energy</td>
                  <td className="p-3 font-semibold">$500</td>
                  <td className="p-3 font-semibold">$250</td>
                  <td className="p-3">Replacing gas equipment only. 15 SEER or higher. Contact them before you change anything.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Mitchell EMC</td>
                  <td className="p-3 font-semibold">$300</td>
                  <td className="p-3 font-semibold">$135</td>
                  <td className="p-3">Switching from gas to electric only.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Habersham EMC</td>
                  <td className="p-3 font-semibold">$200</td>
                  <td className="p-3 font-semibold">$200</td>
                  <td className="p-3">14.3 SEER2 or higher, replacing gas or an older electric heat pump. The water heater must replace gas.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Jefferson Energy Cooperative</td>
                  <td className="p-3 font-semibold">$250{"\u2013"}$450</td>
                  <td className="p-3 text-gray-500">{"\u2014"}</td>
                  <td className="p-3">Replacing gas heat only: $250 for 2 to 2.5 tons, $350 for 3 to 3.5 tons, $450 for 4 to 5 tons.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Marietta Power</td>
                  <td className="p-3 font-semibold">$150</td>
                  <td className="p-3 font-semibold">$250</td>
                  <td className="p-3">Replacing gas only. Dual fuel is allowed. $500 if you do both at the same time. Sign the city&apos;s contract before installation.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500 mb-6">
            The Central Georgia, Southern Rivers, Mitchell, Habersham, and Marietta water heater rebates are written for electric water heaters in general, so ask whether your heat pump model qualifies. If your utility isn&apos;t listed, ask it directly. Amounts can change without notice.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">TVA-served Georgia communities</h3>
          <p className="text-gray-700 leading-relaxed">
            Local power companies in parts of Georgia distribute TVA power and participate in the region-wide TVA EnergyRight program instead: <strong>$500{"\u2013"}$800</strong> for ducted heat pumps by SEER2 tier, <strong>$800</strong> for mini splits, and <strong>$1,500</strong> for geothermal. The heat pump rebates require an installer from TVA&apos;s Quality Contractor Network. Chattanooga&apos;s EPB says they only cover replacing electric equipment, so if you heat with gas, check with your local power company first. TVA also takes <strong>$900</strong> off a heat pump water heater with a coupon you request before you buy. If your electric bill comes from a TVA-served utility, see our{" "}
            <Link href="/heat-pumps/utilities/tva-energyright" className="text-brand-600 hover:underline">complete TVA EnergyRight guide</Link>.
          </p>
        </div>
      </section>

      {/* 8. LOCAL PROGRAMS — SKIPPED: city utility rebates are in the co-op and city table above */}

      {/* 9. STACKING */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How programs stack in Georgia</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Per GEFA&apos;s official FAQ, state rebates <strong>can be combined with utility rebates</strong> (Georgia Power HEIP or EMC programs), but not for the same single upgrade. Different upgrades within the same home can draw from different programs. HER and HEAR cannot be combined on the same upgrade either. These rebates are treated as purchase price reductions {"\u2014"} <strong>not taxable income</strong>. Because HEAR no longer covers heat pumps, the scenarios below are built on HER plus utility rebates; the HER tiers split at 80% AMI.
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">At or above 80% AMI {"\u2014"} heat pump project (HER path)</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>HER whole-home rebate: up to $2,000 (20%+ energy savings) or $4,000 (35%+), and no more than 50% of the cost</li>
                <li>Georgia Power HEIP, only for upgrades HER doesn&apos;t pay for, such as a heat pump water heater (up to $1,200) plus the Home Comfort Bundle (up to $1,850): capped at $2,500 a year</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Maximum with Georgia Power: ~$4,500{"\u2013"}$6,500 (co-op rebates are smaller)</p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-2">Under 80% AMI {"\u2014"} whole-home package (HER path)</p>
              <ul className="text-sm text-green-900 space-y-1">
                <li>HER whole-home rebate: up to $10,000 (20%+ energy savings) or $16,000 (35%+), and no more than 98% of the cost</li>
                <li>Georgia Power HEIP, only for upgrades HER doesn&apos;t pay for: capped at $2,500 a year</li>
                <li>Weatherization Assistance Program: free measures if income-qualified</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Maximum with Georgia Power: ~$12,500{"\u2013"}$18,500 (co-op rebates are smaller)</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">You already have an approved HEAR reservation</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Approved reservations: up to $14,000 per household</li>
                <li>Stackable with utility rebates on different upgrades</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Questions about your reservation: call (877) 348-5237</p>
            </div>
          </div>

          <div className="bg-gray-100 rounded-lg p-5">
            <p className="font-semibold text-gray-900 mb-1">What you&apos;ll actually pay</p>
            <p className="text-sm text-gray-700">On a <strong>$12,000{"\u2013"}$18,000</strong> whole-home heat pump project, HER alone leaves about <strong>$240{"\u2013"}$8,000</strong> to pay under 80% AMI, or <strong>$8,000{"\u2013"}$16,000</strong> at or above 80% AMI. The low end is a $12,000 project that saves 35%, and the high end is an $18,000 project that saves 20%. Georgia Power rebates on other upgrades can take off up to $2,500 more. Some co-ops, such as Jackson EMC and Southern Rivers Energy, offer loans for energy upgrades.</p>
          </div>
        </div>
      </section>

      {/* 10. WEATHERIZATION */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Weatherization Assistance Program</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Georgia&apos;s Weatherization Assistance Program (WAP), also run by GEFA through local Community Action Agencies, provides <strong>free</strong> energy efficiency improvements to households earning at or below 200% of the federal poverty level. An energy audit decides what gets installed, and heating and air conditioning improvements are on the list.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Services include energy audits, insulation, air/duct sealing, and HVAC improvements at no cost to the homeowner. Waiting lists may exist due to high demand. Apply through your local Community Action Agency.
          </p>
          <div className="bg-green-50 border border-green-200 rounded-lg p-5">
            <p className="font-semibold text-green-800 mb-1">✓ Best candidates for Georgia heat pump rebates</p>
            <p className="text-sm text-green-900">Households under 80% AMI (up to $16,000 through HER, plus free WAP measures if income-qualified), homeowners replacing gas or propane heat through HER, Georgia Power customers replacing an electric furnace (up to $1,500) or adding a mini split (up to $500), and co-op members whose utility pays for switching from gas.</p>
          </div>
        </div>
      </section>

      {/* 11. CLIMATE */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Georgia&apos;s climate and heat pump performance</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Georgia&apos;s energy code uses the 2015 national county map. It puts the coast and far south, including Savannah, in Climate Zone 2A, most of the state, including Atlanta and Augusta, in Zone 3A, and 22 north Georgia counties in Zone 4A. Winters are mild enough in most of the state that a standard heat pump works without a cold-climate model.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">ASHRAE design temperatures</h3>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">City</th>
                  <th className="text-left p-3 font-semibold">Winter design (99.6%)</th>
                  <th className="text-left p-3 font-semibold">Summer design (0.4%)</th>
                  <th className="text-left p-3 font-semibold">IECC zone</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Atlanta</td>
                  <td className="p-3 font-semibold">21.7°F</td>
                  <td className="p-3">93.7°F</td>
                  <td className="p-3">3A</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Augusta</td>
                  <td className="p-3 font-semibold">~23°F</td>
                  <td className="p-3">~98°F</td>
                  <td className="p-3">3A</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Savannah</td>
                  <td className="p-3 font-semibold">~27°F</td>
                  <td className="p-3">~96°F</td>
                  <td className="p-3">2A</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
            Atlanta&apos;s winter design temperature of <strong>21.7°F</strong> means outdoor air drops below that level for only about 35 hours in a typical year. Because a heat pump also does your cooling, compare SEER2 ratings as well as heating ratings.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Variable-speed (inverter-driven) heat pumps are strongly recommended for Georgia&apos;s humid climate. They run at lower speeds for longer periods, pulling more moisture from the air {"\u2014"} critical for comfort in a state where latent humidity loads are substantial. The federal minimum for split-system heat pumps is <strong>14.3 SEER2</strong> and <strong>7.5 HSPF2</strong>.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Per the 2020 EIA Residential Energy Consumption Survey, Georgia homes split nearly evenly between natural gas (47%) and electricity (46%), with propane at 5%. Metro Atlanta heavily favors natural gas. Rural and coastal areas rely more on electric resistance heating and propane. If you&apos;re also considering battery storage, see our <Link href="/battery" className="text-brand-600 hover:underline">guide to home batteries in 2026</Link>.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
            <p className="font-semibold text-blue-800 mb-1">Compare the price against two systems, not one</p>
            <p className="text-sm text-blue-900">A heat pump replaces both your furnace and your air conditioner. If your air conditioner is near the end of its life, compare a heat pump&apos;s price with the cost of replacing both.</p>
          </div>
        </div>
      </section>

      {/* 12. HOW TO APPLY */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How to apply for Georgia heat pump rebates</h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <p className="font-semibold text-gray-900">Check income eligibility</p>
                <p className="text-sm text-gray-700">Visit <a href="https://energyrebates.georgia.gov" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">energyrebates.georgia.gov</a> to determine your AMI tier. HER is open to all income levels; your tier sets the rebate amount. (HEAR now covers only electrical wiring and panel upgrades done alongside an HER project.)</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <p className="font-semibold text-gray-900">Find a GEFA-approved contractor</p>
                <p className="text-sm text-gray-700">HER and HEAR both require a program-approved contractor. The state&apos;s list is on energyrebates.georgia.gov.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <p className="font-semibold text-gray-900">Get a home energy assessment</p>
                <p className="text-sm text-gray-700">Every HER project starts with a home energy assessment by that contractor, which shows which upgrades could reach the 20% savings HER requires. Ask first whether the assessment costs extra.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                4
              </div>
              <div>
                <p className="font-semibold text-gray-900">Complete the project and claim rebates</p>
                <p className="text-sm text-gray-700">HER rebates go to your contractor, who passes the savings on to you. Apply for Georgia Power&apos;s $1,500 conversion rebate within 60 days of your paid invoice. Its mini split and water heater discounts come off at the sale. Call your co-op or city utility before any work starts, because Jackson EMC, Southern Rivers, and Marietta Power ask for that. If your HER energy audit finds eligible electrical work, your contractor can help you use HEAR for it.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. WHAT TO WATCH */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What to watch for</h2>
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">HEAR money is almost gone</p>
              <p className="text-sm text-gray-600 mt-1">The state&apos;s dashboard showed $1.1 million in HEAR funds available on December 21, 2026, after $63.7 million paid and $25.3 million reserved for approved projects. Ask your contractor whether money is left before you plan around HEAR.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">IRA funding runway</p>
              <p className="text-sm text-gray-600 mt-1">Georgia&apos;s HEAR and HER programs are funded through September 2031 or until funds are exhausted. However, future Congressional action could modify IRA appropriations. Once funding runs out, these rebates end with no guarantee of renewal.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">GEFA contractor availability</p>
              <p className="text-sm text-gray-600 mt-1">Both HEAR and HER require GEFA-approved contractors. As demand increases, scheduling may take longer. Getting on a contractor&apos;s calendar early {"\u2014"} especially before summer cooling season {"\u2014"} improves your timeline.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">EMC program changes</p>
              <p className="text-sm text-gray-600 mt-1">Central Georgia EMC&apos;s rebates run through December 31, 2026, and Sawnee EMC wants 2026 rebate requests by December 31. Neither has posted 2027 amounts that we found. Other co-ops can change their rebates at any time, so check with yours before you commit to a project.</p>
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
              <Link href="/heat-pumps/states/nc" className="text-brand-600 hover:underline">
                North Carolina Heat Pump Rebates
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/fl" className="text-brand-600 hover:underline">
                Florida Heat Pump Rebates
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/al" className="text-brand-600 hover:underline">
                Alabama Heat Pump Rebates
              </Link>
            </li>
            <li>
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
                Federal Heat Pump Tax Credits {"\u2014"} What Changed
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
              <strong>Disclaimer:</strong> This page covers the main statewide, utility, and IRA heat pump incentives available to Georgia homeowners in 2026. It does not calculate savings, guarantee eligibility, or represent any incentive program. Georgia&apos;s EMCs and city utilities each set their own rebate terms. We cover the ones we could confirm but cannot list every program. We verify status regularly but programs can change without notice. Always confirm current amounts and eligibility with GEFA, Georgia Power, your EMC, and your contractor before making decisions.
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

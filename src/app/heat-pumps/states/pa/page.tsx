import Link from "next/link";
import type { Metadata } from "next";
import { incentives, formatDate } from "@/data/incentives";
import StatusCard from "@/components/StatusCard";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "Pennsylvania Heat Pump Rebates 2026: Up to $1,500 by Utility | Home Energy Basics",
  description:
    "Five large Pennsylvania utilities now pay air-source heat pump rebates, from $80 to $1,500. See each utility's amounts, deadlines, and what opens in 2027.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/pa",
  },
  openGraph: {
    title: "Pennsylvania Heat Pump Rebates 2026: Up to $1,500 by Utility",
    description:
      "Five large Pennsylvania utilities now pay air-source heat pump rebates, from $80 to $1,500. See each utility's amounts, deadlines, and what opens in 2027.",
    url: "https://homeenergybasics.com/heat-pumps/states/pa",
    type: "article",
    publishedTime: "2026-03-22T16:55:34-05:00",
    modifiedTime: `${incentives.PA.lastUpdated}T00:00:00Z`,
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What heat pump rebates are available in Pennsylvania in 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on your utility. FirstEnergy (Met-Ed, Penelec, Penn Power, West Penn Power) pays $750\u2013$1,000 for a ducted heat pump, $750 for a mini-split, and $1,500 when either replaces working electric resistance heat. UGI Electric pays $500 for an air-source heat pump and up to $1,500 for a mini-split. PPL pays $225\u2013$325, or $350\u2013$475 for households at or below 250% of the federal poverty level. PECO pays $200\u2013$300 for a ducted heat pump and $150\u2013$300 for a mini-split. Duquesne Light takes $215 off a ducted heat pump and $80 off a mini-split at purchase. Penn Energy Savers (HEAR/HOMES) has not opened; its site lists spring 2027. The Philadelphia-area EAP fall rebate closed to new contracts on November 13, 2026. Federal 25C/25D credits ended December 31, 2025. Also available: the PHFA HEELP loan (1% APR), the KEEP loan, PA Weatherization Assistance, LIHEAP, and, in Philadelphia, the Energy Authority\u2019s Built to Last (waitlist) program.",
      },
    },
    {
      "@type": "Question",
      name: "Can I stack utility rebates with Penn Energy Savers in Pennsylvania?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes in principle \u2014 utility rebates and Penn Energy Savers draw on different funding sources. Today only the utility side is open. Penn Energy Savers lists a spring 2027 launch. HEELP and KEEP loans are available now and stack with utility rebates. Total incentives generally cannot exceed total project cost.",
      },
    },
    {
      "@type": "Question",
      name: "What is the Penn Energy Savers program?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Penn Energy Savers is Pennsylvania\u2019s IRA-funded rebate program (HEAR/HOMES), allocated $258.9 million (about $129 million each for HEAR and HOMES). When launched, HEAR will cover up to 100% of costs for households below 80% AMI (heat pump cap $8,000) and 50% of costs for households at 81\u2013150% AMI. DEP estimates it will serve 12,000\u201316,000 residents. Federal rules don\u2019t let HEAR pay to replace gas, oil, or propane heat. It has not opened yet. The program\u2019s site lists a spring 2027 launch, and a limited pilot is planned first.",
      },
    },
    {
      "@type": "Question",
      name: "When do Pennsylvania Act 129 utility rebates expire?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Act 129 Phase V runs June 1, 2026 through May 31, 2031 and covers PECO, PPL, Duquesne Light, and FirstEnergy. Each utility sets its own amounts and can change them or run out of funds. PECO must receive applications within 90 days of purchase or installation. PPL requires a postmark within 180 days of installation. FirstEnergy\u2019s product pages say 90 days from purchase and its form says 180, so apply within 90. Duquesne Light\u2019s discount comes off at purchase. UGI Electric runs a separate voluntary program outside Act 129.",
      },
    },
    {
      "@type": "Question",
      name: "Do I need a cold-climate heat pump in Pennsylvania?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "For most of Pennsylvania, yes. Philadelphia (14\u00b0F design temp) can work with standard equipment, but Pittsburgh, Scranton, and Erie (5\u20139\u00b0F design temps) need cold-climate rated heat pumps. Look for ENERGY STAR Cold Climate certification \u2014 these maintain at least 70% capacity at 5\u00b0F. Hybrid/dual-fuel systems are common in PA and make particular sense in colder regions.",
      },
    },
    {
      "@type": "Question",
      name: "Who administers Pennsylvania\u2019s heat pump programs?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Utility rebates are administered by each electric utility, most of them under the state\u2019s Act 129 program. Penn Energy Savers (HEAR/HOMES) is administered by the PA Department of Environmental Protection. The HEELP loan is administered by the PA Housing Finance Agency. There is no single statewide rebate program \u2014 your utility territory is the primary variable.",
      },
    },
  ],
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Pennsylvania Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-22T16:55:34-05:00",
  dateModified: `${incentives.PA.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/pa",
};

export default function PennsylvaniaPage() {
  const paIncentive = incentives.PA;
  const formattedDate = formatDate(paIncentive.lastVerified);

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
            {" "}/ Pennsylvania
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Pennsylvania Heat Pump Rebates &amp; Incentives (2026)
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Five large Pennsylvania electric utilities and some rural co-ops have heat pump rebates open. FirstEnergy pays <strong>$750&ndash;$1,000</strong> for a ducted heat pump, or <strong>$1,500</strong> if it replaces working electric resistance heat. UGI Electric pays <strong>$500</strong>, PPL <strong>$225&ndash;$475</strong>, PECO <strong>$200&ndash;$300</strong>, and Duquesne Light takes <strong>$215</strong> off at purchase. Federal tax credits ended December 31, 2025, and Penn Energy Savers is listed for spring 2027. This guide covers all major Pennsylvania heat pump incentives available in 2026, including each utility&apos;s current amounts, the 1% HEELP loan, and what to watch for. Here&apos;s what&apos;s actually available.
          </p>
          <p className="text-sm text-gray-500">
            {paIncentive.lastUpdated === paIncentive.lastVerified ? (
              <>Updated and sources last checked {formattedDate}</>
            ) : (
              <>Updated {formatDate(paIncentive.lastUpdated)} · Sources last checked {formattedDate}</>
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
          <StatusCard incentive={paIncentive} />
        </div>
      </section>

      {/* 3. SHORT VERSION */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">The short version</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">&#10003; Five large utilities and some co-ops pay heat pump rebates</p>
              <p className="text-sm text-green-900">FirstEnergy: $750&ndash;$1,000, or $1,500 when replacing working electric resistance heat. UGI Electric: $500, or up to $1,500 for a mini-split. PPL: $225&ndash;$475. PECO: $150&ndash;$300. Duquesne Light: $80&ndash;$215 off at purchase.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">&#10003; Low-interest loans available now</p>
              <p className="text-sm text-green-900">HEELP: $1,000&ndash;$10,000 at 1% fixed APR for 10 years, with income limits. KEEP: $2,500&ndash;$25,000 at 4.99%&ndash;7.99%, depending on the term. Both are open today and stack with utility rebates.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">&#10003; Income-based help is unaffected</p>
              <p className="text-sm text-green-900">Weatherization Assistance (at or below 200% FPL), LIHEAP crisis grants (season open through April 23, 2027), and Philadelphia&apos;s Built to Last never ran on Act 129 money. Built to Last has a long waitlist.</p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <p className="font-semibold text-red-800 mb-1">&#10007; Federal tax credits expired</p>
              <p className="text-sm text-red-900">Section 25C ($2,000/year for heat pumps) and Section 25D (30% for geothermal) both ended December 31, 2025. Equipment installed in 2026 does not qualify even if purchased in 2025.</p>
            </div>
            <div className="md:col-span-2 bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">&#9888; Penn Energy Savers: listed for spring 2027</p>
              <p className="text-sm text-amber-900">Pennsylvania was allocated $258.9 million in HEAR/HOMES funding. The program&apos;s site now lists a spring 2027 launch, with a limited pilot first. Its income tiers stop at 150% of Area Median Income (AMI). Federal rules don&apos;t let HEAR pay to replace gas, oil, or propane heat. Do not sign contracts that depend on this money until the program opens.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEDERAL EXPIRED */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Federal tax credits: both expired</h2>
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <p className="text-red-900 leading-relaxed">
              <strong>Section 25C</strong> (Energy Efficient Home Improvement Credit) and <strong>Section 25D</strong> (Residential Clean Energy Credit) both terminated for any property placed in service after December 31, 2025. The One Big Beautiful Bill Act (OBBBA), signed July 4, 2025, accelerated the sunset of both credits seven to nine years early. A heat pump purchased in 2025 but installed in January 2026 <strong>does not qualify</strong> &mdash; the &quot;placed in service&quot; date is the controlling event. For more details, see our{" "}
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
                federal heat pump tax credit explainer
              </Link>.
            </p>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            Section 25C previously provided <strong>30% of project costs up to $2,000 per year</strong> for heat pumps and heat pump water heaters. Section 25D provided <strong>30% with no dollar cap</strong> for geothermal heat pump systems.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Homeowners who completed qualifying installations on or before December 31, 2025 can still claim the credit on their 2025 tax return using IRS Form 5695. Unused Section 25D credits from prior years can carry forward.
          </p>
        </div>
      </section>

      {/* 5. PENN ENERGY SAVERS / HEAR */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Penn Energy Savers (HEAR/HOMES) &mdash; expected spring 2027</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Pennsylvania was allocated <strong>$258.9 million</strong> (about $129 million each for HEAR and HOMES). Program administrators have been hired &mdash; EGIS BLN for HEAR (December 2025) and Resource Innovations for HOMES (August 2025). As of December 22, 2026 <strong>the program has not opened</strong>. Its site lists a spring 2027 launch, and a limited pilot is planned first. The Department of Environmental Protection (DEP) has been adjusting the program to federal guidance issued June 1, 2026. DEP estimates the program will serve 12,000&ndash;16,000 residents.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">HEAR rebate amounts (when live)</h3>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Income tier</th>
                  <th className="text-left p-3 font-semibold">Coverage</th>
                  <th className="text-left p-3 font-semibold">Heat pump cap</th>
                  <th className="text-left p-3 font-semibold">Household cap</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Below 80% AMI</td>
                  <td className="p-3">100% of costs</td>
                  <td className="p-3 font-semibold">$8,000</td>
                  <td className="p-3 font-semibold">$14,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">81&ndash;150% AMI</td>
                  <td className="p-3">50% of costs</td>
                  <td className="p-3 font-semibold">$8,000</td>
                  <td className="p-3 font-semibold">$14,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3 text-gray-500">Above 150% AMI</td>
                  <td className="p-3 text-gray-500" colSpan={3}>No rebates listed by the program</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>If you heat with gas, oil, or propane:</strong> the federal rules changed in 2026. HEAR can pay to replace electric equipment with more efficient electric equipment, but it won&apos;t pay to replace a gas, oil, or propane system. The rules do let you keep that system and add a heat pump. Pennsylvania hasn&apos;t published its own rules yet. HOMES has no fuel rule.
          </p>

          <p className="text-gray-700 leading-relaxed mb-4">
            The OBBBA did <strong>not</strong> rescind HEAR/HOMES funding. These are direct federal grants to states, not tax code provisions. Funds remain available until depleted or September 30, 2031. Sign up for updates at{" "}
            <a href="https://www.pennenergysavers.com" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">pennenergysavers.com</a>.
          </p>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
            <p className="font-semibold text-amber-800 mb-1">&#9888; Common mistake: signing contracts contingent on Penn Energy Savers</p>
            <p className="text-sm text-amber-900">Penn Energy Savers cannot fund work completed or equipment purchased before application approval. Do not rely on contractor marketing about HEAR amounts until the program officially opens. Verify directly with the PA Department of Environmental Protection.</p>
          </div>
        </div>
      </section>

      {/* 6. UTILITY PROGRAMS */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Utility rebates &mdash; five large utilities and some co-ops</h2>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-amber-800 mb-1">&#9888; Rules differ by utility, so check before you buy</p>
            <p className="text-sm text-amber-900">PECO, PPL, Duquesne Light, and FirstEnergy run their rebates under Act 129 Phase V (June 1, 2026 through May 31, 2031). UGI Electric is too small to fall under Act 129 and runs its own voluntary program. Efficiency minimums, size minimums, and deadlines all differ. Amounts below were checked December 22, 2026.</p>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            The amount you receive depends on your electric utility. Here is what each one pays.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">PECO (Philadelphia area &mdash; ~1.6M customers)</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            PECO&apos;s rebates cover equipment purchased or installed <strong>on or after June 1, 2026</strong>. Applications must be received within 90 days of purchase or installation. PECO&apos;s mini-split form excludes new construction. EAP&apos;s separate seasonal rebate, covered below, can be combined with PECO rebates when a round is open.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Equipment</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">ENERGY STAR air-source heat pump (SEER2 15.2&ndash;17.0, EER2 11.0, HSPF2 7.8+)</td>
                  <td className="p-3 font-semibold">$200</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">ENERGY STAR air-source heat pump (SEER2 17.1+, EER2 11.0, HSPF2 7.8+)</td>
                  <td className="p-3 font-semibold">$300</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">ENERGY STAR ductless mini-split heat pump (SEER2 15.2&ndash;17.0, EER2 11.0, HSPF2 7.8+)</td>
                  <td className="p-3 font-semibold">$150</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">ENERGY STAR ductless mini-split heat pump (SEER2 17.1+, EER2 11.0, HSPF2 7.8+)</td>
                  <td className="p-3 font-semibold">$300</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">ENERGY STAR heat pump water heater</td>
                  <td className="p-3 font-semibold">$350</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">ENERGY STAR central air conditioning</td>
                  <td className="p-3 font-semibold">up to $200</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump / central A/C maintenance</td>
                  <td className="p-3 font-semibold">up to $50</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">ECM fan motor</td>
                  <td className="p-3 font-semibold">$50</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">PPL Electric Utilities (eastern/central PA &mdash; ~1.4M customers)</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            PPL published its Phase V rebate schedule on <strong>June 1, 2026</strong> (Docket M-2025-3057329). Base rebates are lower than Phase IV, but households at or below <strong>250% of the federal poverty level</strong> qualify for enhanced amounts, and households at 0&ndash;200% FPL can access no-cost upgrades through WRAP. Applications must be postmarked within 180 days of installation.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Equipment</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Ducted ASHP Tier 1 (SEER2 &#8805;15.2, EER2 &#8805;11.7, HSPF2 &#8805;7.8)</td>
                  <td className="p-3 font-semibold">$225 standard / $350 enhanced (&#8804;250% FPL)</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ducted ASHP Tier 2 (SEER2 &#8805;16.3, EER2 &#8805;12.9, HSPF2 &#8805;8.2)</td>
                  <td className="p-3 font-semibold">$325 standard / $475 enhanced</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Mini-split heat pump (SEER2 &#8805;15.2, EER2 &#8805;11.7, HSPF2 &#8805;7.8)</td>
                  <td className="p-3 font-semibold">$225 standard / $350 enhanced</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump water heater (UEF &#8805;3.3)</td>
                  <td className="p-3 font-semibold">$400 standard / $500 enhanced</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ground-source heat pump</td>
                  <td className="p-3 font-semibold">$500</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Multi-measure bonus (insulation/air sealing + two major measures)</td>
                  <td className="p-3 font-semibold">$350, enhanced tier only</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Duquesne Light (Pittsburgh area &mdash; ~600K customers)</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Duquesne Light&apos;s rebates came back on August 1, 2026 as <strong>instant discounts</strong>. A participating contractor has to buy and install the equipment. The discount comes off at purchase, so there is no application to file. Ask for it in writing on the quote. The program runs through May 31, 2031 or until funding runs out.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Equipment</th>
                  <th className="text-left p-3 font-semibold">Discount</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Ducted air-source heat pump, under 5.4 tons (SEER2 &#8805;16.3, HSPF2 &#8805;8.2, and EER2 &#8805;12.0 for a split system or &#8805;11.7 for a packaged one)</td>
                  <td className="p-3 font-semibold">$215</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ductless mini-split heat pump (SEER2 &#8805;15.2, EER2 &#8805;11.7, HSPF2 &#8805;7.8)</td>
                  <td className="p-3 font-semibold">$80</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump water heater, under 120 gallons (see the note below on ratings)</td>
                  <td className="p-3 font-semibold">$150</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-6">
            For water heaters, Duquesne Light&apos;s December 2026 table asks for an efficiency rating (UEF) of at least 3.30 for 120-volt and split-system models and 2.20 for 240-volt models. Its August table had those two numbers the other way round. Choose a model rated 3.30 or higher, or have your contractor confirm the rating first.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">FirstEnergy &mdash; Met-Ed, Penelec, Penn Power, West Penn Power</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            FirstEnergy now pays the largest ducted heat pump rebates of the five utilities, for equipment purchased and installed on or after June 1, 2026. Small systems do not qualify: a ducted heat pump must be at least 2.75 tons and a mini-split at least 1.5 tons.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Equipment</th>
                  <th className="text-left p-3 font-semibold">Minimum efficiency</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Ducted heat pump, &quot;Efficient&quot; (split system)</td>
                  <td className="p-3">SEER2 16 / EER2 10 / HSPF2 8.5</td>
                  <td className="p-3 font-semibold">$750</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ducted heat pump, &quot;Most Efficient&quot; (split system)</td>
                  <td className="p-3">SEER2 17 / EER2 11 / HSPF2 9.0</td>
                  <td className="p-3 font-semibold">$1,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ductless mini-split heat pump</td>
                  <td className="p-3">SEER2 18 / EER2 12 / HSPF2 9.5</td>
                  <td className="p-3 font-semibold">$750</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Ducted heat pump replacing electric resistance heat</td>
                  <td className="p-3">Same as &quot;Efficient&quot;</td>
                  <td className="p-3 font-semibold">$1,500</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Mini-split replacing electric resistance heat</td>
                  <td className="p-3">Same as mini-split</td>
                  <td className="p-3 font-semibold">$1,500</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Geothermal heat pump, 3 tons or larger</td>
                  <td className="p-3">EER and COP minimums vary by type</td>
                  <td className="p-3 font-semibold">$3,750</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump water heater, 50 gallons or less</td>
                  <td className="p-3">ENERGY STAR certified</td>
                  <td className="p-3 font-semibold">$500</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            The <strong>$1,500</strong> rebates require that the electric resistance heat is your main heating system and still works. Each product can get one FirstEnergy rebate, so the $1,500 replaces the standard amount. FirstEnergy&apos;s product pages say to apply within 90 days of purchase, while its application form says 180 days, so apply within 90 to be safe. Households at or below 150% of the federal poverty level can get enhanced amounts, which the form does not list. Call 866-787-5237 to ask.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">UGI Electric (northeastern PA)</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            UGI Electric (Luzerne and Wyoming counties) pays rebates on ENERGY STAR equipment after installation, with an online or mail-in application. Its program is voluntary rather than part of Act 129.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Equipment</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Air-source heat pump (SEER 15.2+)</td>
                  <td className="p-3 font-semibold">$500</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Mini-split heat pump, per ton (SEER2 &#8805;15.2 / &#8805;18.1 / &#8805;20)</td>
                  <td className="p-3 font-semibold">$175 / $250 / $300 per ton, up to $1,500</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Central air conditioner (SEER 15.2+)</td>
                  <td className="p-3 font-semibold">$300</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump water heater</td>
                  <td className="p-3 font-semibold">$500</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Rural electric co-ops</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            If a co-op sends your electric bill, the five programs above don&apos;t apply to you. Each co-op sets its own rebates. <strong>Claverack</strong> gives a <strong>$100</strong> bill credit for an ENERGY STAR air-source or geothermal heat pump and <strong>$50</strong> for a heat pump water heater, bought in the current calendar year. <strong>Tri-County</strong> pays <strong>15% of the cost, up to $175</strong>, for an ENERGY STAR heat pump, mini-split, or hybrid water heater, with a $225 limit per member while funds last. We haven&apos;t confirmed amounts at the other co-ops, so call yours before you buy.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">EAP HVAC rebate (Philadelphia area) &mdash; fall 2026 round closed</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            The Electrical Association of Philadelphia runs a separate, seasonal instant-rebate program through participating contractors. It is a trade-association program, not a utility rebate, and it <strong>can be combined with PECO rebates</strong> but not with manufacturer rebates. The fall 2026 round paid <strong>$500&ndash;$1,400</strong> for a ducted heat pump, <strong>$250</strong> for a single-zone mini-split or <strong>$200 per zone</strong> for a multizone system, and an extra <strong>$250</strong> for dual-fuel systems. Contracts had to be signed by November 13, 2026, and EAP&apos;s program page lists no 2027 round as of December 22, 2026.
          </p>

          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>Note about gas utilities:</strong> Philadelphia Gas Works (PGW) and Columbia Gas of PA do <strong>not</strong> offer electric heat pump rebates. PGW&apos;s EnergySense program covers gas furnaces and boilers only.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
            <p className="font-semibold text-blue-800 mb-1">In Pennsylvania, your utility matters more than your income</p>
            <p className="text-sm text-blue-900">For a ducted heat pump, a FirstEnergy customer gets <strong>$750&ndash;$1,000</strong>, a UGI customer <strong>$500</strong>, a PECO customer <strong>$200&ndash;$300</strong>, and a Duquesne Light customer <strong>$215</strong>. Income matters most at PPL, which pays <strong>$350&ndash;$475</strong> instead of <strong>$225&ndash;$325</strong> for households at or below 250% of the federal poverty level.</p>
          </div>
        </div>
      </section>

      {/* 7. LOCAL + FINANCING */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Local programs and state financing</h2>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Philadelphia Energy Authority &mdash; Built to Last</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            PEA&apos;s Built to Last program provides whole-home repairs and energy upgrades &mdash; including heat pumps, HPWH, and induction stoves &mdash; at <strong>100% cost coverage</strong> for low-income homeowners. Homeowners apply through the city&apos;s One Philly Front Door site. The waitlist is long: a fiscal year 2026 board update listed 4,685 applicants.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">PHFA HEELP Loan</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>$1,000&ndash;$10,000 at 1% fixed APR</strong> for 10 years (~$88/month on a $10,000 loan). No prepayment penalties. Income limit: 80% AMI ($84,800 for a household of four), which PHFA may raise to 150% depending on your circumstances. Covers heating and cooling replacements, insulation, air sealing, and windows. Requires a PHFA-approved contractor, and work cannot start until the loan closes.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">KEEP Home Energy Loan</h3>
          <p className="text-gray-700 leading-relaxed">
            <strong>$2,500&ndash;$25,000</strong> at 4.99% for 3 years, 6.99% for 5 years, or 7.99% for 10 years. The maximum depends on your credit score, and the reduced rates last only while funds do. Covers heat pumps, HPWH, insulation, EV chargers. Administered by the National Energy Improvement Fund under the PA Energy Development Authority.
          </p>
        </div>
      </section>

      {/* 8. STACKING */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How programs stack in Pennsylvania</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Utility rebates, EAP&apos;s seasonal program, Penn Energy Savers, and loan programs draw on different funding sources and can generally be combined. Today the utility rebates are open. EAP&apos;s fall round has closed, and Penn Energy Savers has not opened. The HEAR lines apply only if you replace electric heat, or keep your gas, oil, or propane system and add a heat pump. The scenarios below use a typical 3-ton ducted heat pump costing <strong>$10,000&ndash;$14,000</strong>:
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">Above 150% AMI &mdash; PECO territory ($12,000 installed, illustrative)</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>PECO Phase V rebate: up to $300 &mdash; claimable now</li>
                <li>Penn Energy Savers: no rebates listed above 150% AMI</li>
              </ul>
              <p className="font-semibold text-gray-900 mt-2">Claimable today: <span className="text-green-700">up to $300</span></p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">81&ndash;150% AMI &mdash; PECO territory ($12,000 installed, illustrative)</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>PECO Phase V rebate: up to $300 &mdash; claimable now</li>
                <li>HEAR (when launched, 50% of cost): up to $6,000</li>
              </ul>
              <p className="font-semibold text-gray-900 mt-2">Claimable today: <span className="text-green-700">up to $300</span> (plus HEELP/KEEP financing)</p>
              <p className="text-sm text-gray-600">Once Penn Energy Savers opens: potentially up to ~$6,300</p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-2">Below 80% AMI &mdash; PECO territory ($12,000 installed, illustrative)</p>
              <ul className="text-sm text-green-900 space-y-1">
                <li>PECO Phase V rebate: up to $300 &mdash; claimable now</li>
                <li>HEAR (when launched, 100% of cost): up to $8,000</li>
                <li>PEA Built to Last (Philadelphia): potential full coverage, but expect a long wait</li>
              </ul>
              <p className="font-semibold text-gray-900 mt-2">Claimable today: <span className="text-green-700">up to $300</span>. Weatherization Assistance may also cover work.</p>
              <p className="text-sm text-gray-600">Once Penn Energy Savers opens: potentially up to ~$8,300 (capped at project cost)</p>
            </div>
          </div>

          <div className="bg-gray-100 rounded-lg p-5 mb-6">
            <p className="font-semibold text-gray-900 mb-1">What you&apos;ll actually pay</p>
            <p className="text-sm text-gray-700">On a $10,000&ndash;$14,000 ducted heat pump, a FirstEnergy customer gets $750&ndash;$1,000 back ($1,500 when replacing working electric resistance heat), a UGI customer $500, a PPL customer $225&ndash;$475, a PECO customer $200&ndash;$300, and a Duquesne Light customer $215 &mdash; helpful, but most of the cost stays out of pocket, offset by financing (HEELP at 1% APR, KEEP) and, for income-qualified households, Weatherization Assistance or, after a long wait, Philadelphia&apos;s Built to Last. If you are income-eligible for Penn Energy Savers (up to $8,000 for a heat pump) and you heat with electricity, waiting for its launch could save the most if your system still works. It cannot reimburse equipment purchased before it opens, and it won&apos;t pay to replace gas, oil, or propane heat.</p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-blue-800 mb-1">Timing: why waiting may pay</p>
            <p className="text-sm text-blue-900">Penn Energy Savers cannot fund work completed before your application is approved, and its site lists a spring 2027 launch. If your household is at or below 150% AMI, you heat with electricity, and your system still works, waiting could be worth up to <strong>$8,000</strong>. HEAR won&apos;t pay to replace gas, oil, or propane heat, so don&apos;t wait for it if that&apos;s your plan. If you are over the income limit or your system is failing, the utility rebates are open now. Mind the deadlines: 90 days at PECO, 180 days at PPL, and 90 days to be safe at FirstEnergy.</p>
          </div>

          <p className="text-xs text-gray-400">
            Pennsylvania has no state tax credit for heat pumps. The stacking scenarios above do not include potential manufacturer rebates, which vary by brand and change frequently.
          </p>
        </div>
      </section>

      {/* 9. WEATHERIZATION */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Pennsylvania Weatherization Assistance Program</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Pennsylvania&apos;s WAP, administered by the Department of Community and Economic Development through local Community Action Agencies, provides <strong>free weatherization services</strong> to households at or below 200% of the federal poverty level. Services are determined by an energy audit and can include heating system replacement if identified as cost-effective.
          </p>
          <p className="text-gray-700 leading-relaxed">
            LIHEAP crisis grants also cover emergency heating system repair or replacement for income-eligible households. The 2026&ndash;27 season runs November 2, 2026 through April 23, 2027, with crisis grants of up to <strong>$1,000</strong>. Contact your local Community Action Agency or call 2-1-1 to apply. Priority is given to elderly, disabled, and families with children.
          </p>
        </div>
      </section>

      {/* 10. CLIMATE */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Pennsylvania climate and heat pump performance</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Pennsylvania spans three IECC climate zones (4A, 5A, and 6A). Outside of the Philadelphia metro area, cold-climate-rated equipment is recommended for reliable performance.
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">City</th>
                  <th className="text-left p-3 font-semibold">Design temp (99%)</th>
                  <th className="text-left p-3 font-semibold">Climate zone</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Philadelphia</td>
                  <td className="p-3 font-semibold">14&#176;F</td>
                  <td className="p-3">4A</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Harrisburg</td>
                  <td className="p-3 font-semibold">11&#176;F</td>
                  <td className="p-3">5A</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Allentown</td>
                  <td className="p-3 font-semibold">9&#176;F</td>
                  <td className="p-3">5A</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Pittsburgh</td>
                  <td className="p-3 font-semibold">5&#176;F</td>
                  <td className="p-3">5A</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Scranton</td>
                  <td className="p-3 font-semibold">5&#176;F</td>
                  <td className="p-3">5A</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Erie</td>
                  <td className="p-3 font-semibold">9&#176;F</td>
                  <td className="p-3">5A</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>Hybrid/dual-fuel systems</strong> (heat pump + gas furnace backup) are common in PA and make particular sense in Pittsburgh and Scranton where design temps hit 5&#176;F.
          </p>

          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>Heating fuel context:</strong> About 52% of PA homes heat with natural gas, 27% with electricity, 12% with heating oil, and 5% with propane. Heating oil and propane households &mdash; concentrated in rural areas and the northern tier &mdash; stand to gain the most from heat pump conversion due to high fuel costs.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6">
            Pennsylvania homeowners considering a heat pump paired with battery storage can review our{" "}
            <Link href="/battery" className="text-brand-600 hover:underline">guide to home batteries</Link>
            {" "}for current economics and incentive details.
          </p>

          <div className="bg-green-50 border border-green-200 rounded-lg p-5">
            <p className="font-semibold text-green-800 mb-1">&#10003; Best candidates for a heat pump in Pennsylvania</p>
            <p className="text-sm text-green-900">Heating oil or propane users in rural PA and the northern tier &mdash; fuel cost savings alone can justify the switch, with no rebate required. Households below 80% AMI that heat with electricity, who will benefit most when Penn Energy Savers launches. Households at or below 200% of the federal poverty level may qualify for Weatherization Assistance today. Homeowners with aging electric resistance heat &mdash; heat pumps cut electricity use by 30&ndash;50%, and FirstEnergy pays $1,500 for the switch if the old system still works. Income-qualified homeowners with electric heat who can wait: Penn Energy Savers cannot reimburse equipment bought before it launches.</p>
          </div>
        </div>
      </section>

      {/* 11. HOW TO APPLY */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How to apply for Pennsylvania incentives</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Five large Pennsylvania utilities and some rural co-ops are paying heat pump rebates right now. Here is the path:
          </p>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
              <div>
                <p className="font-semibold text-gray-900">Identify your electric utility</p>
                <p className="text-sm text-gray-700">Check your electric bill &mdash; PECO, PPL, Duquesne Light, Met-Ed, Penelec, Penn Power, West Penn Power, UGI Electric, or a rural co-op. Your utility determines your rebate.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
              <div>
                <p className="font-semibold text-gray-900">Check rebate eligibility and get quotes</p>
                <p className="text-sm text-gray-700">Confirm your equipment meets your utility&apos;s efficiency and size minimums before you sign anything. FirstEnergy requires at least 2.75 tons for a ducted heat pump and 1.5 tons for a mini-split. Duquesne Light&apos;s discount only applies if a participating contractor buys and installs the equipment, so get it in writing on the quote.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
              <div>
                <p className="font-semibold text-gray-900">Know the application deadline before you install</p>
                <p className="text-sm text-gray-700">PECO must receive your application within 90 days of purchase or installation. PPL requires a postmark within 180 days of installation. FirstEnergy&apos;s product pages say 90 days from purchase and its form says 180, so apply within 90. UGI takes applications online or by mail after installation. Duquesne Light has no application.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">4</div>
              <div>
                <p className="font-semibold text-gray-900">Apply for financing if needed</p>
                <p className="text-sm text-gray-700">HEELP (1% APR) and KEEP (4.99%&ndash;7.99%) loans are available in every territory and stack with utility rebates. Apply separately &mdash; loan programs and utility rebates use different funding sources.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. WHAT TO WATCH */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What to watch for in Pennsylvania</h2>
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">IRA funding runway</p>
              <p className="text-sm text-gray-600 mt-1">IRA funding for HEAR and HOMES remains authorized through September 30, 2031 or until depleted. Pennsylvania&apos;s $258.9 million allocation is secure. The OBBBA did not terminate these programs.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Penn Energy Savers launch</p>
              <p className="text-sm text-gray-600 mt-1">The biggest variable for PA heat pump economics. The program&apos;s site lists a spring 2027 launch, with a limited pilot first. Monitor pennenergysavers.com; DEP takes resident questions at RA-EPHomeEngRebates@pa.gov.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">EAP&apos;s next round (Philadelphia area)</p>
              <p className="text-sm text-gray-600 mt-1">EAP&apos;s fall 2026 round closed to new contracts on November 13, 2026, and no 2027 round is posted. The fall round paid up to $1,650, so PECO customers who can wait should check EAP&apos;s program page early in 2027.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Governor Shapiro&apos;s Lightning Plan</p>
              <p className="text-sm text-gray-600 mt-1">Includes Act 129 reform legislation that could significantly expand rebate levels and modernize Pennsylvania&apos;s energy efficiency standards.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 13. FAQ */}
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

      {/* 14. SEE ALSO */}
      <section className="py-8 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-3">See also</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/heat-pumps/states/nj" className="text-brand-600 hover:underline">
                New Jersey Heat Pump Rebates 2026
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/ny" className="text-brand-600 hover:underline">
                New York Heat Pump Rebates 2026
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/md" className="text-brand-600 hover:underline">
                Maryland Heat Pump Rebates 2026
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/de" className="text-brand-600 hover:underline">
                Delaware Heat Pump Rebates 2026
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/oh" className="text-brand-600 hover:underline">
                Ohio Heat Pump Rebates 2026
              </Link>
            </li>
            <li>
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
                Federal Heat Pump Tax Credits Ended &mdash; What It Means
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

      {/* 15. SOURCES */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Sources</h2>
          <ul className="space-y-2 text-sm">
            {paIncentive.sources.map((source: { label: string; url: string }, index: number) => (
              <li key={index}>
                <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 16. DISCLAIMER */}
      <section className="py-8">
        <div className="container-narrow">
          <div className="bg-gray-100 rounded-lg p-6">
            <p className="text-gray-500 text-xs leading-relaxed">
              <strong>Disclaimer:</strong> This page covers the main statewide, utility, and IRA heat pump incentives available to Pennsylvania homeowners in 2026. It does not calculate savings, guarantee eligibility, or represent any incentive program. Pennsylvania&apos;s incentives vary entirely by utility territory &mdash; amounts shown are based on each utility&apos;s published schedules as of December 22, 2026 (Act 129 Phase V began June 1, 2026). Penn Energy Savers has not launched and expected amounts may change when finalized. We verify status regularly but programs can change without notice. Always confirm current amounts and eligibility with your utility, the PA DEP, and your contractor before making decisions.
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

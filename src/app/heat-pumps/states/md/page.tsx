import Link from "next/link";
import type { Metadata } from "next";
import { incentives, formatDate } from "@/data/incentives";
import StatusCard from "@/components/StatusCard";
import JsonLd from "@/components/JsonLd";
import SourceList from "@/components/SourceList";

export const metadata: Metadata = {
  title:
    "Maryland Heat Pump Rebates 2026: Up to $15,000 EmPOWER + Utility Programs | Home Energy Basics",
  description:
    "EmPOWER Maryland offers up to $15,000 for electrification. Instant rebates pay up to $3,000\u2013$5,700 to replace gas, oil or propane heat. Federal credits ended.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/md",
  },
  openGraph: {
    title: "Maryland Heat Pump Rebates 2026",
    description:
      "EmPOWER up to $15,000 for electrification. Potomac Edison Switch-to-Electric up to $5,700. Montgomery County adds $2,500 \u2014 the complete guide to Maryland heat pump incentives after federal credits expired.",
    url: "https://homeenergybasics.com/heat-pumps/states/md",
    type: "article",
    publishedTime: "2026-03-22T16:18:36-05:00",
    modifiedTime: `${incentives.MD.lastUpdated}T00:00:00Z`,
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Maryland Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-22T16:18:36-05:00",
  dateModified: `${incentives.MD.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/md",
};

export default function MarylandPage() {
  const mdIncentive = incentives.MD;
  const formattedDate = formatDate(mdIncentive.lastVerified);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What heat pump rebates are available in Maryland in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Maryland\u2019s main incentive is EmPOWER Maryland, which offers up to $15,000 (or 75% of project cost) for electrification projects through the whole-home pathway \u2014 HPwES at BGE, Pepco and Delmarva, HEIP at SMECO, and a $10,000 cap at Potomac Edison. Without an audit, a cold-climate heat pump that replaces gas, oil or propane heat gets up to $3,000 at BGE, $3,500 at Pepco or Delmarva Power, and up to $5,700 at Potomac Edison. Replacing electric heat pays less. Montgomery County\u2019s Electrify MC adds $2,500 for cold-climate heat pumps. The federal 25C tax credit expired December 31, 2025.",
        },
      },
      {
        "@type": "Question",
        name: "What is EmPOWER Maryland?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "EmPOWER Maryland is a state-mandated energy efficiency program funded by utility ratepayer surcharges. It operates through each utility (BGE, Pepco, Potomac Edison, Delmarva Power, SMECO) \u2014 though Potomac Edison\u2019s whole-home rebate caps at $10,000 rather than $15,000 \u2014 and offers two pathways: the whole-home pathway (up to $15,000 for electrification, run as HPwES at most utilities and as HEIP at SMECO) and midstream HVAC rebates (instant, through contractors, with amounts set by each utility). A $100 energy audit is required for the HPwES pathway.",
        },
      },
      {
        "@type": "Question",
        name: "Has Maryland launched the HEAR/HERO rebate program?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. Maryland was allocated approximately $136.8 million in IRA rebate funding, but neither HEAR nor HERO (the efficiency pathway, formerly HOMES) has launched as of September 2026. MEA cannot confirm a launch date. When HEAR opens, it could provide up to $8,000 for heat pumps for income-qualified households \u2014 requires existing electric equipment or new construction.",
        },
      },
      {
        "@type": "Question",
        name: "Which Maryland utility has the best heat pump rebates?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Potomac Edison pays the most for one cold-climate heat pump that replaces gas, oil or propane heat: $1,700 standard plus up to $4,000, or $5,700 in all. Pepco and Delmarva Power pay $3,500, and BGE pays up to $3,000. SMECO posts no amounts, so ask a participating contractor. The whole-home pathway pays up to $15,000, or $10,000 at Potomac Edison.",
        },
      },
      {
        "@type": "Question",
        name: "Can I stack EmPOWER with Montgomery County rebates?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. EmPOWER utility rebates and Montgomery County\u2019s Electrify MC incentives stack \u2014 they are funded by different sources. A Montgomery County homeowner with Pepco could combine up to $15,000 EmPOWER + $2,500 Electrify MC + $500 HPWH = roughly $18,000 in a best-case scenario.",
        },
      },
      {
        "@type": "Question",
        name: "Do I need a cold-climate heat pump in Maryland?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "For most of Maryland (Baltimore, Annapolis, DC suburbs), a standard heat pump works well \u2014 design temperatures are 13\u201317\u00b0F. For western Maryland (Frederick, Hagerstown, Cumberland), cold-climate models are advisable since design temperatures drop to 8\u201312\u00b0F. BGE, Pepco, Delmarva Power and Potomac Edison pay more for a cold-climate model when it replaces gas, oil or propane heat.",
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
            {" "}/ Maryland
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Maryland Heat Pump Rebates &amp; Incentives (2026)
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Federal tax credits are gone, but Maryland&apos;s EmPOWER program expanded
            significantly in May 2025. Depending on your utility territory and whether you
            qualify for income-based programs, you may be able to offset anywhere from
            a few thousand dollars to <strong>$15,000+</strong> on a heat pump project.
            This guide covers all major Maryland heat pump incentives available in 2026,
            including EmPOWER, Potomac Edison Switch-to-Electric, and Montgomery County
            Electrify MC. Here&apos;s what&apos;s actually available.
          </p>
          <p className="text-sm text-gray-500">
            {mdIncentive.lastUpdated === mdIncentive.lastVerified ? (
              <>Updated and sources last checked {formattedDate}</>
            ) : (
              <>Updated {formatDate(mdIncentive.lastUpdated)} · Sources last checked {formattedDate}</>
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
          <StatusCard incentive={mdIncentive} />
        </div>
      </section>

      {/* 3. Short Version */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">The Short Version</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ EmPOWER Electrification</p>
              <p className="text-sm text-green-900">
                Up to <strong>$15,000</strong> (or 75% of project cost) through the
                whole-home pathway — HPwES at BGE, Pepco and Delmarva, HEIP at SMECO.
                Potomac Edison&apos;s whole-home rebate caps at $10,000. Oil and propane
                conversions now qualify.
              </p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Midstream + Switch-to-Electric</p>
              <p className="text-sm text-green-900">
                No audit needed. A cold-climate heat pump that replaces gas, oil or propane heat
                gets up to <strong>$3,000</strong> at BGE, <strong>$3,500</strong> at Pepco or
                Delmarva Power, and up to <strong>$5,700</strong> at Potomac Edison.
              </p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Total Potential Savings</p>
              <p className="text-sm text-green-900">
                Replacing gas, oil or propane heat: up to $3,000 (one cold-climate heat pump at BGE, any income) to
                ~$17,500 (HPwES + Montgomery County).
                Income-qualified households may pay nothing through LIEEP. Full
                electrification packages can reach ~$18,000+ in total incentives.
              </p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <p className="font-semibold text-red-800 mb-1">✗ Federal Tax Credits Expired</p>
              <p className="text-sm text-red-900">
                Both 25C ($2,000 heat pump) and 25D (30% geothermal) expired Dec 31, 2025.
                No replacement exists.
              </p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 md:col-span-2">
              <p className="font-semibold text-amber-800 mb-1">⚠ $136.8M HEAR/HERO Still Pending</p>
              <p className="text-sm text-amber-900">
                Maryland was allocated $136.8 million in IRA rebates ($68.6M HERO, formerly HOMES + $68.2M
                HEAR). Neither program has launched as of September 2026. MEA cannot confirm a
                date. When HEAR opens, it could add up to $8,000 for income-qualified
                households on top of EmPOWER — requires existing electric equipment or new construction.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Federal Expired + HEAR/HERO Pending */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Federal Tax Credits Are Gone</h2>
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <p className="text-red-900 leading-relaxed">
              The One Big Beautiful Bill Act (signed July 4, 2025) accelerated expiration
              of both <strong>Section 25C</strong> ($2,000/year for heat pumps) and{" "}
              <strong>Section 25D</strong> (30% of geothermal costs). Equipment must have
              been <strong>installed by December 31, 2025</strong> to qualify — purchase
              date doesn&apos;t matter. The only exception: if you completed installation
              in 2025 but couldn&apos;t use the full 25D credit on your 2025 return, you
              can carry unused amounts forward to 2026.{" "}
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
                Full details →
              </Link>
            </p>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">HEAR &amp; HERO Programs — Not Yet Launched</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            Under DOE Program Notice 26-2 (effective May 29, 2026), replacing a gas, propane, or oil
            heating system no longer qualifies for HEAR, and a program that hasn&apos;t launched must
            align with this before it opens. Eligibility now turns on new construction or on the
            home&apos;s existing heating equipment already being electric — replacing electric
            resistance heat with a heat pump is the clearest qualifying case. Programs differ on
            whether replacing an existing heat pump counts, so confirm with yours before committing.
            The notice also requires a home to use rebates for insulation and air sealing before a
            heating or cooling upgrade, unless it already meets a state-specified level.
            Fuel-switching projects can still route to HERO, which sets no fuel condition.
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
            <p className="font-semibold text-amber-800 mb-1">⚠ $136.8 Million Allocated, No Launch Date</p>
            <p className="text-sm text-amber-900 mb-3">
              Maryland was allocated ~$136.8 million in IRA home energy rebates: $68.6M
              for HERO (modeled savings, formerly HOMES) and $68.2M for HEAR (income-qualified
              electrification). Those allocation figures come from DOE, not from MEA, whose own program page
              publishes no dollar amounts. Both pathways received conditional DOE approval,
              and Maryland Environmental Service issued an RFP for a service provider in
              July 2025.
            </p>
            <p className="text-sm text-amber-900">
              <strong>As of September 2026, neither program is accepting applications.</strong>{" "}
              When HEAR launches, income-qualified households (below 80% AMI) could
              receive up to $8,000 for heat pumps and $1,750 for heat pump water heaters — requires existing electric equipment or new construction.
              These are separate from EmPOWER rebates and are expected to stack.
            </p>
          </div>
        </div>
      </section>

      {/* 5. EmPOWER Maryland — Main Program */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">EmPOWER Maryland — The Main Program</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            EmPOWER is Maryland&apos;s state-mandated energy efficiency program, funded
            by utility ratepayer surcharges. Every major utility participates: BGE,
            Pepco, Potomac Edison, Delmarva Power, and SMECO. There are two ways to
            access rebates:
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Path 1: Home Performance with ENERGY STAR (HPwES) — Whole-Home</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            This is the high-value path. A $100 energy audit (subsidized — normally ~$400)
            leads to modeled savings recommendations. As of May 2025, electrification
            projects (converting from fossil fuel to heat pump) qualify for up to{" "}
            <strong>$15,000 or 75% of total project cost</strong>, whichever is less — except at Potomac Edison, where the whole-home cap is <strong>$10,000</strong>.
            Non-electrification improvements cap at $10,000 or 75%. Oil and propane
            systems now qualify — a significant expansion from prior cycles.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Path 2: Midstream HVAC Rebates — Per-Equipment, No Audit</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            Instant rebates applied at the point of sale through participating
            contractors. No energy audit required, and any income qualifies. Each utility sets
            its own amounts, and most pay much more when the heat pump replaces gas, oil or
            propane heat. SMECO posts no amounts, so ask a participating contractor.
          </p>

          <p className="text-gray-700 leading-relaxed mb-4">
            In each box, the first amount is for replacing electric heat and the second is for replacing
            gas, oil or propane heat. A dash means the utility lists no amount.
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Equipment</th>
                  <th className="text-left p-3 font-semibold">BGE</th>
                  <th className="text-left p-3 font-semibold">Pepco</th>
                  <th className="text-left p-3 font-semibold">Delmarva Power</th>
                  <th className="text-left p-3 font-semibold">Potomac Edison</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Cold-climate heat pump</td>
                  <td className="p-3 font-semibold">— / up to $3,000</td>
                  <td className="p-3 font-semibold">— / $3,500</td>
                  <td className="p-3 font-semibold">— / $3,500</td>
                  <td className="p-3 font-semibold">$1,700 / up to $5,700</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Standard heat pump, 16.9+ SEER2</td>
                  <td className="p-3 font-semibold">Up to $1,000 / $2,000</td>
                  <td className="p-3 font-semibold">$1,300 / $2,500</td>
                  <td className="p-3 font-semibold">$975 / $2,500</td>
                  <td className="p-3 font-semibold">Up to $1,500 / $5,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Standard heat pump, 15.2+ SEER2</td>
                  <td className="p-3 font-semibold">Up to $500 / $1,500</td>
                  <td className="p-3 font-semibold">$800 / $2,000</td>
                  <td className="p-3 font-semibold">$600 / $2,000</td>
                  <td className="p-3 font-semibold">Ask</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ductless mini-split, multi-zone</td>
                  <td className="p-3 font-semibold">Up to $500 / $3,000</td>
                  <td className="p-3 font-semibold">$800 / $3,500</td>
                  <td className="p-3 font-semibold">$600 / $3,500</td>
                  <td className="p-3 font-semibold">Up to $800 / $3,800</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ductless mini-split, single-zone</td>
                  <td className="p-3 font-semibold">Up to $400 / —</td>
                  <td className="p-3 font-semibold">$500 / —</td>
                  <td className="p-3 font-semibold">$375 / —</td>
                  <td className="p-3 font-semibold">Ask</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Geothermal (closed loop)</td>
                  <td className="p-3 font-semibold">Up to $3,000 / $5,000</td>
                  <td className="p-3 font-semibold">$3,000 / $5,500</td>
                  <td className="p-3 font-semibold">$2,250 / $5,500</td>
                  <td className="p-3 font-semibold">$7,100</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            Heat pump water heaters get up to $1,600 at BGE, Pepco, Delmarva Power and SMECO, and $1,500 at Potomac
            Edison, or up to $4,000 there if one replaces a gas, oil or propane unit.
          </p>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-amber-800 mb-1">⚠ These Amounts Are for Work Installed by December 31, 2026</p>
            <p className="text-sm text-amber-900">
              BGE and Potomac Edison both give that date, and Potomac Edison needs your application by
              January 6, 2027. When we checked on December 28, 2026, the state hadn&apos;t approved the 2027
              programs yet. SMECO says work installed after December 31 may not qualify until it does.
              Ask your utility before you sign for a 2027 installation.
            </p>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-amber-800 mb-1">⚠ Common Mistake: HPwES and Midstream Don&apos;t Stack</p>
            <p className="text-sm text-amber-900">
              HPwES and midstream are generally either/or for the same equipment. You pick
              one path, not both. HPwES offers higher total caps but requires the $100 audit
              and comprehensive project scope. Midstream is instant and simpler but caps at
              the per-unit amounts above. Decide which path fits your project before signing
              a contract.
            </p>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-5">
            <p className="font-semibold text-green-800 mb-1">✓ Best Candidates for Maryland Rebates</p>
            <p className="text-sm text-green-900">
              Homeowners converting from gas, oil, or propane to a heat pump (electrification
              bonus unlocks the $15,000 HPwES cap, or $10,000 at Potomac Edison). Potomac Edison customers switching from
              fossil fuel (highest per-equipment rebates in the state). Montgomery County
              residents (Electrify MC stacks with EmPOWER). Eastern Shore homeowners on
              propane or fuel oil (largest operating cost savings from switching).
            </p>
          </div>
        </div>
      </section>

      {/* 6. Utility-by-Utility Differences */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Utility-by-Utility Differences</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            The five electric utilities below share the EmPOWER framework above; Washington Gas Light also participates on the gas side. The differences are in whole-home caps, bonus programs and electrification adders.
          </p>

          {/* BGE */}
          <div className="bg-white border border-gray-200 rounded-lg p-5 mb-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">BGE (Baltimore Gas &amp; Electric)</h3>
            <p className="text-sm text-gray-600 mt-1 mb-2">
              Largest utility in Maryland. Baltimore metro + surrounding counties.
            </p>
            <p className="text-sm text-gray-600 mt-1 mb-2">
              <strong>HPwES</strong>: Up to $15,000 electrification / $10,000 non-electrification.{" "}
              <strong>Midstream</strong>: Standard table above. <strong>HPWH</strong>: Up
              to $1,600 via appliance rebate program (instant at Lowe&apos;s/Home Depot or
              mail-in), plus 75% of home-preparation costs up to $1,500.{" "}
              <strong>Electrification</strong>: additional rebates for replacing a gas, oil
              or propane system with electric, in the table above.
            </p>
            <p className="text-sm text-gray-600">
              <strong>Income-qualified</strong>: Limited Income Program — pay $250–$750
              co-pay for up to $5,000–$10,000 in upgrades including HVAC replacement.
            </p>
          </div>

          {/* Pepco */}
          <div className="bg-white border border-gray-200 rounded-lg p-5 mb-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Pepco (Potomac Electric Power)</h3>
            <p className="text-sm text-gray-600 mt-1 mb-2">
              Montgomery County, Prince George&apos;s County, DC suburbs.
            </p>
            <p className="text-sm text-gray-600 mt-1 mb-2">
              <strong>HPwES</strong>: Up to $15,000 electrification. Includes 0% interest
              financing for 24 months option.{" "}
              <strong>Midstream</strong>: Its own amounts, in the table above.{" "}
              <strong>HPWH</strong>: Up to $1,600.{" "}
              <strong>Electrification</strong>: $3,500 for a
              cold-climate heat pump that replaces gas, oil or propane heat.
            </p>
            <p className="text-sm text-gray-600">
              Pepco territory overlaps with Montgomery County&apos;s Electrify MC program
              — these stack (see Local Programs below).
            </p>
          </div>

          {/* Potomac Edison */}
          <div className="bg-green-50 border border-green-200 rounded-lg p-5 mb-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Potomac Edison (FirstEnergy) — Switch-to-Electric Amounts</h3>
            <p className="text-sm text-green-900 mb-3">
              Western Maryland: Frederick, Hagerstown, Cumberland.
            </p>
            <p className="text-sm text-green-900 mb-3">
              <strong>Home Performance</strong>: 75% of eligible costs up to <strong>$10,000</strong> per home — a lower whole-home cap than the $15,000 at BGE, Pepco, Delmarva and SMECO. Potomac Edison has not published whether Switch-to-Electric incentives can be claimed on the same project.
            </p>
            <p className="text-sm text-green-900 mb-3">
              Potomac Edison runs a <strong>Switch-to-Electric Program</strong> that adds a{" "}
              bonus on top of standard midstream rebates. It pays more per heat pump than
              BGE, Pepco or Delmarva Power:
            </p>
            <div className="overflow-x-auto mb-6">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="bg-gray-100">
                    <th className="text-left p-3 font-semibold">Equipment</th>
                    <th className="text-left p-3 font-semibold">Standard</th>
                    <th className="text-left p-3 font-semibold">Switch Adder</th>
                    <th className="text-left p-3 font-semibold">Combined</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b">
                    <td className="p-3">Cold-climate HP</td>
                    <td className="p-3">$1,700</td>
                    <td className="p-3">+$4,000</td>
                    <td className="p-3 font-semibold">$5,700</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3">Standard ASHP</td>
                    <td className="p-3">~$1,500</td>
                    <td className="p-3">+$3,500</td>
                    <td className="p-3 font-semibold">~$5,000</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3">Ductless mini-split</td>
                    <td className="p-3">~$800</td>
                    <td className="p-3">+$3,000</td>
                    <td className="p-3 font-semibold">~$3,800</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3">HPWH</td>
                    <td className="p-3">$1,500</td>
                    <td className="p-3">+$2,500</td>
                    <td className="p-3 font-semibold">$4,000</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3">Electrical make-ready</td>
                    <td className="p-3 text-gray-500">—</td>
                    <td className="p-3">$3,000</td>
                    <td className="p-3 font-semibold">$3,000</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-sm text-green-900">
              Switch-to-Electric requires decommissioning your fossil fuel system. Programs
              valid through December 31, 2026.
            </p>
          </div>

          {/* SMECO */}
          <div className="bg-white border border-gray-200 rounded-lg p-5 mb-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">SMECO (Southern Maryland Electric Cooperative)</h3>
            <p className="text-sm text-gray-600 mt-1 mb-2">
              Charles, St. Mary&apos;s, Calvert, parts of Prince George&apos;s counties.
            </p>
            <p className="text-sm text-gray-600">
              <strong>HEIP</strong>: Up to $15,000 for fuel-switching projects, including up to
              $2,000 in Make-Ready electrical incentives within that cap. Home energy analysis required,
              provided at no cost. Hybrid systems retaining fossil backup qualify.{" "}
              <strong>HPWH</strong>: $1,600 instant rebate.{" "}
              <strong>ASHP midstream</strong>: Instant rebates through
              participating contractors. SMECO posts no amounts, so ask first.{" "}
              <strong>Bonus</strong>: FlexHome Pilot — $800 enrollment bonus + up to
              $96/year in bill credits for HPWH owners who join demand response.
            </p>
          </div>

          {/* Delmarva */}
          <div className="bg-white border border-gray-200 rounded-lg p-5 mb-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Delmarva Power</h3>
            <p className="text-sm text-gray-600 mt-1 mb-2">
              Eastern Shore of Maryland.
            </p>
            <p className="text-sm text-gray-600">
              <strong>HPwES</strong>: Up to $15,000 electrification / $10,000 non-electrification.{" "}
              <strong>HPWH</strong>: Up to $1,600.{" "}
              Its instant rebates are in the table above. Eastern Shore has higher propane and
              fuel oil use — electrification rebates are particularly relevant here.
            </p>
          </div>

          {/* Choptank */}
          <div className="bg-red-50 border border-red-200 rounded-lg p-5 mb-4">
            <p className="font-semibold text-red-800 mb-1">✗ Choptank Electric Cooperative — Limited</p>
            <p className="text-sm text-red-900">
              Parts of Eastern Shore. Does <strong>not</strong> participate in EmPOWER
              HVAC midstream. No dedicated air-source heat pump rebate. Offers HPWH rebate
              and income-eligible weatherization (Chop-A-Watt, up to $7,000). If you&apos;re
              on Choptank, your options are limited until HEAR launches.
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
            <p className="font-semibold text-blue-800 mb-1">Potomac Edison Pays the Most Per Heat Pump</p>
            <p className="text-sm text-blue-900">
              Western Maryland homeowners on Potomac Edison can receive up to <strong>$5,700</strong> for
              a single cold-climate heat pump through the Switch-to-Electric program. Pepco
              and Delmarva Power pay $3,500 for the same switch, and BGE pays up to $3,000. Potomac
              Edison&apos;s whole-home cap is lower — $10,000 against $15,000 elsewhere —
              so the audit pathway is worth less here. If you&apos;re in Frederick,
              Hagerstown, or Cumberland and still heating with oil or gas, ask a
              participating contractor to confirm the amount in writing.
            </p>
          </div>
        </div>
      </section>

      {/* 7. Local Programs */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Local Programs Worth Knowing</h2>

          <div className="bg-green-50 border border-green-200 rounded-lg p-5 mb-4">
            <p className="font-semibold text-green-800 mb-1">✓ Montgomery County — Electrify MC</p>
            <p className="text-sm text-green-900 mb-2">
              A County pilot, and the standout local program. Cold-climate heat pump: <strong>$2,500</strong>.
              Mini-split: $2,000. Ducted heat pump: $1,000. Geothermal: $2,000. HPWH: $500.
              Shared flue bonus (electrifying 2 fossil appliances that share a masonry
              chimney): $1,000. Oil tank removal: $500. Stacks with Pepco/BGE EmPOWER
              rebates, and the incentive is applied at point of sale.
            </p>
            <p className="text-sm text-green-900 mb-2">
              <strong>You must use Elysian Energy</strong>, the County&apos;s competitively
              chosen contractor, to receive these incentives — work done by your own
              contractor does not qualify. Fossil-fuel heating cannot be retained, and
              since July 16, 2024 the equipment must replace a fossil-fuelled equivalent.
            </p>
            <p className="text-sm text-green-900">
              Also offers HEECAP Homes Grants ($1.5M fund for LMI electrification) and
              an energy efficiency property tax credit up to $250/year.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-5 mb-4">
            <p className="font-semibold text-gray-900">Howard County</p>
            <p className="text-sm text-gray-600 mt-1">
              No ASHP rebate. Geothermal property tax credit: up to $5,000 (50% of
              eligible costs). Partners with Solar United Neighbors on a Switch Together
              Heat Pump Co-op for group-purchase discounts.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-5">
            <p className="font-semibold text-gray-900">Other Counties</p>
            <p className="text-sm text-gray-600 mt-1">
              Prince George&apos;s County has a Clean Energy Program, but the electric
              incentive component was paused as of early 2025. Anne Arundel and Baltimore
              counties offer geothermal property tax credits. Most Maryland homeowners
              outside Montgomery County will rely primarily on their utility&apos;s
              EmPOWER program.
            </p>
          </div>
        </div>
      </section>

      {/* 9. Stacking */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Realistic Incentive Stacking</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Maryland&apos;s EmPOWER programs are available at all income levels — the main
            variable is your utility territory and which pathway you choose (HPwES vs.
            midstream). Income matters primarily for LIEEP, WAP, and the future HEAR
            program. Here&apos;s what a homeowner replacing a gas furnace with a
            cold-climate heat pump system (typical project cost: <strong>$14,000–$20,000</strong>)
            could realistically receive:
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">Above 150% AMI — Midstream Path</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Cold-climate heat pump: up to $3,000 (BGE), $3,500 (Pepco, Delmarva Power) or $5,700 (Potomac Edison)</li>
                <li>Heat pump water heater: up to $1,600 ($4,000 at Potomac Edison if it replaces gas, oil or propane)</li>
                <li>Montgomery County Electrify MC (if applicable): $2,500 + $500</li>
                <li>Federal 25C/25D: $0 (expired)</li>
                <li>HEAR: not launched</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: ~$4,600 (BGE), ~$5,100 (Pepco, Delmarva Power), ~$8,100 (Pepco in Montgomery County) or ~$9,700 (Potomac Edison)</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">80–150% AMI — HPwES Whole-Home Path</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>EmPOWER HPwES electrification: up to $15,000 ($10,000 at Potomac Edison)</li>
                <li>Montgomery County Electrify MC (if applicable): $2,500</li>
                <li>Potomac Edison Switch-to-Electric: up to $5,700 per unit on the midstream path. Whether it can also be claimed alongside Home Performance is unpublished.</li>
                <li>When HEAR launches: up to $8,000 additional — requires existing electric equipment or new construction</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: ~$15,000–$17,500 today in BGE, Pepco, Delmarva and SMECO territory; potentially ~$25,500 when HEAR launches. Potomac Edison caps the whole-home pathway at $10,000, and neither the utility nor the state has published whether Switch-to-Electric can be claimed on the same project.</p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-2">Below 80% AMI — Best Case</p>
              <ul className="text-sm text-green-900 space-y-1">
                <li>EmPOWER LIEEP: up to $5,000–$10,000 in free upgrades (including HVAC)</li>
                <li>Maryland WAP: additional free weatherization</li>
                <li>When HEAR launches: up to $8,000 HP + $1,750 HPWH — requires existing electric equipment or new construction</li>
                <li>Montgomery County HEECAP grants (if applicable): additional</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: could pay $0 out of pocket</p>
            </div>
          </div>

          <div className="bg-gray-100 rounded-lg p-5 mb-6">
            <p className="font-semibold text-gray-900 mb-1">What You&apos;ll Actually Pay</p>
            <p className="text-sm text-gray-700">
              <strong>$0 (income-qualified through LIEEP/WAP) to ~$10,300–$17,000 out of pocket</strong>{" "}
              (above 150% AMI, midstream path on a $16,000–$20,000 project). The HPwES
              pathway significantly reduces out-of-pocket to ~$3,000–$5,000 for most
              projects, or ~$4,000–$10,000 at Potomac Edison, where the whole-home cap
              is $10,000. Either way it requires a $100 audit and comprehensive scope. No state tax
              credit exists for air-source heat pumps. No state-level low-interest loan
              exclusively for heat pumps (BeSMART loans cover broader home improvements).
            </p>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Stacking by Territory</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            Because your utility determines which programs you can access, here&apos;s a
            side-by-side for the three most distinct territories:
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Layer</th>
                  <th className="text-left p-3 font-semibold">BGE Territory</th>
                  <th className="text-left p-3 font-semibold">Pepco + MoCo</th>
                  <th className="text-left p-3 font-semibold">Potomac Edison</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Federal 25C/25D</td>
                  <td className="p-3 text-gray-500">$0</td>
                  <td className="p-3 text-gray-500">$0</td>
                  <td className="p-3 text-gray-500">$0</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">EmPOWER HPwES</td>
                  <td className="p-3">Up to $15,000</td>
                  <td className="p-3">Up to $15,000</td>
                  <td className="p-3">Up to $10,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">OR midstream (no audit)</td>
                  <td className="p-3 font-semibold">Up to $3,000</td>
                  <td className="p-3 font-semibold">$3,500</td>
                  <td className="p-3 font-semibold">Up to $5,700</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Local programs</td>
                  <td className="p-3 text-gray-500">—</td>
                  <td className="p-3 font-semibold">$2,500</td>
                  <td className="p-3 text-gray-500">—</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">HEAR (when launched)</td>
                  <td className="p-3 text-gray-500">Pending</td>
                  <td className="p-3 text-gray-500">Pending</td>
                  <td className="p-3 text-gray-500">Pending</td>
                </tr>
                <tr className="bg-green-50">
                  <td className="p-3 font-semibold">Realistic today</td>
                  <td className="p-3 font-semibold">~$3,000–$15,000</td>
                  <td className="p-3 font-semibold">~$6,000–$17,500</td>
                  <td className="p-3 font-semibold">~$5,700–$10,000</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500">
            Range depends on whether you choose HPwES (higher cap, audit required) or
            midstream (instant, no audit). HPwES and midstream are generally either/or
            for the same equipment. Income-qualified homeowners may pay nothing through
            LIEEP/WAP programs.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3 mt-8">Financing Options</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            With federal credits gone, low-interest loans bridge the gap:
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Program</th>
                  <th className="text-left p-3 font-semibold">Rate</th>
                  <th className="text-left p-3 font-semibold">Max Amount</th>
                  <th className="text-left p-3 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">BeSMART Home Loan</td>
                  <td className="p-3 font-semibold">6.99% APR</td>
                  <td className="p-3 font-semibold">$5,000–$30,000</td>
                  <td className="p-3">Up to 10 years. Credit score 640+, DTI under 50%. Cannot finance work already purchased or completed.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Clean Energy Advantage</td>
                  <td className="p-3 font-semibold">0% for 24 mo</td>
                  <td className="p-3 font-semibold">$50,000</td>
                  <td className="p-3">Must combine with utility rebates</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">EmPOWER HPwES financing</td>
                  <td className="p-3 font-semibold">0% for 24 mo</td>
                  <td className="p-3">Varies</td>
                  <td className="p-3">Through Pepco and some utilities</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-500">
            Clean Energy Advantage and EmPOWER HPwES financing terms were last checked in June 2026 and have not been re-verified.
          </p>
        </div>
      </section>

      {/* 10. Weatherization */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Weatherization &amp; Low-Income Programs</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Maryland has several programs specifically for income-qualified households
            that can cover heat pump installations at little or no cost:
          </p>

          <div className="bg-white border border-gray-200 rounded-lg p-5 mb-4">
            <p className="font-semibold text-gray-900">Maryland Weatherization Assistance Program (WAP)</p>
            <p className="text-sm text-gray-600 mt-1">
              Administered by DHCD. Provides free energy efficiency upgrades — including
              HVAC replacement — to households at or below 200% of federal poverty
              guidelines. Contact your local Community Action Agency to apply.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-5 mb-4">
            <p className="font-semibold text-gray-900">EmPOWER Limited Income Programs (LIEEP)</p>
            <p className="text-sm text-gray-600 mt-1">
              Each utility runs an income-eligible program under EmPOWER. BGE&apos;s
              Limited Income Program covers up to $5,000–$10,000 in upgrades (including
              HVAC) with a co-pay of $250–$750. Other utilities have similar programs.
              These are separate from WAP and can provide more comprehensive upgrades.
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-5">
            <p className="font-semibold text-gray-900">Choptank Chop-A-Watt</p>
            <p className="text-sm text-gray-600 mt-1">
              Eastern Shore income-eligible program through Choptank Electric. Up to
              $7,000 in weatherization improvements. One of the few options for Choptank
              customers who don&apos;t have access to EmPOWER HVAC midstream rebates.
            </p>
          </div>
        </div>
      </section>

      {/* 11. Climate */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Climate: Do You Need a Cold-Climate Heat Pump?</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Maryland is mostly IECC Climate Zone 4A (Mixed-Humid) — heat pumps work well
            statewide. Western Maryland (Garrett County) is Zone 5A.
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">City</th>
                  <th className="text-left p-3 font-semibold">Design Temp</th>
                  <th className="text-left p-3 font-semibold">ccASHP?</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Baltimore</td>
                  <td className="p-3 font-semibold">13–15°F</td>
                  <td className="p-3">Optional</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Annapolis</td>
                  <td className="p-3 font-semibold">16–17°F</td>
                  <td className="p-3">Optional</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Frederick</td>
                  <td className="p-3 font-semibold">10–12°F</td>
                  <td className="p-3">Advisable</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Hagerstown</td>
                  <td className="p-3 font-semibold">8–10°F</td>
                  <td className="p-3">Advisable</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Oakland (Garrett)</td>
                  <td className="p-3 font-semibold">0–2°F</td>
                  <td className="p-3">Strongly recommended</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
            Most Maryland homes heat with natural gas (~49%) or electricity (~41%). The
            Eastern Shore has notably higher propane and fuel oil use (15–25%) due to
            limited gas infrastructure — those households see the largest savings from
            switching to a heat pump.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Considering pairing a heat pump with battery storage?{" "}
            <Link href="/battery" className="text-brand-600 hover:underline">
              Read our home battery guide
            </Link>{" "}
            for a full breakdown of costs, incentives, and whether it makes sense in 2026.
          </p>
        </div>
      </section>

      {/* 12. How to Apply */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How to Apply</h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <p className="font-semibold text-gray-900">Check your utility</p>
                <p className="text-sm text-gray-700">
                  Your utility determines which specific programs you can access. Find
                  yours on your electric bill or utility website.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <p className="font-semibold text-gray-900">Choose your path: HPwES or midstream</p>
                <p className="text-sm text-gray-700">
                  For maximum rebate (up to $15,000, or $10,000 at Potomac Edison), schedule a $100 HPwES energy audit
                  through your utility. For a quick rebate (amounts in the table above), go midstream
                  through a participating contractor — no audit needed.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <p className="font-semibold text-gray-900">Get quotes from participating contractors</p>
                <p className="text-sm text-gray-700">
                  HPwES requires a BPI-certified contractor. Midstream rebates are applied
                  through the contractor network. Each utility maintains a contractor list.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                4
              </div>
              <div>
                <p className="font-semibold text-gray-900">Check for local programs</p>
                <p className="text-sm text-gray-700">
                  Montgomery County residents should contact Electrify MC for up to an
                  additional $2,500 — but the work must be done by Elysian Energy, the
                  County&apos;s chosen contractor, to qualify. Howard County has a
                  geothermal tax credit.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                5
              </div>
              <div>
                <p className="font-semibold text-gray-900">Apply for financing if needed</p>
                <p className="text-sm text-gray-700">
                  BeSMART loans (6.99% APR, $5,000–$30,000) or Clean Energy Advantage
                  (0% for 24 months, up to $50,000). Apply before or alongside your project.
                </p>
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
              <p className="font-semibold text-gray-900">HEAR/HERO Launch</p>
              <p className="text-sm text-gray-600 mt-1">
                When HEAR goes live, income-qualified households could get up to
                $8,000 for a heat pump on top of EmPOWER rebates —
                requires existing electric equipment or new construction. HERO
                sets no fuel condition. No confirmed launch date for either.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">EmPOWER Cuts Begin in 2027</p>
              <p className="text-sm text-gray-600 mt-1">
                Maryland&apos;s Utility RELIEF Act, passed in April 2026, cuts EmPOWER&apos;s
                energy-savings targets by roughly a third for 2027&ndash;2029 (returning to
                current levels by 2036) to reduce the ratepayer surcharge. Heat pump rebates
                are expected to shrink starting in 2027, so 2026 is the year to act on current
                amounts. Separately, gas-utility efficiency programs end by the close of 2026,
                though the electric-side heat pump rebates above are unaffected for now.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">New Residential Energy Equity Program</p>
              <p className="text-sm text-gray-600 mt-1">
                The same law funds a new <strong>$72.65 million</strong> Residential Energy
                Equity Program through the Maryland Energy Administration to help low- and
                moderate-income households install heat pumps, beginning in fiscal year 2027.
                MEA now lists a Residential Energy Equity Grant Program open to non-profits and local government entities; whether that is this program, or a separate one, has not been made clear. Watch MEA.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Midstream Rebate Adjustments</p>
              <p className="text-sm text-gray-600 mt-1">
                BGE updated its midstream incentive amounts around September 2025. Specific
                dollar amounts can shift mid-cycle. Confirm current amounts with your
                contractor.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">IRA Funding Runway</p>
              <p className="text-sm text-gray-600 mt-1">
                Maryland&apos;s $136.8M in HEAR/HERO funding comes from the Inflation
                Reduction Act. DOE issued further Program Notices on June 1, 2026, and MEA
                says it is still evaluating what they mean for Maryland&apos;s programs, so
                the rules may change again before launch. EmPOWER is state-funded and not
                subject to these federal IRA changes (though see the 2027 state cuts noted
                above).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 14. FAQ */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faqJsonLd.mainEntity.map((faq: { "@type": string; name: string; acceptedAnswer: { "@type": string; text: string } }, index: number) => (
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
              <Link href="/heat-pumps/states/va" className="text-brand-600 hover:underline">
                Virginia Heat Pump Rebates &amp; Incentives (2026)
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/pa" className="text-brand-600 hover:underline">
                Pennsylvania Heat Pump Rebates &amp; Incentives (2026)
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/dc" className="text-brand-600 hover:underline">
                Washington DC Heat Pump Rebates &amp; Incentives (2026)
              </Link>
            </li>
            <li>
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
                Federal Heat Pump Tax Credits Ended — What It Means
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
          <SourceList sources={mdIncentive.sources} />
        </div>
      </section>

      {/* 17. Disclaimer */}
      <section className="py-8">
        <div className="container-narrow">
          <div className="bg-gray-100 rounded-lg p-6">
            <p className="text-gray-500 text-xs leading-relaxed">
              <strong>Disclaimer:</strong> This page covers the main statewide,
              utility, and IRA heat pump incentives available to Maryland
              homeowners in 2026. It does not calculate savings, guarantee
              eligibility, or represent any incentive program. EmPOWER rebate
              amounts vary by utility and can change mid-cycle; Montgomery County
              and local programs have separate eligibility requirements.
              We verify status regularly but programs can change
              without notice. Always confirm current amounts and eligibility with
              your utility, the Maryland Energy Administration, and your contractor
              before making decisions.
            </p>
          </div>
              <p className="text-sm text-gray-600 mt-4">
            See how this state compares →{" "}
            <Link
              href="/heat-pumps/rebates-by-state"
              className="text-brand-600 hover:underline"
            >
              Heat Pump Rebates by State (2027)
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

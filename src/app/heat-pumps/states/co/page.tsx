import Link from "next/link";
import type { Metadata } from "next";
import { incentives, formatDate } from "@/data/incentives";
import StatusCard from "@/components/StatusCard";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "Colorado Heat Pump Rebates 2026: Xcel up to $1,500/Ton + $1,000 State Credit | Home Energy Basics",
  description:
    "Xcel pays up to $1,500 per ton for cold-climate heat pumps but has paused payments until 2027. The state credit and Denver-area rebate are still open.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/co",
  },
  openGraph: {
    title: "Colorado Heat Pump Rebates 2026: Xcel up to $1,500/Ton + $1,000 State Credit",
    description:
      "Xcel pays up to $1,500 per ton for cold-climate heat pumps but has paused payments until 2027. The state credit and Denver-area rebate are still open.",
    url: "https://homeenergybasics.com/heat-pumps/states/co",
    type: "article",
    publishedTime: "2026-03-22T12:31:12-05:00",
    modifiedTime: `${incentives.CO.lastUpdated}T00:00:00Z`,
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Colorado Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-22T12:31:12-05:00",
  dateModified: `${incentives.CO.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/co",
};

export default function ColoradoPage() {
  const coIncentive = incentives.CO;
  const formattedDate = formatDate(coIncentive.lastVerified);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What heat pump rebates are available in Colorado in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Colorado has three main incentives with no income limit: Xcel Energy rebates (up to $1,500 per heating ton for cold-climate systems, with payments paused until 2027), the state heat pump tax credit ($1,000 for air-source, with at least $333 passed to you), and DRCOG\u2019s Power Ahead Colorado ($1,500 per cold-climate heat pump in the Denver metro, with preapproval required before work begins). Other utilities pay their own rebates, including Black Hills Energy ($3,648 to replace gas heat), Colorado Springs Utilities (up to $3,000 for natural gas customers), Efficiency Works (up to $2,000 for a ducted system), Holy Cross Energy ($3,500 or $7,000), and several rural co-ops. HEAR is closed for single-family homes. HER rebates are open for manufactured and mobile homes. The federal 25C tax credit ended December 31, 2025.",
        },
      },
      {
        "@type": "Question",
        name: "Can I stack HEAR with Xcel Energy rebates and the Colorado state tax credit?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Often, if you already hold a HEAR reservation. The Colorado Energy Office allows HEAR with the state heat pump tax credit if your contractor is registered with both programs. For other incentives, including utility rebates, it says only that they can be combined in some cases, so confirm with your contractor. The main restriction is that HEAR cannot be combined with other federal grants or the HER/HOMES program on the same measure, and total incentives cannot exceed the project cost. HEAR also cannot stack with the DRCOG Power Ahead rebate because both are federally funded. HEAR closed to single-family applications on August 1, 2026.",
        },
      },
      {
        "@type": "Question",
        name: "What is the Xcel Energy heat pump rebate in Colorado?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Under Xcel Energy\u2019s Colorado rebate sheet effective October 1, 2026, cold-climate air-source heat pumps earn $1,500 per heating ton with the bonus ($750 standard), and standard air-source heat pumps earn $600 per cooling ton ($300 standard). Ground-source systems earn $2,200 per heating ton ($1,100 standard), and heat pump water heaters earn $1,500 ($750 standard). Homes that already heat with electricity get the standard rates only. Xcel has paused payments until 2027 because its 2026 budget is spent, but it still accepts applications. Installations must be invoiced by December 31, 2026, with applications accepted through September 30, 2027. Xcel has not posted 2027 amounts.",
        },
      },
      {
        "@type": "Question",
        name: "Is the Colorado state heat pump tax credit still available?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Colorado\u2019s state heat pump tax credit (HB23-1272) is independent of the expired federal credits. For 2026, it provides $1,000 for air-source heat pumps, $2,000 for ground-source or water-source systems, and $250 for heat pump water heaters. The credit was $1,500 for air-source installations in 2024\u20132025 and stepped down to $1,000 for 2026; the Colorado Energy Office says amounts will decrease again in tax year 2029. The 2026 amounts also apply to 2027 installations. The credit is claimed by the contractor, who must pass at least 33% through to the customer as a discount \u2014 a minimum of $333 on the air-source credit.",
        },
      },
      {
        "@type": "Question",
        name: "Who administers Colorado\u2019s heat pump rebate programs?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The Colorado Energy Office (CEO) administers the HEAR program with Guidehouse as the implementation partner. The state heat pump tax credit is administered through the CEO and the Colorado Department of Revenue. Xcel Energy runs its own utility rebate program. DRCOG manages the Power Ahead Colorado program for the Denver metro area. Each program has its own registration and application process.",
        },
      },
      {
        "@type": "Question",
        name: "Do I need a cold-climate heat pump in Colorado?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Cold-climate heat pumps are strongly recommended for most of Colorado. The state spans ASHRAE climate zones 4B through 7, with most Front Range communities in zone 5B. Cold-climate models are also financially incentivized \u2014 at Xcel\u2019s with-bonus tier, cold-climate systems earn 2.5 times the standard-equipment rate ($1,500 vs. $600 per ton). Altitude also affects performance, so proper sizing through Manual J calculations is essential.",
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
            <Link href="/" className="hover:text-brand-600">
              Home
            </Link>{" "}
            /{" "}
            <Link href="/heat-pumps" className="hover:text-brand-600">
              Heat Pumps
            </Link>{" "}
            / Colorado
          </nav>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Colorado Heat Pump Rebates &amp; Incentives (2026)
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Colorado still has several heat pump incentives in 2026, but one
            of the biggest got smaller and slower. Xcel Energy cut its bonus on
            October 1, 2026, so cold-climate systems now earn up to{" "}
            <strong>$1,500 per heating ton</strong>, down from $2,250. Xcel has
            also paused payments until 2027, though it still accepts
            applications. The state&apos;s <strong>$1,000</strong> heat pump tax
            credit and DRCOG&apos;s <strong>$1,500</strong> Power Ahead rebate
            in the Denver metro are open with no income limit. HEAR rebates are
            closed for single-family homes. Outside Xcel&apos;s area, Black Hills
            Energy, Colorado Springs Utilities, Efficiency Works, Holy Cross
            Energy and several rural co-ops pay their own rebates. This guide covers all major Colorado
            heat pump incentives available in 2026, including Xcel Energy
            rebates, the state tax credit, Power Ahead, and HEAR. Here&apos;s
            what&apos;s actually available.
          </p>
          <p className="text-sm text-gray-500">
            {coIncentive.lastUpdated === coIncentive.lastVerified ? (
              <>Updated and sources last checked {formattedDate}</>
            ) : (
              <>Updated {formatDate(coIncentive.lastUpdated)} · Sources last checked {formattedDate}</>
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
          <StatusCard incentive={coIncentive} />
        </div>
      </section>

      {/* 3. Short Version */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            The short version
          </h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <p className="font-semibold text-red-800 mb-1">
                ✗ HEAR rebates (up to $8,000 per heat pump)
              </p>
              <p className="text-sm text-red-900">
                Closed to single-family homes statewide. The Colorado Energy
                Office took applications from November 13, 2025 to August 1,
                2026. Households with a formal reservation notice keep their
                rebate. HEAR for multifamily buildings under 50,000 square feet
                is now open.
              </p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">
                ⚠ Xcel Energy rebates: up to $1,500/ton, payments paused until
                2027
              </p>
              <p className="text-sm text-amber-900">
                $1,500 per heating ton for cold-climate heat pumps with the
                bonus, or $750 standard. Homes that already heat with
                electricity don&apos;t get the bonus. Xcel still accepts
                applications and says it will pay eligible rebates at the
                amount available when you submit. Income-qualified rebates are
                not paused.
              </p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5 md:col-span-2">
              <p className="font-semibold text-green-800 mb-1">
                ✓ Not on Xcel? Your utility may pay its own rebate
              </p>
              <p className="text-sm text-green-900">
                Black Hills Energy pays $3,648 to replace gas heat with a heat
                pump. Colorado Springs Utilities pays its natural gas customers
                up to $3,000. Efficiency Works pays up to $2,000 for a ducted system
                in Fort Collins, Loveland, Longmont and Estes Park. Holy Cross
                Energy pays $3,500, or $7,000 below 150% of area median
                income.
              </p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">
                ✓ Total potential savings: $5,500 to ~$13,500
              </p>
              <p className="text-sm text-green-900">
                $5,500 (above 150% AMI) to $13,500 (at or below 150% AMI with
                an existing HEAR reservation, if it can be combined with
                Xcel&apos;s rebate) for a 3-ton cold-climate system on Xcel.
                Denver metro homes can add $1,500 from Power Ahead, but not on
                top of HEAR.
              </p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <p className="font-semibold text-red-800 mb-1">
                ✗ Federal 25C/25D tax credits
              </p>
              <p className="text-sm text-red-900">
                Ended December 31, 2025. No 2026 installations qualify. The
                OBBBA terminated both credits seven years early.
              </p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 md:col-span-2">
              <p className="font-semibold text-amber-800 mb-1">
                ⚠ HEAR single-family is closed statewide as of August 2026
              </p>
              <p className="text-sm text-amber-900">
                Single-family HEAR applications closed on August 1, 2026. You
                are only guaranteed a rebate if you and your contractor already
                hold a formal reservation notice. DRCOG&apos;s Power Ahead Colorado ($1,500 per
                cold-climate heat pump, Denver metro, no income limit) remains
                live per DRCOG&apos;s own site and stacks with Xcel and the
                state credit, but not with HEAR.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Federal Expired */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Federal tax credits are gone, but IRA rebates survived
          </h2>
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <p className="text-red-900 leading-relaxed">
              The One Big Beautiful Bill Act (signed July 4, 2025) terminated
              both the <strong>Section 25C</strong> Energy Efficient Home
              Improvement Credit and the <strong>Section 25D</strong>{" "}
              Residential Clean Energy Credit effective December 31, 2025
              &mdash; seven years early. If you installed a qualifying heat pump
              by December 31, 2025, you can still claim on your 2025 return (up
              to <strong>$2,000</strong> for 25C air-source;{" "}
              <strong>30% uncapped</strong> for 25D geothermal). No new
              installations in 2026 qualify.{" "}
              <Link
                href="/federal-heat-pump-tax-credit-expired"
                className="text-brand-600 hover:underline"
              >
                Full details on the federal credit expiration
              </Link>
              .
            </p>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            The IRA&apos;s Home Electrification and Appliance Rebates (HEAR)
            program was not affected by the OBBBA. The federal tax credits ended
            because they were tax-code provisions, while HEAR was separately
            appropriated rebate funding administered through states.
            Colorado kept its HEAR funding, but the single-family share is fully
            used. The Home Efficiency
            Rebates (HER/HOMES) program also survived and is now open for
            manufactured and mobile homes.
          </p>
        </div>
      </section>

      {/* 5. HEAR / Primary Program */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Colorado&apos;s HEAR program: up to $14,000 per household
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Colorado&apos;s Home Electrification and Appliance Rebates (HEAR)
            program launched November 13, 2025 for single-family homes and is
            administered by the Colorado Energy Office (CEO) with Guidehouse as
            the implementation partner. It offers point-of-sale rebates &mdash;
            the contractor subtracts the rebate from your invoice at
            installation. <strong>As of August 2026 the single-family program
            is closed to new applications statewide</strong> (see below); the
            amounts here apply to projects with existing reservations.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            Eligibility requires household income at or below 150% of county
            Area Median Income (AMI). Within that threshold, two tiers exist:
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Income tier</th>
                  <th className="text-left p-3 font-semibold">Coverage</th>
                  <th className="text-left p-3 font-semibold">
                    Max heat pump rebate
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Below 80% AMI</td>
                  <td className="p-3">
                    100% of project costs, up to per-measure caps
                  </td>
                  <td className="p-3 font-semibold">
                    $8,000 (cold-climate) / $3,000 (standard)
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">80%&ndash;150% AMI</td>
                  <td className="p-3">
                    50% of project costs, up to per-measure caps
                  </td>
                  <td className="p-3 font-semibold">
                    $8,000 (cold-climate) / $3,000 (standard)
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
            Additional HEAR rebate maximums: <strong>$1,750</strong> for heat
            pump water heaters, <strong>$4,000</strong> for electrical panel
            upgrades, <strong>$2,500</strong> for wiring,{" "}
            <strong>$1,600</strong> for insulation/air sealing, and{" "}
            <strong>$840</strong> for electric cooking equipment. The total
            household cap is <strong>$14,000</strong> across all measures.
          </p>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-4">
            <p className="font-semibold text-amber-800 mb-1">
              ⚠ Common mistake: assuming HEAR is available at all income levels
            </p>
            <p className="text-sm text-amber-900">
              HEAR is only for households at or below 150% AMI. If your
              household income exceeds that threshold, HEAR does not apply to
              you. Your primary incentives are Xcel Energy rebates, the state
              tax credit, and &mdash; in the Denver metro &mdash; the DRCOG
              Power Ahead rebate (now live per DRCOG&apos;s site).
              Don&apos;t delay a project waiting for
              HEAR if you don&apos;t qualify.
            </p>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
            Single-family HEAR is closed statewide. The Colorado Energy Office
            (CEO) split the funding into two regions. Region 1 (the Front Range)
            was fully reserved in late April 2026, and Region 2 (all other
            counties) closed on August 1, 2026. Households are only guaranteed a
            rebate if they and their registered contractor already received a
            formal reservation notice. HEAR for multifamily buildings under
            50,000 square feet is now open statewide, with about{" "}
            <strong>$14 million</strong> available through summer 2029 or until
            funds are spent. The{" "}
            <a
              href="https://energyoffice.colorado.gov/hear-dashboard"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-600 hover:underline"
            >
              CEO HEAR funding dashboard
            </a>{" "}
            shows past single-family funding by region (last updated August 3,
            2026).
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
            <p className="font-semibold text-blue-800 mb-1">
              HOMES (Home Efficiency Rebates) &mdash; separate program
            </p>
            <p className="text-sm text-blue-900">
              Home Efficiency Rebates (HER, also called HOMES) are now open for
              manufactured and mobile homes statewide, and for multifamily
              buildings of 50,000 square feet or more that are covered by the
              state&apos;s Building Performance Colorado program. As of December
              2026, CEO listed $5.2 million for manufactured and mobile homes,
              with 100% remaining. Manufactured-home rebates run up to $16,000
              below 80% of area median income and up to $4,000 at or above it,
              depending on energy savings. A home energy audit is required, and
              single upgrades alone don&apos;t qualify. HER does not apply to
              site-built single-family homes. HEAR and HER cannot be combined on
              the same upgrade.
            </p>
          </div>
        </div>
      </section>

      {/* 6. State Tax Credit (Secondary) */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Colorado state heat pump tax credit
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Colorado&apos;s own state heat pump tax credit (HB23-1272) remains
            active and is entirely independent of the expired federal credits.
            The air-source credit was <strong>$1,500</strong> for 2024&ndash;2025
            installations and stepped down to <strong>$1,000</strong> for
            equipment installed on or after January 1, 2026; the Colorado
            Energy Office says amounts will decrease again in tax year 2029. The
            2026 amounts also apply to 2027 installations. No income limits
            apply, and unlike HEAR, new construction can qualify.
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">
                    Equipment type
                  </th>
                  <th className="text-left p-3 font-semibold">
                    2026&ndash;2027 credit amount
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Air-source heat pump</td>
                  <td className="p-3 font-semibold">$1,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">
                    Ground-source, water-source, or combined-source
                  </td>
                  <td className="p-3 font-semibold">$2,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump water heater</td>
                  <td className="p-3 font-semibold">$250</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed">
            The contractor claims the credit from the state and must pass at
            least 33% to the customer as a discount &mdash; a minimum of $333
            on the $1,000 air-source credit, shown on the invoice as
            &quot;State of Colorado Heat Pump Discount.&quot; Many contractors
            pass through more than the minimum &mdash; ask before signing. All
            heat pumps must be ENERGY STAR certified, air-source systems must
            be AHRI-matched, and space-heating heat pumps must be designed to
            meet at least 80% of the home&apos;s annual heating needs.
          </p>
        </div>
      </section>

      {/* 7. Utility Programs */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Xcel Energy heat pump rebates
          </h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Xcel Energy is Colorado&apos;s largest electric utility and offers
            some of the state&apos;s largest utility heat pump rebates. Its
            current rebate sheet took effect October 1, 2026 and cut the bonus from
            three times the standard rebate to two times.
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">System type</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                  <th className="text-left p-3 font-semibold">
                    Key requirement
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">
                    Cold-climate ASHP (ducted, non-ducted, or mixed)
                  </td>
                  <td className="p-3 font-semibold">
                    $1,500/heating ton (with bonus) &middot; $750 standard
                  </td>
                  <td className="p-3">
                    COP &ge;1.75 at 5&deg;F, 70% of rated heating capacity
                    retained at 5&deg;F; bonus requires a fuel-burning system
                    (e.g., gas replacement)
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Standard ASHP</td>
                  <td className="p-3 font-semibold">
                    $600/cooling ton (with bonus) &middot; $300 standard
                  </td>
                  <td className="p-3">15.2 SEER2, 11.7 EER2, 7.8 HSPF2</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ground-source heat pump</td>
                  <td className="p-3 font-semibold">
                    $2,200/heating ton (with bonus) &middot; $1,100 standard
                  </td>
                  <td className="p-3">16 EER2, 3.3 COP</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump water heater</td>
                  <td className="p-3 font-semibold">
                    $1,500 (with bonus) &middot; $750 standard
                  </td>
                  <td className="p-3">ENERGY STAR rated, 3.3 UEF</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Air-to-water heat pump</td>
                  <td className="p-3 font-semibold">
                    $1,900/heating ton (with bonus) &middot; $950 standard
                  </td>
                  <td className="p-3">
                    COP &ge;1.7 at 5&deg;F, on Xcel&apos;s qualified product
                    list
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">
                    Mini-split for supplemental heat (garage, addition, single
                    room)
                  </td>
                  <td className="p-3 font-semibold">$500 flat, no bonus</td>
                  <td className="p-3">Can be self-installed</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-4">
            <p className="font-semibold text-amber-800 mb-1">
              ⚠ Xcel has paused heat pump rebate payments until 2027
            </p>
            <p className="text-sm text-amber-900">
              Xcel says it paused payment of Colorado heat pump and heat pump
              water heater rebates until 2027 to stay within its approved 2026
              budget. You can still submit an application, and Xcel says
              eligible rebates will be paid at the amount available when you
              submit. Income-qualified rebates are not affected. The bonus
              requires an invoice dated in 2026, and Xcel has not posted 2027
              amounts. If your installation will be invoiced in 2027, ask Xcel
              which rate applies before you sign. Call 800-895-4999.
            </p>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
            The with-bonus rates are available to customers with a fuel-burning
            heating system; rebates are per heating ton at 5&deg;F for
            cold-climate and ground-source systems, and per cooling ton at
            95&deg;F for standard ASHPs. Xcel also offers a{" "}
            <strong>Whole Home Efficiency bonus</strong> (25% on all standard
            rebates when installing three or more measures within two years of
            enrolling) and a <strong>$600 insulation/air sealing bonus</strong>{" "}
            for customers who complete qualifying insulation and air sealing
            before installing a rebate-qualifying heat pump, within two years of
            each other. Two program rules from Xcel are worth
            knowing: effective November 16, 2025, bonus rebates are no longer
            available to homes with existing electric heating systems (e.g.,
            baseboard heat), though those homes still qualify for standard
            rebates; and installations must be invoiced by{" "}
            <strong>December 31, 2026</strong>, with rebate applications
            accepted through <strong>September 30, 2027</strong>. Mini-splits
            used for supplemental heat can be self-installed and earn a flat{" "}
            <strong>$500</strong>. Systems that heat at least half the home must
            be installed by a contractor in Xcel&apos;s Trade Partner Network.
            Income-qualified customers may be eligible for additional rebates
            and services covering up to the full cost of a heat pump and its
            installation &mdash; Xcel&apos;s Income-Qualified Home Energy Squad
            says 50&ndash;100% of upgrade costs can be covered, pending
            eligibility.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Xcel serves customers in eight states, and its rebate menus differ
            in each &mdash; for the full program breakdown, financing, and
            Minnesota comparison, see our complete{" "}
            <Link
              href="/heat-pumps/utilities/xcel-energy"
              className="text-brand-600 hover:underline"
            >
              Xcel Energy heat pump rebate guide
            </Link>
            .
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-blue-800 mb-1">
              Mountain Energy Project
            </p>
            <p className="text-sm text-blue-900">
              Select high-altitude communities (Breckenridge, Leadville,
              Silverthorne, and others) have access to enhanced rebates
              through Xcel&apos;s Mountain Energy Project. We have not been
              able to verify current amounts against an Xcel source. If you
              live above 7,000 feet, ask your contractor about Mountain
              Energy Project eligibility.
            </p>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            Other Colorado utilities
          </h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Colorado&apos;s utility landscape extends well beyond Xcel. If
            you&apos;re not an Xcel customer, check your utility&apos;s current
            offerings:
          </p>

          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">
                Black Hills Energy (Pueblo area)
              </p>
              <p className="text-sm text-gray-600 mt-1">
                For electric customers replacing gas heat, its Beneficial
                Electrification program pays <strong>$3,648</strong> for an
                air-source heat pump, <strong>$3,280</strong> for a
                mini-split, <strong>$9,860</strong> for geothermal, and{" "}
                <strong>$2,325</strong> for a heat pump water heater that
                replaces a gas one. The program must preapprove your
                application in writing: 888-391-8702. Its standard rebates are{" "}
                <strong>$1,500</strong> for an air-source heat pump or
                mini-split, <strong>$2,500</strong> for a cold-climate model,{" "}
                <strong>$1,700</strong> for geothermal, and{" "}
                <strong>$500</strong> for a heat pump water heater. For the
                standard rebates, finish the work by December 31, 2026 and get
                the form in by January 31, 2027.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">
                Colorado Springs Utilities
              </p>
              <p className="text-sm text-gray-600 mt-1">
                For natural gas customers: <strong>$3,000</strong> for NEEP
                cold-climate heat pumps three tons and over,{" "}
                <strong>$1,500</strong> for heat pumps under three tons or
                ENERGY STAR rated models. Since January 1, 2026, CSU adds a{" "}
                <strong>$1,500</strong> electric bill credit for customers
                approved on heat pumps under three tons. Applications must be
                postmarked by January 31 of the following year.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Holy Cross Energy</p>
              <p className="text-sm text-gray-600 mt-1">
                Pays <strong>$3,500</strong> for cold-climate, ground-source and
                air-to-water heat pumps, or <strong>$7,000</strong> for members
                under 150% of area median income. Heat pump water heaters earn{" "}
                <strong>$1,000</strong>, or <strong>$2,000</strong> for
                income-qualified members. Total rebates are capped at
                $5,000 per account per year ($10,000 income-qualified). You must
                enroll in Peak Time Payback or Power+ and apply within 90 days
                of your invoice. Serves the Vail Valley, Aspen, and surrounding
                mountain communities.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">
                Efficiency Works (Fort Collins / Platte River Power Authority)
              </p>
              <p className="text-sm text-gray-600 mt-1">
                For Fort Collins, Loveland, Longmont and Estes Park electric
                customers. 2026 rebates: <strong>$1,500</strong> for a ducted
                heat pump, or <strong>$2,000</strong> for a cold-climate
                model. Ductless systems earn <strong>$500</strong> per ton, or{" "}
                <strong>$1,000</strong> per ton when they replace electric
                baseboard heat. Geothermal earns <strong>$3,000</strong>. A
                heat pump water heater earns <strong>$600</strong> replacing
                electric or propane, or <strong>$400</strong> replacing gas.
                In 2027, a cold-climate ducted system earns{" "}
                <strong>$2,000</strong> with backup heat or{" "}
                <strong>$3,000</strong> without. For heat pumps, use a
                participating service provider and apply within 45 days of
                completion.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">United Power</p>
              <p className="text-sm text-gray-600 mt-1">
                Serves the northern Denver metro area. Its 2026 money for heat
                pumps and electric water heaters is used up. If your system
                was installed by November 1, 2026, you have 90 days from
                installation to apply. Ask about 2027 amounts before you buy:
                303-637-1300.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">
                Mountain View Electric Association (Falcon and Limon)
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Pays <strong>$500</strong> for systems up to 1.5 tons and{" "}
                <strong>$1,500</strong> for larger ones, plus{" "}
                <strong>$500</strong> for a ducted system with propane or gas
                backup. Rebates can&apos;t exceed 50% of equipment cost.
                Geothermal earns <strong>$500</strong> per ton. Its 2027 guide
                keeps these amounts through December 31, 2027, pays{" "}
                <strong>$500</strong> to replace an existing heat pump, and
                pays <strong>$400</strong> for a heat pump water heater. Apply
                within 90 days of purchase.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">
                Poudre Valley REA (Fort Collins area)
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Pays <strong>$500</strong> for systems up to 1.5 tons and{" "}
                <strong>$1,500</strong> for larger ones, up to 50% of
                equipment cost. Dual-fuel systems with propane or gas earn{" "}
                <strong>$500</strong> more if the heat pump is the home&apos;s
                main heat source. Geothermal earns <strong>$500</strong> per
                ton and a heat pump water heater <strong>$350</strong>. Apply
                within 90 days of purchase.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">
                La Plata Electric Association (Durango area)
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Pays <strong>$250</strong> per ton, or <strong>$500</strong>{" "}
                per ton for income-qualified members, up to 50% of material
                costs. Adding insulation or air sealing earns another{" "}
                <strong>$200</strong>, or <strong>$400</strong> if
                income-qualified. Rebates change in 2027. For 2026 amounts,
                install in 2026 and apply by January 21, 2027.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">
                Other rural co-ops
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Fifteen Colorado co-ops buy power from Tri-State, and The
                Colorado Sun reported in February 2026 that rebates through
                its member co-ops run as high as <strong>$5,500</strong>. Seven also let you repay a heat pump
                on your electric bill with no money down and interest of 5% or
                less: Gunnison County, Highline, Mountain View, San Luis
                Valley, San Miguel Power, Sangre de Cristo, and White River.
                Ask your co-op for its current amounts.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Local Programs (DRCOG) */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            DRCOG Power Ahead Colorado (Denver metro)
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            DRCOG&apos;s Power Ahead Colorado is a{" "}
            <strong>$273 million</strong> program (a nearly $200 million EPA
            Climate Pollution Reduction Grant plus roughly $73 million in local
            government match) serving DRCOG&apos;s member governments across
            nine Denver-metro counties plus parts of Weld County. The program
            includes nearly <strong>$40 million</strong> earmarked for heat
            pump and water heater rebates.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            The rebate is <strong>$1,500</strong> per ENERGY STAR cold-climate
            certified heat pump &mdash; ducted or ductless. No income limits.
            DRCOG plans to issue 40,000+ rebates over the five-year program.
            DRCOG&apos;s site now publishes full application details: choose a
            Power Ahead&ndash;approved contractor, and the contractor must
            submit the project for <strong>preapproval before work
            begins</strong>. Retrofits only &mdash; new construction is
            ineligible &mdash; in DRCOG-participating municipalities and
            counties. The initial phase covers cold-climate air-source heat
            pumps; DRCOG says future phases will add other heat pump types and
            heat pump water heaters. The rebate program is implemented by
            Vermont Energy Investment Corporation.
          </p>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-4">
            <p className="font-semibold text-amber-800 mb-1">
              ⚠ Power Ahead does not stack with HEAR
            </p>
            <p className="text-sm text-amber-900">
              Both Power Ahead and HEAR are federally funded. Federal rules
              prevent stacking two federally funded programs on the same
              project. Power Ahead does stack with Xcel Energy rebates and the
              Colorado state tax credit. For income-qualified households, HEAR
              typically provides more total savings than Power Ahead.
            </p>
          </div>

          <p className="text-gray-700 leading-relaxed">
            The program also includes no-cost home upgrades for low-income and
            disadvantaged communities, energy advising services, and workforce
            training for nearly 5,000 heat pump installers. Check{" "}
            <a
              href="https://poweraheadcolorado.org/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-600 hover:underline"
            >
              poweraheadcolorado.org
            </a>{" "}
            for current program details.
          </p>
        </div>
      </section>

      {/* 9. Stacking */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            How incentives stack in Colorado
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Colorado households with a HEAR reservation may be able to combine
            it with utility rebates and the state tax credit. The Colorado
            Energy Office allows HEAR with the tax credit if your contractor is
            registered with both programs. For other incentives it says only
            that rebates can be combined in some cases, so confirm with your
            contractor. Key restrictions: HEAR cannot be combined with other federal grants
            (including HER/HOMES and Power Ahead) on the same measure, HEAR is
            only available at or below 150% AMI, and total incentives cannot
            exceed project cost. Single-family HEAR is closed statewide, so the
            HEAR scenarios below apply only to projects that already hold a
            formal reservation notice. Xcel&apos;s share will not be paid until
            2027.
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">
                Above 150% AMI &mdash; 3-ton cold-climate ASHP (Xcel customer,
                gas replacement)
              </p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>
                  Xcel Energy rebate ($1,500 &times; 3 tons): $4,500 (paid in
                  2027)
                </li>
                <li>
                  Colorado state heat pump tax credit: up to $1,000 (at least
                  $333 passed to you)
                </li>
                <li>
                  Power Ahead Colorado (Denver metro only, preapproval before
                  work begins): $1,500
                </li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">
                Realistic maximum: ~$7,000 (Denver metro) or ~$5,500 (outside
                Denver)
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">
                80%&ndash;150% AMI &mdash; 3-ton cold-climate ASHP (Xcel
                customer, gas replacement; existing HEAR reservation)
              </p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>HEAR rebate (50% coverage, up to cap): $8,000</li>
                <li>
                  Xcel Energy rebate ($1,500 &times; 3 tons): $4,500 (paid in
                  2027)
                </li>
                <li>
                  Colorado state heat pump tax credit: up to $1,000 (at least
                  $333 passed to you)
                </li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">
                Realistic maximum: ~$13,500
              </p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-2">
                Below 80% AMI &mdash; 3-ton cold-climate ASHP (Xcel customer,
                gas replacement; existing HEAR reservation)
              </p>
              <ul className="text-sm text-green-900 space-y-1">
                <li>HEAR rebate (100% coverage, up to cap): $8,000</li>
                <li>
                  Xcel Energy rebate ($1,500 &times; 3 tons): $4,500 (paid in
                  2027)
                </li>
                <li>
                  Colorado state heat pump tax credit: up to $1,000 (at least
                  $333 passed to you)
                </li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">
                Realistic maximum: ~$13,500 (may cover full project cost)
              </p>
            </div>
          </div>

          <div className="bg-gray-100 rounded-lg p-5 mb-4">
            <p className="font-semibold text-gray-900 mb-1">
              What you&apos;ll actually pay
            </p>
            <p className="text-sm text-gray-700">
              A typical 3-ton cold-climate heat pump installation in Colorado
              costs <strong>$13,200&ndash;$21,000</strong>. After stacking
              available incentives, expect to pay approximately{" "}
              <strong>$7,700&ndash;$15,500 out of pocket</strong> (less another
              $1,500 in the Denver metro) above 150% AMI, or as little as{" "}
              <strong>$0&ndash;$7,500</strong> for income-qualified households
              below 80% AMI holding an existing HEAR reservation (HEAR covers
              100% of costs up to the per-measure cap). Because Xcel is not
              paying rebates until 2027, ask your contractor whether they will
              take the rebate off your invoice or leave you to wait for the
              check. These ranges assume your contractor passes along the full
              $1,000 state credit. Only $333 is guaranteed, so you could pay up
              to $667 more.
            </p>
          </div>

          <p className="text-sm text-gray-500">
            Scenarios assume Xcel gas-to-electric replacement tier. The HEAR
            scenarios also assume your HEAR and Xcel rebates can be combined, so
            confirm with your contractor. If another
            utility serves you, use its amounts from &quot;Other Colorado
            utilities&quot; above. Power Ahead
            and HEAR cannot be combined on the same project. Xcel Whole Home
            Efficiency bonus and Mountain Energy Project could increase savings
            further in qualifying situations.
          </p>
        </div>
      </section>

      {/* 10. Weatherization / Income-Qualified */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Income-qualified programs beyond HEAR
          </h2>
          <div className="space-y-4 mb-6">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">
                Xcel Energy income-qualified rebates
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Income-qualified Xcel customers may be eligible for rebates
                and services covering up to the full cost of a heat pump and
                its installation. Eligibility runs
                through Xcel&apos;s Home Energy Squad &mdash; see the Xcel
                section above for coverage levels and how to qualify. Call
                303-446-7910.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">
                Weatherization Assistance Program (WAP)
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Free home energy upgrades for income-qualified households,
                including heat pumps on a limited basis. Income limits depend on
                your county and household size. You may qualify automatically if
                you receive SNAP, LEAP, TANF, SSI, or Aid to the Needy Disabled.
                Some areas have a waiting list. Apply at{" "}
                <a
                  href="https://energyoffice.colorado.gov/weatherization-assistance-program"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-brand-600 hover:underline"
                >
                  energyoffice.colorado.gov
                </a>{" "}
                or through your county&apos;s provider listed there.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">
                Energy Outreach Colorado (CARE program)
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Free energy efficiency upgrades including insulation, air
                sealing, and appliance replacement for income-qualified
                residents.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">
                LEAP (Low-income Energy Assistance)
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Heating cost assistance November through April. While not a heat
                pump program, LEAP recipients may automatically qualify for WAP.
              </p>
            </div>
          </div>

          <div className="bg-green-50 border border-green-200 rounded-lg p-5">
            <p className="font-semibold text-green-800 mb-1">
              ✓ Best candidates for Colorado heat pump incentives
            </p>
            <p className="text-sm text-green-900">
              Xcel Energy customers replacing gas heat (among the highest
              utility rebates), households below 150% AMI who already hold a HEAR
              reservation notice, homeowners in Mountain Energy
              Project communities, Denver
              metro residents (Power Ahead $1,500 &mdash; preapproval before
              work begins), and anyone planning multiple upgrades (Whole Home
              Efficiency bonus).
            </p>
          </div>
        </div>
      </section>

      {/* 11. Climate */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Cold-climate specs and Colorado installation considerations
          </h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Colorado spans ASHRAE climate zones 4B through 7, with most Front
            Range communities in zone 5B (cool-dry) and mountain areas in 6B or
            7 (cold to very cold). Cold-climate heat pumps are strongly
            recommended statewide and financially incentivized &mdash; at
            Xcel&apos;s with-bonus tier, cold-climate systems earn 2.5 times
            the standard-equipment rate (<strong>$1,500</strong> vs.{" "}
            <strong>$600</strong> per ton).
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">City</th>
                  <th className="text-left p-3 font-semibold">
                    ASHRAE zone
                  </th>
                  <th className="text-left p-3 font-semibold">
                    Winter design temp
                  </th>
                  <th className="text-left p-3 font-semibold">Elevation</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Denver</td>
                  <td className="p-3">5B</td>
                  <td className="p-3">1&deg;F</td>
                  <td className="p-3">5,280 ft</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Colorado Springs</td>
                  <td className="p-3">5B</td>
                  <td className="p-3">2&deg;F</td>
                  <td className="p-3">6,035 ft</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Fort Collins</td>
                  <td className="p-3">5B</td>
                  <td className="p-3">&minus;2&deg;F</td>
                  <td className="p-3">5,003 ft</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Breckenridge</td>
                  <td className="p-3">7</td>
                  <td className="p-3">&minus;11&deg;F</td>
                  <td className="p-3">9,600 ft</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Grand Junction</td>
                  <td className="p-3">4B</td>
                  <td className="p-3">8&deg;F</td>
                  <td className="p-3">4,593 ft</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
            The ENERGY STAR Cold Climate designation requires a COP &ge;1.75 at
            5&deg;F and heating capacity at 5&deg;F of at least 70% of rated
            capacity at 47&deg;F. Modern cold-climate models from Mitsubishi,
            Carrier, Bosch, and Daikin can provide reliable heating down to
            &minus;13&deg;F to &minus;20&deg;F.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Altitude matters in Colorado. Homes at higher elevations face
            reduced air density, which affects heat pump performance. Proper
            sizing through Manual J calculations that account for altitude is
            essential. Xcel&apos;s Mountain Energy Project addresses this with
            enhanced rebates in select high-altitude communities.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            <strong>Dual-fuel systems</strong> (heat pump plus existing gas
            furnace backup) are widely recommended for mountain homes and are
            eligible for Xcel rebates. Keeping the gas furnace does not by itself
            disqualify a project from HEAR, but under DOE Program Notice 26-2 the
            heat pump must replace existing electric equipment — and Colorado&apos;s
            HEAR program is closed to new single-family applications as of August
            2026. If you&apos;re also
            considering home battery storage, see our{" "}
            <Link href="/battery" className="text-brand-600 hover:underline">
              battery guide
            </Link>
            .
          </p>
          <p className="text-gray-700 leading-relaxed">
            Colorado has no state-level HVAC license &mdash; mechanical
            contractor licensing occurs at the city/county level, with
            requirements varying between jurisdictions. Building permits are
            generally required for heat pump installations, typically both
            mechanical and electrical.
          </p>
        </div>
      </section>

      {/* 12. How to Apply */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            How to get started
          </h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <p className="font-semibold text-gray-900">
                  Check on an existing HEAR reservation
                </p>
                <p className="text-sm text-gray-700">
                  Use the Colorado Energy Office portal or call 866-336-0016.
                  HEAR is closed for single-family homes, so this step now
                  applies only to checking the status of an existing application or reservation. New
                  applicants should plan around Xcel, the state tax credit,
                  and (Denver metro) Power Ahead instead.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <p className="font-semibold text-gray-900">
                  Get quotes from CEO-registered contractors
                </p>
                <p className="text-sm text-gray-700">
                  The state tax credit is only available through a contractor
                  registered with the Colorado Energy Office. Get 2&ndash;3
                  quotes.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <p className="font-semibold text-gray-900">
                  Verify Xcel rebate tier with your contractor
                </p>
                <p className="text-sm text-gray-700">
                  Confirm which equipment tier applies (cold-climate vs.
                  standard) and whether you qualify for the with-bonus rate
                  (fuel-burning system, e.g., gas replacement) or the standard
                  rate. If you&apos;re not an Xcel customer, see &quot;Other
                  Colorado utilities&quot; above, then confirm the amount with
                  your utility before you sign. Ask when Xcel will pay, since payments are paused
                  until 2027.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                4
              </div>
              <div>
                <p className="font-semibold text-gray-900">
                  Confirm the state tax credit pass-through
                </p>
                <p className="text-sm text-gray-700">
                  Ask your contractor how they&apos;ll handle the $1,000 state
                  credit pass-through (invoice discount vs. separate payment).
                  Many contractors pass through more than the required 33%
                  minimum ($333 on the air-source credit).
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                5
              </div>
              <div>
                <p className="font-semibold text-gray-900">
                  Schedule installation
                </p>
                <p className="text-sm text-gray-700">
                  Your contractor handles permit applications. Ensure equipment
                  is ENERGY STAR certified, properly sized for your home and
                  altitude, and meets cold-climate specifications if targeting
                  the higher Xcel rebate tier.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. What to Watch */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            What to watch
          </h2>
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">
                HEAR single-family: closed statewide
              </p>
              <p className="text-sm text-gray-600 mt-1">
                The Colorado Energy Office took single-family applications from
                November 13, 2025 to August 1, 2026. Existing formal
                reservations are still honored. HEAR for small multifamily
                buildings is now open.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">
                DRCOG Power Ahead rollout
              </p>
              <p className="text-sm text-gray-600 mt-1">
                $1,500 per cold-climate heat pump for Denver metro residents.
                No income limits. Does not stack with HEAR but stacks with Xcel
                and the state credit. Now live: DRCOG&apos;s site publishes
                full application details &mdash; preapproval before work
                begins, approved contractor required, cold-climate air-source
                systems only in the initial phase. A key option for
                above-150% AMI households in the Denver area. DRCOG says future
                phases will add other heat pump types and heat pump water
                heaters.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">
                HER is open for manufactured and mobile homes
              </p>
              <p className="text-sm text-gray-600 mt-1">
                The Colorado Energy Office has opened Home Efficiency Rebates
                for manufactured and mobile homes statewide, through summer 2029
                or until funds are spent. As of December 2026 none of the $5.2
                million had been used.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">
                Xcel&apos;s 2027 rebates
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Xcel&apos;s 2026 rebate budget is spent, and payments resume in
                2027. It has not posted 2027 amounts. Xcel says its rebates are
                first-come, first-served and can change at any time, so confirm
                the current rate with Xcel or your contractor before you buy.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">
                Other utilities&apos; 2027 rebates
              </p>
              <p className="text-sm text-gray-600 mt-1">
                La Plata&apos;s rebates change in 2027, and Black Hills
                Energy&apos;s website still lists its 2026 forms. United
                Power&apos;s 2026 money is used up. Check the current amount
                with your utility before you sign.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 14. FAQ */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">
            Frequently asked questions
          </h2>
          <div className="space-y-6">
            {faqJsonLd.mainEntity.map(
              (
                faq: { name: string; acceptedAnswer: { text: string } },
                index: number
              ) => (
                <div key={index} className="border-b border-gray-200 pb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {faq.name}
                  </h3>
                  <p className="text-gray-700 leading-relaxed">
                    {faq.acceptedAnswer.text}
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* 15. See Also */}
      <section className="py-8 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-3">See also</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link
                href="/heat-pumps/states/nm"
                className="text-brand-600 hover:underline"
              >
                New Mexico Heat Pump Rebates &amp; Incentives
              </Link>
            </li>
            <li>
              <Link
                href="/heat-pumps/states/az"
                className="text-brand-600 hover:underline"
              >
                Arizona Heat Pump Rebates &amp; Incentives
              </Link>
            </li>
            <li>
              <Link
                href="/heat-pumps/states/ut"
                className="text-brand-600 hover:underline"
              >
                Utah Heat Pump Rebates
              </Link>
            </li>
            <li>
              <Link
                href="/federal-heat-pump-tax-credit-expired"
                className="text-brand-600 hover:underline"
              >
                Federal Heat Pump Tax Credits Ended &mdash; What It Means
              </Link>
            </li>
            <li>
              <Link
                href="/heat-pumps"
                className="text-brand-600 hover:underline"
              >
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
            {coIncentive.sources.map(
              (source: { url: string; label: string }, index: number) => (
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
              )
            )}
          </ul>
        </div>
      </section>

      {/* 17. Disclaimer */}
      <section className="py-8">
        <div className="container-narrow">
          <div className="bg-gray-100 rounded-lg p-6">
            <p className="text-gray-500 text-xs leading-relaxed">
              <strong>Disclaimer:</strong> This page covers the main statewide,
              utility, and IRA heat pump incentives available to Colorado
              homeowners in 2026. It does not calculate savings, guarantee
              eligibility, or represent any incentive program. Colorado has
              additional local and co-op programs that may apply in your area.
              We verify status regularly but programs can change without notice.
              Always confirm current amounts and eligibility with the Colorado
              Energy Office, your utility, and your contractor before making
              decisions.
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
              &larr; Back to Heat Pumps overview
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

import Link from "next/link";
import type { Metadata } from "next";
import { incentives, formatDate } from "@/data/incentives";
import StatusCard from "@/components/StatusCard";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "Wyoming Heat Pump Rebates 2026: Up to $2,000 From Wattsmart | Home Energy Basics",
  description:
    "Rocky Mountain Power Wattsmart offers up to $2,000 for heat pumps. Federal tax credits ended. Here's every Wyoming heat pump incentive in 2026.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/wy",
  },
  openGraph: {
    title: "Wyoming Heat Pump Rebates 2026: Up to $2,000 From Wattsmart",
    description:
      "Wattsmart rebates up to $2,000 for heat pumps, co-op rebates up to $3,000 — the complete guide to Wyoming heat pump incentives after federal credits expired.",
    url: "https://homeenergybasics.com/heat-pumps/states/wy",
    type: "article",
    publishedTime: "2026-03-24T14:13:47-05:00",
    modifiedTime: `${incentives.WY.lastUpdated}T00:00:00Z`,
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Wyoming Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-24T14:13:47-05:00",
  dateModified: `${incentives.WY.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/wy",
};

export default function WyomingPage() {
  const wyIncentive = incentives.WY;
  const formattedDate = formatDate(wyIncentive.lastVerified);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What heat pump rebates are available in Wyoming in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Rocky Mountain Power\u2019s Wattsmart program pays up to $2,000 for a heat pump. That includes $2,000 for a dual-fuel system with a gas furnace, up to $1,700 for a ducted heat pump replacing electric resistance heat, and up to $4,000 for a heat pump and window bundle. Enbridge Gas pays $700 to $1,200 for dual-fuel systems through December 31, 2026. Rural co-ops pay $500 to $3,000. The federal tax credits ended December 31, 2025, Wyoming has no state energy tax credits, and the Home Energy Savings Program hasn\u2019t opened.",
        },
      },
      {
        "@type": "Question",
        name: "Can I stack Wattsmart rebates with other programs in Wyoming?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "There is little to stack. The federal credits have ended, the state has no rebates or tax credits of its own, and the Home Energy Savings Program hasn\u2019t opened. You can combine separate rebates from one utility, such as a heat pump and a heat pump water heater. If you have both Rocky Mountain Power and Enbridge Gas, ask whether their dual-fuel rebates combine.",
        },
      },
      {
        "@type": "Question",
        name: "Do cold-climate heat pumps work in Wyoming\u2019s extreme winters?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, but equipment selection matters. Wyoming\u2019s ASHRAE 99% design temperatures range from -1\u00b0F in Cheyenne to -10\u00b0F in Jackson Hole. Modern cold-climate heat pumps on the NEEP Qualified Products list can operate to -15\u00b0F or lower, but supplemental backup heat is strongly recommended. Dual-fuel systems, which pair a heat pump with a gas furnace for the coldest weather, suit Wyoming well.",
        },
      },
      {
        "@type": "Question",
        name: "What happened to Wyoming\u2019s IRA Home Energy Savings Program?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The Wyoming Energy Authority had a conditional award of about $69.2 million by January 2025, but the money was held for a federal review. DOE restarted the funding in June 2026. As of December 24, 2026, there is no launch date. The funding is authorized through September 30, 2031, and the OBBB did not repeal it.",
        },
      },
      {
        "@type": "Question",
        name: "Who administers Wyoming\u2019s heat pump incentive programs?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Rocky Mountain Power administers the Wattsmart Homes rebate program, Wyoming\u2019s largest utility incentive. Enbridge Gas runs the ThermWise rebates for its gas customers. The Wyoming Energy Authority oversees HESP, which hasn\u2019t opened yet. The Wyoming Department of Family Services administers the Weatherization Assistance Program through two nonprofit providers. Most rural electric co-ops with rebates offer them with their power supplier, Tri-State Generation and Transmission, and Lower Valley Energy runs its own.",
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
            {" "}/ Wyoming
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Wyoming Heat Pump Rebates &amp; Incentives (2026)
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Wyoming has few heat pump incentives, but there are some. The federal tax credits have ended, the state has no income tax (so no state energy credits), and the <strong>$69.2 million</strong> Home Energy Savings Program hasn&apos;t opened. The main option is Rocky Mountain Power&apos;s Wattsmart program, which pays up to <strong>$2,000</strong> for a heat pump, including one paired with a gas furnace. Enbridge Gas and several rural co-ops pay rebates too.
          </p>
          <p className="text-sm text-gray-500">
            {wyIncentive.lastUpdated === wyIncentive.lastVerified ? (
              <>Updated and sources last checked {formattedDate}</>
            ) : (
              <>Updated {formatDate(wyIncentive.lastUpdated)} · Sources last checked {formattedDate}</>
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
          <StatusCard incentive={wyIncentive} />
        </div>
      </section>

      {/* 3. Short Version */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">The Short Version</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Rocky Mountain Power Wattsmart</p>
              <p className="text-sm text-green-900">$2,000 for a dual-fuel heat pump with a gas furnace. Replacing electric resistance heat: up to $1,700 ducted, up to $2,000 ductless, or up to $4,000 for a heat pump plus windows.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Rural electric co-op rebates</p>
              <p className="text-sm text-green-900">Lower Valley Energy pays up to $3,000 and Big Horn REA up to $2,250. Carbon Power &amp; Light, High West Energy and Wyrulec pay $500 or $1,500, depending on size.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Enbridge Gas</p>
              <p className="text-sm text-green-900">$700 to $1,200 for a dual-fuel system in a home heated with Enbridge gas, through December 31, 2026.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Total potential savings</p>
              <p className="text-sm text-green-900">Rocky Mountain Power customers can get up to $2,600 for a heat pump plus a heat pump water heater, or up to $4,600 with the heat pump and window bundle.</p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-5 md:col-span-2">
              <p className="font-semibold text-red-800 mb-1">✗ Federal tax credits expired</p>
              <p className="text-sm text-red-900">Section 25C ($2,000 heat pump credit) and Section 25D (30% geothermal credit) both ended December 31, 2025 under the OBBB.</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 md:col-span-2">
              <p className="font-semibold text-amber-800 mb-1">⚠ Wyoming&apos;s $69.2M IRA rebate allocation has not launched</p>
              <p className="text-sm text-amber-900">The Home Energy Savings Program (HOMES and HEAR rebates) has no launch date. Wyoming has no state tax credits. Black Hills Energy has no efficiency rebates right now.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Federal Expired */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Federal tax credits have ended</h2>
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <p className="text-red-900 leading-relaxed">
              <strong>Section 25C</strong> (Energy Efficient Home Improvement Credit) offered up to <strong>$2,000</strong> for qualified heat pumps. <strong>Section 25D</strong> (Residential Clean Energy Credit) covered 30% of geothermal heat pump costs. Both credits ended <strong>December 31, 2025</strong>, terminated early by the One Big Beautiful Bill Act (OBBB, Public Law 119-21) signed July 4, 2025. The IRA had originally extended these credits through 2032, but OBBB accelerated their expiration by seven years.
            </p>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            A heat pump purchased in 2025 but not installed until 2026 does not qualify — equipment must have been installed and operational by December 31, 2025. One narrow exception: unused Section 25D credits from prior years can be carried forward to 2026 tax returns if the homeowner&apos;s tax liability was too low to use the full credit in the year of installation. Neither credit has been restored as of December 2026.
          </p>
          <p className="text-gray-700 leading-relaxed">
            <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">Read more about what changed with federal heat pump tax credits</Link>.
          </p>
        </div>
      </section>

      {/* 5. HESP (IRA Program — Not Yet Open) */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Wyoming&apos;s IRA rebate program has not launched</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            The Wyoming Energy Authority (WEA) was allocated approximately <strong>$69.2 million</strong> in IRA funding — <strong>$34.7 million</strong> for the Home Owner Managing Energy Savings (HOMES) program and <strong>$34.5 million</strong> for the Home Electrification and Appliance Rebates (HEAR) program. Wyoming branded both programs together as the <strong>Home Energy Savings Program (HESP)</strong>.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            Wyoming held public input sessions in December 2024 and had a conditional award by January 2025. The money was due in March 2025, but it was held while DOE reviewed the program. In June 2026, DOE restarted the funding. The WEA said then that it had no firm date for rebates, that the program&apos;s website still had to be built, and that more public sessions were coming. As of December 24, 2026, the WEA&apos;s page still says the program is being developed, and the launch date it shows is still 2025.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">What HESP would offer if it launches</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            HOMES and HEAR are authorized through September 30, 2031, and the OBBB did not repeal them. The amounts below are the federal limits. Wyoming hasn&apos;t published its own rules. DOE Program Notice 26-2, in effect since May 29, 2026, ends these rebates for replacing a gas, oil or propane system. It still allows them when a home keeps that system and adds a heat pump, but each state decides how to apply it.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Income tier</th>
                  <th className="text-left p-3 font-semibold">HEAR heat pump</th>
                  <th className="text-left p-3 font-semibold">HEAR HPWH</th>
                  <th className="text-left p-3 font-semibold">HOMES rebate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Below 80% AMI</td>
                  <td className="p-3 font-semibold">Up to $8,000</td>
                  <td className="p-3 font-semibold">Up to $1,750</td>
                  <td className="p-3 font-semibold">Up to $8,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">80–150% AMI</td>
                  <td className="p-3 font-semibold">Up to $8,000 (50% of cost)</td>
                  <td className="p-3 font-semibold">Up to $1,750 (50% of cost)</td>
                  <td className="p-3 font-semibold">Up to $4,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Above 150% AMI</td>
                  <td className="p-3 text-gray-500">Not eligible</td>
                  <td className="p-3 text-gray-500">Not eligible</td>
                  <td className="p-3 font-semibold">Up to $4,000</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
            <p className="font-semibold text-blue-800 mb-1">Wyoming has no state income tax — and no state energy tax credits</p>
            <p className="text-sm text-blue-900">Unlike neighboring Colorado, Wyoming cannot offer state-level tax credits for heat pumps or energy efficiency improvements. There is no state rebate program, no state loan program for residential heat pumps, and no state sales tax exemption for energy equipment. For now, utility and co-op rebates are the main help available.</p>
          </div>
        </div>
      </section>

      {/* 6. Utility Programs */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Utility rebates by provider</h2>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Rocky Mountain Power — Wattsmart Homes</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            Rocky Mountain Power is the state&apos;s largest electric utility, so <strong>Wattsmart Homes</strong> is the most widely available heat pump rebate in Wyoming. Its main rebates cover three kinds of project: replacing electric resistance heat, upgrading an existing heat pump, and installing a dual-fuel system with a gas furnace. There is also a smaller rebate for adding a ductless unit in a home heated with natural gas. <strong>Oil, wood and pellet stove conversions don&apos;t qualify.</strong> Manufactured homes don&apos;t qualify for the heat pump rebates, but they do for the water heater rebate.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Ducted air-source heat pumps</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            Rebate amounts depend on efficiency tier. Converting from electric resistance heating:
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Tier</th>
                  <th className="text-left p-3 font-semibold">Efficiency minimum</th>
                  <th className="text-left p-3 font-semibold">Rebate (from elec. resistance)</th>
                  <th className="text-left p-3 font-semibold">Rebate (HP upgrade)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Tier 1</td>
                  <td className="p-3">7.5 HSPF2 / 14.3 SEER2</td>
                  <td className="p-3 font-semibold">$1,200</td>
                  <td className="p-3 font-semibold">$250</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Tier 2</td>
                  <td className="p-3">8.1 HSPF2 / 15.2 SEER2</td>
                  <td className="p-3 font-semibold">$1,700</td>
                  <td className="p-3 font-semibold">$350</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Tier 3 (Cold Climate)</td>
                  <td className="p-3">8.5 HSPF2 / 16 SEER2</td>
                  <td className="p-3 font-semibold">$1,700</td>
                  <td className="p-3 font-semibold">$500</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            This rebate doesn&apos;t cover homes switching from gas or propane. Gas homes should look at the dual-fuel rebate below.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            Cold Climate Tier 3 units must appear on the <strong>NEEP Qualified Products list</strong>. All HVAC installations require a program-eligible contractor.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Dual-fuel heat pumps (with a gas furnace)</h3>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">System</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Matched system, 8.5 HSPF2 / 15.2 SEER2, furnace 80 AFUE or higher</td>
                  <td className="p-3 font-semibold">$2,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Matched system, 7.5 HSPF2 / 14.3 SEER2, furnace 90 AFUE or higher</td>
                  <td className="p-3 font-semibold">$2,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">System without a matched AHRI rating, furnace 80 AFUE or higher</td>
                  <td className="p-3 font-semibold">$1,000</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            The dual-fuel system must become the home&apos;s main heat source and serve at least 80% of the living space. It has to go into an existing single-family home, and a participating contractor must install it. The rebate page doesn&apos;t mention propane furnaces, so ask before you buy if you heat with propane.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Ductless and mini-split heat pumps</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            Converting from electric resistance: <strong>$1,000</strong> for single-head units, <strong>$2,000</strong> for multi-head or ducted mini-splits. In a home heated with natural gas, a supplemental ductless unit earns <strong>$500</strong>. It must serve a new or bonus room, or an area the main system doesn&apos;t heat or cool well, and the gas heat must stay in service. All ductless units require inverter-driven compressors with variable-speed indoor fans, minimum 8.1 HSPF2 / 16 SEER2.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Heat pump + window bundle</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            Replacing electric resistance heating with a qualifying ASHP while also replacing at least 80% of windows (U-Factor ≤ 0.22) earns <strong>$3,000</strong> (Tier 1) or <strong>$4,000</strong> (Cold Climate Tier 3). It is one rebate for the heat pump and windows together. Contact the program before installing.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Heat pump water heaters</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            <strong>$300</strong> (Tier 1) or <strong>$600</strong> (Tier 2+). Must replace an existing electric storage water heater. Self-installation is permitted for HPWHs — the only category where DIY qualifies. Applications must be submitted within 90 days of installation at wattsmarthomes.com.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Enbridge Gas (ThermWise)</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            Enbridge Gas customers who heat mainly with gas can get a rebate for a dual-fuel system in an existing home. Tier 1 pays <strong>$1,000</strong> with a new furnace or <strong>$700</strong> for the heat pump alone. Tier 2 pays <strong>$1,200</strong> or <strong>$850</strong>. These amounts run January 1 to December 31, 2026, and the application must be postmarked within 6 months of installation. Check for 2027 amounts before you buy: 877-932-0610. Neither program&apos;s page says whether this combines with Rocky Mountain Power&apos;s dual-fuel rebate, so ask both.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Black Hills Energy and Cheyenne Light, Fuel &amp; Power</h3>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-amber-800 mb-1">⚠ No efficiency rebates right now</p>
            <p className="text-sm text-amber-900">Black Hills Energy and Cheyenne Light, Fuel &amp; Power have no efficiency rebates in Wyoming. The company asked state regulators to dismiss its 2026 plan and says it will file a new one after public workshops. The only rebate it lists is for electric vehicle chargers.</p>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Rural electric cooperatives</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            Most of these co-ops offer rebates with their power supplier, <strong>Tri-State Generation and Transmission</strong>. Lower Valley Energy runs its own. The Tri-State amounts are for 2026, and applications are due within 90 days, so check 2027 amounts before you buy.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Cooperative</th>
                  <th className="text-left p-3 font-semibold">ASHP rebate</th>
                  <th className="text-left p-3 font-semibold">HPWH rebate</th>
                  <th className="text-left p-3 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Carbon Power &amp; Light</td>
                  <td className="p-3 font-semibold">$500 up to 1.5 tons, $1,500 above</td>
                  <td className="p-3 font-semibold">$350</td>
                  <td className="p-3">$500 bonus for a ducted system with propane backup. Ground source: $500 a ton new, $250 a ton replacement. Paid as a bill credit.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">High West Energy</td>
                  <td className="p-3 font-semibold">$500 up to 1.5 tons, $1,500 above</td>
                  <td className="p-3 font-semibold">$350</td>
                  <td className="p-3">$500 bonus for a ducted system with propane backup. Ground source: $500 a ton new, $250 a ton replacement.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Wyrulec</td>
                  <td className="p-3 font-semibold">$500 up to 1.5 tons, $1,500 above</td>
                  <td className="p-3 font-semibold">$350</td>
                  <td className="p-3">$500 bonus for a ducted system with propane or natural gas backup. Ground source: $500 a ton new, $250 a ton replacement.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Big Horn REA</td>
                  <td className="p-3 font-semibold">$750 up to 1.5 tons, $2,250 above</td>
                  <td className="p-3 font-semibold">$525</td>
                  <td className="p-3">Includes the co-op&apos;s extra 50% on top of Tri-State&apos;s rebate, offered until further notice.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Lower Valley Energy</td>
                  <td className="p-3 font-semibold">$800 to $3,000</td>
                  <td className="p-3 font-semibold">$1,400 to $2,200</td>
                  <td className="p-3">$2,500 to replace an electric forced-air furnace, or $3,000 with a variable-speed heat pump. $1,000 ductless. $800 for a variable-speed upgrade. Preapproval required. Amounts valid through April 1, 2027. 307-885-3175.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Wheatland REA</td>
                  <td className="p-3">Call for amounts</td>
                  <td className="p-3">Call for amounts</td>
                  <td className="p-3">Offers rebates with Tri-State but doesn&apos;t post amounts. 307-322-2125.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            For the four co-ops with posted Tri-State amounts, the base heat pump rebate can&apos;t be more than half the equipment cost.
          </p>
        </div>
      </section>

      {/* 7. Stacking */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How programs stack</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Most Wyoming homes can use only their own utility&apos;s rebates, because the federal credits have ended and HESP hasn&apos;t opened. Wattsmart lists one amount for every income. Lower Valley Energy also has income-qualified rebates with amounts that vary, so call them.
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">Electric resistance heat, Rocky Mountain Power</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Ducted heat pump, Tier 2 or 3: $1,700</li>
                <li>Heat pump water heater, Tier 2 or higher: $600</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Total: $2,300</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">Natural gas heat, Rocky Mountain Power</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Dual-fuel heat pump: $2,000</li>
                <li>Heat pump water heater, only if it replaces an electric one: $600</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Total: $2,000 to $2,600</p>
              <p className="text-sm text-gray-700 mt-1">Enbridge Gas customers should ask whether its $700 to $1,200 can be added.</p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-2">Electric forced-air furnace, Lower Valley Energy</p>
              <ul className="text-sm text-green-900 space-y-1">
                <li>Variable-speed heat pump: $3,000</li>
                <li>Heat pump water heater, single unit: $1,400 to $1,800</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Total: $4,400 to $4,800</p>
              <p className="text-sm text-green-900 mt-1">Get preapproval first.</p>
            </div>
          </div>

          <div className="bg-gray-100 rounded-lg p-5">
            <p className="font-semibold text-gray-900 mb-1">What you&apos;ll actually pay</p>
            <p className="text-sm text-gray-700">
              A whole-home cold-climate system typically costs <strong>$12,000–$18,000</strong> installed. After a Wattsmart rebate of $1,700 to $2,000, that leaves about <strong>$10,000–$16,300</strong>. The window bundle pays up to $4,000 but means replacing at least 80% of your windows. Black Hills Energy electric customers have no heat pump rebate right now.
            </p>
          </div>

          <p className="text-sm text-gray-500 mt-4">
            Wyoming has no state tax credits, no state rebate program, and no state energy loan program.
          </p>
        </div>
      </section>

      {/* 8. Weatherization */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Weatherization Assistance Program</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            The <strong>Wyoming Department of Family Services (DFS)</strong> administers the Weatherization Assistance Program (WAP), funded by the U.S. Department of Energy and HHS. Two nonprofit agencies deliver services statewide: <strong>Council of Community Services</strong> (Campbell, Crook, Johnson, Sheridan, and Weston counties, 307-686-2730) and <strong>Wyoming Weatherization Services</strong> (remaining 18 counties, 307-347-2200). The help line is 800-246-4221.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            WAP covers insulation, air sealing, and other weatherization measures. The work is free for households that qualify, and it can include repairing or replacing an inefficient heating system. Eligibility extends to households at or below <strong>200% of the Federal Poverty Level</strong>, with automatic qualification for SNAP, SSI, and TANF recipients. Priority goes to households with elderly members, disabled individuals, or children under 5. Both homeowners and renters qualify. Renters need written permission from the landlord. Applications are accepted year-round through the joint LIEAP/WAP portal at{" "}
            <a href="https://dfs.wyo.gov/assistance-programs/home-utilities-energy-assistance/weatherization-assistance-program-wap-2/" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">dfs.wyo.gov</a>.
          </p>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
            <p className="font-semibold text-amber-800 mb-1">⚠ Approval doesn&apos;t guarantee service this year</p>
            <p className="text-sm text-amber-900">Homes are served by a priority point system, so an approved household may still wait.</p>
          </div>
        </div>
      </section>

      {/* 9. Climate */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Wyoming&apos;s climate demands cold-climate equipment</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Wyoming spans IECC climate zones 5B, 6B, and 7 — among the coldest in the contiguous United States. The vast majority of the population lives in <strong>Zone 6B (Cold, Dry)</strong>. Three mountain counties (Teton, Sublette, Lincoln) sit in <strong>Zone 7 (Very Cold)</strong>. Standard heat pumps lose significant capacity below 20°F. Cold-climate models on the NEEP Qualified Products list are essential for Wyoming installations.
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">City</th>
                  <th className="text-left p-3 font-semibold">99% design temp</th>
                  <th className="text-left p-3 font-semibold">Heating degree days</th>
                  <th className="text-left p-3 font-semibold">Climate zone</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Cheyenne</td>
                  <td className="p-3 font-semibold">-1°F</td>
                  <td className="p-3">7,381</td>
                  <td className="p-3">6B</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Casper</td>
                  <td className="p-3 font-semibold">-5°F</td>
                  <td className="p-3">7,410</td>
                  <td className="p-3">6B</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Sheridan</td>
                  <td className="p-3 font-semibold">-8°F</td>
                  <td className="p-3">7,680</td>
                  <td className="p-3">6B</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Jackson Hole</td>
                  <td className="p-3 font-semibold">-10°F</td>
                  <td className="p-3">~9,500+</td>
                  <td className="p-3">7</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-6">
            <strong>Dual-fuel systems</strong> pair a heat pump with a gas furnace that takes over in the coldest weather. They suit Wyoming&apos;s winters, and Rocky Mountain Power and Enbridge Gas both pay rebates for them. Homes with electric resistance heat have the clearest case for switching, because a heat pump gives the same heat for much less electricity. For homeowners considering energy storage alongside a heat pump, see our{" "}
            <Link href="/battery" className="text-brand-600 hover:underline">guide to home batteries</Link>.
          </p>

          <div className="bg-green-50 border border-green-200 rounded-lg p-5">
            <p className="font-semibold text-green-800 mb-1">✓ Best candidates for a heat pump in Wyoming</p>
            <p className="text-sm text-green-900">Homes with electric resistance heat served by Rocky Mountain Power, Lower Valley Energy or a Tri-State co-op, and natural gas homes served by Rocky Mountain Power that add a dual-fuel system.</p>
          </div>
        </div>
      </section>

      {/* 10. How to Apply */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How to apply for Wattsmart rebates</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Rocky Mountain Power&apos;s Wattsmart Homes program is the primary incentive for most Wyoming homeowners. Co-op members should contact their cooperative directly for their specific application process.
          </p>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <p className="font-semibold text-gray-900">Confirm eligibility</p>
                <p className="text-sm text-gray-700">You must be a Rocky Mountain Power customer replacing electric resistance heat, upgrading an existing heat pump, installing a dual-fuel system with a gas furnace, or adding a ductless unit in a home heated with natural gas. Oil, wood and pellet stove conversions don&apos;t qualify.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <p className="font-semibold text-gray-900">Choose a program-eligible contractor</p>
                <p className="text-sm text-gray-700">All HVAC installations must be completed by a participating Wattsmart contractor. Find one at wattsmarthomes.com. Heat pump water heaters are the only category where self-installation qualifies.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <p className="font-semibold text-gray-900">Install qualifying equipment</p>
                <p className="text-sm text-gray-700">Cold Climate Tier 3 units must appear on the NEEP Qualified Products list. All systems must meet minimum HSPF2 and SEER2 thresholds for the selected tier. Confirm equipment eligibility with your contractor before purchasing.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                4
              </div>
              <div>
                <p className="font-semibold text-gray-900">Submit your rebate application within 90 days</p>
                <p className="text-sm text-gray-700">Apply at wattsmarthomes.com with proof of purchase and installation. Applications submitted more than 90 days after installation are not accepted.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 11. What to Watch */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What to watch</h2>
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">HESP launch status</p>
              <p className="text-sm text-gray-600 mt-1">Wyoming&apos;s $69.2 million could bring HEAR rebates of up to $8,000 for income-qualified homes. DOE restarted the funding in June 2026, but the WEA had no launch date. Watch wyoenergy.org.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">IRA funding runway</p>
              <p className="text-sm text-gray-600 mt-1">The HOMES and HEAR programs are authorized through September 30, 2031. The OBBB did not repeal this funding but did terminate federal tax credits (25C/25D) seven years early. Future legislative action could further affect IRA program funding or extend it.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Black Hills Energy program redesign — and merger</p>
              <p className="text-sm text-gray-600 mt-1">Black Hills Energy says it will file a new efficiency plan after public workshops. Its parent merged with NorthWestern Energy in November 2026 and is now part of Bright Horizon Energy. No date has been given for new rebates.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">2027 amounts</p>
              <p className="text-sm text-gray-600 mt-1">Enbridge Gas and the Tri-State co-ops set their rebates by calendar year, so check for new amounts in January.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 12. FAQ */}
      <section className="py-12 bg-gray-50">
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

      {/* 13. See Also */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-3">See also</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/heat-pumps/states/co" className="text-brand-600 hover:underline">Colorado Heat Pump Rebates &amp; Incentives</Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/mt" className="text-brand-600 hover:underline">Montana Heat Pump Rebates &amp; Incentives</Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/ut" className="text-brand-600 hover:underline">Utah Heat Pump Rebates &amp; Incentives</Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/id" className="text-brand-600 hover:underline">Idaho Heat Pump Rebates &amp; Incentives</Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/sd" className="text-brand-600 hover:underline">South Dakota Heat Pump Rebates &amp; Incentives</Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/ne" className="text-brand-600 hover:underline">Nebraska Heat Pump Rebates &amp; Incentives</Link>
            </li>
            <li>
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">Federal Heat Pump Tax Credits Ended</Link>
            </li>
            <li>
              <Link href="/heat-pumps" className="text-brand-600 hover:underline">All State Heat Pump Incentives</Link>
            </li>
          </ul>
        </div>
      </section>

      {/* 14. Sources */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Sources</h2>
          <ul className="space-y-2 text-sm">
            {wyIncentive.sources.map((source: { label: string; url: string }, index: number) => (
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

      {/* 15. Disclaimer */}
      <section className="py-8">
        <div className="container-narrow">
          <div className="bg-gray-100 rounded-lg p-6">
            <p className="text-gray-500 text-xs leading-relaxed">
              <strong>Disclaimer:</strong> This page covers the main statewide, utility, and IRA heat pump incentives available to Wyoming homeowners in 2026. It does not calculate savings, guarantee eligibility, or represent any incentive program. Wyoming has no state income tax and no state-level energy tax credits; utility programs vary by provider and service territory. We verify status regularly but programs can change without notice. Always confirm current amounts and eligibility with Rocky Mountain Power, your electric cooperative, and your contractor before making decisions.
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

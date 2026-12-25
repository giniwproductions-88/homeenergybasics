import Link from "next/link";
import type { Metadata } from "next";
import { incentives, formatDate } from "@/data/incentives";
import StatusCard from "@/components/StatusCard";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "Washington Heat Pump Rebates 2026: PSE $1,500–$4,000, Seattle Up to $6,000 + State HEAR | Home Energy Basics",
  description:
    "PSE pays $1,500, or up to $4,000 by income. State HEAR is open at or below 150% AMI. Federal HARP is approved and expected in February 2027. Pacific Power and PUD rebates too.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/wa",
  },
  openGraph: {
    title: "Washington Heat Pump Rebates 2026",
    description:
      "PSE up to $4,000, state-funded HEAR open now, federal HARP expected in February 2027 — a guide to Washington heat pump incentives after federal credits expired.",
    url: "https://homeenergybasics.com/heat-pumps/states/wa",
    type: "article",
    publishedTime: "2026-03-21T23:25:20-05:00",
    modifiedTime: `${incentives.WA.lastUpdated}T00:00:00Z`,
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Washington Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-21T23:25:20-05:00",
  dateModified: `${incentives.WA.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/wa",
};

export default function WashingtonPage() {
  const waIncentive = incentives.WA;
  const formattedDate = formatDate(waIncentive.lastVerified);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What heat pump rebates are available in Washington in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Washington heat pump rebates come from three layers: utility rebates (PSE up to $4,000 income-qualified, Seattle City Light/Clean Heat $300\u2013$6,000, Snohomish PUD $1,800\u2013$2,500), the active state-funded HEAR program ($103.6M from Climate Commitment Act for households \u2264150% AMI), and the federal HARP program (up to $8,000, approved and expected to open in February 2027). Pacific Power, several PUDs, and Inland Power & Light also pay rebates, including up to $3,300 at Chelan PUD, or $4,300 if income-qualified. Federal 25C and 25D tax credits expired December 31, 2025.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between the state HEAR program and the federal HARP?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Washington has two separate programs. The state HEAR program is funded by the Climate Commitment Act (cap-and-invest auction revenue), is open now, and serves households at or below 150% AMI. The federal HARP is IRA-funded. The U.S. Department of Energy approved it on December 2, 2026 to proceed with launch, and Commerce expects to start taking applications in February 2027. Both offer heat pump rebates but through different funding sources and administrators.",
        },
      },
      {
        "@type": "Question",
        name: "How do I apply for Washington\u2019s state HEAR program?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The state HEAR program runs through local administrators, not one statewide portal. Commerce listed 32 of them as of December 2, 2026, including the City of Seattle, Energy Smart Eastside, the Metropolitan Development Council in Tacoma, South Puget Sound Habitat for Humanity, and Spokane County. Each sets its own amounts and income limit. If your area isn\u2019t listed, email HomeRebates@commerce.wa.gov.",
        },
      },
      {
        "@type": "Question",
        name: "What PSE rebates are available for heat pumps?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Puget Sound Energy offers $1,500 for converting from electric resistance to an air-source heat pump ($2,400 for income-qualified). Gas-to-heat-pump full conversion is a $4,000 income-qualified rebate; the standard-tier option for gas customers is a hybrid heat pump paired with a gas furnace ($1,500, or $2,400 income-qualified). Replacing an older central heat pump that is out of warranty with a new cold-climate model pays $1,500, or $2,400 income-qualified. PSE requires all rebate installations to use a PSE Trade Ally or Recommended Energy Professional \u2014 out-of-network contractors and DIY installs do not qualify.",
        },
      },
      {
        "@type": "Question",
        name: "What is Initiative 2066 and does it affect heat pump rebates?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Initiative 2066 was a measure approved by voters in November 2024 that aimed to protect access to natural gas. A King County judge struck it down in March 2025, and the Washington Supreme Court upheld that ruling 6\u20133 on September 17, 2026, finding that it broke the state constitution\u2019s single-subject rule. It is not in effect, and it never changed any heat pump rebate program.",
        },
      },
      {
        "@type": "Question",
        name: "Do I need a cold-climate heat pump in Washington?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on where you live. Western Washington\u2019s mild maritime climate works well with standard heat pumps. Eastern Washington (Spokane, Pullman) requires cold-climate models rated to 0\u00b0F or below. Most utility programs now require minimum HSPF2 ratings of 7.5\u20138.5. State HEAR-funded equipment must be ENERGY STAR or AHRI certified, and PSE\u2019s heat pump upgrade rebate requires a cold-climate model.",
        },
      },
    ],
  };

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
            {" "}/ Washington
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Washington Heat Pump Rebates &amp; Incentives (2026)
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Federal tax credits are gone, but Washington has more active incentive layers than most states. Utility rebates from PSE reach up to <strong>$4,000</strong> income-qualified, a state-funded HEAR program backed by <strong>$103.6 million</strong> in Climate Commitment Act revenue is open and paying rebates, and federal HARP rebates (up to <strong>$8,000</strong>) are approved, with applications expected in February 2027. Seattle&apos;s Clean Heat program offers <strong>$2,000</strong> for oil-to-heat-pump conversions at any income — up to <strong>$6,000</strong> with the moderate-income bonus (installations completed by May 30, 2027). Pacific Power, several PUDs, and Inland Power &amp; Light also pay rebates, including up to <strong>$3,300</strong> at Chelan PUD, or <strong>$4,300</strong> if income-qualified. This guide covers all major Washington heat pump incentives available in 2026, including PSE, Seattle City Light, Snohomish PUD and other PUDs, Avista, Pacific Power, the state HEAR program, and the federal HARP/HOMES programs. Here&apos;s what&apos;s actually available.
          </p>
          <p className="text-sm text-gray-500">
            {waIncentive.lastUpdated === waIncentive.lastVerified ? (
              <>Updated and sources last checked {formattedDate}</>
            ) : (
              <>Updated {formatDate(waIncentive.lastUpdated)} · Sources last checked {formattedDate}</>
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
          <StatusCard incentive={waIncentive} />
        </div>
      </section>

      {/* 3. SHORT VERSION */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">The Short Version</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ State HEAR — Active Now</p>
              <p className="text-sm text-green-900">~$103.6M from Climate Commitment Act. For households ≤150% AMI, though some administrators set a lower limit. Apply through local community administrators. Equipment must be ENERGY STAR or AHRI certified (ask your administrator about other equipment rules).</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Utility Rebates — Active</p>
              <p className="text-sm text-green-900">PSE: $1,500–$4,000. Seattle City Light/Clean Heat: $300–$6,000. Snohomish PUD: $1,800–$2,500. Tacoma Power: $1,000–$2,000. Pacific Power, several PUDs, and Inland Power &amp; Light also pay rebates, including up to $3,300 at Chelan PUD, or $4,300 if income-qualified. No income restrictions for standard tiers.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Total Potential Savings</p>
              <p className="text-sm text-green-900">$200–$3,300 at any income from utility rebates alone, depending on your utility, and more for income-qualified homes. The largest amounts we found (Benton PUD&apos;s low-income rebate of up to $9,000, Seattle&apos;s $6,000 Clean Heat total, Chelan PUD&apos;s $4,300, and PSE&apos;s $4,000 for replacing gas) are all income-qualified. Income-qualified households may be able to add state HEAR, but check first, because PSE limits combining its rebates with others. Costs could approach zero for some households once HARP opens.</p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <p className="font-semibold text-red-800 mb-1">✗ Federal Tax Credits Expired</p>
              <p className="text-sm text-red-900">Section 25C ($2,000 for heat pumps) and Section 25D (30% for geothermal) both ended December 31, 2025. No replacement exists in 2026.</p>
            </div>
            <div className="md:col-span-2 bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">⚠ Federal HARP/HOMES — Approved, Expected February 2027</p>
              <p className="text-sm text-amber-900">The U.S. Department of Energy approved Washington on December 2, 2026 to proceed with launch. Commerce expects its administrator, Guidehouse, to start taking applications in February 2027. Rebates are not retroactive, so work done before you are approved won&apos;t qualify.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEDERAL EXPIRED — bg-gray-50 */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Federal Tax Credits Have Ended</h2>
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <p className="text-red-900 leading-relaxed">
              <strong>Section 25C</strong> is not available for property placed in service after <strong>December 31, 2025</strong>, and <strong>Section 25D</strong> is not available for expenditures made after December 31, 2025. Both were terminated early by the One Big Beautiful Bill Act (signed July 4, 2025). For Washington homeowners, that means no federal residential heat pump tax credit is available for 2026 installations. If you completed a heat pump installation by December 31, 2025, you can still claim the credit on your 2025 tax return using IRS Form 5695.
            </p>
          </div>
          <p className="text-gray-700 leading-relaxed">
            For full details on what changed, see our <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">Federal Heat Pump Tax Credits Ended</Link> guide.
          </p>
        </div>
      </section>

      {/* 5. STATE HEAR (CCA-funded) — white */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">State HEAR Program — Active Now</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Washington&apos;s state-funded HEAR program is separate from the federal IRA programs, and Commerce confirms it is <strong>open and paying rebates</strong>. It draws on roughly <strong>$103.6 million</strong> in Climate Commitment Act cap-and-invest revenue — about $73.5 million already invested across 55 rebate and incentive programs in 2024–2025, plus a further $30.1 million anticipated to continue existing programs and establish new ones — and serves households at or below 150% of Area Median Income (AMI). The program covers heat pumps (ducted, ductless, air-source, ground-source), heat pump water heaters, heat pump clothes dryers, induction cooking, and electric panel and wiring upgrades needed to install the new equipment. Equipment must be ENERGY STAR or AHRI certified.
          </p>

          <p className="text-gray-700 leading-relaxed mb-6">
            The program is expanding: Commerce&apos;s most recent award round distributed roughly <strong>$39.3 million</strong> to <strong>40 local third-party administrators</strong> — counties, cities, PUDs, tribal governments, and community organizations, from King County ($3.8M) to Yakama Nation Housing Authority ($1.65M) — funded through the 2025 biennial and 2026 supplemental budgets. Beyond households, eligibility extends to small businesses and nonprofits with 50 or fewer employees and to DSHS-licensed adult family homes.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            Each administrator sets its own rebate amounts, income limit and application steps, so confirm them with yours before you sign a contract. Commerce lists 32 administrators as of December 2, 2026, and adds each one once its contract is final. The 29 in the table work with households. The other three serve only businesses or nonprofits. If none is listed for your area, the contract may still be pending, or no organization was funded to serve it.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Who to Contact, by Area</h3>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Where you live</th>
                  <th className="text-left p-3 font-semibold">Who to contact</th>
                  <th className="text-left p-3 font-semibold">Income limit</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Seattle</td>
                  <td className="p-3">City of Seattle</td>
                  <td className="p-3">150% AMI</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Bellevue, Issaquah, Kirkland, Mercer Island, Redmond, Sammamish</td>
                  <td className="p-3">Energy Smart Eastside</td>
                  <td className="p-3">150% AMI</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Shoreline</td>
                  <td className="p-3">City of Shoreline</td>
                  <td className="p-3">150% AMI</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Duvall</td>
                  <td className="p-3">King County</td>
                  <td className="p-3">120% AMI</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">King County</td>
                  <td className="p-3">Seattle 2030 District</td>
                  <td className="p-3">150% AMI</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Tacoma</td>
                  <td className="p-3">Metropolitan Development Council</td>
                  <td className="p-3">150% AMI</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">South Pierce County (Ohop Mutual customers only)</td>
                  <td className="p-3">Ohop Mutual</td>
                  <td className="p-3">150% AMI</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Thurston County, including Olympia, Lacey and Tumwater</td>
                  <td className="p-3">South Puget Sound Habitat for Humanity</td>
                  <td className="p-3">120% AMI</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Vancouver (city limits)</td>
                  <td className="p-3">Northwest Native Chamber, for the City of Vancouver</td>
                  <td className="p-3">80% AMI</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Snohomish, Kitsap and Island counties</td>
                  <td className="p-3">For The People</td>
                  <td className="p-3">150% AMI</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Whatcom, Skagit, San Juan and Island counties</td>
                  <td className="p-3">Opportunity Council</td>
                  <td className="p-3">150% AMI</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Skagit County</td>
                  <td className="p-3">Triumph Teen Life Center</td>
                  <td className="p-3">150% AMI</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Clallam County (Clallam PUD customers only)</td>
                  <td className="p-3">Clallam PUD</td>
                  <td className="p-3">80% AMI</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Mason County, plus Mason PUD 1 customers in Jefferson County</td>
                  <td className="p-3">Mason PUD 1</td>
                  <td className="p-3">150% AMI</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Grays Harbor and Pacific counties</td>
                  <td className="p-3">Coastal Community Action</td>
                  <td className="p-3">150% AMI</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Cowlitz County</td>
                  <td className="p-3">Cowlitz PUD</td>
                  <td className="p-3">80% AMI</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Klickitat County, plus Klickitat PUD customers in Benton, Skamania and Yakima counties</td>
                  <td className="p-3">Klickitat PUD</td>
                  <td className="p-3">80% AMI</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Kittitas County</td>
                  <td className="p-3">HopeSource</td>
                  <td className="p-3">80% AMI</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Yakima and Klickitat counties</td>
                  <td className="p-3">Yakima Valley Farm Workers Clinic</td>
                  <td className="p-3">150% AMI</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Yakima, Grant and Adams counties</td>
                  <td className="p-3">Opportunities Industrialization Center</td>
                  <td className="p-3">150% AMI</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Yakima, Walla Walla, Benton, Columbia and Franklin counties</td>
                  <td className="p-3">Sustainable Living Center</td>
                  <td className="p-3">150% AMI</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Richland</td>
                  <td className="p-3">City of Richland</td>
                  <td className="p-3">150% AMI</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Stevens County</td>
                  <td className="p-3">Stevens County</td>
                  <td className="p-3">150% AMI</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Spokane County</td>
                  <td className="p-3">Spokane County, through SNAP (waitlist)</td>
                  <td className="p-3">150% AMI</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Spokane&apos;s East Central neighborhood</td>
                  <td className="p-3">Ready 2 Serve Ministries</td>
                  <td className="p-3">150% AMI</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Adams, Asotin, Benton, Columbia, Franklin, Garfield, Grant, Klickitat, Lincoln, Spokane, Walla Walla, Whitman and Yakima counties</td>
                  <td className="p-3">WOW Women of Wisdom Tricities</td>
                  <td className="p-3">150% AMI</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Tribal members</td>
                  <td className="p-3">Jamestown S&apos;Klallam Tribe, Skokomish Tribe, or Suquamish Tribe (elder households only)</td>
                  <td className="p-3">150% AMI for Jamestown S&apos;Klallam and Skokomish; ask Suquamish</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Anywhere else</td>
                  <td className="p-3">Email HomeRebates@commerce.wa.gov</td>
                  <td className="p-3">—</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            Phone numbers and emails are on Commerce&apos;s contact list, linked from its <a href="https://www.commerce.wa.gov/energy/clean-buildings/energy-incentives/hear/" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">State HEAR page</a>. Spokane County&apos;s first round of money is spent or committed. It has new funding for 2026 and asks residents to contact SNAP and join the waitlist.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-blue-800 mb-1">What is AMI and do I qualify?</p>
            <p className="text-sm text-blue-900">AMI stands for Area Median Income — the midpoint household income for your county. Most high-value rebates (state HEAR and future HARP) are limited to households earning ≤150% AMI. Lower-income households (≤80% AMI) qualify for the largest incentives. Use the <a href="https://homes.rewiringamerica.org/calculator" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">Rewiring America Savings Calculator</a> to check your eligibility by zip code.</p>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
            <p className="font-semibold text-amber-800 mb-1">⚠ Common Mistake: Confusing State HEAR with Federal HARP</p>
            <p className="text-sm text-amber-900">Washington has two separate HEAR-type programs with different funding sources. The state HEAR (Climate Commitment Act) is active now. The federal HARP (IRA-funded) has not launched. Don&apos;t assume you&apos;re covered by one when you&apos;ve applied to the other — they are administered independently.</p>
          </div>
        </div>
      </section>

      {/* 6. FEDERAL HARP/HOMES — bg-gray-50 */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Federal HARP &amp; HOMES Rebates — Approved, Expected February 2027</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Washington applied for <strong>over $165 million</strong> in federal HARP and HOMES funding (per Commerce), with <strong>Guidehouse</strong> as the statewide administrator. On <strong>December 2, 2026</strong>, the U.S. Department of Energy approved the state to proceed with launch. Commerce expects Guidehouse to start taking applications for both programs in <strong>February 2027</strong> and says more details will follow. Households up to 150% AMI will be eligible, and renters can qualify as well as homeowners. Rebates are not retroactive: Commerce can&apos;t pay for purchases or work done before you are approved. The state HEAR program is already running in the meantime.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">HARP Rebate Structure (Federal Framework)</h3>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Income Level</th>
                  <th className="text-left p-3 font-semibold">Heat Pump Rebate</th>
                  <th className="text-left p-3 font-semibold">Coverage</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Below 80% AMI</td>
                  <td className="p-3 font-semibold">Up to $8,000</td>
                  <td className="p-3">100% of costs (up to cap)</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">80–150% AMI</td>
                  <td className="p-3 font-semibold">Up to $8,000</td>
                  <td className="p-3">50% of costs (up to cap)</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3 text-gray-500">Above 150% AMI</td>
                  <td className="p-3 text-gray-500">Not eligible</td>
                  <td className="p-3 text-gray-500">&mdash;</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed">
            Under the federal framework, a <strong>$14,000 per household</strong> cap applies across all HARP measures combined, with heat pump rebates capped at $8,000. HOMES provides performance-based rebates of roughly <strong>$2,000–$8,000</strong> for whole-home retrofits achieving 20–35%+ energy savings — with the largest amounts reserved for lower-income households. Commerce says eligibility will stop at 150% AMI. Washington&apos;s final program design may differ.
          </p>
          <p className="text-gray-700 leading-relaxed mt-6">
            DOE Program Notice 26-2 ended these federal appliance rebates for replacing a gas, propane, or oil system. It does let a home keep that system and add a heat pump. Commerce hasn&apos;t published its final HARP rules, so confirm them before you plan around the money. The notice covers the federal program, not Washington&apos;s state-funded HEAR, which already helps pay for oil-to-heat-pump conversions in Seattle.
          </p>
        </div>
      </section>

      {/* 7. UTILITY PROGRAMS — white */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Utility Rebate Programs</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Washington&apos;s utility rebates are the most accessible incentive for most homeowners — no income restrictions for standard tiers. What you can get depends on which utility serves your home.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Puget Sound Energy (PSE) — Largest Utility</h3>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Conversion Type</th>
                  <th className="text-left p-3 font-semibold">Standard</th>
                  <th className="text-left p-3 font-semibold">Income-Qualified</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Electric resistance → air-source HP</td>
                  <td className="p-3 font-semibold">$1,500</td>
                  <td className="p-3 font-semibold">$2,400</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Gas → heat pump (full conversion)</td>
                  <td className="p-3 text-gray-500">Not offered — income-qualified only</td>
                  <td className="p-3 font-semibold">$4,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Hybrid heat pump + gas furnace</td>
                  <td className="p-3 font-semibold">$1,500</td>
                  <td className="p-3 font-semibold">$2,400</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Older central heat pump → new cold-climate heat pump</td>
                  <td className="p-3 font-semibold">$1,500</td>
                  <td className="p-3 font-semibold">$2,400</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            PSE requires all heat pump rebate installations to use a PSE Trade Ally or Recommended Energy Professional — out-of-network contractors and DIY installs do not qualify. PSE&apos;s electric resistance and heat pump upgrade rebates can&apos;t be combined with other rebates except where noted, so ask PSE before counting on state HEAR too. The <strong>$4,000</strong> gas rebate requires removing or decommissioning the gas heating equipment, and you must apply within <strong>30 days</strong> of installation. PSE&apos;s $5,000 Pierce County HEAR offer has ended. The City of Lacey&apos;s matching program, which doubled PSE rebates for residents inside city limits (including a second $4,000 on the income-qualified gas-to-heat-pump rebate), is <strong>closed</strong> — as of August 2026, PSE states the program is no longer accepting new enrollments.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Seattle City Light</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Standard rebates of <strong>$300–$600</strong>, with a <strong>$2,000</strong> instant rebate at any income for oil-to-heat-pump conversions under the city&apos;s Clean Heat program (targeting oil-free Seattle by 2030). Moderate-income households (81–150% AMI) get a <strong>$4,000 bonus</strong> on top — up to <strong>$6,000 total</strong> — for installations completed by <strong>May 30, 2027</strong>; the bonus is funded by the state HEAR program. Clean Heat currently applies to qualifying Mitsubishi heat pumps installed by participating contractors, and lower-income households may qualify for a free conversion through the Office of Housing. The <strong>HomeWise Program</strong> gives income-eligible households free energy upgrades, which can include a ductless heat pump in a home with electric heat, or an oil-to-heat-pump conversion inside city limits. The <strong>Energy Smart Eastside</strong> collaborative (Bellevue, Issaquah, Kirkland, Mercer Island, Redmond, Sammamish) has its own heat pump rebates, which can be combined with utility incentives. Its Boost Program, which pays the full cost for homeowners below 80% AMI, is closed to new applications in all six cities.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Other Utilities</h3>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Utility</th>
                  <th className="text-left p-3 font-semibold">Heat Pump Rebate</th>
                  <th className="text-left p-3 font-semibold">Territory</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Tacoma Power</td>
                  <td className="p-3 font-semibold">$1,000–$2,000</td>
                  <td className="p-3">Tacoma</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Clark Public Utilities</td>
                  <td className="p-3 font-semibold">$500–$1,250 ducted; $900 ductless</td>
                  <td className="p-3">Clark County</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Snohomish County PUD</td>
                  <td className="p-3 font-semibold">$1,800–$2,500</td>
                  <td className="p-3">Snohomish County</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Avista</td>
                  <td className="p-3 font-semibold">$300–$600</td>
                  <td className="p-3">Eastern WA (Spokane area)</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            All utility rebate amounts are subject to change and should be confirmed before purchasing. Avista pays through participating distributors, not a customer form. Questions: 1-800-227-9187 or rebates@myavista.com.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Pacific Power, PUDs, and Co-ops</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            Most of these utilities pay when a heat pump replaces electric heat. Pacific Power also pays when it replaces natural gas, wood, oil, or propane. Check the rules before you sign a contract, because several require an approved contractor or approval before work starts.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Utility</th>
                  <th className="text-left p-3 font-semibold">Ducted heat pump</th>
                  <th className="text-left p-3 font-semibold">Ductless</th>
                  <th className="text-left p-3 font-semibold">Good to know</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Pacific Power (Yakima and Walla Walla areas)</td>
                  <td className="p-3"><strong>$2,000</strong> replacing electric or natural gas heat; <strong>$2,250</strong> replacing wood, oil, or propane; <strong>$300</strong> to upgrade an existing heat pump to an ENERGY STAR cold-climate model</td>
                  <td className="p-3"><strong>$1,600</strong> with electric or gas heat; <strong>$1,800</strong> with wood, oil, or propane</td>
                  <td className="p-3">Conversions need preapproval before the old equipment is removed. Use a contractor in its Wattsmart network. Apply within 180 days. Existing homes only. Customers in its &quot;Named Communities&quot; can get up to <strong>$2,500</strong>.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Chelan PUD (Wenatchee area)</td>
                  <td className="p-3"><strong>$3,300</strong> replacing an electric furnace, or <strong>$4,300</strong> if income-qualified; <strong>$600</strong> to upgrade to a variable-speed heat pump</td>
                  <td className="p-3"><strong>$1,600</strong>, or <strong>$2,100</strong> if income-qualified; manufactured homes <strong>$2,000</strong> or <strong>$2,700</strong></td>
                  <td className="p-3">For applications received April 1, 2026 to March 31, 2027. Ducted conversions need preauthorization. Apply within 12 months of installation.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Benton PUD (Kennewick and Prosser)</td>
                  <td className="p-3"><strong>$200–$1,200</strong></td>
                  <td className="p-3"><strong>$800</strong></td>
                  <td className="p-3">Approved contractor required for ducted systems. Runs until funding is used up. Low-income program: see below the table.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Clallam County PUD (Port Angeles, Sequim, Forks)</td>
                  <td className="p-3"><strong>$600–$1,650</strong>, variable-speed</td>
                  <td className="p-3"><strong>$920</strong> replacing electric resistance heat</td>
                  <td className="p-3">Taken off the installer&apos;s bill. Participating installers only.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Cowlitz PUD (Longview and Kelso)</td>
                  <td className="p-3">Replacing an electric furnace: <strong>$1,200</strong>, or <strong>$1,500</strong> for variable-speed; other variable-speed upgrades <strong>$600</strong></td>
                  <td className="p-3"><strong>$900</strong> replacing electric baseboard, wall heaters, or an electric furnace</td>
                  <td className="p-3">PUD-qualified contractor required for ducted systems. No rebate for replacing an old ductless system.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Grant PUD (Moses Lake area)</td>
                  <td className="p-3"><strong>$250–$650</strong> when converting from a different heating system</td>
                  <td className="p-3">Ask the PUD</td>
                  <td className="p-3">Contractor installation required. If you&apos;re replacing an old heat pump, call 509-766-2512 first, because the PUD&apos;s page gives two different answers.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Lewis County PUD (Chehalis and Morton)</td>
                  <td className="p-3">Replacing an electric furnace: <strong>$1,250</strong>, or <strong>$1,560</strong> for variable-speed; other variable-speed upgrades <strong>$600</strong></td>
                  <td className="p-3"><strong>$920</strong></td>
                  <td className="p-3">Home must have electric heat. Its extra income-qualified program isn&apos;t taking applications, but there is a wait list.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Pend Oreille PUD (Newport area)</td>
                  <td className="p-3"><strong>$600–$1,560</strong></td>
                  <td className="p-3"><strong>$920</strong></td>
                  <td className="p-3">Existing homes with electric heat. Check that funds are available first.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Inland Power &amp; Light (co-op around Spokane)</td>
                  <td className="p-3">Variable-speed: <strong>$1,560</strong> added to an electric furnace (first time only), <strong>$600</strong> for replacements or new construction</td>
                  <td className="p-3"><strong>$920</strong> replacing electric resistance heat</td>
                  <td className="p-3">Geothermal conversions <strong>$3,000</strong>, upgrades <strong>$500</strong>. Homeowner installs don&apos;t qualify. Homes with gas or propane forced air don&apos;t qualify for the ductless rebate.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            Benton PUD&apos;s low-income program pays far more: <strong>$7,500–$9,000</strong> for a ducted heat pump and <strong>$4,400–$6,000</strong> for a ductless one. You must own the home, heat it with electricity, and have income at or below 200% of the federal poverty level. There is a waitlist.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            Heat pump water heaters: Pacific Power up to <strong>$2,000</strong> (up to <strong>$2,300</strong> for projects dated January 1, 2027 or later), Pend Oreille PUD <strong>$1,400–$2,200</strong>, Inland Power <strong>$1,600</strong>, Benton PUD <strong>$700</strong> (split systems <strong>$1,100</strong>), and Lewis County PUD <strong>$700–$900</strong>. Most require that you replace an electric water heater.
          </p>
          <p className="text-gray-700 leading-relaxed">
            This isn&apos;t every utility in Washington. If yours isn&apos;t listed, check its website or call before you buy.
          </p>
        </div>
      </section>

      {/* 8. LOCAL / I-2066 CONTEXT — bg-gray-50 */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Initiative 2066 &amp; What It Means for Rebates</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Initiative 2066, approved by voters in November 2024, aimed to protect access to natural gas. It would have kept building codes from discouraging gas, stopped PSE&apos;s gas transition plan, and restricted municipal energy standards. A King County judge struck it down in March 2025. On <strong>September 17, 2026</strong>, the Washington Supreme Court upheld that ruling 6–3, finding that the measure broke the state constitution&apos;s single-subject rule. It is not in effect.
          </p>
          <div className="bg-white border border-gray-200 rounded-lg p-5">
            <p className="font-semibold text-gray-900 mb-1">What this means for heat pump rebates:</p>
            <p className="text-sm text-gray-600 mt-1"><strong>The ruling doesn&apos;t change any rebate program.</strong> The initiative targeted building codes and utility planning, not incentives.</p>
          </div>
        </div>
      </section>

      {/* 9. STACKING — white */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How Programs Stack</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Washington has two separate HEAR-type programs plus utility rebates. Whether you can combine state HEAR with a utility rebate depends on both programs&apos; rules, and PSE limits combining on two of its heat pump rebates. Commerce hasn&apos;t said how HARP will combine with utility rebates. Under the federal framework, HARP can&apos;t be combined with HOMES for the same measure. Total incentives cannot exceed project cost.
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">Above 150% AMI — PSE Territory</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>PSE electric resistance → HP (or hybrid): $1,500</li>
                <li>State HEAR: Not eligible (income-restricted)</li>
                <li>Federal HARP: Not eligible (income-restricted)</li>
                <li>Federal tax credit: $0 (expired)</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: ~$1,500</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">80–150% AMI — PSE Territory (Current)</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>PSE income-qualified (electric resistance → HP): $2,400</li>
                <li>State HEAR: amount set by your local administrator</li>
                <li>Federal HARP: $0 (applications expected February 2027)</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: ~$2,400, plus state HEAR if both programs allow it</p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-2">Below 80% AMI — PSE Territory (Once HARP Opens)</p>
              <ul className="text-sm text-green-900 space-y-1">
                <li>PSE income-qualified (electric resistance → HP): $2,400</li>
                <li>State HEAR: amount set by your local administrator</li>
                <li>Federal HARP: up to $8,000 (replacing electric heat)</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Some households could see near-zero out-of-pocket costs if the programs can be combined</p>
            </div>
          </div>

          <div className="bg-gray-100 rounded-lg p-5">
            <p className="font-semibold text-gray-900 mb-1">What You&apos;ll Actually Pay</p>
            <p className="text-sm text-gray-700">On a typical <strong>$8,000–$15,000</strong> heat pump installation, most Washington homeowners above 150% AMI will pay <strong>$4,700–$14,800 out of pocket</strong> after utility rebates ($200–$3,300 depending on utility, and more for income-qualified homes). Income-qualified households in PSE territory with active state HEAR can cut that significantly if both programs allow it. Once federal HARP opens, the best-case scenario for ≤80% AMI households could approach <strong>near-zero out of pocket</strong> — but confirm stacking eligibility with each program before relying on combined amounts.</p>
          </div>
        </div>
      </section>

      {/* 10. WEATHERIZATION — bg-gray-50 */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Weatherization Assistance</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Washington&apos;s Weatherization Assistance Program provides free energy efficiency upgrades for income-qualified households. It is open to homeowners and renters who earn up to 200% of the federal poverty level, 60% of state median income or 80% of area median income. An energy audit decides what gets done, so a heat pump isn&apos;t guaranteed. Contact the Washington Department of Commerce at <a href="https://www.commerce.wa.gov/weatherization/" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">commerce.wa.gov/weatherization</a> for more information.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Seattle&apos;s HomeWise Program does similar work for free and can include a heat pump.
          </p>

          <div className="bg-green-50 border border-green-200 rounded-lg p-5">
            <p className="font-semibold text-green-800 mb-1">✓ Best Candidates for Washington Heat Pump Incentives</p>
            <p className="text-sm text-green-900">Income-qualified PSE customers replacing electric resistance heating — $2,400 utility rebate, plus state HEAR if both programs allow it. Seattle residents heating with oil — $2,000 Clean Heat rebate at any income, up to $6,000 for moderate-income households (installations completed by May 30, 2027). Eastside residents (Bellevue, Kirkland, Redmond and nearby cities) — ask Energy Smart Eastside about its rebates, which combine with utility ones. Households at or below 150% AMI — find your area&apos;s administrator in the table above and check its income limit, which can be as low as 80% AMI. Federal HARP applications are expected in February 2027.</p>
          </div>
        </div>
      </section>

      {/* 11. CLIMATE — white */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Climate Context</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Washington&apos;s climate varies dramatically between its western and eastern halves. This split affects both equipment selection and available rebates.
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Region</th>
                  <th className="text-left p-3 font-semibold">IECC Zone</th>
                  <th className="text-left p-3 font-semibold">Winter Design Temp</th>
                  <th className="text-left p-3 font-semibold">Cold-Climate HP Needed?</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Seattle / Puget Sound</td>
                  <td className="p-3">4C (Marine)</td>
                  <td className="p-3">~24–28°F</td>
                  <td className="p-3">No — standard HP works well</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Olympia / SW Washington</td>
                  <td className="p-3">4C (Marine)</td>
                  <td className="p-3">~20–24°F</td>
                  <td className="p-3">Standard HP fine</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Spokane</td>
                  <td className="p-3">5B (Cold-Dry)</td>
                  <td className="p-3">~0–5°F</td>
                  <td className="p-3 font-semibold">Essential — CCHP required</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Pullman / Wenatchee</td>
                  <td className="p-3">5B–6B</td>
                  <td className="p-3">Below 0°F</td>
                  <td className="p-3 font-semibold">Essential</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-6">
            Western Washington&apos;s mild maritime climate makes standard heat pumps efficient year-round. Oil-to-heat-pump conversion programs are particularly active in Seattle. Eastern Washington requires cold-climate models rated to 0°F or below, and building code allows backup gas systems for extreme cold. Most utility programs now require minimum HSPF2 ratings of 7.5–8.5. State HEAR equipment must be ENERGY STAR or AHRI certified; PSE&apos;s heat pump upgrade rebate requires a cold-climate model. For more on battery storage and time-of-use strategies, see our <Link href="/battery" className="text-brand-600 hover:underline">home battery guide</Link>.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
            <p className="font-semibold text-blue-800 mb-1">Avista customers in Eastern WA — federal HARP will be especially important</p>
            <p className="text-sm text-blue-900">Avista pays $300–$600 per outdoor unit, less than PSE, Tacoma Power or Snohomish PUD. The rebate reaches you as a discount through your contractor, who can choose whether to pass it on, so ask for it in the quote. Federal HARP applications are expected in February 2027. HARP could be a major funding source for Eastern Washington households replacing electric resistance heating with cold-climate heat pumps, but it won&apos;t pay to replace a gas system.</p>
          </div>
        </div>
      </section>

      {/* 12. HOW TO APPLY — bg-gray-50 */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How to Apply</h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <p className="font-semibold text-gray-900">For utility rebates (PSE, SCL, Tacoma Power, etc.)</p>
                <p className="text-sm text-gray-700">Apply through your utility&apos;s rebate portal, usually after installation. PSE requires Trade Ally or REP contractors for rebate eligibility. Pacific Power, several PUDs, and Inland Power &amp; Light also pay rebates, including up to $3,300 at Chelan PUD, or $4,300 if income-qualified. Pacific Power and Chelan PUD must approve some jobs before work starts, so check the utility tables above first. Check your utility&apos;s website for current application forms.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <p className="font-semibold text-gray-900">For state HEAR (CCA-funded, active now)</p>
                <p className="text-sm text-gray-700">Find your area in the table above and contact that administrator. If your area isn&apos;t listed, email <strong>HomeRebates@commerce.wa.gov</strong> or check the <a href="https://www.commerce.wa.gov/energy/clean-buildings/energy-incentives/hear/" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">State HEAR page</a>.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <p className="font-semibold text-gray-900">For federal HARP/HOMES (expected February 2027)</p>
                <p className="text-sm text-gray-700">Applications aren&apos;t open yet. Guidehouse will run them statewide. Sign up for updates at <a href="https://www.commerce.wa.gov/energy/clean-buildings/energy-incentives/ira-home-energy-rebates/" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">WA Commerce IRA page</a>.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                4
              </div>
              <div>
                <p className="font-semibold text-gray-900">Check your AMI (income eligibility)</p>
                <p className="text-sm text-gray-700">Use the <a href="https://homes.rewiringamerica.org/calculator" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">Rewiring America Savings Calculator</a> to check your AMI percentage. Washington Commerce also provides an AMI threshold table on their IRA Home Energy Rebates page.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. WHAT TO WATCH — white */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What to Watch</h2>
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">IRA Funding Runway</p>
              <p className="text-sm text-gray-600 mt-1">Washington&apos;s HARP and HOMES programs are approved but not open yet. Future federal budget actions could still affect them. Check Commerce&apos;s IRA Home Energy Rebates page for status.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Federal HARP Launch Date</p>
              <p className="text-sm text-gray-600 mt-1">Commerce expects to open applications in February 2027. Under the federal framework, HARP could cover up to $8,000 of a heat pump for income-qualified households. If you plan to use it, don&apos;t start work until you are approved.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">I-2066 Struck Down</p>
              <p className="text-sm text-gray-600 mt-1">The Washington Supreme Court ruled on September 17, 2026 that Initiative 2066 is unconstitutional. The ruling doesn&apos;t affect rebate programs, but it leaves the state and cities free to adopt building policies that favor electric heat.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">PSE Trade Ally Requirement (in effect)</p>
              <p className="text-sm text-gray-600 mt-1">All PSE heat pump installations must use a PSE Trade Ally or Recommended Energy Professional to qualify for rebates. Confirm your contractor is in the network before signing.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 14. FAQ — bg-gray-50 */}
      <section className="py-12 bg-gray-50">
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

      {/* 15. SEE ALSO — white */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-3">See also</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/heat-pumps/states/or" className="text-brand-600 hover:underline">
                Oregon Heat Pump Rebates &amp; Incentives
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/id" className="text-brand-600 hover:underline">
                Idaho Heat Pump Rebates &amp; Incentives
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/ca" className="text-brand-600 hover:underline">
                California Heat Pump Rebates &amp; Incentives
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

      {/* 16. SOURCES — bg-gray-50 */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Sources</h2>
          <ul className="space-y-2 text-sm">
            {waIncentive.sources.map((source: { label: string; url: string }, index: number) => (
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
              <strong>Disclaimer:</strong> This page covers the main statewide, utility, and IRA heat pump incentives available to Washington homeowners in 2026. It does not calculate savings, guarantee eligibility, or represent any incentive program. Washington&apos;s federal HARP and HOMES programs have not yet launched and rebate amounts shown for those programs are based on the federal framework — actual program details may differ. The state HEAR program is administered through local community organizations and availability may vary by county. We verify status regularly but programs can change without notice. Always confirm current amounts and eligibility with your utility, WA Commerce, and your contractor before making decisions.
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

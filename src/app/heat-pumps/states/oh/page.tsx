import Link from "next/link";
import type { Metadata } from "next";
import { incentives, formatDate } from "@/data/incentives";
import StatusCard from "@/components/StatusCard";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "Ohio Heat Pump Rebates 2026: Few Open Now, $15,000 HELP Returns January 2027 | Home Energy Basics",
  description:
    "Few Ohio heat pump rebates are open: $100–$750 from some co-ops and city utilities. Ohio Power's $15,000 HELP program reopens January 2027.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/oh",
  },
  openGraph: {
    title: "Ohio Heat Pump Rebates 2026: Few Open Now, $15,000 HELP Returns January 2027",
    description:
      "Few Ohio heat pump rebates are open: $100–$750 from some co-ops and city utilities. Ohio Power's $15,000 HELP program reopens January 2027.",
    url: "https://homeenergybasics.com/heat-pumps/states/oh",
    type: "article",
    publishedTime: "2026-03-23T17:39:46-05:00",
    modifiedTime: `${incentives.OH.lastUpdated}T00:00:00Z`,
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What heat pump rebates are available in Ohio in 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Very few. Efficiency Smart pays $100 to $750 in 16 cities and villages, and five rural co-ops we checked pay $300 to $600. Ohio Power (formerly AEP Ohio) runs the largest program, HELP, which can pay up to $15,000 for a ducted heat pump or $20,000 for a mini-split. It is limited to customers at or below 300% of the federal poverty level who replace electric heat, and applications are paused until January 2027. HWAP offers free weatherization to households at or below 200% of the federal poverty level. It is taking applications, with a waiting list in each county. Ohio\u2019s $249 million in HEAR and HOMES rebates have not launched. ECO-Link loans are no longer listed on the Ohio Treasurer\u2019s website. Federal tax credits (Sections 25C and 25D) expired December 31, 2025.",
      },
    },
    {
      "@type": "Question",
      name: "Can I stack HEAR, HOMES, and utility rebates in Ohio?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Federal rules permit stacking HOMES, HEAR, and utility rebates on the same project, but HEAR and HOMES cannot both be applied to the same measure. They can be braided across different measures in one project. For example, HEAR could cover the heat pump while HOMES covers insulation. Total stacked incentives cannot exceed total project cost. However, Ohio\u2019s HEAR and HOMES programs had not launched as of December 2026.",
      },
    },
    {
      "@type": "Question",
      name: "Why don\u2019t Ohio\u2019s large utilities offer heat pump rebates?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ohio House Bill 6, enacted in 2019, dismantled mandated energy efficiency programs for all Ohio electric distribution utilities, ending them by December 31, 2020. This eliminated the framework for residential rebate programs at AEP Ohio, Duke Energy Ohio, AES Ohio, and FirstEnergy\u2019s Ohio subsidiaries. A bipartisan bill to reauthorize voluntary programs died in the Ohio Senate in December 2024. The main surviving program at a large utility is Ohio Power\u2019s (formerly AEP Ohio) income-qualified HELP program, which is paused until January 2027. Rural co-ops and city-owned utilities set their own programs, and several still pay rebates.",
      },
    },
    {
      "@type": "Question",
      name: "When will Ohio\u2019s IRA rebate programs (HEAR and HOMES) launch?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Ohio was awarded approximately $249 million in IRA rebate funding. The Ohio Department of Development applied for federal approval on November 12, 2024 and says it is still waiting. It has not announced a launch date. IRA funding for these programs remains authorized through September 30, 2031. Monitor development.ohio.gov for official launch announcements.",
      },
    },
    {
      "@type": "Question",
      name: "Do cold-climate heat pumps work well in Ohio?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Most of Ohio is in Climate Zone 5A, with ASHRAE heating design temperatures ranging from about -2\u00b0F in Toledo to 5\u00b0F in Cincinnati. Modern cold-climate heat pumps rated to ENERGY STAR Cold Climate specifications maintain at least 70% of rated heating capacity at 5\u00b0F and are well-suited for Ohio winters. For northern Ohio cities like Toledo and Cleveland, cold-climate-rated equipment is essential rather than optional.",
      },
    },
    {
      "@type": "Question",
      name: "Is it worth installing a heat pump in Ohio in 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on how you heat now and on your income. If you have electric resistance heat, a heat pump can lower your bills even without a rebate. If you are also an Ohio Power customer at or below 300% of the federal poverty level, wait for HELP to reopen in January 2027, because it could cover most or all of the cost. Other electric-heat households below 150% AMI could get up to $8,000 from HEAR, but it has no launch date. If you heat with gas, propane, or oil, HEAR will not pay for the switch under current federal rules, so there is no reason to wait for it. Butler Rural and Consolidated members can get $600 for adding a heat pump to a furnace. HOMES has no fuel rule and could pay up to $4,000, or up to $8,000 below 80% AMI, for a project that cuts energy use by at least 35%. If your furnace is failing, compare heat pump and furnace quotes at full price, minus any co-op or city utility rebate.",
      },
    },
  ],
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Ohio Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-23T17:39:46-05:00",
  dateModified: `${incentives.OH.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/oh",
};

export default function OhioPage() {
  const ohIncentive = incentives.OH;
  const formattedDate = formatDate(ohIncentive.lastVerified);
  const updatedDate = formatDate(ohIncentive.lastUpdated);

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
            {" "}/ Ohio
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Ohio Heat Pump Rebates &amp; Incentives (2026)
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Most Ohio homeowners can&apos;t get a heat pump rebate right now. Federal tax credits expired, Ohio&apos;s <strong>$249 million</strong> in IRA rebate funding is still waiting on federal approval, and most utility rebates ended under House Bill 6. Two kinds of utility still pay: some rural electric co-ops (<strong>$300 to $600</strong>) and 16 cities and villages in the Efficiency Smart program (<strong>$100 to $750</strong>). The biggest program is Ohio Power&apos;s (formerly AEP Ohio) HELP, which can pay up to <strong>$15,000</strong> for a heat pump in a lower-income home with electric heat. Its applications are paused until January 2027. This guide covers all major Ohio heat pump incentives available in 2026, including HEAR, HOMES, HELP, and HWAP. Here&apos;s what&apos;s actually available.
          </p>
          <p className="text-sm text-gray-500">
            {ohIncentive.lastUpdated === ohIncentive.lastVerified ? (
              <>Updated and sources last checked {formattedDate}</>
            ) : (
              <>Updated {updatedDate} · Sources last checked {formattedDate}</>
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
          <StatusCard incentive={ohIncentive} />
        </div>
      </section>

      {/* 3. SHORT VERSION */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">The short version</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="md:col-span-2 bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Open now: $100 to $750 from co-ops and city utilities</p>
              <p className="text-sm text-green-900">If a rural electric co-op or a city-owned utility sends your electric bill, check its rebates first. Butler Rural and Consolidated each pay $600 for a dual-fuel system, which adds a heat pump to a furnace.</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">⚠ HEAR rebates: up to $8,000, not open yet</p>
              <p className="text-sm text-amber-900">HEAR is expected to cover up to $8,000 for households below 150% of Area Median Income (AMI). It requires existing electric equipment or new construction, so replacing a gas furnace won&apos;t qualify.</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">⚠ Ohio Power HELP: up to $15,000, reopens January 2027</p>
              <p className="text-sm text-amber-900">For Ohio Power (formerly AEP Ohio) customers at or below 300% of the federal poverty level ($99,000 for a family of four) whose home has electric heat. Mini-splits are covered up to $20,000. Applications are paused for the rest of 2026.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Taking applications: free weatherization through HWAP</p>
              <p className="text-sm text-green-900">Households at or below 200% of the federal poverty level ($66,000 for a family of four) can get insulation, air sealing, and heating system repair or replacement at no cost. Applicants go on a county waiting list.</p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <p className="font-semibold text-red-800 mb-1">✗ Federal tax credits expired</p>
              <p className="text-sm text-red-900">Section 25C ($2,000/year for heat pumps) and Section 25D (30% for geothermal) both ended December 31, 2025. No federal tax credit is available for heat pumps installed in 2026.</p>
            </div>
            <div className="md:col-span-2 bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">⚠ Ohio&apos;s IRA programs have not launched yet</p>
              <p className="text-sm text-amber-900">Ohio was awarded $249 million in HEAR and HOMES funding, but neither program is accepting applications as of December 23, 2026. Homeowners who can wait may benefit from monitoring the Ohio Department of Development for launch announcements. Contractors claiming specific HEAR/HOMES rebate amounts are premature.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEDERAL EXPIRED */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Federal tax credits: both expired</h2>
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <p className="text-red-900 leading-relaxed">
              <strong>Section 25C</strong> (Energy Efficient Home Improvement Credit) and <strong>Section 25D</strong> (Residential Clean Energy Credit) both terminated for any property placed in service after December 31, 2025. The One Big Beautiful Bill Act (OBBBA), signed July 4, 2025, accelerated the sunset of both credits. A heat pump purchased in 2025 but installed in January 2026 <strong>does not qualify</strong> — the installation completion date is the controlling event. For more details, see our{" "}
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
                federal heat pump tax credit explainer
              </Link>.
            </p>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            Section 25C previously provided <strong>30% of project costs up to $2,000 per year</strong> for heat pumps and heat pump water heaters. Section 25D provided <strong>30% with no dollar cap</strong> for geothermal heat pump systems. These were the most broadly accessible incentives available to Ohio homeowners regardless of income.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Homeowners who completed qualifying installations on or before December 31, 2025 can still claim the credit on their 2025 tax return using IRS Form 5695. For Section 25D, unused credit amounts from 2025 installations may be carried forward to future tax years.
          </p>
        </div>
      </section>

      {/* 5. HEAR (pending) */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Home Electrification and Appliance Rebates (HEAR) — pending</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Ohio was awarded approximately <strong>$124.2 million</strong> in HEAR funding under the Inflation Reduction Act. The program is administered by the Ohio Department of Development. As of December 23, 2026, the program has not launched. The department says it applied on November 12, 2024 and is still awaiting federal approval. HEAR rebates are only for households below 150% of Area Median Income (AMI), verified at the county level using HUD income data.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Expected HEAR rebate amounts</h3>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Measure</th>
                  <th className="text-left p-3 font-semibold">Maximum rebate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Heat pump (HVAC), requires existing electric equipment or new construction</td>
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
                  <td className="p-3">Electric wiring upgrade</td>
                  <td className="p-3 font-semibold">$2,500</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Insulation, air sealing, ventilation</td>
                  <td className="p-3 font-semibold">$1,600</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Electric stove/cooktop</td>
                  <td className="p-3 font-semibold">$840</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Electric clothes dryer</td>
                  <td className="p-3 font-semibold">$840</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3 font-semibold">Per-household cap</td>
                  <td className="p-3 font-semibold">$14,000</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
            For households <strong>below 80% AMI</strong>: 100% of project costs covered up to per-item caps. For households at <strong>80–150% AMI</strong>: 50% of project costs covered up to per-item caps. Households <strong>above 150% AMI</strong> are not eligible for HEAR.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Under DOE Program Notice 26-2 (effective May 29, 2026), replacing a gas, propane, or oil heating system no longer qualifies for HEAR, and a program that hasn&apos;t launched must align with this before it opens. Eligibility now turns on new construction or on the home&apos;s existing heating equipment already being electric — replacing electric resistance heat with a heat pump is the clearest qualifying case. Programs differ on whether replacing an existing heat pump counts, so confirm with yours before committing. The notice also requires a home to use rebates for insulation and air sealing before a heating or cooling upgrade, unless it already meets a state-specified level. Fuel-switching projects can still route to HOMES, which sets no fuel condition.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            The notice covers HVAC and appliances in general, not only heat pumps, so confirm eligibility before counting on the water heater, stove, or dryer amounts. It is not applied to insulation, air sealing, or wiring, and it does not mention electrical panels.
          </p>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
            <p className="font-semibold text-amber-800 mb-1">⚠ Common mistake: assuming HEAR is available now</p>
            <p className="text-sm text-amber-900">Several Ohio HVAC contractor websites promote HEAR rebate amounts as if they are currently available. Ohio&apos;s HEAR program has not launched. Do not rely on contractor marketing — verify directly with the Ohio Department of Development at development.ohio.gov before making purchasing decisions based on expected rebates.</p>
          </div>
        </div>
      </section>

      {/* 6. HOMES (pending) */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Home Efficiency Rebates (HOMES) — pending</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Ohio was also awarded approximately <strong>$124.6 million</strong> in HOMES funding. Unlike HEAR, HOMES is available to all income levels based on demonstrated whole-home energy savings via modeling or measurement. As of December 23, 2026, this program has not launched either.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Expected HOMES rebate amounts</h3>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Energy savings achieved</th>
                  <th className="text-left p-3 font-semibold">Below 80% AMI</th>
                  <th className="text-left p-3 font-semibold">80–150% AMI</th>
                  <th className="text-left p-3 font-semibold">Above 150% AMI</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">20–34% reduction</td>
                  <td className="p-3 font-semibold">Up to $4,000</td>
                  <td className="p-3 font-semibold">Up to $2,000</td>
                  <td className="p-3 font-semibold">Up to $2,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">35%+ reduction</td>
                  <td className="p-3 font-semibold">Up to $8,000</td>
                  <td className="p-3 font-semibold">Up to $4,000</td>
                  <td className="p-3 font-semibold">Up to $4,000</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed">
            HOMES requires a whole-home energy audit to document savings. The state says the program will provide audits at no cost. The whole-home approach makes it particularly relevant for Ohio homeowners combining a heat pump installation with insulation, air sealing, or window upgrades — a common approach in Ohio&apos;s older housing stock.
          </p>
        </div>
      </section>

      {/* 7. UTILITY PROGRAMS */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Utility programs: mostly dismantled by House Bill 6</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Ohio House Bill 6, enacted October 21, 2019, dismantled mandated energy efficiency programs for all Ohio electric distribution utilities, ending them by December 31, 2020. A bipartisan bill (HB 79) to reauthorize voluntary programs died in the Ohio Senate in December 2024 without a vote. None of the large utilities below has a heat pump rebate open to every customer. Several rural co-ops and city utilities do.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-blue-800 mb-1">Ohio&apos;s unique policy situation</p>
            <p className="text-sm text-blue-900">Ohio is one of very few states where utility efficiency programs were eliminated by state law. This makes Ohio&apos;s incentive landscape unusually thin compared to neighboring Pennsylvania, where five utilities pay $80–$1,500 in heat pump rebates.</p>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Rural co-ops and city utilities: rebates open now</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Ohio has 25 electric co-ops serving more than 380,000 homes and businesses in 77 of its 88 counties. Many cities and villages also run their own electric utility. These are the ones whose current heat pump rebates we confirmed on December 24, 2026.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Utility</th>
                  <th className="text-left p-3 font-semibold">Heat pump</th>
                  <th className="text-left p-3 font-semibold">Geothermal and water heater</th>
                  <th className="text-left p-3 font-semibold">Main rules</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Efficiency Smart (16 cities and villages)</td>
                  <td className="p-3"><strong>$100</strong> for an ENERGY STAR air-source heat pump. Cold-climate models: <strong>$350</strong> under 2 tons, <strong>$750</strong> at 2 tons or more</td>
                  <td className="p-3">Heat pump water heater $300</td>
                  <td className="p-3">Homeowners and renters. Two heat pumps a year. Apply within three months of purchase, and no later than January 7 of the next year. 877-889-3777.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Butler Rural Electric (Oxford)</td>
                  <td className="p-3"><strong>$600</strong> for a dual-fuel system, or for a heat pump with an existing electric backup system</td>
                  <td className="p-3">Geothermal $1,200 new, $800 replacement</td>
                  <td className="p-3">Use a contractor on the co-op&apos;s list and call before installation: 513-867-4400.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Consolidated Cooperative (Mount Gilead)</td>
                  <td className="p-3"><strong>$600</strong> for a dual-fuel system or an ENERGY STAR mini-split</td>
                  <td className="p-3">Geothermal $800, heat pump water heater $400</td>
                  <td className="p-3">Bill credit. Claim within 12 months of purchase. Dual-fuel needs a radio control switch kept for five years. 800-421-5863.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Midwest Electric (St. Marys)</td>
                  <td className="p-3"><strong>$600</strong>, or <strong>$300</strong> for a mini-split</td>
                  <td className="p-3">Geothermal $800, heat pump water heater $200</td>
                  <td className="p-3">Split systems need at least 14.3 SEER2 and 7.8 HSPF2. Single-stage and two-stage units need a load switch. 419-394-4110.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Mid-Ohio Energy (Kenton)</td>
                  <td className="p-3"><strong>$400</strong>, including mini-splits</td>
                  <td className="p-3">Geothermal $800</td>
                  <td className="p-3">Bill credit. A radio-controlled switch is required. 888-363-6446.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Carroll Electric (Carrollton)</td>
                  <td className="p-3"><strong>$400</strong>, including mini-splits</td>
                  <td className="p-3">Geothermal $800</td>
                  <td className="p-3">Install between July 1, 2026 and June 30, 2027, and apply by June 30, 2027. Not for equipment bought through an assistance program. 800-232-7697.</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            Efficiency Smart serves Bowling Green, Brewster, Columbiana, Edgerton, Georgetown, Jackson Center, Lakeview, Minster, Napoleon, Oak Harbor, Oberlin, St. Marys, Versailles, Wadsworth, Wapakoneta, and Wellington. If your co-op or city isn&apos;t listed here, call and ask. We haven&apos;t confirmed rebates at the other co-ops.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Ohio Power (formerly AEP Ohio) — HELP, paused until January 2027</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            AEP Ohio changed its name to Ohio Power Company on October 1, 2026. Its High Efficiency for Low-Income Program (HELP) is the only program we found at Ohio&apos;s large electric utilities that pays for heat pumps. Under its 2026 manual, HELP covers the cost of a heat pump up to a cap, and you pay anything above it. Applications are paused for 2026 and reopen in January 2027. The program is scheduled to run through May 31, 2028, and 2027 amounts are not posted yet.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Detail</th>
                  <th className="text-left p-3 font-semibold">HELP program</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Who qualifies</td>
                  <td className="p-3">Ohio Power residential customers at or below 300% of the federal poverty level ($99,000 for a family of four). Renters need the owner&apos;s permission.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ducted heat pump</td>
                  <td className="p-3 font-semibold">Up to $15,000 (2026 cap)</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ductless mini-split</td>
                  <td className="p-3 font-semibold">Up to $20,000 (2026 cap)</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump water heater</td>
                  <td className="p-3 font-semibold">Up to $6,000–$8,000 by tank size (2026 cap)</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">What it can replace</td>
                  <td className="p-3">Electric heat, or a heat pump rated 10 SEER or lower. It can&apos;t replace a working gas heating system. Exceptions are case by case.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Equipment</td>
                  <td className="p-3">ENERGY STAR, ≥16 SEER2, ≥8.5 HSPF2, below 65,000 Btu/h. A ducted system needs working ducts already in place.</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">How to apply</td>
                  <td className="p-3">aepohio.com/homeupgrades or 888-642-9363. Get preapproval before anything is installed.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Duke Energy Ohio — no heat pump rebate</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Duke Energy&apos;s Ohio service territory residential rebate programs were discontinued following HB 6. Duke&apos;s national website displays HVAC rebate pages, but these serve other jurisdictions (the Carolinas, Florida, Indiana, and Kentucky) — not Ohio. As of July 2026, the Savings &amp; Solutions menu shown to Duke&apos;s Ohio customers lists no rebate offerings — only electric supplier choice and the GoGreen renewable-energy program. State regulators approved a $7.2 million efficiency program for low-income Duke Energy Ohio customers for June 2025 through May 2028, but we found no heat pump rebate in it. Duke serves approximately 730,000 electric customers in southwestern Ohio. For what Duke offers in its five other states — and why Ohio is the exception — see our{" "}
            <Link href="/heat-pumps/utilities/duke-energy" className="text-brand-600 hover:underline">Duke Energy heat pump rebates</Link>{" "}
            breakdown.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">AES Ohio (Dayton area) — no active program</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            AES Ohio (formerly Dayton Power &amp; Light) ended all energy efficiency programs by December 31, 2020 under HB 6. AES has a limited program providing smart thermostat rebates and weatherization services for low- and middle-income households, but no heat pump or heat pump water heater rebates.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">FirstEnergy Ohio — previous program expired</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            FirstEnergy&apos;s Ohio subsidiaries (Ohio Edison, The Illuminating Company, Toledo Edison) operated a residential products rebate program from June 2023 to May 2024 that offered <strong>$500 heat pump water heater rebates</strong> but did not include air-source heat pump rebates. As of December 23, 2026, FirstEnergy lists only an income-based smart thermostat offer and the Community Connections program (free energy services for customers ≤200% FPG). In May 2026, FirstEnergy filed a new Three-Year Rate Plan with PUCO that continues those weatherization and smart-thermostat programs but does not propose a residential air-source heat pump rebate.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Natural gas utilities — no heat pump programs</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Columbia Gas of Ohio (NiSource) and Enbridge Gas Ohio (formerly Dominion Energy Ohio, sold to Enbridge in March 2024) operate only income-eligible weatherization programs. As gas utilities, neither has offered electric heat pump rebates. Columbia Gas&apos;s WarmChoice program provides free weatherization for households ≤200% FPG.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Cincinnati area: local resources</h3>
          <p className="text-gray-700 leading-relaxed">
            <strong>Electrify Cincy</strong>, administered by the City of Cincinnati, provides a network of city-certified heat pump contractors and education resources. Electrify Cincy also lists two local loans: The Port&apos;s Legacy Home Improvement Loan ($5,000–$25,000 at a below-market rate) and LISC&apos;s Revive and Thrive loan ($5,000–$25,000 at 2% interest). Confirm either one is still open before you count on it. A $1,500 rebate from the Greater Cincinnati Energy Alliance still appears on some sites, but we could not confirm it, and the group&apos;s old web address now shows unrelated content.
          </p>
        </div>
      </section>

      {/* 8. ECO-LINK + STATE FINANCING */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">ECO-Link: no longer listed by the state</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            ECO-Link was an Ohio Treasurer program that cut the interest rate on home energy loans by up to 3%. As of December 23, 2026, the Treasurer&apos;s website no longer lists it, and its old page redirects to the home page. We found no announcement that it ended, and state law still provides for reduced-rate home improvement loans. Call the Treasurer&apos;s office at 800-228-1102 before you plan around it.
          </p>

          <div className="bg-green-50 border border-green-200 rounded-lg p-5">
            <p className="font-semibold text-green-800 mb-1">✓ Best candidates in Ohio right now</p>
            <p className="text-sm text-green-900">Homes with electric resistance heat, where a heat pump cuts electricity use even without a rebate. If you are an Ohio Power customer at or below 300% of the federal poverty level, wait for HELP to reopen in January 2027 before you sign a contract, because it requires preapproval. Members of the co-ops above and customers in Efficiency Smart cities can get a rebate now.</p>
          </div>
        </div>
      </section>

      {/* 9. STACKING */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How programs stack in Ohio</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Federal rules permit combining HOMES, HEAR, and utility rebates on the same project, but HOMES and HEAR cannot both be applied to the same measure. They can be braided across different measures in a single project. Total stacked incentives cannot exceed total project cost. The scenarios below assume HEAR and HOMES eventually launch, and that the home already heats with electricity, which HEAR and HELP both require.
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">Above 150% AMI — ducted heat pump system ($15,000 installed)</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>HEAR: $0 (not eligible)</li>
                <li>HOMES (35%+ savings): up to $4,000</li>
                <li>Section 25C: $0 (expired)</li>
                <li>Utility rebate: $0 at the large utilities, $100 to $750 from the co-ops and city utilities above</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: $0 today in most of Ohio, up to $750 in a co-op or Efficiency Smart area, ~$4,000 from HOMES once it launches</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">80–150% AMI — ducted heat pump system ($15,000 installed)</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>HEAR (50% of costs): up to $7,500</li>
                <li>HOMES (separate weatherization, 35%+ savings): up to $4,000</li>
                <li>Section 25C: $0 (expired)</li>
                <li>Ohio Power HELP (at or below 300% of the federal poverty level): up to $15,000, reopens January 2027</li>
                <li>Co-op or city utility rebate (if you&apos;re in one of those areas): $100 to $750</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: up to $15,000 through HELP if you qualify, or ~$7,500 once HEAR launches</p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-2">Below 80% AMI — ducted heat pump system ($15,000 installed)</p>
              <ul className="text-sm text-green-900 space-y-1">
                <li>HEAR (100% of costs): up to $8,000</li>
                <li>HOMES (separate weatherization, 35%+ savings): up to $8,000</li>
                <li>Ohio Power HELP (if applicable): up to $15,000, reopens January 2027</li>
                <li>HWAP (if qualified): free weatherization and heating repair or replacement</li>
                <li>Co-op or city utility rebate (if you&apos;re in one of those areas): $100 to $750</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Realistic maximum: near-zero out of pocket with HELP if you qualify, or ~$8,000 off once HEAR launches</p>
            </div>
          </div>

          <div className="bg-gray-100 rounded-lg p-5 mb-6">
            <p className="font-semibold text-gray-900 mb-1">What you&apos;ll actually pay</p>
            <p className="text-sm text-gray-700">For a typical $15,000 ducted heat pump installation, most Ohio homeowners pay the full <strong>$15,000 today</strong>. In the co-op and Efficiency Smart areas above, subtract $100 to $750. Ohio Power customers who qualify for HELP could pay little or nothing once it reopens in January 2027. If HEAR launches, a household with electric heat could pay about $7,000 below 80% AMI, or about $7,500 at 80–150% AMI. If HOMES launches, a household above 150% AMI could pay about $11,000 for a project that saves at least 35%.</p>
          </div>

          <p className="text-xs text-gray-400">
            Ohio has no state tax credit for heat pumps. The stacking scenarios above do not include potential manufacturer rebates, which vary by brand and change frequently.
          </p>
        </div>
      </section>

      {/* 10. WEATHERIZATION */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Ohio Home Weatherization Assistance Program (HWAP)</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            HWAP provides <strong>free</strong> weatherization services — including potential heating system replacement — for households at or below 200% of the Federal Poverty Guidelines (e.g., <strong>$66,000</strong> for a family of four in 2026). The program is delivered through 23 local agencies covering all 88 Ohio counties. Effective April 6, 2026, state administration moved from the Ohio Department of Development to the Ohio Department of Job and Family Services, with no interruption of service or change in the application process.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            HWAP can repair or replace a heating system at no cost when the home inspection supports it. The state&apos;s 2026 plan does not mention heat pumps, so ask your local agency whether one is possible. Every applicant goes on a waiting list for their county, and the state planned to weatherize about 3,000 homes in the 2026 program year.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Apply at{" "}
            <a href="https://energyhelp.ohio.gov" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">energyhelp.ohio.gov</a>
            {" "}or call 1-800-282-0880 to find your local Community Action Agency.
          </p>
        </div>
      </section>

      {/* 11. CLIMATE */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Ohio climate and heat pump performance</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Most of Ohio is in Climate Zone 5A under the state&apos;s residential code. Some southern counties, including Cincinnati&apos;s Hamilton County, are in the milder Zone 4A. ASHRAE heating design temperatures confirm the need for cold-climate-rated equipment across most of the state. About 64% of Ohio homes heated with natural gas as of 2020, so many heat pump projects here would replace a gas furnace, which HEAR no longer covers.
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">City</th>
                  <th className="text-left p-3 font-semibold">99.6% design temp</th>
                  <th className="text-left p-3 font-semibold">Annual HDD (base 65°F)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Toledo</td>
                  <td className="p-3 font-semibold">-1.8°F</td>
                  <td className="p-3">~6,500</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Cleveland</td>
                  <td className="p-3 font-semibold">1.0°F</td>
                  <td className="p-3">~6,150</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Akron</td>
                  <td className="p-3 font-semibold">0.1°F</td>
                  <td className="p-3">~5,970</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Columbus</td>
                  <td className="p-3 font-semibold">1.4°F</td>
                  <td className="p-3">~5,660</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Dayton</td>
                  <td className="p-3 font-semibold">~0°F</td>
                  <td className="p-3">~5,620</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Cincinnati</td>
                  <td className="p-3 font-semibold">5.1°F</td>
                  <td className="p-3">~4,870</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
            The ENERGY STAR Cold Climate Heat Pump specification requires ≥15.2 SEER2, ≥8.1 HSPF2, a COP ≥1.75 at 5°F, and heating capacity at 5°F must be ≥70% of rated capacity at 47°F. These specifications are well-matched to Ohio&apos;s climate. For northern Ohio cities (Toledo, Cleveland, Akron), cold-climate-rated equipment is essential rather than optional.
          </p>

          <p className="text-gray-700 leading-relaxed">
            Ohio homeowners considering a heat pump paired with battery storage can review our{" "}
            <Link href="/battery" className="text-brand-600 hover:underline">guide to home batteries</Link>
            {" "}for current economics and incentive details.
          </p>
        </div>
      </section>

      {/* 12. HOW TO APPLY */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How to apply for Ohio incentives</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Ohio has no rebate open to every homeowner, so your path depends on your income, your utility, and how you heat now.
          </p>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <p className="font-semibold text-gray-900">Check who sends your electric bill</p>
                <p className="text-sm text-gray-700">If it&apos;s a rural co-op or a city-owned utility, ask about its heat pump rebate before you sign a contract. Butler Rural requires a contractor from its own list.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <p className="font-semibold text-gray-900">Check your AMI bracket</p>
                <p className="text-sm text-gray-700">Use HUD income limits for your Ohio county to determine whether you fall below 80%, between 80–150%, or above 150% of Area Median Income. This sets your HEAR eligibility and HOMES tier once they launch. HELP and HWAP use the federal poverty level instead.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <p className="font-semibold text-gray-900">Apply for HWAP now, and HELP in January</p>
                <p className="text-sm text-gray-700">HWAP takes applications at energyhelp.ohio.gov from households at or below 200% of the federal poverty level. Expect a waiting list. Ohio Power customers at or below 300% can apply for HELP when it reopens in January 2027. Call 888-642-9363 with questions.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                4
              </div>
              <div>
                <p className="font-semibold text-gray-900">Don&apos;t pay for an audit just to qualify for HOMES</p>
                <p className="text-sm text-gray-700">HOMES will require an energy audit, but the state says the program will provide one at no cost and that audits must meet federal rules. An audit you pay for now may not count.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                5
              </div>
              <div>
                <p className="font-semibold text-gray-900">Monitor HEAR/HOMES launch</p>
                <p className="text-sm text-gray-700">Check the Ohio Department of Development at development.ohio.gov and energyhelp.ohio.gov for official launch announcements. If your home heats with electricity and you can wait, HEAR could cover up to $8,000 for income-qualified households. If you heat with gas, propane, or oil, watch HOMES instead.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. WHAT TO WATCH */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What to watch for in Ohio</h2>
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">IRA funding runway</p>
              <p className="text-sm text-gray-600 mt-1">IRA funding for HEAR and HOMES remains authorized through September 30, 2031 or until depleted. The OBBBA did not terminate these programs. However, future congressional action could modify or rescind remaining funds. Ohio&apos;s $249 million allocation is secure for now, but the political environment around IRA spending remains volatile.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">HEAR/HOMES launch timing</p>
              <p className="text-sm text-gray-600 mt-1">The Ohio Department of Development applied for federal approval on November 12, 2024 and says it is still waiting. It has not posted a launch date.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Utility changes in early 2027</p>
              <p className="text-sm text-gray-600 mt-1">Ohio Power&apos;s HELP program reopens in January 2027, and new amounts could be posted then. FirstEnergy&apos;s three-year rate plan is before PUCO, which scheduled public hearings for December 2026. It continues income-based weatherization and thermostat programs but does not propose a heat pump rebate. Efficiency Smart needs applications for 2026 purchases by January 7, 2027, or within three months of purchase if that comes first.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">State legislative action on efficiency mandates</p>
              <p className="text-sm text-gray-600 mt-1">HB 79, which would have reauthorized voluntary utility efficiency programs, died in December 2024. A new General Assembly convenes in January 2027, and similar legislation could be introduced there. If passed, it would allow Ohio&apos;s large utilities to voluntarily offer residential rebate programs again.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 14. FAQ */}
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

      {/* 15. SEE ALSO */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-3">See also</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/heat-pumps/states/pa" className="text-brand-600 hover:underline">
                Pennsylvania Heat Pump Rebates 2026
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/mi" className="text-brand-600 hover:underline">
                Michigan Heat Pump Rebates 2026
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/in" className="text-brand-600 hover:underline">
                Indiana Heat Pump Rebates 2026
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/ky" className="text-brand-600 hover:underline">
                Kentucky Heat Pump Rebates 2026
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/wv" className="text-brand-600 hover:underline">
                West Virginia Heat Pump Rebates 2026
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

      {/* 16. SOURCES */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Sources</h2>
          <ul className="space-y-2 text-sm">
            {ohIncentive.sources.map((source: { label: string; url: string }, index: number) => (
              <li key={index}>
                <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">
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
              <strong>Disclaimer:</strong> This page covers the main statewide, utility, and IRA heat pump incentives available to Ohio homeowners in 2026. It does not calculate savings, guarantee eligibility, or represent any incentive program. Ohio&apos;s HEAR and HOMES programs have not launched as of December 2026, and expected rebate amounts may change when programs are finalized. We verify status regularly but programs can change without notice. Always confirm current amounts and eligibility with the Ohio Department of Development, your utility, and your contractor before making decisions.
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

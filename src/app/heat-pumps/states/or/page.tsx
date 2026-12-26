import Link from "next/link";
import type { Metadata } from "next";
import { incentives, formatDate } from "@/data/incentives";
import StatusCard from "@/components/StatusCard";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "Oregon Heat Pump Rebates 2026: Amounts by Utility | Home Energy Basics",
  description:
    "Energy Trust pays PGE and Pacific Power customers $800–$3,000 for most heat pumps. Many co-ops, PUDs and cities have their own rebates. State HEAR rebates open in early 2027.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/or",
  },
  openGraph: {
    title: "Oregon Heat Pump Rebates 2026: Amounts by Utility",
    description:
      "Energy Trust pays PGE and Pacific Power customers $800–$3,000 for most heat pumps. Many co-ops, PUDs and cities have their own rebates. State HEAR rebates open in early 2027.",
    url: "https://homeenergybasics.com/heat-pumps/states/or",
    type: "article",
    publishedTime: "2026-03-21T23:25:20-05:00",
    modifiedTime: `${incentives.OR.lastUpdated}T00:00:00Z`,
  },
};

const utilityRebates: { utility: string; furnace: string; other: string; ductless: string; rules: string }[] = [
  {
    utility: "Ashland",
    furnace: "$1,500, variable speed only",
    other: "$1,500 replacing natural gas or electric baseboard heat, variable speed only",
    ductless: "$900 replacing electric or natural gas heat",
    rules: "The heat pump must be rated 8.5 HSPF2 and replace your main heating system. Get the city’s home energy review before installation.",
  },
  {
    utility: "Bandon",
    furnace: "$1,000",
    other: "Not eligible",
    ductless: "$800 replacing electric heat",
    rules: "The $1,000 is for a home’s first heat pump. Not for new homes. Ask for approval before you schedule the work. Call (888) 883-9879.",
  },
  {
    utility: "Cascade Locks",
    furnace: "$1,200, or $1,500 for variable speed",
    other: "$600, variable speed only",
    ductless: "$900 replacing electric heat",
    rules: "The $1,200 or $1,500 is for a home’s first heat pump. The $600 can go to a home with any kind of heat, or a new home. Ask for approval before you schedule the work. Call (888) 883-9879.",
  },
  {
    utility: "Central Electric Co-op",
    furnace: "$1,000–$4,700",
    other: "$200–$2,700",
    ductless: "$700–$1,500 replacing electric heat",
    rules: "The top amounts are for advanced models installed with duct sealing: $4,700 in a manufactured home or $4,350 in a site-built home that has an electric furnace. They drop by $1,000 if your ducts are already sealed. Basic models pay $1,000–$1,200, or $200 with other heat. New homes have separate amounts. Get approval first.",
  },
  {
    utility: "Central Lincoln PUD, Columbia River PUD",
    furnace: "$1,250, or $1,560 for variable speed",
    other: "$600",
    ductless: "$920 replacing electric heat",
    rules: "Central Lincoln’s $600 is for variable speed only and can go to a home with any kind of heat. Ask Columbia River PUD which models its $600 covers. Call (888) 883-9879 for either one. Central Lincoln says payment depends on Bonneville Power Administration money and may be delayed or denied, so ask before you count on it. Columbia River PUD doesn’t pay for ductless systems you install yourself.",
  },
  {
    utility: "Consumers Power, Douglas Electric, Forest Grove, Midstate, Tillamook PUD",
    furnace: "$1,250, or $1,560 for variable speed",
    other: "$600, variable speed only",
    ductless: "$920 replacing electric heat",
    rules: "Rules differ by utility, so read the notes below this table.",
  },
  {
    utility: "Coos-Curry Electric",
    furnace: "$1,250, or $1,560 for variable speed",
    other: "Not eligible",
    ductless: "$920 replacing electric heat",
    rules: "You must live in the home year-round. Not for new site-built homes. Apply within six months of installation.",
  },
  {
    utility: "Emerald PUD",
    furnace: "$1,000, or a 0% loan up to $7,500",
    other: "$500",
    ductless: "$1,000, or a 0% loan up to $7,500, replacing electric heat",
    rules: "Variable speed only. You need Emerald’s free energy audit, enough insulation, and approval before installation. Finish within 90 days of approval. Call (541) 746-1583.",
  },
  {
    utility: "Eugene (EWEB)",
    furnace: "$1,000, or a 0% loan up to $15,000",
    other: "Same, but confirm that your current heat qualifies",
    ductless: "$800, or a 0% loan up to $6,000 for one indoor unit",
    rules: "A ducted heat pump must be your main heat. If you don’t heat with electricity now, a ductless one must be too. Get approval before you schedule the work.",
  },
  {
    utility: "Hermiston",
    furnace: "Up to $1,000",
    other: "Ask",
    ductless: "Ask",
    rules: "The city lists one “up to” amount for heat pumps. Call (541) 289-2000 to ask what your system would get.",
  },
  {
    utility: "Idaho Power",
    furnace: "$800",
    other: "$800 replacing electric baseboard, ceiling or wall heat, or propane or oil heat where natural gas isn’t readily available",
    ductless: "$400 replacing electric baseboard, ceiling or wall heat",
    rules: "Backup heat for a ducted system must be electric. Use a participating contractor and apply within 90 days. A ground-source heat pump pays $1,000 or $3,000, depending on what it replaces.",
  },
  {
    utility: "Lane Electric",
    furnace: "Not listed",
    other: "Not listed",
    ductless: "$800, or a 0% loan up to $9,000, replacing electric heat",
    rules: "Get approval first and use a contractor Lane Electric has approved. Your insulation has to meet its standards. Send in the paperwork within 30 days of installation.",
  },
  {
    utility: "Milton-Freewater",
    furnace: "$1,250, or $1,500 for variable speed",
    other: "$600 to upgrade to variable speed",
    ductless: "$900 replacing electric heat",
    rules: "For a ducted system, your main heat now must be a forced-air furnace. Get the city’s written approval first.",
  },
  {
    utility: "Northern Wasco County PUD",
    furnace: "$400 a ton up to $1,200, or $500 a ton up to $1,500 for variable speed",
    other: "$500 a ton up to $1,500, variable speed only",
    ductless: "$500 a ton up to $1,500, replacing electric heat",
    rules: "Apply and get the PUD’s assessment before installation. If you have a manufactured home built before 1977, ask whether it qualifies. Veterans and service members can get 10% more. In 2026, heat pumps installed from August through November could earn $500 more, so ask if that will return.",
  },
  {
    utility: "Oregon Trail Electric",
    furnace: "Ask",
    other: "Ask",
    ductless: "Ask",
    rules: "Pays for ductless systems, for replacing an electric furnace, and for a variable-speed model in a new home or in place of an older heat pump. The amounts aren’t posted, so call (541) 523-3616.",
  },
  {
    utility: "Salem Electric",
    furnace: "$1,250, or $1,560 for variable speed",
    other: "$1,000 for homes without a heat pump; $700 to upgrade one",
    ductless: "$900 replacing electric heat; $500 for manufactured homes and homes with other heat or a heat pump",
    rules: "Baseboard and wall heat earn the electric furnace amounts here. Each amount has its own efficiency minimum, from 7.6 to 9.3 HSPF2. New homes get $500 for a ducted system or $900 for a ductless one. Apply within six months of installation.",
  },
  {
    utility: "Springfield (SUB)",
    furnace: "$1,500 for variable speed, or a 0% loan up to $7,000",
    other: "$600, variable speed only",
    ductless: "$800, or a 0% loan up to $4,000, replacing electric heat",
    rules: "Ductless isn’t for new homes, or homes that have ever had a heat pump. Get approval before you schedule the work. Call 541-746-0963, and ask the amount for a ducted model that isn’t variable speed.",
  },
  {
    utility: "Umatilla Electric",
    furnace: "$1,000",
    other: "$1,000, variable speed only",
    ductless: "$800 replacing electric heat",
    rules: "Use an installer from its participating list and apply within four months.",
  },
];

const waterHeaterRebates: { utility: string; rebate: string; rules: string }[] = [
  {
    utility: "Energy Trust",
    rebate: "$1,200 off through a contractor, or $1,000 off in a store",
    rules: "The contractor must buy through a participating distributor. Store discounts are at participating retailers, with a limit of two per customer.",
  },
  {
    utility: "Cascade Locks, Consumers Power, Douglas Electric, Midstate, Milton-Freewater, Salem Electric",
    rebate: "$1,400–$1,800",
    rules: "$1,400 for 40 gallons. For 50 gallons or more, $1,600 for Tier 3 or $1,800 for Tier 4. Cascade Locks, Consumers Power and Douglas Electric also pay $2,200 for a split system. At Cascade Locks, it must replace an electric water heater.",
  },
  {
    utility: "Ashland",
    rebate: "$1,400",
    rules: "Tier 3 or higher, and at least 40 gallons. Can replace an electric or gas water heater. Pays $2,800 if your income qualifies.",
  },
  {
    utility: "Bandon",
    rebate: "$1,000",
    rules: "Can replace any water heater. Not for new homes. The model must be on the Bonneville Power Administration’s qualified products list.",
  },
  {
    utility: "Central Electric Co-op",
    rebate: "$1,000",
    rules: "Pays $300 in a new single-family home, or if your water heater now isn’t electric.",
  },
  {
    utility: "Central Lincoln PUD",
    rebate: "$900 off right away, or $700–$1,100 if you apply",
    rules: "You can’t use both. The $900 is a limited-time offer on models bought through General Pacific. If you apply instead, it’s $700 for 40 gallons, $800 for Tier 3 or $900 for Tier 4 at 50 gallons or more, or $1,100 for a split system. Installation isn’t covered.",
  },
  {
    utility: "Columbia River PUD",
    rebate: "$1,500 or $1,800",
    rules: "Can replace a gas or electric water heater. Ask which models get each amount at (888) 883-9879.",
  },
  {
    utility: "Emerald PUD",
    rebate: "$1,800, or $2,200 for a split system",
    rules: "Must replace an electric water heater and hold at least 50 gallons. The $1,800 is for Tier 4 models. Get approval before you install, and apply within 90 days of purchase.",
  },
  {
    utility: "Eugene (EWEB)",
    rebate: "$1,100",
    rules: "Tier 3 or Tier 4. Pays $2,200 if you own and live in the home, your income qualifies, and it replaces an electric water heater.",
  },
  {
    utility: "Hermiston",
    rebate: "Up to $800",
    rules: "The model must be on the Bonneville Power Administration’s qualified products list.",
  },
  {
    utility: "Idaho Power",
    rebate: "$300",
    rules: "At least Tier 2, and no bigger than 55 gallons. In an existing home, it must replace an electric water heater.",
  },
  {
    utility: "Lane Electric",
    rebate: "$1,100 off right away",
    rules: "Buy it through General Pacific, with free curbside delivery.",
  },
  {
    utility: "Northern Wasco County PUD",
    rebate: "Up to $1,800",
    rules: "Must replace an electric water heater. Pays up to $3,000 if your income qualifies.",
  },
  {
    utility: "Springfield (SUB)",
    rebate: "$1,100, or $2,200 for a split system",
    rules: "Must replace an electric tank water heater.",
  },
  {
    utility: "Tillamook PUD",
    rebate: "$1,600 for Tier 3, or $1,800 for Tier 4",
    rules: "Must go in an unheated space, such as a garage or unheated basement.",
  },
  {
    utility: "Umatilla Electric",
    rebate: "$700 for 40 gallons, or $800 for 50 or more",
    rules: "Must replace an electric water heater. Apply within four months of purchase.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What heat pump rebates are available in Oregon in 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on your electric utility. Energy Trust pays PGE and Pacific Power customers $800–$1,000 for most single-family homes, and $1,800–$3,000 for rentals, duplexes to fourplexes, townhomes and income-qualified homes. Many co-ops, PUDs and city utilities pay their own rebates. The state’s $2,000 HP3 incentive is open mostly for rentals and new homes. HEAR and HOMES rebates open for applications in early 2027.",
      },
    },
    {
      "@type": "Question",
      name: "Can I get a rebate if I heat with gas, propane or oil?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, from some programs. Energy Trust pays $1,000 or $2,000 for an extended capacity heat pump that replaces gas or other non-electric heat, as long as there’s no gas backup. Ashland, Cascade Locks, Central Electric, Central Lincoln, Consumers Power, Douglas Electric, Emerald, Forest Grove, Midstate, Northern Wasco, Salem Electric, Springfield and Umatilla Electric also have rebates for some homes that heat with other fuels, and Idaho Power does for propane or oil where natural gas isn’t readily available. The amounts are in the utility table on this page. HEAR is stricter. Federal rules say it can’t pay to replace gas, propane or oil heat, but you can keep that system and add a heat pump. Oregon’s website still describes a looser rule, so get a written answer before you remove a furnace.",
      },
    },
    {
      "@type": "Question",
      name: "When will Oregon’s HEAR and HOMES rebates open?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "The state says applications for single-family homes will open in early 2027. Apartment buildings and store coupons come later. HEAR won’t pay for work that’s already done, so don’t install a heat pump first if you’re counting on it. For updates, call 1-888-803-7914 or check homeenergyrebates.oregon.gov.",
      },
    },
    {
      "@type": "Question",
      name: "Is the $2,000 HP3 incentive still available?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Mostly for rentals and new homes. The money for existing homes that owners live in is fully reserved, but if you own a manufactured home on rented land in a park or on Tribal land, you can use the rental money. On December 14, 2026, the state showed about $642,000 left for rentals and $6,278,000 for new homes. Ask an approved HP3 contractor whether money is left before you sign.",
      },
    },
    {
      "@type": "Question",
      name: "Can I combine Oregon heat pump rebates?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Often, yes. HP3 can be added to Energy Trust or utility rebates, up to the full cost. HEAR and HOMES can also be combined with utility rebates, up to the project cost. HP3 can’t be combined with HEAR or HOMES, and HEAR and HOMES can’t both pay for the same upgrade.",
      },
    },
    {
      "@type": "Question",
      name: "What if my utility isn’t PGE or Pacific Power?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Your own utility may have a rebate. Many Oregon co-ops, PUDs and city utilities pay for heat pumps, and the amounts and rules are in the table on this page. Some need to approve the project before installation, so call yours before you sign a contract. You can also apply for HEAR and HOMES when they open.",
      },
    },
  ],
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Oregon Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-21T23:25:20-05:00",
  dateModified: `${incentives.OR.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/or",
};

export default function OregonPage() {
  const orIncentive = incentives.OR;
  const formattedDate = formatDate(orIncentive.lastVerified);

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
            {" "}/ Oregon
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Oregon Heat Pump Rebates &amp; Incentives (2026)
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            The rebate you can get in Oregon depends on your electric utility. If you&apos;re a PGE or Pacific Power customer, Energy Trust of Oregon pays <strong>$800&#8211;$1,000</strong> for most single-family homes, or <strong>$1,800&#8211;$3,000</strong> for rentals, small multi-unit homes and income-qualified homes. Many co-ops, PUDs and city utilities have their own rebates. The state&apos;s HEAR rebate, up to <strong>$8,000</strong> if your income qualifies, opens for applications in early 2027. This page doesn&apos;t name every utility in Oregon, so ask yours if it isn&apos;t here.
          </p>
          <p className="text-sm text-gray-500">
            {orIncentive.lastUpdated === orIncentive.lastVerified ? (
              <>Updated and sources last checked {formattedDate}</>
            ) : (
              <>Updated {formatDate(orIncentive.lastUpdated)} · Sources last checked {formattedDate}</>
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
          <StatusCard incentive={orIncentive} />
        </div>
      </section>

      {/* 3. SHORT VERSION */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 id="short-version" className="text-2xl font-bold text-gray-900 mb-4">The short version</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">&#10003; PGE and Pacific Power: $800&#8211;$3,000</p>
              <p className="text-sm text-green-900">Energy Trust pays this for most heat pumps. The amount depends on the type of heat pump, what it replaces, and who lives in the home. Some manufactured homes can get up to $4,000 through December 31, 2026.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">&#10003; Many other utilities pay too</p>
              <p className="text-sm text-green-900">Several pay $1,250&#8211;$1,560 to replace an electric furnace with a ducted heat pump, and $920 for a ductless one. Some pay much more if your income qualifies. Find yours in <a href="#utility-rebates" className="underline">the table below</a>.</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">&#9888; HEAR and HOMES open in early 2027</p>
              <p className="text-sm text-amber-900">HEAR will pay up to $8,000 for a heat pump if you earn less than 150% of the area median income (AMI). HOMES will be open at every income. HEAR won&apos;t pay for work that&apos;s already done.</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">&#9888; Heat with gas, propane or oil?</p>
              <p className="text-sm text-amber-900">Federal rules say HEAR can&apos;t pay to replace that heat, but you can keep it and add a heat pump. Oregon&apos;s website is less strict, so get a written answer before you remove a furnace. Energy Trust and some other utilities also have rebates for homes that heat with other fuels.</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">&#9888; The state&apos;s $2,000 HP3 incentive is limited</p>
              <p className="text-sm text-amber-900">Money is left for rentals and new homes, and for manufactured homes you own on rented land. For other homes that owners live in, it&apos;s fully reserved. A separate state program is still open in some counties.</p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <p className="font-semibold text-red-800 mb-1">&#10007; Federal tax credits have ended</p>
              <p className="text-sm text-red-900">Nothing installed after December 31, 2025 qualifies.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ENERGY TRUST */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 id="energy-trust" className="text-2xl font-bold text-gray-900 mb-4">Energy Trust: rebates for PGE and Pacific Power customers</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Energy Trust of Oregon pays heat pump rebates for customers of Portland General Electric (PGE) and Pacific Power. These are its 2026 amounts.
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Heat pump</th>
                  <th className="text-left p-3 font-semibold">What it has to replace</th>
                  <th className="text-left p-3 font-semibold">Single-family or manufactured home you own and live in</th>
                  <th className="text-left p-3 font-semibold">Rentals, small multi-unit or income-qualified homes*</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b align-top">
                  <td className="p-3">Ductless, at least 8.10 HSPF2</td>
                  <td className="p-3">Electric resistance heat in the main living space</td>
                  <td className="p-3 font-semibold">$800</td>
                  <td className="p-3 font-semibold">$1,800</td>
                </tr>
                <tr className="border-b align-top">
                  <td className="p-3">Ducted, at least 7.50 HSPF2</td>
                  <td className="p-3">An electric forced-air furnace. Any backup heat must be electric</td>
                  <td className="p-3 font-semibold">$1,000</td>
                  <td className="p-3 font-semibold">$3,000</td>
                </tr>
                <tr className="border-b align-top">
                  <td className="p-3">Extended capacity ducted (CEE Tier 1 Path A)</td>
                  <td className="p-3">An older heat pump, or gas or other non-electric heat. No gas backup</td>
                  <td className="p-3 font-semibold">$1,000</td>
                  <td className="p-3 font-semibold">$2,000</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-600 leading-relaxed mb-6">
            *This column covers any rental, a duplex, triplex, fourplex or townhome you own and live in, and homes that qualify for Savings Within Reach, Energy Trust&apos;s income-based offer. Buildings with five or more units go through a separate Energy Trust program, so owners should ask for those amounts.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-blue-800 mb-1">Some manufactured homes can get more</p>
            <p className="text-sm text-blue-900">Through December 31, 2026, Energy Trust pays <strong>$4,000</strong> for a ducted heat pump if the home was built in 1985 or later, or <strong>$3,500</strong> for a ductless one with a single indoor unit. You must use a participating contractor. Pacific Power customers in Coos, Gilliam, Morrow, Umatilla and Wallowa counties have a separate regional offer instead: up to $4,000 for a ducted heat pump, or $3,500 for a ductless one in a manufactured home. Ask Energy Trust whether each offer continues in 2027.</p>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Before you sign</h3>
          <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed">
            <li><strong>Deadline:</strong> Energy Trust must receive your application within 60 days of installation.</li>
            <li><strong>One heat pump incentive:</strong> you can&apos;t combine the extended capacity rebate with other heat pump incentives, so ask before you count on a second one.</li>
            <li><strong>2027:</strong> Energy Trust&apos;s list of changes for January 1, 2027 doesn&apos;t include heat pumps, and it says amounts that aren&apos;t on the list stay the same at the start of the year. Confirm your amount at 1-866-368-7878 before you sign.</li>
            <li><strong>PGE homeowners:</strong> a PGE-approved contractor can take another $200 off a new heat pump from December 1, 2026 to January 31, 2027.</li>
          </ul>
        </div>
      </section>

      {/* 5. CO-OPS, PUDS AND CITY UTILITIES */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 id="utility-rebates" className="text-2xl font-bold text-gray-900 mb-4">Heat pump rebates from co-ops, PUDs and other utilities</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Find the company on your electric bill. The first two amount columns are for ducted heat pumps, and what you heat with now decides which one applies. Where a loan is shown, you choose the rebate or the loan. Amounts can change in 2027, so confirm yours before you sign.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm bg-white">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Utility</th>
                  <th className="text-left p-3 font-semibold">Ducted, replacing an electric furnace</th>
                  <th className="text-left p-3 font-semibold">Ducted, with other heat or an older heat pump</th>
                  <th className="text-left p-3 font-semibold">Ductless</th>
                  <th className="text-left p-3 font-semibold">Main rules</th>
                </tr>
              </thead>
              <tbody>
                {utilityRebates.map((row) => (
                  <tr key={row.utility} className="border-b align-top">
                    <td className="p-3 font-semibold">{row.utility}</td>
                    <td className="p-3">{row.furnace}</td>
                    <td className="p-3">{row.other}</td>
                    <td className="p-3">{row.ductless}</td>
                    <td className="p-3">{row.rules}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Notes for Consumers Power, Douglas Electric, Forest Grove, Midstate and Tillamook PUD</h3>
          <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed mb-8">
            <li><strong>Consumers Power:</strong> the $600 can go to a home with any other kind of heat.</li>
            <li><strong>Douglas Electric:</strong> the $1,250 or $1,560 is for a home&apos;s first heat pump, and the $600 can go to a home with any kind of heat. Get approval before you install a ductless system. Call (888) 883-9879.</li>
            <li><strong>Forest Grove:</strong> for single-family homes. Call 503-992-3253 before you start. The $600 can go to a home that heats with gas, propane, oil or wood.</li>
            <li><strong>Midstate:</strong> apply within 180 days of finishing. The $600 can go to a home that heats with gas, propane, oil or wood. Advanced ducted models (CEE Tier 1 Path A) have their own rebate: $1,900 to replace electric resistance heat, $1,100 to replace a single-speed heat pump, or $800 to replace a variable-speed one or for a new home. The home must be smaller than 4,500 square feet. You can get $800 more if the system&apos;s size is verified.</li>
            <li><strong>Tillamook PUD:</strong> the $600 is only for a new home, or to replace a heat pump that isn&apos;t variable speed. You must use a dealer the PUD has approved.</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Call these utilities for the amount</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            These also list heat pump rebates, but not the amounts: <a href="https://www.blachlylane.coop/conservation/energy-efficiency-rebates/residential-rebates/" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">Blachly-Lane</a> (888-883-9879), <a href="https://canbyutilityor.gov/efficiency-rebates/home-efficiency-incentives/" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">Canby</a> (503-266-1156), <a href="https://www.clatskaniepud.com/energy-savings/residential-incentives/" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">Clatskanie PUD</a> (503-728-2163), <a href="https://cbec.cc/efficiency-programs" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">Columbia Basin Electric</a> (888-883-9879), <a href="https://hoodriver.coop/electric-service/rebates/" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">Hood River Electric</a> (541-354-1233), <a href="https://www.mc-power.com/energy-efficiency/energy-efficiency-rebates-incentives/" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">McMinnville</a> (503-435-3115), <a href="https://www.wascoelectric.com/rebates-energy-efficiency/residential-rebates/" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">Wasco Electric</a> (541-296-2740) and <a href="https://www.westoregon.org/members/rebates/" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">West Oregon Electric</a> (503-429-3021). Canby and McMinnville require permanent electric heat. McMinnville must approve your project first, and Columbia Basin wants you to call before you start.
          </p>
          <p className="text-gray-700 leading-relaxed mb-8">
            If your utility isn&apos;t on this page, call it and ask four things: what a heat pump rebate pays, what heat it has to replace, whether you need approval first, and when the paperwork is due.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Higher amounts if your income qualifies</h3>
          <p className="text-gray-700 leading-relaxed mb-3">
            Ask each utility for its income limit.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed">
            <li><strong>Northern Wasco County PUD:</strong> up to $9,000 for a ducted heat pump that replaces an electric furnace, or for a variable-speed one that replaces other heat. A ductless one that replaces electric heat gets up to $7,000, or up to $6,000 per home in a building with five or more units.</li>
            <li><strong>Eugene (EWEB):</strong> $6,000 for a ducted heat pump or $4,500 for a ductless one if you own and live in the home. Rentals get $1,000. The home must have electric heat.</li>
            <li><strong>Lane Electric:</strong> a $6,000 grant for a ductless heat pump in a home with electric resistance heat.</li>
            <li><strong>Ashland:</strong> double the standard rebate, so $3,000 for a ducted heat pump or $1,800 for a ductless one.</li>
            <li><strong>Central Electric Co-op:</strong> free or low-cost upgrades, which can include a heat pump.</li>
            <li><strong>Oregon Trail Electric:</strong> a separate low-income version of its rebates. You&apos;ll need proof of income.</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 mt-8 mb-3">Room and through-the-wall heat pumps</h3>
          <p className="text-gray-700 leading-relaxed">
            Midstate pays <strong>$300&#8211;$600</strong> for a plug-in room heat pump. Forest Grove pays <strong>$200</strong> for a packaged terminal heat pump, the through-the-wall kind. Ashland pays rental owners up to <strong>$1,200</strong> for one in a rental unit.
          </p>
        </div>
      </section>

      {/* 6. WATER HEATERS */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 id="water-heaters" className="text-2xl font-bold text-gray-900 mb-4">Heat pump water heaters have separate rebates</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            A heat pump water heater heats your water, not your rooms. Its rebate is separate from the amounts above. Tier 3 and Tier 4 are efficiency ratings, and your installer or store can tell you which one a model has.
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Program</th>
                  <th className="text-left p-3 font-semibold">Water heater rebate</th>
                  <th className="text-left p-3 font-semibold">Main rules</th>
                </tr>
              </thead>
              <tbody>
                {waterHeaterRebates.map((row) => (
                  <tr key={row.utility} className="border-b align-top">
                    <td className="p-3 font-semibold">{row.utility}</td>
                    <td className="p-3">{row.rebate}</td>
                    <td className="p-3">{row.rules}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed">
            Coos-Curry Electric&apos;s 2026 form shows two different sets of water heater amounts, so ask which one applies at (541) 332-3931. Forest Grove, Oregon Trail Electric and the utilities in the &#8220;call for the amount&#8221; list above also have water heater rebates, so ask them for the amounts.
          </p>
        </div>
      </section>

      {/* 7. STATE PROGRAMS */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 id="state-programs" className="text-2xl font-bold text-gray-900 mb-4">State heat pump programs</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            The Oregon Department of Energy (ODOE) is in charge of these programs.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Heat Pump Purchase Program (HP3): $2,000, mostly for rentals and new homes</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            HP3 pays <strong>$2,000</strong> per home. The money for existing homes that owners live in is fully reserved, with one exception. If you own a manufactured home on rented land in a park or on Tribal land, you can use the rental money. As of December 14, 2026, the state showed about <strong>$642,000</strong> left for rentals (321 incentives) and <strong>$6,278,000</strong> for new homes (3,139 incentives).
          </p>
          <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed mb-8">
            <li>The heat pump needs at least 8.1 HSPF2 and 16 SEER2.</li>
            <li>You must use an approved HP3 contractor, who takes the full amount off your price.</li>
            <li>It doesn&apos;t matter which utility you have or what fuel you heat with now, and you can keep your old system.</li>
            <li>Vacation rentals don&apos;t qualify.</li>
            <li>You can add it to Energy Trust and utility rebates. You can&apos;t combine it with HEAR, HOMES or other federally funded programs.</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Community Heat Pump Deployment Program: up to $7,000 where it&apos;s open</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            This one is for homes that owners live in. It pays up to <strong>$5,000</strong>, or up to <strong>$7,000</strong> for a more efficient model. You may also get up to <strong>$4,000</strong> for an electrical panel, weatherization or repairs. Any homeowner can apply, but homes with wood, oil or electric resistance heat, and homes without working heat or cooling, get priority. A local group runs it in each area, and the money is fully reserved in most of the state. It was still taking applications in these areas:
          </p>
          <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed mb-4">
            <li><strong>Clatsop, Columbia and Tillamook counties:</strong> Earth Advantage, 503-467-2810</li>
            <li><strong>Hood River, Sherman and Wasco counties:</strong> NeighborImpact, 541-323-0395</li>
            <li><strong>Burns Paiute Tribe:</strong> Greater Eastern Oregon Development Corporation, (541) 276-6745</li>
          </ul>
          <p className="text-gray-700 leading-relaxed mb-8">
            A 2026 state report says the average heat pump in this program cost $10,059 installed, and the program paid $5,814 of it. After other incentives, homeowners paid $1,500 on average.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Rental Home Heat Pump Program: more money expected in early 2027</h3>
          <p className="text-gray-700 leading-relaxed">
            This program is for rental homes, and for manufactured homes and RVs on a rented space. It pays up to $5,000 for a heat pump, or $7,000 in a manufactured home, plus up to $4,000 for upgrades needed to install it. The general money is fully reserved right now, but a 2026 state report says some should open up again in early 2027 and will probably run out during the year. Rentals where members of certain Oregon Tribes live can still apply. Call ODOE at 800-221-8035 to ask.
          </p>
        </div>
      </section>

      {/* 8. HEAR AND HOMES */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 id="hear-homes" className="text-2xl font-bold text-gray-900 mb-4">HEAR and HOMES: opening in early 2027</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            HEAR and HOMES are federal rebate programs that each state runs. The U.S. Department of Energy has approved Oregon&apos;s plan, and the state has over <strong>$113 million</strong> for the two programs. Applications for single-family homes open in early 2027. Apartment buildings and store coupons come later. Contractors could start signing up on October 12, 2026. For questions, call 1-888-803-7914.
          </p>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-8">
            <p className="font-semibold text-amber-800 mb-1">&#9888; If you heat with gas, propane or oil</p>
            <p className="text-sm text-amber-900">Under federal rules in effect since May 29, 2026, HEAR can&apos;t pay to replace gas, propane or oil heat. You can keep that system and add a heat pump. Oregon&apos;s website still says a heat pump can qualify &#8220;even if the heat pump will replace a non-electric system.&#8221; Get a written answer from the program before you remove a furnace.</p>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">HEAR: up to $8,000 for a heat pump</h3>
          <div className="overflow-x-auto mb-4">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Household income</th>
                  <th className="text-left p-3 font-semibold">Heat pump rebate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Below 80% AMI</td>
                  <td className="p-3 font-semibold">The full cost, up to $8,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">80% to 150% AMI</td>
                  <td className="p-3 font-semibold">Half the cost, up to $8,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">150% AMI or more</td>
                  <td className="p-3">Not eligible</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            AMI is the area median income, which depends on where you live and the size of your household. HEAR also pays up to $4,000 for an electrical panel and $2,500 for wiring, if they go with another HEAR upgrade. It pays up to $1,600 for insulation, air sealing and ventilation in homes with electric heat. It also pays up to $1,750 for a heat pump water heater, and $840 each for a heat pump dryer or an electric stove. Those three must replace electric ones. The most one project can get is <strong>$14,000</strong>, including the heat pump.
          </p>
          <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed mb-8">
            <li><strong>Don&apos;t start early:</strong> HEAR won&apos;t pay for work that&apos;s already done.</li>
            <li><strong>Assessment:</strong> a heat pump project needs a limited home energy assessment. If your insulation or air sealing falls short, you have to fix it before the heat pump goes in. HEAR can pay up to $1,600 toward that if you have electric heat. If you don&apos;t, ask who pays for it.</li>
            <li><strong>Contractor:</strong> a HEAR heat pump and every HOMES project must be done by a contractor on the program&apos;s enrolled list.</li>
            <li><strong>Old equipment:</strong> HEAR won&apos;t pay to remove gas, propane or oil equipment.</li>
            <li><strong>Ductless:</strong> it has to be the main heat for the space it serves. If your home uses wood or propane heat, you also need working electric resistance heat.</li>
            <li><strong>Renters:</strong> the building owner or the contractor has to apply for you.</li>
            <li><strong>Co-op, PUD and city utility customers:</strong> low-income projects have to go through a community-based organization, so ask which one covers your area.</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">HOMES: based on how much energy you save</h3>
          <div className="overflow-x-auto mb-4">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Energy savings</th>
                  <th className="text-left p-3 font-semibold">Low income</th>
                  <th className="text-left p-3 font-semibold">Moderate or higher income</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">20% to 34%</td>
                  <td className="p-3 font-semibold">The full cost, up to $8,000</td>
                  <td className="p-3 font-semibold">Half the cost, up to $2,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">35% or more</td>
                  <td className="p-3 font-semibold">The full cost, up to $10,000</td>
                  <td className="p-3 font-semibold">Half the cost, up to $4,000</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed">
            HOMES is open at every income. You need a home energy assessment that shows your project should save at least 20%.
          </p>
        </div>
      </section>

      {/* 9. COMBINING AND COST */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 id="stacking" className="text-2xl font-bold text-gray-900 mb-4">What you can combine in Oregon</h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed mb-8">
            <li><strong>HP3 and your utility or Energy Trust:</strong> yes, up to the full cost, except with Energy Trust&apos;s new-construction program (EPS). If you&apos;re getting its extended capacity rebate, ask first.</li>
            <li><strong>HEAR or HOMES and your utility:</strong> yes, once they open, up to the project cost.</li>
            <li><strong>HEAR and HOMES:</strong> yes, for different upgrades. HEAR could pay for the heat pump and HOMES for the insulation.</li>
            <li><strong>HP3 and HEAR or HOMES:</strong> no. Choose one.</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">What you&apos;ll actually pay: an Energy Trust example</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            PGE says the average installation costs <strong>$4,000&#8211;$6,000</strong> for a ductless heat pump and <strong>$9,000&#8211;$15,000</strong> for a ducted one. This table takes the rebates off those prices for a home that replaces electric heat.
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="min-w-full text-sm bg-white">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Your home</th>
                  <th className="text-left p-3 font-semibold">Ductless rebate</th>
                  <th className="text-left p-3 font-semibold">You pay</th>
                  <th className="text-left p-3 font-semibold">Ducted rebate</th>
                  <th className="text-left p-3 font-semibold">You pay</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b align-top">
                  <td className="p-3">Single-family or manufactured home you own and live in</td>
                  <td className="p-3">$800</td>
                  <td className="p-3 font-semibold">$3,200&#8211;$5,200</td>
                  <td className="p-3">$1,000</td>
                  <td className="p-3 font-semibold">$8,000&#8211;$14,000</td>
                </tr>
                <tr className="border-b align-top">
                  <td className="p-3">Income-qualified home, or a small multi-unit home you own and live in</td>
                  <td className="p-3">$1,800</td>
                  <td className="p-3 font-semibold">$2,200&#8211;$4,200</td>
                  <td className="p-3">$3,000</td>
                  <td className="p-3 font-semibold">$6,000&#8211;$12,000</td>
                </tr>
                <tr className="border-b align-top">
                  <td className="p-3">Rental with up to four units, with HP3 added</td>
                  <td className="p-3">$3,800</td>
                  <td className="p-3 font-semibold">$200&#8211;$2,200</td>
                  <td className="p-3">$5,000</td>
                  <td className="p-3 font-semibold">$4,000&#8211;$10,000</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed">
            The rental row counts on HP3 money still being available and on a heat pump that meets HP3&apos;s efficiency rules. Your quote may be higher or lower than these averages. HEAR isn&apos;t included because it hasn&apos;t opened.
          </p>
        </div>
      </section>

      {/* 10. LOW-INCOME HELP */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 id="weatherization" className="text-2xl font-bold text-gray-900 mb-4">Free help for lower-income homes</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Oregon&apos;s weatherization program is free if your household income is at or below 200% of the federal poverty level. It can cover insulation, air sealing, and heating system repair or replacement. Ask whether a heat pump is an option for your home. Local agencies run it, and there may be a waiting list. Call 1-800-453-5511 and choose option 2.
          </p>
          <p className="text-gray-700 leading-relaxed">
            In Portland, the Cooling Portland program gave out portable cooling and heating units, not whole-home heat pumps, and it&apos;s no longer taking applications.
          </p>
        </div>
      </section>

      {/* 11. FEDERAL EXPIRED */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 id="federal-expired" className="text-2xl font-bold text-gray-900 mb-4">Federal tax credits have ended</h2>
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <p className="text-red-900 leading-relaxed">
              <strong>Section 25C</strong>, which paid up to $2,000 a year for a heat pump, and <strong>Section 25D</strong>, the clean energy credit, both ended December 31, 2025. A system bought in 2025 and installed in 2026 gets no credit. For more details, see our{" "}
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
                federal heat pump tax credit explainer
              </Link>.
            </p>
          </div>
          <p className="text-gray-700 leading-relaxed">
            If your installation was finished by December 31, 2025, you may still be able to claim it on your 2025 tax return.
          </p>
        </div>
      </section>

      {/* 12. CHOOSING */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 id="choosing" className="text-2xl font-bold text-gray-900 mb-4">Choosing a heat pump that qualifies</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            HSPF2 measures heating efficiency and SEER2 measures cooling efficiency. Higher is better for both. Energy Trust asks for at least 8.10 HSPF2 for ductless and 7.50 for ducted, HP3 asks for 8.1 HSPF2 and 16 SEER2, and many utilities pay more for variable speed. Before you sign, ask your contractor for the model&apos;s AHRI certificate, and ask whether it&apos;s rated for the coldest nights where you live.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Considering pairing a heat pump with battery storage?{" "}
            <Link href="/battery" className="text-brand-600 hover:underline">
              See our guide to whether home batteries are worth it in 2026
            </Link>.
          </p>
        </div>
      </section>

      {/* 13. HOW TO APPLY */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 id="how-to-apply" className="text-2xl font-bold text-gray-900 mb-4">How to get an Oregon heat pump rebate</h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <p className="font-semibold text-gray-900">Check your electric bill</p>
                <p className="text-sm text-gray-700">PGE and Pacific Power customers go through Energy Trust. Everyone else should start with their own utility.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <p className="font-semibold text-gray-900">Ask whether you need approval first</p>
                <p className="text-sm text-gray-700">Many utilities won&apos;t pay if you install before they say yes. Central Electric, Emerald, Eugene, Lane Electric, McMinnville, Milton-Freewater and Springfield need to approve the project first, and Douglas Electric does for ductless. Ashland and Northern Wasco need a home review or assessment first. Forest Grove and Columbia Basin Electric want you to call before you start.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <p className="font-semibold text-gray-900">Get quotes from contractors the program accepts</p>
                <p className="text-sm text-gray-700">Some programs only pay if you use a contractor from their list. Ask each contractor which rebates they can take off your price, and get the amounts in writing.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                4
              </div>
              <div>
                <p className="font-semibold text-gray-900">Send in the paperwork on time</p>
                <p className="text-sm text-gray-700">Lane Electric gives you 30 days after installation, Energy Trust 60 days, Idaho Power 90 days, Umatilla Electric four months, Midstate 180 days, and Coos-Curry and Salem Electric six months. Keep your paid invoice.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 14. WHAT TO WATCH */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 id="what-to-watch" className="text-2xl font-bold text-gray-900 mb-4">What to watch for in Oregon</h2>
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">HEAR and HOMES opening</p>
              <p className="text-sm text-gray-600 mt-1">Watch homeenergyrebates.oregon.gov. If you&apos;re likely to qualify for HEAR and your heat still works, waiting could be worth it.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">New amounts for 2027</p>
              <p className="text-sm text-gray-600 mt-1">Energy Trust&apos;s manufactured home offer runs through December 31, 2026, and PGE&apos;s $200 discount runs through January 31, 2027. Your utility may change its own amounts too.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">State money for rentals</p>
              <p className="text-sm text-gray-600 mt-1">HP3 had about $642,000 left on December 14, 2026, so ask your contractor to confirm your incentive is reserved before work starts. The Rental Home Heat Pump Program expects some money to open up in early 2027.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Idaho Power customers in Oregon</p>
              <p className="text-sm text-gray-600 mt-1">Idaho Power plans to sell its Oregon service area to Oregon Trail Electric. If regulators approve, that&apos;s expected in early to mid-2027, and your rebate could change.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 15. FAQ */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 id="faq" className="text-2xl font-bold text-gray-900 mb-4">Frequently asked questions</h2>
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

      {/* 16. SEE ALSO */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-3">See also</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/heat-pumps/states/wa" className="text-brand-600 hover:underline">
                Washington Heat Pump Rebates 2026
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/ca" className="text-brand-600 hover:underline">
                California Heat Pump Rebates 2026
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/nv" className="text-brand-600 hover:underline">
                Nevada Heat Pump Rebates 2026
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/id" className="text-brand-600 hover:underline">
                Idaho Heat Pump Rebates 2026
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
          </ul>
        </div>
      </section>

      {/* 17. SOURCES */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Sources</h2>
          <ul className="space-y-2 text-sm">
            {orIncentive.sources.map((source: { label: string; url: string }, index: number) => (
              <li key={index}>
                <a href={source.url} target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">
                  {source.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 18. DISCLAIMER */}
      <section className="py-8">
        <div className="container-narrow">
          <div className="bg-gray-100 rounded-lg p-6">
            <p className="text-gray-500 text-xs leading-relaxed">
              <strong>Disclaimer:</strong> This page covers heat pump rebates for Oregon homeowners in 2026. It leaves out some smaller utilities, doesn&apos;t guarantee that you&apos;ll qualify, and doesn&apos;t speak for any program. Amounts and funding can change without notice. Before you decide, confirm the current amount and rules with your utility, Energy Trust of Oregon or ODOE, and your contractor.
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

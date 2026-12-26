// src/app/heat-pumps/states/az/page.tsx

import Link from "next/link";
import type { Metadata } from "next";
import { incentives, formatDate } from "@/data/incentives";
import StatusCard from "@/components/StatusCard";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "Arizona Heat Pump Rebates 2026: Up to $8,000 if You Qualify | Home Energy Basics",
  description:
    "Efficiency Arizona pays up to $8,000 toward a heat pump if your income qualifies. SRP pays up to $1,125 and TEP up to $720. APS doesn’t list a heat pump rebate.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/az",
  },
  openGraph: {
    title: "Arizona Heat Pump Rebates 2026: Up to $8,000 if You Qualify",
    description:
      "Efficiency Arizona pays up to $8,000 toward a heat pump if your income qualifies. SRP pays up to $1,125 and TEP up to $720. APS doesn’t list a heat pump rebate.",
    url: "https://homeenergybasics.com/heat-pumps/states/az",
    type: "article",
    publishedTime: "2026-03-23T11:16:55-05:00",
    modifiedTime: `${incentives.AZ.lastUpdated}T00:00:00Z`,
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Arizona Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-23T11:16:55-05:00",
  dateModified: `${incentives.AZ.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/az",
};

const utilityRebates: { utility: string; area: string; rebate: string; rules: string; ends: string }[] = [
  {
    utility: "SRP",
    area: "Phoenix area",
    rebate: "$75–$225 a ton, up to $1,125",
    rules: "15.2 SEER2; replace or add to a central heat pump or central AC; existing homes only; Arizona-licensed contractor; apply within 6 months",
    ends: "Install before April 30, 2027",
  },
  {
    utility: "TEP",
    area: "Tucson area",
    rebate: "Up to $720; mini-split up to $100 a ton",
    rules: "Must replace an older unit that still works, or an AC that doesn’t; participating contractor takes it off the price",
    ends: "No date given",
  },
  {
    utility: "UniSource",
    area: "Electric customers in Mohave and Santa Cruz counties",
    rebate: "Up to $450",
    rules: "ENERGY STAR; participating contractor takes it off the price",
    ends: "No date given",
  },
  {
    utility: "Mohave Electric",
    area: "Bullhead City area",
    rebate: "$200–$2,000; mini-split $200–$500",
    rules: "Meant for lower-income homeowners; the heat pump pays $200 at 15 SEER, $750 at 16, $1,500 at 17 and $2,000 at 18 or higher; call (928) 763-1100 to see if you qualify; apply within 1 year of installation",
    ends: "No date given",
  },
  {
    utility: "Columbus Electric",
    area: "Part of southeastern Arizona",
    rebate: "$500 up to 1.5 tons; $1,500 above 1.5 tons; ground-source $250–$500 a ton; air-to-water $500 a ton",
    rules: "ENERGY STAR 6.1 or 7.8 HSPF2, so ask which applies; mini-splits capped at half the equipment cost; $500 more for a ducted system paired with gas or propane heat, if the heat pump covers at least half the heated area down to 17°F; apply within 90 days of purchase",
    ends: "No date given",
  },
  {
    utility: "SSVEC",
    area: "Part of southeastern Arizona",
    rebate: "$500 all-electric; $200 paired with a gas furnace",
    rules: "15.2 SEER2 and 7.5 HSPF2, or 14.3 and 6.7 for an all-in-one packaged unit; mini-splits need at least 2 tons; the $200 rebate needs a furnace at least 81% efficient, and an invoice signed by your contractor saying the outside thermistor is set at 30 degrees; apply within 60 days of installation",
    ends: "No date given",
  },
  {
    utility: "ED3",
    area: "City of Maricopa area",
    rebate: "$350–$500 per new HVAC unit",
    rules: "16 SEER2 or higher; home must be more than 5 years old; licensed contractor; one per home; extra rules for mini-splits; lower-income homes may get up to 50% more; apply within 60 days of purchase",
    ends: "Buy and install in the same calendar year, while money lasts",
  },
  {
    utility: "Garkane",
    area: "Part of north-central Arizona",
    rebate: "$100 a ton; ground-source $400 a ton",
    rules: "16 SEER for most home systems; load calculation and receipt required. These amounts come from a 2023 form, so confirm them",
    ends: "No date given",
  },
  {
    utility: "Dixie Power",
    area: "Part of northern Arizona",
    rebate: "$200 a ton",
    rules: "New homes only; at least 14 SEER and 2 tons; apply within 60 days of installation",
    ends: "No date given",
  },
];

export default function ArizonaPage() {
  const azIncentive = incentives.AZ;
  const formattedDate = formatDate(azIncentive.lastVerified);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What heat pump rebates are available in Arizona in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Efficiency Arizona, the state’s rebate program, pays up to $8,000 if your household earns 150% of the area median income or less. Your electric utility may pay too: up to $1,125 from SRP, up to $720 from TEP, up to $450 from UniSource, and $500 for an all-electric heat pump from SSVEC. Columbus Electric, Mohave Electric, ED3 and Garkane also have rebates, and Dixie Power has one for new homes. APS doesn’t list one. Federal tax credits ended December 31, 2025.",
        },
      },
      {
        "@type": "Question",
        name: "Can I get a rebate if I heat with gas, propane or oil?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, as long as the heat pump isn’t replacing that heat. Efficiency Arizona can help pay for a heat pump you add while keeping your gas furnace, but it can’t pay to remove or replace the furnace. Utilities set their own rules. Columbus Electric’s application, for example, includes natural gas and propane heat among the systems you can replace.",
        },
      },
      {
        "@type": "Question",
        name: "Can I combine Efficiency Arizona with a utility rebate?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Often, yes. Efficiency Arizona allows its rebate to be combined with utility rebates, depending on each program’s rules, as long as the total isn’t more than the project cost. Ask both programs before you sign a contract.",
        },
      },
      {
        "@type": "Question",
        name: "Does APS offer a heat pump rebate?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "APS doesn’t list a heat pump rebate on its website. It does list up to $85 off a smart thermostat, and limited-income homeowners may qualify for help to fix or replace a broken air conditioner. APS customers can still apply to Efficiency Arizona if their income qualifies.",
        },
      },
      {
        "@type": "Question",
        name: "When will HOMES rebates open in Arizona?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The state planned to launch HOMES in November 2026, but Efficiency Arizona’s HOMES page doesn’t say it has opened. The U.S. Department of Energy says HOMES is for all income levels, so it could help if you earn too much for Efficiency Arizona’s current rebates. Call (480) 866-7788 to ask whether it’s open and covers your income.",
        },
      },
      {
        "@type": "Question",
        name: "Do heat pumps make sense in Arizona?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. One heat pump both cools and heats your home, so it can take the place of an air conditioner and an electric furnace. In colder places such as Flagstaff, ask for a model rated for cold climates.",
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
            {" "}/ Arizona
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Arizona Heat Pump Rebates &amp; Incentives (2026)
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Efficiency Arizona, the state&apos;s rebate program, pays up to <strong>$8,000</strong> toward a heat pump if your household earns 150% of the area median income or less. Your electric utility may pay too, such as up to <strong>$1,125</strong> from SRP or up to <strong>$720</strong> from TEP. APS doesn&apos;t list a heat pump rebate, and Flagstaff&apos;s program is closed until July 1, 2027. This page leaves out some co-ops and city utilities, so ask yours.
          </p>
          <p className="text-sm text-gray-500">
            {azIncentive.lastUpdated === azIncentive.lastVerified ? (
              <>Updated and sources last checked {formattedDate}</>
            ) : (
              <>Updated {formatDate(azIncentive.lastUpdated)} · Sources last checked {formattedDate}</>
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
          <StatusCard incentive={azIncentive} />
        </div>
      </section>

      {/* 3. SHORT VERSION */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 id="short-version" className="text-2xl font-bold text-gray-900 mb-4">The short version</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">&#10003; Efficiency Arizona pays up to $8,000</p>
              <p className="text-sm text-green-900">It covers up to the full product cost if you earn less than 80% of the area median income (AMI), or half from 80% to 150% AMI, with an $8,000 limit either way. You must own and live in the home, and your rebate must be reserved before work starts.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">&#10003; Some utilities pay too</p>
              <p className="text-sm text-green-900">SRP pays $75–$225 a ton, up to $1,125. TEP pays up to $720, UniSource up to $450, and SSVEC $500 for an all-electric heat pump. Columbus Electric pays $1,500 for systems above 1.5 tons. Mohave Electric pays $200–$2,000, meant for lower-income homeowners.</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">&#9888; You can&apos;t use Efficiency Arizona to replace gas heat</p>
              <p className="text-sm text-amber-900">Its rules changed September 1, 2026. It can&apos;t pay to replace gas, propane or oil heat, but you can keep that system and add a heat pump.</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">&#9888; APS and Flagstaff</p>
              <p className="text-sm text-amber-900">APS doesn&apos;t list a heat pump rebate. Flagstaff&apos;s city rebate is out of money until July 1, 2027. If your income qualifies, you can still apply to Efficiency Arizona.</p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <p className="font-semibold text-red-800 mb-1">&#10007; Federal tax credits have ended</p>
              <p className="text-sm text-red-900">Nothing installed after December 31, 2025 qualifies.</p>
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">&#9888; Earn more than 150% AMI? Ask about HOMES</p>
              <p className="text-sm text-amber-900">The U.S. Department of Energy says this rebate program is for all income levels. Arizona planned to launch it in November 2026, but Efficiency Arizona&apos;s HOMES page doesn&apos;t say it has opened. Call (480) 866-7788 to ask.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. EFFICIENCY ARIZONA (HEAR) */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 id="hear-program" className="text-2xl font-bold text-gray-900 mb-4">Efficiency Arizona: up to $8,000 for a heat pump</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Efficiency Arizona is the state&apos;s version of the federal HEAR rebate program. The Governor&apos;s Office of Resiliency runs it. The program says rebates are available through 2031, as long as the money lasts. Your contractor takes the rebate off the invoice, so you don&apos;t wait for a check.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">How much of the cost it covers</h3>
          <div className="overflow-x-auto mb-6">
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
                  <td className="p-3 font-semibold">Up to the full product cost, with an $8,000 limit</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">80% to 150% AMI</td>
                  <td className="p-3 font-semibold">Half the product cost, with an $8,000 limit</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Above 150% AMI</td>
                  <td className="p-3">Not eligible</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-8">
            AMI depends on where you live and how many people are in your household. You may also qualify if someone in your home is enrolled in a program such as AHCCCS, SNAP, SSI, LIHEAP, Lifeline or free school lunch. The program puts the average cost of a qualifying heat pump at <strong>$13,263</strong>. After the full $8,000, that leaves <strong>$5,263</strong>. At half the cost, it leaves <strong>$6,631.50</strong>. A utility rebate could lower either one. The program says you also cover taxes and installation fees, so ask your contractor what counts toward the rebate and what doesn&apos;t.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Main rules</h3>
          <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed mb-6">
            <li><strong>What the heat pump can do:</strong> replace an electric furnace, electric baseboard heat or a less efficient heat pump, or be added to the system you already have.</li>
            <li><strong>Gas, propane and oil heat:</strong> the program can&apos;t pay to replace it. You can keep it and add a heat pump, and the heat pump doesn&apos;t have to be your main system.</li>
            <li><strong>Insulation:</strong> you may have to add insulation or air sealing as part of the project.</li>
            <li><strong>Equipment:</strong> the heat pump must be ENERGY STAR certified.</li>
            <li><strong>Contractor:</strong> you must use an Efficiency Arizona Qualified Contractor. Store coupons only cover water heaters, dryers and cooking appliances.</li>
            <li><strong>Timing:</strong> projects that are already finished don&apos;t qualify. Before work starts, get confirmation that your rebate is reserved. That takes an approved application, a home assessment if one is required, and an approved scope of work from your contractor.</li>
            <li><strong>Who can apply:</strong> homeowners who live in the home. Renters and apartment owners can&apos;t apply yet. The state planned to add apartment buildings in fall 2026 and rental homes in 2027, so ask if that&apos;s you.</li>
          </ul>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-8">
            <p className="font-semibold text-amber-800 mb-1">&#9888; Replacing an old heat pump? It can qualify now</p>
            <p className="text-sm text-amber-900">Some older pages on the program&apos;s website still say homes with a heat pump aren&apos;t eligible. Its current rules say a more efficient replacement can get a rebate. Confirm yours at (480) 866-7788 before you sign.</p>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Other upgrades it helps pay for</h3>
          <div className="overflow-x-auto mb-4">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Upgrade</th>
                  <th className="text-left p-3 font-semibold">Most it pays</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Electrical panel, with a qualifying appliance</td>
                  <td className="p-3 font-semibold">$4,000</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Electric wiring, with a qualifying appliance</td>
                  <td className="p-3 font-semibold">$2,500</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump water heater</td>
                  <td className="p-3 font-semibold">$1,750</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Insulation, air sealing and ventilation combined</td>
                  <td className="p-3 font-semibold">$1,600</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump clothes dryer</td>
                  <td className="p-3 font-semibold">$840</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Electric stove, cooktop, range or oven</td>
                  <td className="p-3 font-semibold">$840</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed">
            The most one household can get is <strong>$14,000</strong>, including the heat pump. Water heaters, dryers and cooking appliances must replace electric ones, not gas.
          </p>
        </div>
      </section>

      {/* 5. UTILITY REBATES */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 id="utility-rebates" className="text-2xl font-bold text-gray-900 mb-4">Arizona heat pump rebates by utility</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Find the company on your electric bill. You can only use the rebate from the utility that serves your home.
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="min-w-full text-sm bg-white">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Utility</th>
                  <th className="text-left p-3 font-semibold">Heat pump rebate</th>
                  <th className="text-left p-3 font-semibold">Main rules</th>
                  <th className="text-left p-3 font-semibold">Ends</th>
                </tr>
              </thead>
              <tbody>
                {utilityRebates.map((row) => (
                  <tr key={row.utility} className="border-b align-top">
                    <td className="p-3">
                      <span className="font-semibold">{row.utility}</span>
                      <span className="block text-xs text-gray-500">{row.area}</span>
                    </td>
                    <td className="p-3 font-semibold">{row.rebate}</td>
                    <td className="p-3">{row.rules}</td>
                    <td className="p-3">{row.ends}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-8">
            If your utility isn&apos;t listed, such as Navopache or Graham County Electric, call and ask about heat pump rebates, income limits and deadlines.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">SRP Cool Cash</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            SRP pays by the ton, and the compressor type sets the rate. Every type needs at least 15.2 SEER2.
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="min-w-full text-sm bg-white">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Compressor type</th>
                  <th className="text-left p-3 font-semibold">Rebate per ton</th>
                  <th className="text-left p-3 font-semibold">5-ton system</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Single-stage</td>
                  <td className="p-3 font-semibold">$75</td>
                  <td className="p-3">$375</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Multi-stage</td>
                  <td className="p-3 font-semibold">$150</td>
                  <td className="p-3">$750</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Variable-capacity</td>
                  <td className="p-3 font-semibold">$225</td>
                  <td className="p-3">$1,125</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Inverter-driven mini-split</td>
                  <td className="p-3 font-semibold">$225</td>
                  <td className="p-3">Depends on size</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-8">
            On a split system, you must replace both the indoor air handler and the outdoor unit. A single-stage system also needs a Manual J load calculation. Your application must include an SRP contractor agreement signed by your contractor. If you replace more than one system, send a separate application for each, up to five per customer. Garages, window units and new homes don&apos;t qualify. SRP can change or cancel the rebate at any time, so confirm it at (602) 264-3108 before you buy.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">APS</h3>
          <p className="text-gray-700 leading-relaxed mb-8">
            APS doesn&apos;t list a heat pump rebate on its website. If a contractor or an older web page mentions one, ask APS before you count on it. APS does list up to <strong>$85</strong> off a smart thermostat bought through its online marketplace. Limited-income homeowners may also qualify for help to fix or replace a broken air conditioner (see below).
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">City of Flagstaff: closed until July 1, 2027</h3>
          <p className="text-gray-700 leading-relaxed mb-8">
            The city&apos;s 2026–27 money is gone. It says more will be available July 1, 2027, for projects finished on or after that date. The 2026–27 rebate paid 5% to 25% of the cost, depending on income. The limit was $2,000 for a heat pump used as the main heat, or $1,500 for one that shares the job with another system. A heat pump used as the main heat also needed a home energy audit. Ask the city for the 2027–28 amounts and rules before you install anything. The city also works with Switch Together, a group discount program for heat pumps, which is taking names for future rounds.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Trico: a loan instead of a rebate</h3>
          <p className="text-gray-700 leading-relaxed mb-8">
            Trico Electric serves communities around Tucson. It offers a <strong>1.99%</strong> loan that you repay on your electric bill, and it can cover an electric heat pump or a switch from gas to electric. You need a credit score of at least 620, or 701 and a lien for a loan above $10,000.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Heat pump water heaters have separate rebates</h3>
          <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed">
            <li><strong>SRP:</strong> $500 for an ENERGY STAR model rated at least 2.8 UEF. Your home must have had SRP service for more than a year, and a licensed plumbing contractor must install it before April 30, 2027. Apply within six months.</li>
            <li><strong>TEP:</strong> $400, as a credit on your bill, for water heaters bought and installed in 2024–2026. It must be an ENERGY STAR model, put in by a licensed installer with a permit, with a Wi-Fi timer set to keep it off from 3 to 7 p.m. TEP hasn&apos;t posted 2027 terms yet, so ask before you buy.</li>
            <li><strong>Garkane:</strong> $350. Apply before you buy, because the co-op has to approve it first. The model must meet the Northern Climate Specification, and your paperwork is due within 180 days of installation.</li>
            <li><strong>ED3:</strong> up to $250 for an ENERGY STAR model rated at least 2.8 UEF, in a home more than 5 years old. Use a licensed contractor, buy and install it in the same calendar year, and apply within 60 days of purchase.</li>
            <li><strong>SSVEC:</strong> $100 for an electric storage water heater rated at least 0.93 UEF. Ask whether your heat pump model counts, and apply within 60 days of installation.</li>
          </ul>
        </div>
      </section>

      {/* 6. HOMES */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 id="homes-program" className="text-2xl font-bold text-gray-900 mb-4">HOMES: planned for November 2026</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            HOMES is a separate federal program that pays for whole-home projects, based on how much energy they&apos;re expected to save. The state asked the U.S. Department of Energy (DOE) to let it launch on November 1, 2026. Efficiency Arizona&apos;s HOMES page still gives an early 2025 date and doesn&apos;t say the program has opened.
          </p>
          <p className="text-gray-700 leading-relaxed">
            DOE says HOMES is for all income levels and pays up to $8,000, with at least 20% energy savings required. States can pay more to households below 80% AMI. If you earn too much for Efficiency Arizona&apos;s current rebates, call (480) 866-7788 before you start a project. Ask whether HOMES is open, whether it covers your income, what it pays, and whether work done before you apply can count.
          </p>
        </div>
      </section>

      {/* 7. FEDERAL EXPIRED */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 id="federal-expired" className="text-2xl font-bold text-gray-900 mb-4">Federal tax credits have ended</h2>
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <p className="text-red-900 leading-relaxed">
              <strong>Section 25C</strong>, which paid up to $2,000 a year for a heat pump, and <strong>Section 25D</strong>, the clean energy credit, both ended December 31, 2025. The installation date is what counts, so a system bought in 2025 and installed in 2026 gets no credit. For more details, see our{" "}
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

      {/* 8. STACKING */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 id="stacking" className="text-2xl font-bold text-gray-900 mb-4">What you can combine in Arizona</h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed mb-8">
            <li><strong>Efficiency Arizona and your utility:</strong> Efficiency Arizona allows this, depending on each program&apos;s rules, as long as the total isn&apos;t more than the project cost. Ask both before you sign.</li>
            <li><strong>Efficiency Arizona and other federal money:</strong> federal rules don&apos;t let you use another federal grant or rebate for the same upgrade. If you&apos;re also applying for free weatherization, ask which program should pay for the heat pump.</li>
          </ul>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">What you&apos;ll actually pay: an SRP example</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            We estimate <strong>$12,000–$18,000</strong> installed for a typical ducted whole-home heat pump. That&apos;s our own estimate, and{" "}
            <Link href="/heat-pumps/cost" className="text-brand-600 hover:underline">our cost guide</Link>{" "}
            explains it. This example uses SRP&apos;s highest rebate, for a 5-ton variable-capacity system. It assumes the project meets both programs&apos; rules and the whole price counts toward the Efficiency Arizona rebate. If taxes or installation fees don&apos;t count, you&apos;d pay more.
          </p>
          <div className="overflow-x-auto mb-4">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Household income</th>
                  <th className="text-left p-3 font-semibold">Efficiency Arizona</th>
                  <th className="text-left p-3 font-semibold">SRP</th>
                  <th className="text-left p-3 font-semibold">You pay</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Below 80% AMI</td>
                  <td className="p-3">$8,000</td>
                  <td className="p-3">$1,125</td>
                  <td className="p-3 font-semibold">$2,875–$8,875</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">80% to 150% AMI</td>
                  <td className="p-3">$6,000–$8,000</td>
                  <td className="p-3">$1,125</td>
                  <td className="p-3 font-semibold">$4,875–$8,875</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Above 150% AMI</td>
                  <td className="p-3">Not eligible</td>
                  <td className="p-3">$1,125</td>
                  <td className="p-3 font-semibold">$10,875–$16,875</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed">
            Your quote may be outside this range, and a smaller or simpler system earns less from SRP. If your utility has no rebate, you&apos;d pay $1,125 more than each figure shown.
          </p>
        </div>
      </section>

      {/* 9. LOW-INCOME HELP */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 id="weatherization" className="text-2xl font-bold text-gray-900 mb-4">Help for lower-income homes</h2>
          <ul className="list-disc pl-5 space-y-2 text-gray-700 leading-relaxed mb-6">
            <li><strong>Weatherization Assistance Program:</strong> free improvements for households at or below 200% of the federal poverty level. In 2026, that&apos;s $31,920 a year for one person or $66,000 for four. In some cases, it can repair or replace heating and cooling equipment. Local agencies run it, and both homeowners and renters can apply. In Phoenix, call 602-534-4444.</li>
            <li><strong>Broken air conditioner (APS customers):</strong> limited-income homeowners may get help to fix or replace it. APS says AllThrive365 covers La Paz, Maricopa, Pinal, Yavapai and Yuma counties, and Wildfire covers all of Arizona.</li>
            <li><strong>Flagstaff Energy Upgrades for Healthy Homes:</strong> home energy upgrades for lower-income and vulnerable households. The city says it&apos;s accepting applications. Households above 100% AMI aren&apos;t eligible.</li>
            <li><strong>SHILA loans:</strong> a nonprofit lender for Arizona homeowners, with rates between 8% and 11% and no minimum credit score. Air conditioning is one of the projects it funds, so ask whether a heat pump counts.</li>
          </ul>
          <div className="bg-green-50 border border-green-200 rounded-lg p-5">
            <p className="font-semibold text-green-800 mb-1">&#10003; Who gets the most from Arizona rebates</p>
            <ul className="text-sm text-green-900 space-y-1">
              <li>Homeowners below 80% AMI, with up to $8,000 from Efficiency Arizona plus any utility rebate</li>
              <li>Homeowners from 80% to 150% AMI, with half the product cost covered up to $8,000</li>
              <li>Lower-income Mohave Electric homeowners, with up to $2,000 for a heat pump rated 18 SEER or higher</li>
              <li>Columbus Electric members, with $1,500 for a system above 1.5 tons</li>
              <li>SRP customers who choose a variable-capacity system, with $225 a ton up to $1,125</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 10. CHOOSING A HEAT PUMP */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 id="choosing" className="text-2xl font-bold text-gray-900 mb-4">Choosing a heat pump that qualifies</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            SEER2 measures cooling efficiency and HSPF2 measures heating efficiency. Higher is better for both. Efficiency Arizona needs an ENERGY STAR certified model. SRP needs 15.2 SEER2, ED3 starts at 16 SEER2, and SSVEC needs 15.2 SEER2 and 7.5 HSPF2 for a split system. Ask your contractor for the AHRI certificate and compare it with your utility&apos;s list.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            In colder places such as Flagstaff, ask for a model rated for cold climates. Flagstaff&apos;s 2026–27 rebate required one.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Considering pairing a heat pump with battery storage?{" "}
            <Link href="/battery" className="text-brand-600 hover:underline">
              See our guide to whether home batteries are worth it in 2026
            </Link>.
          </p>
        </div>
      </section>

      {/* 11. HOW TO APPLY */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 id="how-to-apply" className="text-2xl font-bold text-gray-900 mb-4">How to get an Arizona heat pump rebate</h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <p className="font-semibold text-gray-900">Check your income and your utility</p>
                <p className="text-sm text-gray-700">Use the eligibility tool at <a href="https://efficiencyarizona.com" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">efficiencyarizona.com</a>, then find your electric company in the table above.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <p className="font-semibold text-gray-900">Apply to Efficiency Arizona before any work starts</p>
                <p className="text-sm text-gray-700">The online form takes about 10 to 15 minutes if your income documents are ready. If your income qualifies, the program may schedule a home assessment. The application and assessment are free.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <p className="font-semibold text-gray-900">Use the right contractor, and wait for your rebate to be reserved</p>
                <p className="text-sm text-gray-700">After approval, Efficiency Arizona assigns you a Qualified Contractor unless you&apos;re already working with one. An approved application alone isn&apos;t enough to start work, so ask Efficiency Arizona to confirm your rebate is reserved. TEP and UniSource also need a contractor from their own lists. If you want both rebates, ask whether one contractor can handle both.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                4
              </div>
              <div>
                <p className="font-semibold text-gray-900">Claim your utility rebate on time</p>
                <p className="text-sm text-gray-700">TEP and UniSource contractors take the heat pump rebate off your price. For the others, send in the form yourself or ask your contractor to. SRP gives you six months after installation, but some utilities give you only 60 days. Keep your paid invoice.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 12. WHAT TO WATCH */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 id="what-to-watch" className="text-2xl font-bold text-gray-900 mb-4">What to watch for in Arizona</h2>
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">HOMES opening</p>
              <p className="text-sm text-gray-600 mt-1">Watch efficiencyarizona.com. This matters most if you earn more than 150% AMI.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Programs with an end date coming up</p>
              <p className="text-sm text-gray-600 mt-1">TEP&apos;s water heater rebate covers installations through 2026. ED3 needs you to buy and install in the same calendar year. SRP&apos;s current rebates need the work done before April 30, 2027.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">TEP and UniSource heat pump rebates</p>
              <p className="text-sm text-gray-600 mt-1">Neither one gives an end date. In July 2026, the Arizona Corporation Commission repealed its energy efficiency rules for electric utilities. It says programs it has already approved will continue. Confirm the amount before you sign.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Flagstaff&apos;s next round</p>
              <p className="text-sm text-gray-600 mt-1">New money is due July 1, 2027, for projects finished on or after that date.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 14. FAQ */}
      <section className="py-12">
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

      {/* 15. SEE ALSO */}
      <section className="py-8 bg-gray-50">
        <div className="container-narrow">
          <h2 id="see-also" className="text-xl font-bold text-gray-900 mb-3">See also</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/heat-pumps/states/nv" className="text-brand-600 hover:underline">
                Nevada Heat Pump Rebates
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/nm" className="text-brand-600 hover:underline">
                New Mexico Heat Pump Rebates
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/ca" className="text-brand-600 hover:underline">
                California Heat Pump Rebates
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

      {/* 16. SOURCES */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 id="sources" className="text-xl font-bold text-gray-900 mb-4">Sources</h2>
          <ul className="space-y-2 text-sm">
            {azIncentive.sources.map((source: { label: string; url: string }, index: number) => (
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
              <strong>Disclaimer:</strong> This page covers the main state,
              utility and federal heat pump incentives for Arizona homeowners
              in 2026. It does not calculate savings, guarantee
              eligibility, or represent any incentive program. Utility rebates
              depend on which company delivers your electricity. We verify status
              regularly but programs can change without notice. Always confirm current amounts and
              eligibility with Efficiency Arizona, your utility, and your
              contractor before making decisions.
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
            <Link
              href="/heat-pumps"
              className="text-brand-600 hover:underline text-sm"
            >
              ← Back to Heat Pumps overview
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

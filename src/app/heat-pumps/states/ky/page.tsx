import Link from "next/link";
import type { Metadata } from "next";
import { incentives, formatDate } from "@/data/incentives";
import StatusCard from "@/components/StatusCard";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "Kentucky Heat Pump Rebates 2026: $400 From LG&E and KU | Home Energy Basics",
  description:
    "LG&E and KU pay $400 for a heat pump. If your home already heats with electricity, East Kentucky Power co-ops pay $500–$1,000 and TVA pays $500–$800.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/ky",
  },
  openGraph: {
    title: "Kentucky Heat Pump Rebates 2026: $400 From LG&E and KU",
    description:
      "LG&E and KU pay $400 for a heat pump. If your home already heats with electricity, East Kentucky Power co-ops pay $500–$1,000 and TVA pays $500–$800.",
    url: "https://homeenergybasics.com/heat-pumps/states/ky",
    type: "article",
    publishedTime: "2026-03-24T08:17:07-05:00",
    modifiedTime: `${incentives.KY.lastUpdated}T00:00:00Z`,
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What heat pump rebates are available in Kentucky in 2026?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on your electric company. LG&E and KU pay $400 for an air source or ductless heat pump. In homes that already heat with electricity, East Kentucky Power\u2019s 16 co-ops pay $500\u2013$1,000 for a ducted heat pump, TVA EnergyRight pays $500\u2013$800 ($1,500 for geothermal), and Kentucky Power pays $400 or $500 for an air source heat pump. Duke Energy Kentucky pays $300\u2013$800 for a heat pump replacement, and Henderson\u2019s city utility pays $150\u2013$350. Federal tax credits (Sections 25C and 25D) expired December 31, 2025, and Kentucky\u2019s HEAR and HOMES rebates haven\u2019t opened.",
      },
    },
    {
      "@type": "Question",
      name: "Can I get a rebate for replacing my gas furnace with a heat pump?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on your electric company. East Kentucky Power says its co-ops\u2019 rebates are only for homes that heat with electricity, and Kentucky Power doesn\u2019t allow switching fuels. TVA\u2019s program guidelines from October 2023, which Decatur Utilities in Alabama still posts for its customers, say new all-electric equipment has to replace existing all-electric equipment. The exception is a dual-fuel heat pump that replaces a dual-fuel or all-electric heat pump. If LG&E, KU, Duke or Henderson serves you, ask whether your old heating system matters before you sign. Paducah Power offers cash for a dual-fuel system that uses natural gas, but doesn\u2019t post the amount. HEAR won\u2019t pay to replace a gas furnace when it opens. Federal rules do let a home keep the furnace and add a heat pump, and Kentucky\u2019s December 2024 draft plan allows that too.",
      },
    },
    {
      "@type": "Question",
      name: "When will Kentucky\u2019s HEAR and HOMES rebates open?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "There\u2019s no date. Kentucky can\u2019t open them until the Department of Energy gives its unconditional approval, tells the state it can start, and releases the money. Kentucky also hasn\u2019t set its final rebate amounts. The state\u2019s site, energyrebates.ky.gov, says anyone offering these rebates now is misinformed. Work finished before the program opens won\u2019t qualify. The federal deadline for spending the money is September 30, 2031.",
      },
    },
    {
      "@type": "Question",
      name: "Can I combine a utility rebate with HEAR in Kentucky?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Don\u2019t count on a combined amount yet. Kentucky\u2019s FAQ says households can receive home energy rebates and a utility rebate, but the state hasn\u2019t finished the program\u2019s rules or set its amounts. When HEAR opens, ask the state and your utility how the two work on the same heat pump. HEAR and HOMES can\u2019t both pay for the same upgrade.",
      },
    },
    {
      "@type": "Question",
      name: "Are there rebates for heat pump water heaters in Kentucky?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, from several utilities. TVA takes $900 off with a coupon, Kentucky Power pays $500, Duke Energy Kentucky pays $350, LG&E and KU pay $300, and East Kentucky Power\u2019s co-ops pay $250. Each program has its own rules, and these are separate from the heat pump rebates.",
      },
    },
  ],
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Kentucky Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-24T08:17:07-05:00",
  dateModified: `${incentives.KY.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/ky",
};

export default function KentuckyPage() {
  const kyIncentive = incentives.KY;
  const formattedDate = formatDate(kyIncentive.lastVerified);
  const updatedDate = formatDate(kyIncentive.lastUpdated);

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
            {" "}/ Kentucky
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Kentucky Heat Pump Rebates &amp; Incentives (2026)
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Kentucky&apos;s statewide rebates haven&apos;t opened, so what you get depends on your
            electric company. LG&amp;E and KU pay <strong>$400</strong> for a heat pump. If your
            home already heats with electricity, East Kentucky Power&apos;s 16 co-ops pay{" "}
            <strong>$500–$1,000</strong> for a ducted heat pump, and TVA EnergyRight pays{" "}
            <strong>$500–$800</strong>, or <strong>$1,500</strong> for geothermal. Federal tax
            credits ended December 31, 2025.
          </p>
          <p className="text-sm text-gray-500">
            {kyIncentive.lastUpdated === kyIncentive.lastVerified ? (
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
          <StatusCard incentive={kyIncentive} />
        </div>
      </section>

      {/* 3. SHORT VERSION */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Short version</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ LG&amp;E and KU: $400</p>
              <p className="text-sm text-green-900">
                For an air source or ductless heat pump rated at least 15.2 SEER2 and 7.8 HSPF2.
                Apply online with your invoice, photos of the equipment, and the AHRI certificate
                if you have it.
              </p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ East Kentucky Power co-ops: $500–$1,000</p>
              <p className="text-sm text-green-900">
                For homes that heat with electricity. A ducted ENERGY STAR heat pump gets $500, and
                a cold-climate or geothermal one gets $1,000. Replacing an electric furnace or
                baseboard heat gets $750 or $1,000, or $500 per indoor unit, up to three, for a
                ductless mini split.
              </p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ TVA EnergyRight: $500–$800</p>
              <p className="text-sm text-green-900">
                For homes that already heat with electricity. TVA pays $800 for a heat pump
                rated 17 SEER2 or higher, $500 for one rated 15–16.99, $800 for a ductless mini
                split rated 17 or higher, and $1,500 for geothermal. Replacing a gas furnace
                doesn&apos;t qualify. If you heat with gas, ask your power company before you
                sign. A dual-fuel system counts only if it replaces a dual-fuel or all-electric
                heat pump. A Quality Contractor Network member must do the work.
              </p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Kentucky Power: $400 or $500</p>
              <p className="text-sm text-green-900">
                For an air source heat pump in a home that already has electric heat. Ductless
                systems get $200 or $400. Homes that heat with gas don&apos;t qualify. The pilot
                program ends February 27, 2028, or sooner if the money runs out.
              </p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Duke Energy Kentucky: $300–$800</p>
              <p className="text-sm text-green-900">
                For a heat pump replacement. The amount depends on how efficient the new system is
                and whether the old one still works. Replacing an electric furnace or baseboard heat
                pays $800. One of Duke&apos;s participating contractors must do the work.
              </p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Henderson: $150–$350. Paducah: call</p>
              <p className="text-sm text-green-900">
                Henderson Municipal Power &amp; Light pays only when you replace existing equipment,
                and the form is due within 30 days of installation. Paducah Power offers cash but
                doesn&apos;t post the amounts. Call 270-575-4032.
              </p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Heat pump water heaters are separate</p>
              <p className="text-sm text-green-900">
                TVA takes $900 off with a coupon, Kentucky Power pays $500, Duke pays $350,
                LG&amp;E and KU pay $300, and East Kentucky Power&apos;s co-ops pay $250.
              </p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <p className="font-semibold text-red-800 mb-1">✗ Federal tax credits expired</p>
              <p className="text-sm text-red-900">
                The Section 25C credit (up to $2,000 a year for heat pumps) and the Section 25D
                credit (30% for geothermal) ended December 31, 2025.
              </p>
            </div>
            <div className="md:col-span-2 bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">⚠ HEAR rebates haven&apos;t opened</p>
              <p className="text-sm text-amber-900">
                Under the federal limits, HEAR could pay up to $8,000 toward a heat pump for
                households earning up to 150% of area median income, but Kentucky hasn&apos;t set
                a date or its own amounts. It won&apos;t pay to replace gas, propane or oil heat. A
                home that heats that way may keep its system and add a heat pump.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. FEDERAL EXPIRED */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Federal tax credits have ended</h2>
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <p className="text-red-900 leading-relaxed">
              The <strong>Section 25C</strong> Energy Efficient Home Improvement Credit and{" "}
              <strong>Section 25D</strong> Residential Clean Energy Credit both ended{" "}
              <strong>December 31, 2025</strong>, under the One Big Beautiful Bill Act. A system
              you paid for in 2025 but had installed in 2026 doesn&apos;t qualify, because the
              IRS goes by when the installation was finished.{" "}
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
                Full details on the federal credit expiration →
              </Link>
            </p>
          </div>
          <p className="text-gray-700 leading-relaxed">
            The HEAR and HOMES rebates below are separate from those tax credits. Their federal
            money is available through September 30, 2031, but Kentucky hasn&apos;t opened either
            one.
          </p>
        </div>
      </section>

      {/* 5. HEAR (PRIMARY STATE PROGRAM) */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">HEAR rebates: not open in Kentucky yet</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            HEAR stands for Home Electrification and Appliance Rebates. The Department of Energy now
            calls it High-Efficiency Electric Home Rebates (HEEHR). It&apos;s a federal program that
            states run. Kentucky has <strong>$134 million</strong> for HEAR and HOMES together, and
            its Office of Energy Policy will run both.
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-amber-800 mb-1">⚠ Kentucky needs full federal approval first</p>
            <p className="text-sm text-amber-900">
              The Department of Energy has to give its unconditional approval, tell Kentucky it can
              start, and release the money. There&apos;s no opening date. The state&apos;s site,
              energyrebates.ky.gov, says anyone offering these rebates now is misinformed.
            </p>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            The amounts below are the <strong>federal limits</strong>. Kentucky hasn&apos;t set its
            final amounts, and it has asked to raise the limits based on its own income data.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Household income</th>
                  <th className="text-left p-3 font-semibold">Federal limit for a heat pump</th>
                  <th className="text-left p-3 font-semibold">Share of cost covered</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Below 80% of area median income (AMI)</td>
                  <td className="p-3 font-semibold">Up to $8,000</td>
                  <td className="p-3">Up to 100%</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">80–150% AMI</td>
                  <td className="p-3 font-semibold">Up to $8,000</td>
                  <td className="p-3">Up to 50%</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3 text-gray-500">Above 150% AMI</td>
                  <td className="p-3 text-gray-500">—</td>
                  <td className="p-3 text-gray-500">Not eligible</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-6">
            HEAR also has separate federal limits of <strong>$1,750</strong> for a heat pump water
            heater, <strong>$4,000</strong> for an electrical panel, <strong>$2,500</strong> for
            wiring, and <strong>$1,600</strong> for insulation, air sealing and ventilation. The
            most one household can get is <strong>$14,000</strong>.
          </p>
          <h3 className="text-lg font-semibold text-gray-900 mb-3">If you heat with gas, propane or oil</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            The federal rules changed on May 29, 2026, and Kentucky has to follow the new ones
            before it opens. HEAR can pay to replace electric equipment with more efficient
            electric equipment, but it won&apos;t pay to replace a gas, propane or oil system. The
            federal rules do let you keep that system and add a heat pump. Insulation and air
            sealing come first, unless your home already meets the level the state sets.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            Kentucky&apos;s own rule comes from a December 2024 draft plan, which the Department of
            Energy was still reviewing at the time. Under that draft, HEAR won&apos;t pay to replace
            gas equipment with electric equipment. It does allow a heat pump in a dual-fuel setup,
            where another heating system stays in place, and it allows insulation and air sealing
            whatever you heat with. The final rules could be different.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            The state&apos;s FAQ says an approved contractor has to do the work. Renters can apply
            with the owner&apos;s permission, people in manufactured and mobile homes can qualify,
            and HEAR is planned to cover new construction too.
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
            <p className="font-semibold text-amber-800 mb-1">⚠ Don&apos;t wait for HEAR if your system is failing</p>
            <p className="text-sm text-amber-900">
              There&apos;s no opening date, and your utility&apos;s rebate may be available now.
              Kentucky says work finished before the program opens won&apos;t qualify.
            </p>
          </div>
        </div>
      </section>

      {/* 6. HOMES (SECONDARY STATE PROGRAM) */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">HOMES rebates: not open yet either</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            HOMES pays for whole-home projects based on how much energy they save. Kentucky calls it
            Home Efficiency Rebates (HER) and plans to use estimated savings. Any income can
            qualify, but lower-income households get more. These are the federal limits, not
            Kentucky&apos;s final amounts:
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Energy savings</th>
                  <th className="text-left p-3 font-semibold">Income below 80% AMI</th>
                  <th className="text-left p-3 font-semibold">Everyone else</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">35% or more</td>
                  <td className="p-3">Up to $8,000 or 80% of the cost, whichever is less</td>
                  <td className="p-3">Up to $4,000 or 50% of the cost, whichever is less</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">20% to under 35%</td>
                  <td className="p-3">Up to $4,000 or 80% of the cost, whichever is less</td>
                  <td className="p-3">Up to $2,000 or 50% of the cost, whichever is less</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed">
            The state&apos;s FAQ says a dual-fuel heat pump can qualify for HOMES if the whole
            project reaches the minimum savings.
          </p>
        </div>
      </section>

      {/* 7. UTILITY PROGRAMS */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Utility rebate programs</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Your rebate comes from the company that sends your electric bill. If yours isn&apos;t
            listed here, call and ask what it offers before you buy. SEER2 and HSPF2 are cooling and
            heating efficiency ratings, and a higher number is better.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            LG&amp;E, KU, Kentucky Power and East Kentucky Power haven&apos;t posted separate 2027
            amounts. Whichever utility you have, confirm the amount before you sign.
          </p>

          {/* LG&E / KU */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">LG&amp;E and KU</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Louisville Gas &amp; Electric and Kentucky Utilities pay the same rebates. They cover
            equipment bought and installed on or after January 1, 2025. You need LG&amp;E or KU
            electric service for the electric equipment, and gas service for the furnace rebate.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Equipment</th>
                  <th className="text-left p-3 font-semibold">Minimum rating</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Air source heat pump (split system)</td>
                  <td className="p-3">15.2 SEER2 and 7.8 HSPF2</td>
                  <td className="p-3 font-semibold">$400</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Ductless heat pump (mini split)</td>
                  <td className="p-3">15.2 SEER2, 11.7 EER2 and 7.8 HSPF2</td>
                  <td className="p-3 font-semibold">$400</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Central air conditioner (split system)</td>
                  <td className="p-3">15.2 SEER2</td>
                  <td className="p-3 font-semibold">$300</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Natural gas furnace, through December 31, 2028</td>
                  <td className="p-3">95% AFUE</td>
                  <td className="p-3 font-semibold">$250</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            Apply online after the work is done, through My Account or as a guest. Have photos of
            your paid invoice, the installed equipment and its model number, plus the AHRI
            certificate if available. Before you buy, email EECustomerSupport@lge-ku.com to ask
            about the deadline to apply and whether your current heating system matters.
          </p>
          <p className="text-gray-700 leading-relaxed mb-8">
            LG&amp;E and KU also run WeCare, which gives income-qualified homeowners and renters
            free upgrades. That can include insulation and duct sealing in some homes. You can
            qualify if your income is at or below 200% of the federal poverty level, or if you
            already get help such as LIHEAP, Medicaid or SNAP. Call 502-589-1444 (LG&amp;E) or
            800-981-0600 (KU).
          </p>

          {/* EKPC Cooperatives */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">East Kentucky Power co-ops</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            All 16 of East Kentucky Power&apos;s member co-ops take part: Big Sandy RECC,
            Blue Grass Energy, Clark Energy, Cumberland Valley Electric, Farmers RECC,
            Fleming-Mason Energy, Grayson RECC, Inter-County Energy, Jackson Energy, Licking Valley
            RECC, Nolin RECC, Owen Electric, Salt River Electric, Shelby Energy, South Kentucky RECC
            and Taylor County RECC. East Kentucky Power says the rebates are only for homes that
            heat with electricity, so call first if you heat with gas or propane. Check that your
            co-op offers the rebate you want before you sign.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Equipment</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                  <th className="text-left p-3 font-semibold">Main rules</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">ENERGY STAR heat pump, such as an upgrade from an older heat pump</td>
                  <td className="p-3 font-semibold">$500</td>
                  <td className="p-3">Ducted, and the home&apos;s main heat. 15.2 SEER2 and 7.8 HSPF2 for a split system, or 7.2 HSPF2 for a package system</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Cold-climate or geothermal heat pump</td>
                  <td className="p-3 font-semibold">$1,000</td>
                  <td className="p-3">Ducted, and the home&apos;s main heat. ENERGY STAR certified</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">ENERGY STAR heat pump replacing electric resistance heat</td>
                  <td className="p-3 font-semibold">$1,000</td>
                  <td className="p-3">Same ratings as the first row. The old heat must be at least two years old</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Standard heat pump replacing electric resistance heat</td>
                  <td className="p-3 font-semibold">$750</td>
                  <td className="p-3">14.3 SEER2 and 7.5 HSPF2 for a split system, or 13.4 and 6.7 for a package system. The old heat must be at least two years old</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ductless mini split replacing electric resistance heat</td>
                  <td className="p-3 font-semibold">$500 per indoor unit, up to three</td>
                  <td className="p-3">14.3 SEER2 and 7.5 HSPF2. The old heat must be at least two years old</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            Electric resistance heat means an electric furnace, baseboard heat, ceiling cable heat or
            electric thermal storage. It has to be your main heat. For those rebates your home must
            be at least two years old, but new manufactured homes qualify too. East Kentucky
            Power&apos;s filed rates say the rebates in the first two rows can also go to new homes.
            You can&apos;t get two of these rebates for the same heat pump. The rebates are ongoing,
            with no set end date. Send in the application with your receipt and the AHRI
            certificate, which your installer can give you, and ask your co-op about its deadline.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            The co-ops&apos; Button-Up program pays up to <strong>$1,875</strong> for insulation, air
            sealing and similar work. Your home must be at least two years old and heat with
            electricity. The co-op has to review it before and after the work, so call before you
            start. East Kentucky Power&apos;s filed rates also list <strong>$500</strong> for sealing
            leaky ducts in unheated spaces, so ask whether your co-op offers that.
          </p>
          <p className="text-gray-700 leading-relaxed mb-8">
            CARES is for members who qualify for weatherization through their local community action
            agency. It provides up to <strong>$3,000</strong> per household in homes that heat with
            electricity, and that can go toward a heat pump. Some homes that heat another way can get
            up to <strong>$1,250</strong> for insulation, air sealing and duct work. The money goes
            to the agency doing the work, not to you.
          </p>

          {/* TVA EnergyRight */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">TVA EnergyRight</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            TVA&apos;s rebates come through your local power company. In Kentucky that includes these
            city utilities: Benton, Bowling Green, Franklin, Fulton, Glasgow, Hickman, Hopkinsville,
            Mayfield, Murray and Russellville. It also includes five co-ops: Gibson Electric,
            Pennyrile Electric, Tri-County Electric, Warren RECC and West Kentucky RECC. TVA&apos;s
            rebate page has the full list of its power companies. If one of them sends your electric
            bill, these are your rebates.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            They&apos;re for existing homes, not new construction. In a building with three or more
            units, ask first, because some of these rebates aren&apos;t offered there.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Equipment</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                  <th className="text-left p-3 font-semibold">Main rules</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Heat pump, 17+ SEER2</td>
                  <td className="p-3 font-semibold">$800</td>
                  <td className="p-3">Replaces electric equipment</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump, 15–16.99 SEER2</td>
                  <td className="p-3 font-semibold">$500</td>
                  <td className="p-3">Replaces electric equipment</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ductless mini split, 17+ SEER2</td>
                  <td className="p-3 font-semibold">$800</td>
                  <td className="p-3">Replaces electric equipment</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Geothermal heat pump</td>
                  <td className="p-3 font-semibold">$1,500</td>
                  <td className="p-3">Keeps the same heating fuel, or serves a newly finished area</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Duct sealing and insulation</td>
                  <td className="p-3 font-semibold">$300</td>
                  <td className="p-3">Duct system must be brought to TVA standards</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Attic insulation</td>
                  <td className="p-3 font-semibold">$300</td>
                  <td className="p-3">Must meet TVA standards</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Wall insulation</td>
                  <td className="p-3 font-semibold">$300</td>
                  <td className="p-3">Must meet TVA standards</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Air sealing</td>
                  <td className="p-3 font-semibold">$300</td>
                  <td className="p-3">Must meet TVA standards</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-amber-800 mb-1">⚠ Heat with gas? Ask before you sign</p>
            <p className="text-sm text-amber-900">
              TVA&apos;s program guidelines from October 2023, which Decatur Utilities in Alabama
              still posts for its customers, say &quot;the new all-electric equipment must replace
              existing all-electric equipment.&quot; So replacing a gas furnace with a heat pump
              doesn&apos;t qualify. The exception is a dual-fuel heat pump that replaces a
              dual-fuel or all-electric heat pump. Hopkinsville Electric also says a heat pump has
              to replace the home&apos;s main electric heat, unless it serves a newly finished area.
              TVA&apos;s own rebate pages don&apos;t mention this rule, so check with your power
              company first. The rule covers heating and cooling equipment and water heaters. Ask
              whether it affects the duct, insulation and air sealing rebates too.
            </p>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-blue-800 mb-1">TVA lets you combine upgrades</p>
            <p className="text-sm text-blue-900">
              A home that already heats with electricity can get up to <strong>$1,400</strong> for
              a 17+ SEER2 heat pump, duct sealing and attic insulation. If your income is limited,
              look at TVA&apos;s Home Uplift first. It gives eligible customers an average of{" "}
              <strong>$10,000</strong> in free home energy upgrades, but only some power companies
              offer it. It&apos;s for single-family homes and some manufactured homes. Call
              1-888-986-7262 to ask whether you qualify.
            </p>
          </div>

          <p className="text-gray-700 leading-relaxed mb-6">
            A TVA Quality Contractor Network member must do the work. The contractor sends in the
            rebate, and TVA emails you a code to claim it. Some power companies also offer $0 down
            financing from $2,500 to $20,000, and you may qualify with a credit score of 625 or
            higher. The equipment secures the loan. Warren RECC and Tri-County Electric both list
            heat pump loans at 8% interest for 10 years.
          </p>
          <p className="text-gray-700 leading-relaxed mb-8">
            For TVA&apos;s rebates across the whole region, financing and Home Uplift, see our{" "}
            <Link href="/heat-pumps/utilities/tva-energyright" className="text-brand-600 hover:underline">TVA EnergyRight guide</Link>.
          </p>

          {/* Kentucky Power */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Kentucky Power</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            The EnergyAdvantage at Home program is for homes that already have electric heat. Homes
            that heat with gas don&apos;t qualify, because the program doesn&apos;t allow switching
            fuels.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Equipment</th>
                  <th className="text-left p-3 font-semibold">Minimum rating</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Air source heat pump, tier 2</td>
                  <td className="p-3">16.2 SEER2 and 7.8 HSPF2</td>
                  <td className="p-3 font-semibold">$500</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Air source heat pump, tier 1</td>
                  <td className="p-3">15.2 SEER2 and 7.8 HSPF2</td>
                  <td className="p-3 font-semibold">$400</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ductless heat pump, multi-zone</td>
                  <td className="p-3">16.2 SEER2 and 7.8 HSPF2</td>
                  <td className="p-3 font-semibold">$400</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ductless heat pump, single zone</td>
                  <td className="p-3">16.2 SEER2 and 7.8 HSPF2</td>
                  <td className="p-3 font-semibold">$200</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Smart thermostat</td>
                  <td className="p-3">ENERGY STAR listed</td>
                  <td className="p-3 font-semibold">$50</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            Heat pumps have to be new and ENERGY STAR certified. The program&apos;s FAQ says you can
            use your own contractor if you send in proof of their license with the invoice. The filed
            rates call for a participating dealer, so ask before you hire. The program is a
            three-year pilot that ends <strong>February 27, 2028</strong>, or sooner if the money
            runs out, according to{" "}
            <a href="https://psc.ky.gov/tariffs/Electric/Kentucky%20Power%20Company/Tariff.pdf" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">Kentucky Power&apos;s filed rates</a>.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            The rebate guide doesn&apos;t show a date or a deadline to apply, so call 844-657-1230
            before you buy to confirm the amount and the deadline. Kentucky Power also offers a free
            home energy assessment, but you don&apos;t need one to get a rebate.
          </p>
          <p className="text-gray-700 leading-relaxed mb-8">
            It pays 20 cents a square foot for attic or floor insulation too. Attic insulation has to
            add at least R-20 and bring the attic up to R-38. The guide also lists duct sealing and
            air sealing at no cost to you, so ask how to sign up. If your income is limited, ask your
            community action agency about Targeted Energy Efficiency, a Kentucky Power program that
            pays for upgrades in homes with electric heat that use an average of 700 kWh a month.
            Heat pumps are on its list of possible upgrades.
          </p>

          {/* Duke Energy Kentucky */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Duke Energy Kentucky</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Duke&apos;s rebate program is called <strong>Smart $aver</strong>. Duke runs programs
            under that name in other states too, but Kentucky&apos;s amounts are different. Duke pays
            more if you replace a system that still heats and cools than if you wait until it fails.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Equipment</th>
                  <th className="text-left p-3 font-semibold">Minimum rating</th>
                  <th className="text-left p-3 font-semibold">Old system failed</th>
                  <th className="text-left p-3 font-semibold">Old system still works</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Air source heat pump</td>
                  <td className="p-3">15.2 SEER2 and 7.5 HSPF2</td>
                  <td className="p-3 font-semibold">$300</td>
                  <td className="p-3 font-semibold">$600</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Air source heat pump</td>
                  <td className="p-3">16 SEER2 and 7.5 HSPF2</td>
                  <td className="p-3 font-semibold">$400</td>
                  <td className="p-3 font-semibold">$700</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Air source heat pump</td>
                  <td className="p-3">17 SEER2 and 7.5 HSPF2</td>
                  <td className="p-3 font-semibold">$500</td>
                  <td className="p-3 font-semibold">$800</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Mini split that serves at least 1,000 square feet</td>
                  <td className="p-3">18 SEER2 and 9.0 HSPF2</td>
                  <td className="p-3 font-semibold">$500</td>
                  <td className="p-3 font-semibold">$800</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Heat pump or mini split replacing an electric furnace, baseboard or radiant heat</td>
                  <td className="p-3">15.2 SEER2 and 7.5 HSPF2</td>
                  <td className="p-3 font-semibold">$800</td>
                  <td className="p-3 font-semibold">$800</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Geothermal heat pump</td>
                  <td className="p-3">19 EER2 at full load</td>
                  <td className="p-3 font-semibold">$500</td>
                  <td className="p-3 font-semibold">$800</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Central air conditioner</td>
                  <td className="p-3">15.2 SEER2</td>
                  <td className="p-3 font-semibold">—</td>
                  <td className="p-3 font-semibold">$300</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Smart thermostat, bought and installed with the new system</td>
                  <td className="p-3">—</td>
                  <td className="p-3 font-semibold">$65</td>
                  <td className="p-3 font-semibold">$65</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            One of Duke&apos;s participating contractors has to do the work and send in the
            application. Duke has to approve it <strong>within 60 days</strong> of the work, so ask
            your contractor to send it right away. Duke also requires its own duct sealing with a new
            air source heat pump, geothermal heat pump or central air conditioner. The new equipment
            needs AHRI certification and an ECM motor. The rebate comes as a card in the mail or a
            digital Mastercard. Mobile homes qualify only if they&apos;re on a permanent foundation.
          </p>
          <p className="text-gray-700 leading-relaxed mb-8">
            Confirm the amount on{" "}
            <a href="https://www.duke-energy.com/home/products/smart-saver/hvac-install" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">Duke&apos;s HVAC rebate page</a>{" "}
            before you sign, with your location set to Kentucky. For Duke&apos;s programs across all
            six states it serves, see our{" "}
            <Link href="/heat-pumps/utilities/duke-energy" className="text-brand-600 hover:underline">Duke Energy heat pump rebates</Link>{" "}
            breakdown.
          </p>

          {/* Henderson */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Henderson Municipal Power &amp; Light (HMP&amp;L)</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Henderson&apos;s city utility pays only when you replace existing equipment. New homes
            don&apos;t qualify.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Equipment</th>
                  <th className="text-left p-3 font-semibold">Rating</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Air source heat pump</td>
                  <td className="p-3">15, 16 or 17 SEER2</td>
                  <td className="p-3 font-semibold">$150, $250 or $350</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Ductless heat pump (8.6 HSPF)</td>
                  <td className="p-3">18, 19, 20 or above 20 SEER2</td>
                  <td className="p-3 font-semibold">$200, $250, $300 or $350</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Smart thermostat, bought with the new system</td>
                  <td className="p-3">—</td>
                  <td className="p-3 font-semibold">$50</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            Send in the home energy audit form first, and wait to hear that you&apos;re eligible
            before you install anything. Then get the application in{" "}
            <strong>within 30 days of installation</strong>. HMP&amp;L&apos;s web page says 90 days,
            but its form says 30, so go by the shorter one. Include an itemized invoice from a
            licensed contractor, the AHRI certificate and photos of the old system. If HMP&amp;L
            doesn&apos;t have your final receipt within six months of approving the project, it may
            give the money to someone else.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Each customer can do one project a year, counted from June 1 to May 31, and the money is
            limited. The form asks whether the old system was electric resistance heat or an air
            source heat pump, so if you heat with gas, ask whether you qualify. The rebate sheet
            isn&apos;t dated, so confirm the amount at conservation@hmpl.net before you buy.
          </p>
          <p className="text-gray-700 leading-relaxed mb-8">
            HMP&amp;L also helps pay for attic insulation materials, but not labor, in existing homes
            with very high energy use. The insulation has to be R-38 or higher, and you need to send
            in an energy audit form before the work starts.
          </p>

          {/* Paducah */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Paducah Power System</h3>
          <p className="text-gray-700 leading-relaxed mb-8">
            Paducah Power offers cash for air source heat pumps, dual-fuel systems that use natural
            gas, and geothermal heat pumps in existing homes. It doesn&apos;t post the amounts, so
            call <strong>270-575-4032</strong> before you buy. Paducah Power isn&apos;t on
            TVA&apos;s list of power companies, so don&apos;t go by the TVA amounts above.
          </p>

          {/* Other co-ops and city utilities */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Other co-ops and city utilities</h3>
          <p className="text-gray-700 leading-relaxed mb-8">
            Jackson Purchase Energy&apos;s heat pump rebate ended June 30, 2019, according to its
            filed rates. If your bill comes from Kenergy or Meade County RECC, call and ask whether
            it has a heat pump rebate now. Do the same if your city utility isn&apos;t listed on this
            page. That includes Owensboro, Frankfort, Princeton and other cities that run their own
            electric system.
          </p>

          {/* Heat pump water heaters */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Heat pump water heater rebates</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            These are separate from the heat pump amounts above.
          </p>
          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Utility</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                  <th className="text-left p-3 font-semibold">Main rules</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">TVA EnergyRight</td>
                  <td className="p-3 font-semibold">$900</td>
                  <td className="p-3">Get the coupon before you buy. ENERGY STAR model on TVA&apos;s list, participating retailer, limit two per address, installed within 60 days of purchase. Coupons are first come, first served</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Kentucky Power</td>
                  <td className="p-3 font-semibold">$500</td>
                  <td className="p-3">ENERGY STAR model, in a home with electric heat. Same pilot program and end date as its heat pump rebates</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Duke Energy Kentucky</td>
                  <td className="p-3 font-semibold">$350</td>
                  <td className="p-3">ENERGY STAR model with a Uniform Energy Factor (UEF) of at least 3.3, installed and working before you apply. A participating contractor applies within 60 days of installation. If you buy from a participating store, you can apply online yourself</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">LG&amp;E and KU</td>
                  <td className="p-3 font-semibold">$300</td>
                  <td className="p-3">UEF of at least 2.2, with LG&amp;E or KU electric service</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">East Kentucky Power co-ops</td>
                  <td className="p-3 font-semibold">$250</td>
                  <td className="p-3">ENERGY STAR model, in a home that heats with electricity. Include the AHRI certificate. New manufactured homes don&apos;t qualify. The rebate ends once federal standards require heat pump water heaters</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-8">
            TVA&apos;s 2023 guidelines say a new electric water heater has to replace an electric
            one. If yours runs on gas, ask your power company whether the coupon covers it. Paducah
            Power has a separate rebate for standard electric water heaters. Call to ask whether a
            heat pump model counts.
          </p>

          {/* Smart thermostat programs */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Smart thermostat programs</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            These utilities pay you to enroll a smart thermostat. In return, they can adjust it when
            electricity demand is high. Confirm the amount before you sign up.
          </p>
          <ul className="list-disc pl-6 space-y-2 text-gray-700">
            <li>
              <strong>East Kentucky Power co-ops:</strong> $100 per thermostat and a $10 sign-up
              bonus, then up to $20 a year.
            </li>
            <li>
              <strong>TVA EnergyRight:</strong> $65 for a thermostat you already own, or up to $100
              for one bought on TVA&apos;s Marketplace. After that it&apos;s $65 a year, or $20 if
              you only take part in summer. Ask whether your power company takes part.
            </li>
            <li>
              <strong>LG&amp;E and KU:</strong> up to $50, plus up to $10 each time they adjust it,
              according to their filed rates.
            </li>
          </ul>
        </div>
      </section>

      {/* 8. LOCAL PROGRAMS: covered under city utilities above */}

      {/* 9. STACKING */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What you can combine in Kentucky</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Your rebates come from the one electric company that serves your home, so you
            can&apos;t mix offers from different companies. These examples leave out water heaters.
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">LG&amp;E or KU customer</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Air source heat pump, 15.2 SEER2 and 7.8 HSPF2: $400</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Total: $400</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">East Kentucky Power co-op member replacing an electric furnace</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>ENERGY STAR ducted heat pump: $1,000</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Total: $1,000</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">East Kentucky Power co-op member replacing baseboard heat</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Ductless mini split with three indoor units, at $500 each: $1,500</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Total: $1,500</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">TVA customer, home already heats with electricity</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Heat pump, 17+ SEER2: $800</li>
                <li>Duct sealing: $300</li>
                <li>Attic insulation: $300</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Total: up to $1,400</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">Kentucky Power customer, home already heats with electricity</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Air source heat pump, 16.2 SEER2 and 7.8 HSPF2: $500</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Total: $500</p>
            </div>
          </div>

          <p className="text-gray-700 leading-relaxed mb-6">
            When HEAR opens, it could pay up to <strong>$8,000</strong> toward a heat pump for
            households earning up to 150% of area median income. That&apos;s the federal limit.
            Kentucky&apos;s FAQ says households can receive home energy rebates and a utility rebate,
            but the state hasn&apos;t finished its rules, so don&apos;t plan on a combined amount
            yet. Federal law doesn&apos;t let HEAR and HOMES both pay for the same upgrade.
          </p>

          <div className="bg-gray-100 rounded-lg p-5">
            <p className="font-semibold text-gray-900 mb-1">What you&apos;ll actually pay</p>
            <p className="text-sm text-gray-700">
              We estimate <strong>$12,000–$18,000</strong> installed for a typical ducted
              whole-home heat pump. That&apos;s our own estimate, and{" "}
              <Link href="/heat-pumps/cost" className="text-brand-600 hover:underline">our cost guide</Link>{" "}
              explains it. After LG&amp;E or KU&apos;s $400, that&apos;s about{" "}
              <strong>$11,600–$17,600</strong>. After Kentucky Power&apos;s $500, it&apos;s about{" "}
              <strong>$11,500–$17,500</strong>. After TVA&apos;s $800, it&apos;s about{" "}
              <strong>$11,200–$17,200</strong>. After an East Kentucky Power co-op&apos;s $1,000,
              it&apos;s about <strong>$11,000–$17,000</strong>. These rebates are only for models
              that meet the ratings above, which may cost more. TVA&apos;s duct and insulation
              rebates aren&apos;t subtracted here, because that work costs extra.
            </p>
          </div>
        </div>
      </section>

      {/* 10. WEATHERIZATION */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Weatherization Assistance Program</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Kentucky&apos;s Weatherization Assistance Program improves lower-income homes for free.
            The Kentucky Housing Corporation runs it through community action agencies and other
            nonprofits. Your household income has to be within{" "}
            <strong>200% of the federal poverty guidelines</strong>, which is $31,920 for one person
            or <strong>$66,000</strong> for a family of four in 2026.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            The work can include insulation, air sealing, duct repairs and, if needed, new heating
            equipment. Ask your agency whether that could be a heat pump. To find your agency, call
            211 or text your ZIP code to 898211.
          </p>
          <div className="bg-green-50 border border-green-200 rounded-lg p-5">
            <p className="font-semibold text-green-800 mb-1">✓ Who gets the most from Kentucky&apos;s rebates</p>
            <ul className="text-sm text-green-900 space-y-1">
              <li>East Kentucky Power co-op members replacing an electric furnace or baseboard heat</li>
              <li>TVA customers whose homes already heat with electricity</li>
              <li>Lower-income households that qualify for weatherization (any utility), WeCare (LG&amp;E and KU), Home Uplift (TVA customers), CARES (East Kentucky Power co-ops) or Targeted Energy Efficiency (Kentucky Power)</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 11. CLIMATE */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Kentucky&apos;s climate and heat pumps</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            All of Kentucky is in climate zone 4A. TVA, which serves part of the state, says heat
            pumps are very efficient in mild and moderate climates. East Kentucky Power says
            cold-climate models do a great job even on the most extreme winter days. A heat pump
            also cools your home, so one system covers both seasons.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            In a 2020 federal survey, <strong>49%</strong> of Kentucky homes heated mainly with
            electricity, <strong>43%</strong> with natural gas and <strong>4%</strong> with propane.
            Your current heating fuel matters, because many of the rebates on this page and
            HEAR&apos;s rules depend on what you&apos;re replacing.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Considering a battery to pair with your heat pump? See our guide:{" "}
            <Link href="/battery" className="text-brand-600 hover:underline">
              Are Home Batteries Worth It in 2026?
            </Link>
          </p>
        </div>
      </section>

      {/* 12. HOW TO APPLY */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How to apply</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            The steps depend on which electric company serves your home.
          </p>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <p className="font-semibold text-gray-900">Check your electric bill</p>
                <p className="text-sm text-gray-700">
                  The company that sends it decides which rebates you can get. Find it in the
                  utility section above. If it isn&apos;t on this page, call and ask.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <p className="font-semibold text-gray-900">Call before you sign</p>
                <p className="text-sm text-gray-700">
                  Confirm the current amount and the deadline, and ask whether your current heating
                  system, your type of home and the new system all qualify. For TVA, choose a Quality
                  Contractor Network member. For Duke, choose one of its participating contractors.
                  In Henderson, send in the energy audit form before the work starts. TVA suggests
                  asking for a Manual J load calculation, so the system is the right size.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <p className="font-semibold text-gray-900">Install it and send in the paperwork on time</p>
                <p className="text-sm text-gray-700">
                  Keep your invoice, the AHRI certificate, the model numbers and photos of the old
                  and new systems. LG&amp;E and KU: apply online. East Kentucky Power co-ops: send
                  your co-op the application, receipt and AHRI certificate. TVA: your contractor
                  sends in the rebate, then you watch for an email with your code. Kentucky Power:
                  you or your contractor can apply. Duke: your contractor applies, and Duke has to
                  approve it within 60 days of the work. Henderson: within 30 days of installation.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                4
              </div>
              <div>
                <p className="font-semibold text-gray-900">Check on HEAR from time to time</p>
                <p className="text-sm text-gray-700">
                  If your household earns up to 150% of area median income, look at{" "}
                  <a href="https://energyrebates.ky.gov/" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">energyrebates.ky.gov</a>{" "}
                  to see whether the program has opened.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. WHAT TO WATCH */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What to watch</h2>
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">HEAR and HOMES opening</p>
              <p className="text-sm text-gray-600 mt-1">
                There&apos;s no date yet, because Kentucky is waiting for full federal approval. The
                federal deadline for spending the money is September 30, 2031.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Kentucky&apos;s own HEAR rules</p>
              <p className="text-sm text-gray-600 mt-1">
                Watch for the final amounts, whether the state keeps its 2024 draft rule for homes
                that heat with gas, and how HEAR works with your utility&apos;s rebate.
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Utility amounts for 2027</p>
              <p className="text-sm text-gray-600 mt-1">
                Rebate amounts can change. If your project runs into the new year, confirm the
                amount with your utility before you sign.
              </p>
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
                Virginia Heat Pump Rebates &amp; Incentives
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/tn" className="text-brand-600 hover:underline">
                Tennessee Heat Pump Rebates &amp; Incentives
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/in" className="text-brand-600 hover:underline">
                Indiana Heat Pump Rebates &amp; Incentives
              </Link>
            </li>
            <li>
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
                Federal Heat Pump Tax Credits Have Expired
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
            {kyIncentive.sources.map((source: { label: string; url: string }, index: number) => (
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
              <strong>Disclaimer:</strong> This page covers the main statewide,
              utility, and IRA heat pump incentives available to Kentucky
              homeowners in 2026. It does not calculate savings, guarantee
              eligibility, or represent any incentive program. Kentucky has
              multiple utility territories with different programs — rebate
              amounts depend on which utility serves your home. We verify status
              regularly but programs can change without notice. Always confirm
              current amounts and eligibility with your utility, the Kentucky
              Energy and Environment Cabinet, and your contractor before making
              decisions.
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

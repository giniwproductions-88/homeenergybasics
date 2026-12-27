import Link from "next/link";
import type { Metadata } from "next";
import { incentives, formatDate } from "@/data/incentives";
import StatusCard from "@/components/StatusCard";
import JsonLd from "@/components/JsonLd";
import SourceList from "@/components/SourceList";

export const metadata: Metadata = {
  title:
    "Missouri Heat Pump Rebates 2026: What Each Utility Pays | Home Energy Basics",
  description:
    "Columbia, Springfield, Independence, and many Missouri electric co-ops pay heat pump rebates. Ameren and Evergy are closed. See the amounts and rules.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/mo",
  },
  openGraph: {
    title: "Missouri Heat Pump Rebates 2026",
    description:
      "What Missouri\u2019s city utilities and electric co-ops pay for a heat pump, and who qualifies. The Ameren and Evergy programs are closed.",
    url: "https://homeenergybasics.com/heat-pumps/states/mo",
    type: "article",
    publishedTime: "2026-03-23T20:42:57-05:00",
    modifiedTime: `${incentives.MO.lastUpdated}T00:00:00Z`,
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Missouri Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-23T20:42:57-05:00",
  dateModified: `${incentives.MO.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/mo",
};

// Ducted: rebate per ton with gas or propane backup you already have / with new backup you add.
// Ductless: each outdoor unit. Geothermal: per ton, new system / replacing an old indoor unit.
const coopRebates = [
  { name: "Atchison-Holt Electric", ducted: "$150 (see note)", ductless: "$150 per ton", geothermal: "$750 / $150", waterHeater: "Up to $500" },
  { name: "Black River Electric", ducted: "$300 or $500 (see note)", ductless: "$150", geothermal: "$750 / $400", waterHeater: "$750" },
  { name: "Boone Electric", ducted: "$300 per system, new install", ductless: "None listed", geothermal: "$750", waterHeater: "Up to $750" },
  { name: "Callaway Electric", ducted: "$300 or $500 (see note)", ductless: "Not eligible", geothermal: "$850 / $150", waterHeater: "Not eligible" },
  { name: "Central Missouri Electric", ducted: "$300 / $500", ductless: "$150", geothermal: "$750 / $150 (see note)", waterHeater: "Up to $750" },
  { name: "Consolidated Electric", ducted: "None listed", ductless: "$150", geothermal: "$750 / $400", waterHeater: "None listed" },
  { name: "Crawford Electric", ducted: "$500 / $700", ductless: "$150", geothermal: "$750 / $400", waterHeater: "Up to $750" },
  { name: "Cuivre River Electric", ducted: "$300 / $500", ductless: "$150", geothermal: "$750 / $150", waterHeater: "Up to $750" },
  { name: "Farmers\u2019 Electric", ducted: "$300 / $500", ductless: "$150", geothermal: "$750 / $150 (see note)", waterHeater: "Up to $750" },
  { name: "Gascosage Electric", ducted: "$300 / $500", ductless: "$150", geothermal: "Up to $500", waterHeater: "Up to $750" },
  { name: "Howard Electric", ducted: "$300 / $500", ductless: "$150, plus $100 per ton (3-ton minimum)", geothermal: "$800 / $450", waterHeater: "Up to $750 (see note)" },
  { name: "Howell-Oregon Electric", ducted: "$300 / $500 (see note)", ductless: "$150", geothermal: "$350 / $150", waterHeater: "Up to $750" },
  { name: "Intercounty Electric", ducted: "$300 / $500", ductless: "$150", geothermal: "$750 / $150", waterHeater: "Up to $750" },
  { name: "Laclede Electric", ducted: "$300 / $500", ductless: "$300", geothermal: "$750 / $400", waterHeater: "Up to $750" },
  { name: "Lewis County REC", ducted: "$200 (see note)", ductless: "See note", geothermal: "$200", waterHeater: "Not eligible" },
  { name: "Macon Electric", ducted: "$300 / $500 (see note)", ductless: "$250", geothermal: "$750 / $400", waterHeater: "$1,050" },
  { name: "Missouri Rural Electric", ducted: "$300 / $500", ductless: "$250", geothermal: "$750 / $400 (see note)", waterHeater: "Up to $1,050" },
  { name: "New-Mac Electric", ducted: "$150 / up to $500 (see note)", ductless: "$150 per ton", geothermal: "Up to $300 / $150", waterHeater: "Up to $750" },
  { name: "Osage Valley Electric", ducted: "$300 / $500", ductless: "$150", geothermal: "$750 / $150", waterHeater: "Up to $750" },
  { name: "Ozark Border Electric", ducted: "$300 / $500 (see note)", ductless: "$150", geothermal: "$750 / $300", waterHeater: "Up to $750" },
  { name: "Ozark Electric", ducted: "$300 / $500", ductless: "$150", geothermal: "$750 / $150", waterHeater: "Up to $750" },
  { name: "Ralls County Electric (July 2025 list)", ducted: "$300 / $500", ductless: "Up to $200", geothermal: "$750 / $400", waterHeater: "Up to $1,050" },
  { name: "Se-Ma-No Electric", ducted: "$300 / $500 (see note)", ductless: "$150", geothermal: "$750 / $150", waterHeater: "$750" },
  { name: "Southwest Electric", ducted: "$300 / $500", ductless: "$150", geothermal: "$750 / $200", waterHeater: "Up to $750" },
  { name: "Three Rivers Electric", ducted: "$300 / $500", ductless: "$150", geothermal: "$750 / $150", waterHeater: "Up to $750" },
  { name: "United Electric", ducted: "$300 / $500", ductless: "$150", geothermal: "$750 / $150", waterHeater: "$750" },
  { name: "Webster Electric", ducted: "$450 / $650", ductless: "$300 (see note)", geothermal: "$750 / $300 (see note)", waterHeater: "Up to $750" },
  { name: "West Central Electric", ducted: "$300 / $500", ductless: "$150", geothermal: "$750 / $150", waterHeater: "Up to $750" },
  { name: "White River Valley Electric", ducted: "$300 / $500", ductless: "$150", geothermal: "$750 / $150 (see note)", waterHeater: "Up to $750" },
];

export default function MissouriPage() {
  const moIncentive = incentives.MO;
  const formattedDate = formatDate(moIncentive.lastVerified);

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What heat pump rebates are available in Missouri?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on your electric company. Ameren Missouri and Evergy are closed, but some city utilities and many co-ops are open. Columbia pays $800 or $1,200 to replace a system in an existing home, plus $1,200 more if you\u2019re replacing an air conditioner and the old system had no heat pump or electric furnace. City Utilities of Springfield pays $400 to $500. Independence lists $259 to $701, but those amounts come from a 2010 document, so call before you buy. Many electric co-ops pay $300 or $500 a ton for a ducted heat pump with gas or propane backup. Federal tax credits ended December 31, 2025, and the state\u2019s HEAR and HOMES rebates haven\u2019t opened.",
        },
      },
      {
        "@type": "Question",
        name: "Will Ameren Missouri or Evergy offer heat pump rebates in 2027?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We found no 2027 heat pump rebate posted for either one. Ameren\u2019s PAYS program is full for 2026, and no heat pump rebate is approved for 2027. Evergy\u2019s FastTrack HVAC PAYS program is closed to new sign-ups and ends December 31, 2026. Both companies may propose new programs later. Ask your company what it offers before you sign a contract.",
        },
      },
      {
        "@type": "Question",
        name: "Can I get a rebate if I heat with gas or propane?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Often, yes. Columbia pays $2,000 or $2,400 in total when you replace an air conditioner and gas furnace with a qualifying heat pump. Most of the co-ops on this page pay for a ducted heat pump only if gas or propane stays as the backup heat. Springfield and Independence don\u2019t say whether it matters how you heat now, so call before you buy. When Missouri opens HEAR, federal rules won\u2019t let it pay to replace gas, propane, or oil heat, but you may keep that system and add a heat pump. Missouri can set stricter rules.",
        },
      },
      {
        "@type": "Question",
        name: "Can I combine a utility rebate with HEAR or HOMES in Missouri?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The state says yes, once those rebates open. The Missouri Department of Natural Resources says you\u2019ll be able to combine its Home Energy Rebates with some other funding, such as utility rebates. The detailed rules aren\u2019t final, so don\u2019t count on a total yet. HEAR and HOMES can\u2019t both pay for the same upgrade.",
        },
      },
      {
        "@type": "Question",
        name: "When will Missouri\u2019s HEAR and HOMES rebates open?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The state says 2027 at the earliest, and possibly as late as 2028. Missouri applied for the money in November 2024 and picked a contractor, BDO Government Services, in August 2026. At that point it was still waiting for federal approval and funding. The two programs have over $151 million between them. You can sign up for email updates on the Department of Natural Resources website or write to energy@dnr.mo.gov.",
        },
      },
      {
        "@type": "Question",
        name: "Do heat pumps work in Missouri winters?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, if the system is chosen for the cold. Winter design temperatures, which installers use to size a system, are about 2\u00b0F in St. Louis, 3\u00b0F in Columbia, 5\u00b0F in Kansas City, and 11\u00b0F in Springfield. Ask how much heat the model you\u2019re quoted makes at that temperature, and what takes over when it\u2019s colder. Many Missouri homes pair a heat pump with a gas or propane furnace, and most of the co-ops on this page require that for their ducted heat pump rebate.",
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
            {" "}/ Missouri
          </nav>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Missouri Heat Pump Rebates &amp; Incentives (2026)
          </h1>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            What you can get for a heat pump in Missouri depends on your electric company. The <strong>Ameren Missouri</strong> and <strong>Evergy</strong> heat pump programs are closed. <strong>Columbia, Springfield, and Independence</strong> still list rebates, and so do many <strong>rural electric co-ops</strong>. Missouri&apos;s share of the federal HEAR and HOMES rebates, over $151 million, hasn&apos;t opened. The state says 2027 at the earliest, and possibly 2028.
          </p>
          <p className="text-sm text-gray-500">
            {moIncentive.lastUpdated === moIncentive.lastVerified ? (
              <>Updated and sources last checked {formattedDate}</>
            ) : (
              <>Updated {formatDate(moIncentive.lastUpdated)} · Sources last checked {formattedDate}</>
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
          <StatusCard incentive={moIncentive} />
        </div>
      </section>

      {/* 3. Short Version */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">The short version</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">✗ Ameren and Evergy: closed</p>
              <p className="text-sm text-amber-900">Ameren&apos;s program is full for 2026. Evergy contracts had to be signed by December 22, 2026. We found no 2027 heat pump rebate posted for either one.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Columbia: $800 to $2,400</p>
              <p className="text-sm text-green-900"><strong>$800 or $1,200</strong> to replace a system in an existing home. Homes replacing an air conditioner and gas furnace can add another <strong>$1,200</strong>.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Springfield: $400 to $500</p>
              <p className="text-sm text-green-900">For a ducted heat pump, depending on how efficient it is. Ductless mini-splits don&apos;t qualify. Geothermal gets <strong>$1,025</strong>.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Independence: $259 to $701</p>
              <p className="text-sm text-green-900">These amounts come from a 2010 document, so call the city&apos;s utility before you buy.</p>
            </div>
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Rural co-ops: often $300 or $500 a ton</p>
              <p className="text-sm text-green-900">Most of the co-ops below require gas or propane backup heat for a ducted heat pump. Many also pay for mini-splits, geothermal systems, and heat pump water heaters.</p>
            </div>
            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <p className="font-semibold text-red-800 mb-1">✗ Federal tax credits ended</p>
              <p className="text-sm text-red-900">Section 25C (up to $2,000 a year) and Section 25D (30% for geothermal) both ended December 31, 2025. Systems installed after that get no credit.</p>
            </div>
            <div className="md:col-span-2 bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">⚠ HEAR and HOMES haven&apos;t opened</p>
              <p className="text-sm text-amber-900">HEAR could pay up to <strong>$8,000</strong> for a heat pump, depending on your income. It won&apos;t pay to replace gas, propane, or oil heat, but a home may keep that system and add a heat pump under the federal rules. The state says these rebates may not be available until 2027 at the earliest, and possibly 2028.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Federal Expired */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Federal tax credits have expired</h2>
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <p className="text-red-900 leading-relaxed">
              The <strong>Section 25C Energy Efficient Home Improvement Credit</strong> (up to $2,000 a year for heat pumps) and the <strong>Section 25D Residential Clean Energy Credit</strong> (30% of the cost of a geothermal heat pump) both ended December 31, 2025. What counts is when the installation is finished, so <strong>a system you paid for in 2025 but had installed in 2026 doesn&apos;t qualify</strong>.
            </p>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            That leaves utility rebates for now, and the HEAR and HOMES rebates once Missouri opens them. To see what other states offer, visit our{" "}
            <Link href="/heat-pumps" className="text-brand-600 hover:underline">heat pump incentives hub</Link>.
          </p>
          <p className="text-sm text-gray-500">
            <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
              Full details on the federal credit expiration →
            </Link>
          </p>
        </div>
      </section>

      {/* 5. HEAR (not open) */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">HEAR rebates (not open yet)</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            HEAR, which the U.S. Department of Energy now calls High-Efficiency Electric Home Rebates, helps low- and middle-income homes pay for heat pumps and related work. The Missouri Department of Natural Resources is in charge of it here. Missouri expects about <strong>$75 million</strong> for HEAR and <strong>$76 million</strong> for HOMES.
          </p>

          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-amber-800 mb-1">⚠ You can&apos;t apply yet</p>
            <p className="text-sm text-amber-900">The state says the rebates may not be available until 2027 at the earliest, and possibly as late as 2028. In August 2026 it picked a contractor, BDO Government Services, to run them, and it was still waiting for federal approval and funding. The money will only reach a limited number of homes.</p>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">If you heat with gas, propane, or oil</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Federal rules changed on May 29, 2026. HEAR won&apos;t pay to <strong>replace</strong> gas, propane, or oil heat. A home may <strong>keep</strong> that system and add a heat pump. The rule covers water heaters too, so HEAR won&apos;t pay to replace a gas or propane one. If your home needs insulation or air sealing, that work has to come first. New homes can still qualify.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            Missouri has to follow these rules before it opens the program. It can also set stricter ones, and it says its own rules aren&apos;t final.
          </p>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">The most HEAR can pay under federal limits</h3>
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
                  <td className="p-3">Heat pump (heating and cooling)</td>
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
                  <td className="p-3">Insulation, air sealing, ventilation</td>
                  <td className="p-3 font-semibold">$1,600</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Electric wiring</td>
                  <td className="p-3 font-semibold">$2,500</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Most a household can get in total</td>
                  <td className="p-3 font-semibold">$14,000</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-3">Income eligibility</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            The limits use your Area Median Income (AMI). Below <strong>80% AMI</strong>, HEAR can cover up to the full cost, within the limits above. From <strong>80% to 150% AMI</strong>, it can cover up to half. Above <strong>150% AMI</strong>, you don&apos;t qualify.
          </p>
        </div>
      </section>

      {/* 6. HOMES (not open) */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">HOMES rebates (not open yet)</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            HOMES pays for energy savings across the whole house. It&apos;s open to incomes above 80% AMI too, and the May 29 rule about gas, propane, and oil heat applies only to HEAR. These are the standard federal amounts for savings estimated before the work starts:
          </p>

          <div className="overflow-x-auto mb-6">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Energy savings</th>
                  <th className="text-left p-3 font-semibold">Rebate (80% AMI and above)</th>
                  <th className="text-left p-3 font-semibold">Rebate (below 80% AMI)</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">20% to 34%</td>
                  <td className="p-3 font-semibold">Up to $2,000 (half the cost at most)</td>
                  <td className="p-3 font-semibold">Up to $4,000 (80% of the cost at most)</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">35% or more</td>
                  <td className="p-3 font-semibold">Up to $4,000 (half the cost at most)</td>
                  <td className="p-3 font-semibold">Up to $8,000 (80% of the cost at most)</td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-gray-700 leading-relaxed mb-4">
            Missouri has asked to pay more than this. Its 2024 application proposed up to <strong>$8,495</strong> for savings of at least 20% and up to <strong>$16,990</strong> for at least 35%. Federal law lets a state raise the amounts only for homes below 80% AMI, and only with federal approval. That isn&apos;t final, so don&apos;t plan around it yet.
          </p>
          <p className="text-gray-700 leading-relaxed">
            HEAR and HOMES can&apos;t both pay for the same upgrade.
          </p>
        </div>
      </section>

      {/* 7. Utility Programs */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Utility rebate programs</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Utility rebates are the main help for a Missouri heat pump right now. The open ones come from city utilities and electric co-ops. Ameren Missouri and Evergy are closed. Your electric bill shows which company you have. If it isn&apos;t on this page, call and ask whether it has a heat pump rebate.
          </p>
          <div className="bg-gray-50 border border-gray-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-gray-900 mb-2">Which rebates depend on your heat</p>
            <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
              <li><strong>Need gas, propane, or oil backup:</strong> ducted heat pump rebates at most of the co-ops below. Some accept only gas or propane. Columbia&apos;s $1,400 new-home rebate also needs gas backup.</li>
              <li><strong>Need electric heat:</strong> Columbia&apos;s $500 new-home rebate and Lewis County&apos;s $200 a ton are for heat pumps with electric backup. Liberty&apos;s free heat pump for lower-income homes replaces an old electric furnace.</li>
              <li><strong>Allow either kind of backup:</strong> Columbia&apos;s $1,200 electrification rebate for existing homes, and Independence. Columbia&apos;s pays $0 if your old system had a heat pump or an electric furnace.</li>
              <li><strong>Don&apos;t say:</strong> Springfield. Call before you buy.</li>
            </ul>
          </div>

          {/* Columbia */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">City of Columbia Utilities — $800 to $2,400 for an Existing Home</h3>
          <div className="overflow-x-auto mb-4">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">What you install</th>
                  <th className="text-left p-3 font-semibold">Home</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Heat pump, SEER2 15.2 to 18.1</td>
                  <td className="p-3">Existing, replacing a system</td>
                  <td className="p-3 font-semibold">$800</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump, SEER2 18.2 or higher</td>
                  <td className="p-3">Existing, replacing a system</td>
                  <td className="p-3 font-semibold">$1,200</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Electrification rebate, added to one of the two above</td>
                  <td className="p-3">Existing, replacing an air conditioner</td>
                  <td className="p-3 font-semibold">$1,200 more</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Geothermal heat pump under 5 tons</td>
                  <td className="p-3">Existing, replacing a system</td>
                  <td className="p-3 font-semibold">$1,200</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump with gas backup</td>
                  <td className="p-3">New home</td>
                  <td className="p-3 font-semibold">$1,400</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump with electric backup</td>
                  <td className="p-3">New home</td>
                  <td className="p-3 font-semibold">$500</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Heat pump water heater, 40 gallons or larger</td>
                  <td className="p-3">New or existing</td>
                  <td className="p-3 font-semibold">$500</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            If you replace an air conditioner and a gas furnace with a qualifying heat pump, you can get both existing-home rebates, for <strong>$2,000 or $2,400</strong> in total. The new system can use gas or electric backup heat. If the old system already had a heat pump or an electric furnace, the electrification rebate is $0. Each home can get only one electrification rebate, and the heat pump has to be at least 1.5 tons. The city can also turn down a system that&apos;s too big for the home.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Apply within six months of installation, with your paid receipt and a copy of the final mechanical permit. Rebates are first come, first served while each year&apos;s money lasts. Call 573-441-5528 with questions.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            Columbia also has a discounted electric rate from October through May for homes that use a heat pump as their main heat. Your home has to meet insulation rules to get it, including R-50 in the ceiling. Single-family homes can borrow up to <strong>$15,000</strong> at low interest, but get an energy assessment and loan approval before any work starts.
          </p>

          {/* Springfield */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">City Utilities of Springfield — $400 to $500</h3>
          <div className="overflow-x-auto mb-4">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Equipment</th>
                  <th className="text-left p-3 font-semibold">Efficiency requirement</th>
                  <th className="text-left p-3 font-semibold">Rebate</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">Ducted heat pump</td>
                  <td className="p-3">SEER2 15.2</td>
                  <td className="p-3 font-semibold">$400</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ducted heat pump</td>
                  <td className="p-3">SEER2 16 to 17</td>
                  <td className="p-3 font-semibold">$450</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Ducted heat pump</td>
                  <td className="p-3">SEER2 18 or higher</td>
                  <td className="p-3 font-semibold">$500</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Geothermal heat pump</td>
                  <td className="p-3">Varies by type</td>
                  <td className="p-3 font-semibold">$1,025</td>
                </tr>
                <tr className="border-b bg-green-50">
                  <td className="p-3">Heat pump water heater, 80 gallons or less</td>
                  <td className="p-3">ENERGY STAR certified</td>
                  <td className="p-3 font-semibold">$300</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            Every ducted heat pump also needs at least 11.7 EER2 and 7.8 HSPF2, and has to be 2 to 5 tons. If you&apos;re replacing a system, the outdoor unit and the indoor coil both have to be replaced on the same date. Ductless mini-splits don&apos;t qualify. Single-family homes, including new ones, can get up to two rebates for ducted heat pumps. The limit for geothermal in a single-family home is one, and it has to be 2 to 6 tons. The rebate can&apos;t be used to replace a system City Utilities gave you a rebate for in the past 10 years.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            Your contractor has to do a Manual J load calculation, which works out the right size, before the installation. Apply within <strong>90 days</strong> of purchase. Rebates are first come, first served until the money runs out. The form doesn&apos;t say whether it matters how you heat now. If you&apos;re replacing gas, propane, or oil heat, call 417-874-8200 before you buy.
          </p>

          {/* Independence */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Independence Power &amp; Light — $259 to $701 (Confirm First)</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            The city lists <strong>$259 to $701</strong> for a heat pump, depending on its size and efficiency, and <strong>$300</strong> for a heat pump water heater. Heat pumps with electric backup and with gas, propane, or oil backup can both qualify, in existing and new homes. The amounts come from a 2010 document, though. They&apos;re listed for equipment installed since September 1, 2010, and the heat pump form still uses efficiency ratings from that year, so call before you buy. The system has to include a new outdoor unit and a new matching indoor coil.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            For a new home that earns the ENERGY STAR rating, the builder can ask for <strong>$600 to $800</strong> toward a heat pump instead. The $800 is for a heat pump with electric backup plus an electric water heater. A home that gets this money can&apos;t get the city&apos;s other heat pump or water heater rebates. These amounts use old efficiency ratings too, so confirm them.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            The number is (816) 325-7485. Ask whether the amounts still apply, whether your model qualifies, and whether it matters that you&apos;re replacing gas, propane, or oil heat. Apply within one year of installation. The rebate comes as a credit on your account. The city also offers energy loans of up to <strong>$15,000</strong>, with no upper income limit.
          </p>

          {/* Liberty */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Liberty (Empire District) — Free Upgrades for Lower-Income Homes</h3>
          <p className="text-gray-700 leading-relaxed mb-6">
            The program list Liberty filed with the state in January 2025 has smart thermostat offers and a free upgrade program for homes that meet its income limits. The upgrades can include a heat pump in place of an electric furnace that&apos;s at least 10 years old. Owners and renters can both qualify, in buildings with one to three units. That filing is almost two years old and has the program running through 2026. Confirm with Liberty first, and ask whether it continues in 2027 and whether there&apos;s any other heat pump rebate for your home.
          </p>

          {/* Co-ops */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Rural Electric Co-ops</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            For a ducted heat pump, most of these co-ops pay <strong>$300 a ton</strong> if you already have gas or propane backup heat, or <strong>$500 a ton</strong> if you add it. At $300 a ton, a 3-ton system gets $900. In this setup, called dual fuel, the heat pump works with a gas or propane furnace that takes over in the coldest weather. To get the higher amount, you may need to prove the gas or propane is new.
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-amber-800 mb-1">⚠ Heat with electricity now?</p>
            <p className="text-sm text-amber-900">Several co-ops changed their rules in July 2025 and stopped paying for ducted heat pumps with electric backup heat. If you have an electric furnace or an older heat pump, ask what backup you&apos;d need. A geothermal system or a ductless mini-split may be easier to get a rebate for, but most of these co-ops won&apos;t pay for a mini-split that has electric backup heat.</p>
          </div>
          <div className="overflow-x-auto mb-4">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">Co-op</th>
                  <th className="text-left p-3 font-semibold">Ducted, per ton (backup you have / backup you add)</th>
                  <th className="text-left p-3 font-semibold">Ductless, per outdoor unit</th>
                  <th className="text-left p-3 font-semibold">Geothermal, per ton (new / replacing the indoor unit)</th>
                  <th className="text-left p-3 font-semibold">Heat pump water heater</th>
                </tr>
              </thead>
              <tbody>
                {coopRebates.map((coop) => (
                  <tr key={coop.name} className="border-b">
                    <td className="p-3">{coop.name}</td>
                    <td className="p-3 font-semibold">{coop.ducted}</td>
                    <td className="p-3">{coop.ductless}</td>
                    <td className="p-3">{coop.geothermal}</td>
                    <td className="p-3">{coop.waterHeater}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm font-semibold text-gray-900 mb-2">Notes on the table</p>
          <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1 mb-6">
            <li><strong>Atchison-Holt:</strong> it lists $150 a ton for dual fuel, and separately for an air-source heat pump that can replace electric heat or an older heat pump. Ask what backup heat is allowed.</li>
            <li><strong>Black River:</strong> its page describes both ducted amounts as needing new backup heat, so ask which one you&apos;d get.</li>
            <li><strong>Boone:</strong> its rebates run through December 31, 2027. The $300 is listed for a new install, so ask whether a replacement counts. Its thermostat rebate says you need the co-op&apos;s written consent for backup heat, so ask about that before you claim both.</li>
            <li><strong>Callaway:</strong> $300 is for replacing a dual fuel heat pump. $500 is for a new installation.</li>
            <li><strong>Central Missouri:</strong> its geothermal rebate stops at 5 tons.</li>
            <li><strong>Farmers&apos;:</strong> the $750 geothermal rebate is for new homes and buildings. Replacing other heating gets $150.</li>
            <li><strong>Howard:</strong> its water heater amount is listed for new homes. Ask what you&apos;d get for a replacement.</li>
            <li><strong>Howell-Oregon, New-Mac, and Ozark Border:</strong> the first ducted amount is for a replacement and the second is for a new system. Both need gas, propane, or oil backup. Howell-Oregon accepts only gas or propane.</li>
            <li><strong>Lewis County:</strong> the $200 is for a heat pump with electric backup. The form&apos;s title includes mini-splits, so ask what you&apos;d get for one. There&apos;s a separate dual fuel form, so ask what that pays too.</li>
            <li><strong>Macon:</strong> $500 is for new homes only. $300 is for a replacement where you already have gas or propane backup.</li>
            <li><strong>Missouri Rural:</strong> it pays $400 a ton for a new geothermal indoor unit only if the old one is over 10 years old.</li>
            <li><strong>Se-Ma-No:</strong> it lists $300 for &quot;existing&quot; and $500 for &quot;new,&quot; so ask which one you&apos;d get.</li>
            <li><strong>Webster:</strong> its mini-split rebate is listed for replacing gas or propane heat. Its $750 geothermal rebate is listed for new homes and for replacing electric resistance heat. Ask first if your home is different.</li>
            <li><strong>White River Valley:</strong> a new geothermal system has to be approved before it&apos;s installed, or the co-op can turn down the rebate.</li>
          </ul>

          <p className="text-sm font-semibold text-gray-900 mb-2">Rules many co-ops share</p>
          <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1 mb-6">
            <li><strong>Deadline:</strong> often 90 days from purchase. Intercounty gives you 60 days from installation.</li>
            <li><strong>Limits:</strong> some pay no more than half the cost of a heat pump, and many require you to use at least 6,000 kWh a year.</li>
            <li><strong>Your home:</strong> many pay only if it&apos;s on a permanent foundation on land you own. If you have a mobile home or don&apos;t own the land, ask first.</li>
            <li><strong>Ducted heat pumps:</strong> most require at least 8.1 HSPF2, which is higher than Springfield&apos;s 7.8. Boone asks for 7.5. Atchison-Holt and Farmers&apos; list a minimum of 17.2 SEER2.</li>
            <li><strong>Proof for the higher amount:</strong> several want an invoice or receipt showing the gas or propane is new. At Intercounty and Three Rivers, you get $300 a ton without a receipt from your gas provider.</li>
            <li><strong>Mini-splits:</strong> most pay for no more than two outdoor units. Many require at least 15.2 SEER2. Atchison-Holt, Osage Valley, and Three Rivers require 17.2.</li>
            <li><strong>Geothermal:</strong> many look for at least R-38 insulation in the ceiling and R-13 in the walls. Three Rivers has to approve the size, and Ralls County asks you to tell it before you install. If you&apos;re replacing only the indoor unit, some require a more efficient one.</li>
            <li><strong>Water heaters:</strong> many pay half the cost, up to the amount shown. Many cover replacing an old electric tank only if its efficiency rating is below 0.90. Some cover replacing a gas water heater, so ask if yours does.</li>
            <li><strong>Before you buy:</strong> ask your co-op whether it matters how you heat now, and whether these amounts still apply in 2027.</li>
          </ul>

          <p className="text-gray-700 leading-relaxed mb-6">
            These co-ops have heat pump rebates too, so call for the amounts: <strong>Tri-County</strong> (660-457-3733), <strong>Sac Osage</strong> (417-876-2721), and <strong>Citizens Electric</strong> (877-876-3511). <strong>Grundy</strong> posts up to $500 for a heat pump water heater, but for a heat pump it requires an energy audit and wants you to call before you accept a bid. If your co-op isn&apos;t listed here, call and ask.
          </p>

          {/* Ameren Missouri */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3 mt-8">Ameren Missouri — Closed</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Ameren Missouri serves about 1.3 million electric customers in central and eastern Missouri, including the St. Louis area. Its heat pump program, Pay As You Save (PAYS), is full for 2026 and isn&apos;t taking new customers. No heat pump rebate is approved for 2027.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            In September, Ameren asked to continue PAYS and its other efficiency programs through 2028. The agreement state regulators approved in November extended only the programs that pay customers to cut their use at busy times. Ameren may propose other home programs later.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            In 2026, PAYS paid $2,000 for a ducted heat pump that replaced a heat pump or electric furnace, $1,000 for one that kept a gas or propane furnace as backup, $500 a ton for some mini-splits, and $5,000 for geothermal.
          </p>
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-5 mb-6">
            <p className="font-semibold text-amber-800 mb-1">⚠ Already have an Ameren project under way?</p>
            <p className="text-sm text-amber-900">Ask Ameren, in writing, how much you&apos;ll get and the date your work has to be finished to get it.</p>
          </div>

          {/* Evergy */}
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Evergy — Closed to New Sign-Ups</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            Evergy&apos;s Missouri rebates for heating and cooling came through a program called FastTrack HVAC PAYS, which ends December 31, 2026. Contracts had to be signed by <strong>December 22, 2026</strong>. If you signed in time, the work has to be finished by <strong>December 31, 2026</strong>, to get a rebate or financing. Call 816-652-1472 with questions about your contract.
          </p>
          <p className="text-gray-700 leading-relaxed">
            We found no 2027 heat pump rebate posted for Evergy&apos;s Missouri customers. State regulators have let it design new programs, but it still has to propose them. Evergy also serves Kansas, and its website shows heat pump amounts for Kansas customers. Those don&apos;t apply to Missouri homes.
          </p>
        </div>
      </section>

      {/* 8. Sales tax holiday */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Show Me Green Sales Tax Holiday</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Every year from <strong>April 19 through April 25</strong>, you can buy new ENERGY STAR certified heat pumps and water heaters free of state and local sales tax. Only the first <strong>$1,500</strong> of each appliance is tax-free.
          </p>
          <p className="text-gray-700 leading-relaxed">
            If a contractor sells and installs your system, the contractor pays the sales tax, not you. During the holiday the contractor can buy the equipment tax-free and pass the savings on, so ask for that in your quote.
          </p>
        </div>
      </section>

      {/* 9. Stacking */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How Missouri incentives stack</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            There&apos;s little to combine right now, because your home has one electric company and the federal tax credits have ended. The state says you&apos;ll be able to combine its HEAR and HOMES rebates with utility rebates once they open. The detailed rules aren&apos;t final, so don&apos;t count on a total yet.
          </p>

          <div className="space-y-4 mb-8">
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-2">Columbia home replacing an air conditioner and gas furnace</p>
              <ul className="text-sm text-green-900 space-y-1">
                <li>Heat pump rebate: $800, or $1,200 for SEER2 18.2 or higher</li>
                <li>Electrification rebate: $1,200</li>
                <li>Heat pump water heater, a separate purchase: $500</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Toward the heat pump: $2,000 or $2,400</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">Springfield home, ducted heat pump</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>Heat pump: $400, $450, or $500</li>
                <li>Heat pump water heater, a separate purchase: $300</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Toward the heat pump: $400 to $500</p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900 mb-2">Co-op home that keeps its propane furnace as backup</p>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>3-ton ducted heat pump at $300 a ton: $900</li>
                <li>Heat pump water heater, a separate purchase: up to $750 at many co-ops</li>
              </ul>
              <p className="font-semibold text-green-700 mt-2">Toward the heat pump: $900</p>
            </div>
          </div>

          <div className="bg-gray-100 rounded-lg p-5 mb-4">
            <p className="font-semibold text-gray-900 mb-1">What you&apos;ll actually pay</p>
            <p className="text-sm text-gray-700 mb-2">
              We estimate <strong>$12,000–$18,000</strong> for a typical ducted heat pump, installed. After the rebate, that leaves:
            </p>
            <ul className="text-sm text-gray-700 space-y-1 mb-2">
              <li>Columbia, with the full $2,400: <strong>$9,600–$15,600</strong></li>
              <li>A co-op, with $900 for a 3-ton system: <strong>$11,100–$17,100</strong></li>
              <li>Springfield, with the $500 rebate: <strong>$11,500–$17,500</strong></li>
            </ul>
            <p className="text-sm text-gray-700">
              A heat pump water heater or a smart thermostat is a separate purchase, and its rebate comes off its own price, not the heat pump&apos;s. Ameren and Evergy are closed, so their customers have no utility rebate to take off right now.
            </p>
          </div>
          <p className="text-xs text-gray-400">
            See our{" "}
            <Link href="/heat-pumps/cost" className="text-brand-600 hover:underline">heat pump cost guide</Link>{" "}
            for what goes into that price.
          </p>
        </div>
      </section>

      {/* 10. Weatherization */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Weatherization and lower-income help</h2>
          <p className="text-gray-700 leading-relaxed mb-4">
            Missouri&apos;s Weatherization Assistance Program improves homes for lower-income households through 18 local agencies. An auditor checks your home first to see what would save the most energy. The work can include insulation, air sealing, and repairing or replacing a heating and cooling system. Homeowners can apply, and so can renters with their landlord&apos;s permission. Ask your local agency for the current income limit.
          </p>
          <p className="text-gray-700 leading-relaxed mb-6">
            Evergy has its own weatherization program, which offers free upgrades to customers at or below 200% of the 2026 federal poverty guideline. That&apos;s <strong>$31,920</strong> a year for one person or <strong>$66,000</strong> for a family of four. Renters need their landlord&apos;s written permission. Ask whether the program continues in 2027.
          </p>
          <div className="bg-green-50 border border-green-200 rounded-lg p-5">
            <p className="font-semibold text-green-800 mb-1">✓ Who can get the most help right now</p>
            <ul className="text-sm text-green-900 space-y-1">
              <li><strong>Columbia homes</strong> replacing an air conditioner and gas furnace: $2,000 or $2,400</li>
              <li><strong>Co-op members with gas or propane heat</strong> who add a heat pump and keep the furnace as backup: often $300 a ton</li>
              <li><strong>Co-op members putting in a new geothermal system</strong>: $750 a ton at most of the co-ops above</li>
              <li><strong>Lower-income households</strong>: free weatherization through the state, Evergy, or Liberty, if you meet the income limits</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 11. Climate */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Missouri climate and heat pump performance</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            Missouri summers are hot and its winters get cold enough that the size and model you pick matter. These are the temperatures installers plan around:
          </p>
          <div className="overflow-x-auto mb-2">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="bg-gray-100">
                  <th className="text-left p-3 font-semibold">City (county)</th>
                  <th className="text-left p-3 font-semibold">Winter design temperature</th>
                  <th className="text-left p-3 font-semibold">Summer design temperature</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-3">St. Louis (city)</td>
                  <td className="p-3">2°F</td>
                  <td className="p-3">94°F</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Columbia (Boone)</td>
                  <td className="p-3">3°F</td>
                  <td className="p-3">94°F</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Kansas City (Jackson)</td>
                  <td className="p-3">5°F</td>
                  <td className="p-3">95°F</td>
                </tr>
                <tr className="border-b">
                  <td className="p-3">Springfield (Greene)</td>
                  <td className="p-3">11°F</td>
                  <td className="p-3">93°F</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mb-6">
            Source:{" "}
            <a href="https://www.energystar.gov/sites/default/files/Design%20Temperature%20Limit%20Reference%20Guide%20(2019%20Ed)%20-%20ENERGY%20STAR%20Single-Family%20New%20Homes_Rev11.pdf#page=68" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">
              ENERGY STAR design temperatures by county, 2019 edition
            </a>
            . These are the 99% winter and 1% summer temperatures used to size a system. The guide lists them by county and can use a nearby weather station, so your own town may differ by a few degrees.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Ask your installer how much heat the model makes at your winter design temperature, and what takes over when it&apos;s colder than that. Backup can be electric or a gas or propane furnace, and the kind you choose can decide which rebate you get.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            In a 2020 federal survey, natural gas was the main heat in 59% of Missouri homes, electricity in 31%, and propane in 7%. Missouri homes paid an average of <strong>14.41¢ per kWh</strong> for electricity from January through October 2026, below the U.S. average of 18.22¢.
          </p>
          <p className="text-gray-700 leading-relaxed">
            If you&apos;re also considering battery storage to pair with a heat pump or solar system, see our{" "}
            <Link href="/battery" className="text-brand-600 hover:underline">guide to home batteries in 2026</Link>.
          </p>
        </div>
      </section>

      {/* 12. How to Apply */}
      <section className="bg-gray-50 py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">How to apply</h2>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <p className="font-semibold text-gray-900">Find your electric company</p>
                <p className="text-sm text-gray-700">It&apos;s on your electric bill. Your rebate comes from that company, even if a different one supplies your gas.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <p className="font-semibold text-gray-900">Call before you buy</p>
                <p className="text-sm text-gray-700">Ask for the current amount, whether it matters how you heat now, what backup heat is allowed, and when the program ends. Ask whether you need approval before the work starts, especially for geothermal.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <p className="font-semibold text-gray-900">Get the right paperwork from your contractor</p>
                <p className="text-sm text-gray-700">You&apos;ll usually need the invoice and the equipment&apos;s AHRI certificate, which shows its efficiency. Springfield also requires a Manual J load calculation before installation, and many co-ops require one for geothermal.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                4
              </div>
              <div>
                <p className="font-semibold text-gray-900">Apply before the deadline</p>
                <p className="text-sm text-gray-700">Springfield: 90 days from purchase. Columbia: six months from installation. Independence: one year from installation. Co-ops: often 90 days from purchase.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                5
              </div>
              <div>
                <p className="font-semibold text-gray-900">Sign up for HEAR and HOMES news</p>
                <p className="text-sm text-gray-700">The Missouri Department of Natural Resources sends email updates from its Home Energy Rebates page. You can also write to energy@dnr.mo.gov.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 13. What to Watch */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">What to watch</h2>
          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">New Ameren and Evergy programs</p>
              <p className="text-sm text-gray-600 mt-1">Both companies can propose new efficiency programs to state regulators. If you&apos;re a customer and can wait, check with your company in 2027 before you buy.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">HEAR and HOMES opening</p>
              <p className="text-sm text-gray-600 mt-1">Missouri still needs federal approval, and the state says the rebates may not come until 2028. If your heating system is failing, don&apos;t put off replacing it for a rebate with no opening date.</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Co-op amounts for 2027</p>
              <p className="text-sm text-gray-600 mt-1">Boone Electric lists its rebates through December 31, 2027. Most of the others don&apos;t give an end date, so confirm the amount before you buy.</p>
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

      {/* 15. See Also */}
      <section className="py-8 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-3">See also</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/heat-pumps/states/il" className="text-brand-600 hover:underline">Illinois Heat Pump Rebates</Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/ks" className="text-brand-600 hover:underline">Kansas Heat Pump Rebates &amp; Incentives (2026)</Link>
            </li>
            <li>
              <Link href="/heat-pumps/states/ar" className="text-brand-600 hover:underline">Arkansas Heat Pump Rebates &amp; Incentives (2026)</Link>
            </li>
            <li>
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">Federal Heat Pump Tax Credits Ended — What Changed</Link>
            </li>
            <li>
              <Link href="/heat-pumps" className="text-brand-600 hover:underline">All State Heat Pump Incentives</Link>
            </li>
            <li>
              <Link href="/battery" className="text-brand-600 hover:underline">Are Home Batteries Worth It in 2026?</Link>
            </li>
          </ul>
        </div>
      </section>

      {/* 16. Sources */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Sources</h2>
          <SourceList sources={moIncentive.sources} />
        </div>
      </section>

      {/* 17. Disclaimer */}
      <section className="py-8">
        <div className="container-narrow">
          <div className="bg-gray-100 rounded-lg p-6">
            <p className="text-gray-500 text-xs leading-relaxed">
              <strong>Disclaimer:</strong> This page covers the main statewide, utility, and IRA heat pump incentives available to Missouri homeowners in 2026. It does not calculate savings, guarantee eligibility, or represent any incentive program. Utility rebate amounts and program rules vary by provider and are subject to change. We verify status regularly but programs can change without notice. Always confirm current amounts and eligibility with your utility and contractor before making decisions.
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

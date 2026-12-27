import Link from "next/link";
import type { Metadata } from "next";
import { incentives } from "@/data/incentives";
import { missouri } from "@/data/states/mo";
import JsonLd from "@/components/JsonLd";
import SourceList from "@/components/SourceList";
import StateSheets, { LinkList, MoreItem, SourcesBox } from "@/components/state/StateSheets";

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

export default function MissouriPage() {
  const moIncentive = incentives.MO;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What heat pump rebates are available in Missouri?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on your electric company. Ameren Missouri and Evergy are closed, but some city utilities and many co-ops are open. Columbia pays $800 or $1,200 to replace a system in an existing home, plus $1,200 more if you\u2019re replacing an air conditioner and the old system had no heat pump or electric furnace. If you heat with propane or oil, ask the city first, because its pages don\u2019t mention them. City Utilities of Springfield pays $400 to $500. Independence lists $259 to $701, but those amounts come from a 2010 document, so call before you buy. Many electric co-ops pay $300 or $500 a ton for a ducted heat pump with gas or propane backup. Federal tax credits ended December 31, 2025, and the state\u2019s HEAR and HOMES rebates haven\u2019t opened.",
        },
      },
      {
        "@type": "Question",
        name: "Will Ameren Missouri or Evergy offer heat pump rebates in 2027?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We found no 2027 heat pump rebate posted for either one. Ameren\u2019s PAYS program is full for 2026, and no heat pump rebate is approved for 2027. Evergy\u2019s FastTrack HVAC PAYS program has no new sign-ups. Contracts had to be signed by December 22, 2026, and the work had to be finished by December 31, 2026. Both companies may propose new programs later. Ask your company what it offers before you sign a contract.",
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

  // Closed until tapped. The amounts for each company are in src/data/states/mo.ts.
  const more = (
    <>
      {faqJsonLd.mainEntity.map((faq) => (
        <MoreItem key={faq.name} title={faq.name}>
          <p>{faq.acceptedAnswer.text}</p>
        </MoreItem>
      ))}

      <MoreItem title="What will I pay after the rebate?">
        <p>
          We estimate <b>$12,000 to $18,000</b> for a typical ducted heat pump, installed. After the rebate, that leaves:
        </p>
        <table>
          <thead>
            <tr>
              <th>Your company</th>
              <th>Rebate</th>
              <th>You pay</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Columbia, with the full amount</td>
              <td>$2,400</td>
              <td>$9,600 to $15,600</td>
            </tr>
            <tr>
              <td>A co-op, for a 3-ton system at $300 a ton</td>
              <td>$900</td>
              <td>$11,100 to $17,100</td>
            </tr>
            <tr>
              <td>Springfield, with the most it pays</td>
              <td>$500</td>
              <td>$11,500 to $17,500</td>
            </tr>
          </tbody>
        </table>
        <p>
          Ameren and Evergy aren&apos;t taking new customers, so there&apos;s no new utility rebate to take off. If you already signed with either one, use the amount in your contract. There&apos;s little to combine either, because your home has one electric company and the federal tax credits have ended.
        </p>
        <p>
          A heat pump water heater or a smart thermostat is a separate purchase, and its rebate comes off its own price, not the heat pump&apos;s.
        </p>
        <LinkList>
          <li><Link href="/heat-pumps/cost">Heat pump cost guide: what goes into that price</Link></li>
        </LinkList>
      </MoreItem>

      <MoreItem title="My income is low. Is there more help?">
        <p>
          <b>From the state:</b> Missouri&apos;s Weatherization Assistance Program offers free home improvements to lower-income households through 18 local agencies. An auditor checks your home first to see what would save the most energy. The work can include insulation, air sealing, and repairing or replacing a heating and cooling system. Homeowners can apply, and so can renters with their landlord&apos;s permission. Ask your local agency for the current income limit.
        </p>
        <p>
          <b>From Evergy:</b> its own weatherization program offers free upgrades to customers at or below 200% of the 2026 federal poverty guideline. That&apos;s <b>$31,920</b> a year for one person or <b>$66,000</b> for a family of four. Renters need their landlord&apos;s written permission. Ask whether the program continues in 2027.
        </p>
        <p>
          <b>From Liberty:</b> its free upgrades for lower-income homes may include a heat pump. Ask whether they&apos;re still running. Its rules are on the Liberty sheet above.
        </p>
      </MoreItem>

      <MoreItem title="Is there a sales tax break?">
        <p>
          Yes, during the Show Me Green Sales Tax Holiday. Every year from <b>April 19 through April 25</b>, you can buy new ENERGY STAR certified heat pumps and water heaters free of state and local sales tax. Only the first <b>$1,500</b> of each appliance is tax-free.
        </p>
        <p>
          If a contractor sells and installs your system, the contractor pays the sales tax, not you. During the holiday the contractor can buy the equipment tax-free and pass the savings on, so ask for that in your quote.
        </p>
      </MoreItem>

      <MoreItem title="What temperatures do installers plan for in Missouri?">
        <p>
          Missouri summers are hot and its winters get cold enough that the size and model you pick matter. These are the temperatures installers plan around:
        </p>
        <table>
          <thead>
            <tr>
              <th>City (county)</th>
              <th>Winter</th>
              <th>Summer</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>St. Louis (city)</td>
              <td>2°F</td>
              <td>94°F</td>
            </tr>
            <tr>
              <td>Columbia (Boone)</td>
              <td>3°F</td>
              <td>94°F</td>
            </tr>
            <tr>
              <td>Kansas City (Jackson)</td>
              <td>5°F</td>
              <td>95°F</td>
            </tr>
            <tr>
              <td>Springfield (Greene)</td>
              <td>11°F</td>
              <td>93°F</td>
            </tr>
          </tbody>
        </table>
        <p>
          These are the 99% winter and 1% summer design temperatures used to size a system. The guide lists them by county and can use a nearby weather station, so your own town may differ by a few degrees.
        </p>
        <LinkList>
          <li>
            <a href="https://www.energystar.gov/sites/default/files/Design%20Temperature%20Limit%20Reference%20Guide%20(2019%20Ed)%20-%20ENERGY%20STAR%20Single-Family%20New%20Homes_Rev11.pdf#page=68" target="_blank" rel="noopener noreferrer">
              Source: ENERGY STAR design temperatures by county, 2019 edition
            </a>
          </li>
        </LinkList>
        <p>
          Ask your installer how much heat the model makes at your winter design temperature, and what takes over when it&apos;s colder than that. Backup can be electric or a gas or propane furnace, and the kind you choose can decide which rebate you get.
        </p>
      </MoreItem>

      <MoreItem title="Can I still get the federal tax credit?">
        <p>
          No. The Section 25C Energy Efficient Home Improvement Credit (up to $2,000 a year for heat pumps) and the Section 25D Residential Clean Energy Credit (30% of the cost of a geothermal heat pump) both ended December 31, 2025. What counts is when the installation is finished, so <b>a system you paid for in 2025 but had installed in 2026 doesn&apos;t qualify</b>.
        </p>
        <p>
          That leaves utility rebates for now, and the HEAR and HOMES rebates once Missouri opens them.
        </p>
        <LinkList>
          <li>
            <Link href="/federal-heat-pump-tax-credit-expired">Full details on the federal credit expiration</Link>
          </li>
        </LinkList>
      </MoreItem>

      <MoreItem title="Sources: where these numbers come from">
        <SourcesBox>
          <SourceList sources={moIncentive.sources} />
        </SourcesBox>
      </MoreItem>

      <MoreItem title="See also">
        <LinkList>
          <li><Link href="/heat-pumps/states/il">Illinois Heat Pump Rebates</Link></li>
          <li><Link href="/heat-pumps/states/ks">Kansas Heat Pump Rebates &amp; Incentives (2026)</Link></li>
          <li><Link href="/heat-pumps/states/ar">Arkansas Heat Pump Rebates &amp; Incentives (2026)</Link></li>
          <li><Link href="/federal-heat-pump-tax-credit-expired">Federal Heat Pump Tax Credits Ended — What Changed</Link></li>
          <li><Link href="/heat-pumps">All State Heat Pump Incentives</Link></li>
          <li><Link href="/battery">Are Home Batteries Worth It in 2026?</Link></li>
        </LinkList>
      </MoreItem>
    </>
  );

  return (
    <>
      <JsonLd data={faqJsonLd} />
      <JsonLd data={articleJsonLd} />

      <StateSheets
        sheet={missouri}
        incentive={moIncentive}
        title="Missouri Heat Pump Rebates & Incentives (2026)"
        more={more}
      >
        <LinkList>
          <li><Link href="/heat-pumps/rebates-by-state">Heat Pump Rebates by State (2026)</Link></li>
          <li><Link href="/heat-pumps">Heat Pumps overview</Link></li>
          <li><Link href="/heat-pumps/cost">Heat pump cost guide</Link></li>
          <li><Link href="/battery">Guide to home batteries in 2026</Link></li>
          <li><Link href="/federal-heat-pump-tax-credit-expired">Federal tax credits have ended</Link></li>
        </LinkList>
        <p>
          <b>Disclaimer:</b> This page covers the main statewide, utility, and IRA heat pump incentives available to Missouri homeowners in 2026. It does not estimate your energy bill savings, guarantee eligibility, or represent any incentive program. When the sheet multiplies a rebate by your system&apos;s size, that&apos;s an estimate. Utility rebate amounts and program rules vary by provider and are subject to change. We verify status regularly but programs can change without notice. Always confirm current amounts and eligibility with your utility and contractor before making decisions.
        </p>
      </StateSheets>
    </>
  );
}

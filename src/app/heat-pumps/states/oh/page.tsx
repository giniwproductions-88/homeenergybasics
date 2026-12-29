import Link from "next/link";
import type { Metadata } from "next";
import { incentives } from "@/data/incentives";
import { ohio } from "@/data/states/oh";
import JsonLd from "@/components/JsonLd";
import SourceList from "@/components/SourceList";
import StateSheets, { LinkList, MoreItem, SourcesBox } from "@/components/state/StateSheets";

export const metadata: Metadata = {
  title:
    "Ohio Heat Pump Rebates 2026: Who Pays and What\u2019s Paused | Home Energy Basics",
  description:
    "Which Ohio electric companies and co-ops pay for a heat pump, when Ohio Power\u2019s HELP program is due back, and where the state\u2019s HEAR and HOMES rebates stand.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/oh",
  },
  openGraph: {
    title: "Ohio Heat Pump Rebates 2026: Who Pays and What\u2019s Paused",
    description:
      "Which Ohio electric companies and co-ops pay for a heat pump, what\u2019s paused until January 2027, and where the state rebates stand.",
    url: "https://homeenergybasics.com/heat-pumps/states/oh",
    type: "article",
    publishedTime: "2026-03-23T17:39:46-05:00",
    modifiedTime: `${incentives.OH.lastUpdated}T00:00:00Z`,
  },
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

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What heat pump rebates are available in Ohio in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on your electric company, and most of the big ones don\u2019t pay for heat pumps. These co-ops do, as a rebate or a bill credit. The Energy Cooperative pays $600 for an ENERGY STAR certified heat pump or $400 for another one. Butler pays $600 for a ducted heat pump. Consolidated pays $600 for a mini-split, or for a heat pump added to a gas, propane or oil furnace. Midwest Electric pays $600 for a ducted heat pump, or $500 if it can\u2019t take the co-op\u2019s switch, and $300 for a mini-split. Carroll and Mid-Ohio Energy pay $400 for either kind. In 16 cities and villages, Efficiency Smart pays $750 for a cold-climate heat pump of 2 tons or more, $350 for a smaller one, and $100 for other heat pumps that qualify. Ohio Power\u2019s HELP program is for limited incomes and electric heat. It has paid up to $15,000 for a ducted heat pump or $20,000 for a mini-split, but it\u2019s paused until January 2027. The state\u2019s HEAR and HOMES rebates aren\u2019t open, and the federal tax credits ended December 31, 2025.",
        },
      },
      {
        "@type": "Question",
        name: "When does Ohio Power\u2019s HELP program reopen, and who can get it?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Ohio Power, formerly AEP Ohio, says applications will reopen in January 2027. It hasn\u2019t given a day. HELP is for its home customers with incomes below 300% of the federal poverty level. In 2026 that was $47,880 for one person or $99,000 for four. The heat pump has to replace electric heat or an old heat pump rated 10 SEER or lower. It can\u2019t replace a gas heating system that works, though the program can make exceptions. Your home also needs electric cooling, such as central air or a room air conditioner. In 2026 HELP paid up to $15,000 for a ducted heat pump or $20,000 for a mini-split, and anything above that was yours to pay. It starts with a free home visit, and the work has to be approved first. The 2027 amounts aren\u2019t posted yet.",
        },
      },
      {
        "@type": "Question",
        name: "When will Ohio\u2019s HEAR and HOMES rebates open?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "There\u2019s no date. Ohio was awarded $249 million for the two programs and applied for federal approval on November 12, 2024. The state\u2019s page says it\u2019s still waiting. HEAR would pay up to $8,000 for a heat pump if your income is below 150% of the area median. HOMES would pay up to $4,000 for work that cuts a home\u2019s energy use, at any income. The federal government changed the HEAR rules in May 2026, and Ohio has to follow the new ones before it opens. If you need heat now, don\u2019t wait for these.",
        },
      },
      {
        "@type": "Question",
        name: "Can I get a rebate if I heat with gas, propane or oil?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Often, if you keep the furnace as backup. Butler and Consolidated both pay $600 to add a ducted heat pump to a gas, propane or oil furnace. Midwest Electric allows fossil fuel backup with its $600 ducted rebate. Efficiency Smart, The Energy Cooperative, Carroll and Mid-Ohio Energy don\u2019t say if replacing that heat counts, so call before you buy. Ohio Power\u2019s HELP is for homes with electric heat, though it can make exceptions. If HEAR opens, federal rules won\u2019t let it pay to replace gas, propane or oil heat. They do let you keep that system and add a heat pump, but Ohio could be stricter. HOMES isn\u2019t open either. It would go by how much energy the work saves, and the state\u2019s page gives no rule about the fuel you use now.",
        },
      },
      {
        "@type": "Question",
        name: "Why do so few of Ohio\u2019s big utilities pay for heat pumps?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "A state law, House Bill 6, was enacted in October 2019. It ended the energy efficiency programs that electric utilities had to run, and they closed by December 31, 2020. What\u2019s left at the big companies is mostly for lower incomes, such as Ohio Power\u2019s HELP and FirstEnergy\u2019s Community Connections. Several co-ops still pay heat pump rebates of their own, and 16 cities and villages do through Efficiency Smart.",
        },
      },
      {
        "@type": "Question",
        name: "Do I need a cold-climate heat pump in Ohio?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on where you live. Installers plan for a winter temperature of about 9\u00b0F in Cleveland and 5\u00b0F in Columbus, Cincinnati and Akron. It\u2019s about 2\u00b0F in Dayton and 1\u00b0F in Toledo. Ask how much heat the model you\u2019re quoted makes at your area\u2019s temperature, and what takes over when it\u2019s colder.",
        },
      },
    ],
  };

  // Closed until tapped. The amounts for each company are in src/data/states/oh.ts.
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
              <td>Efficiency Smart cities, cold-climate, 2 tons or more</td>
              <td>$750</td>
              <td>$11,250 to $17,250</td>
            </tr>
            <tr>
              <td>Butler</td>
              <td>$600</td>
              <td>$11,400 to $17,400</td>
            </tr>
            <tr>
              <td>Consolidated, added to a gas, propane or oil furnace</td>
              <td>$600</td>
              <td>$11,400 to $17,400</td>
            </tr>
            <tr>
              <td>Midwest Electric, with its switch</td>
              <td>$600</td>
              <td>$11,400 to $17,400</td>
            </tr>
            <tr>
              <td>The Energy Cooperative, ENERGY STAR certified</td>
              <td>$600</td>
              <td>$11,400 to $17,400</td>
            </tr>
            <tr>
              <td>Carroll or Mid-Ohio Energy</td>
              <td>$400</td>
              <td>$11,600 to $17,600</td>
            </tr>
            <tr>
              <td>A company with no rebate</td>
              <td>None</td>
              <td>$12,000 to $18,000</td>
            </tr>
          </tbody>
        </table>
        <p>
          Bill credits come later, so plan to pay the full price first.
        </p>
        <p>
          <b>Ohio Power&apos;s HELP, once it reopens:</b> in 2026 it paid up to $15,000 for a ducted heat pump, and anything above that was yours to pay. The 2027 amount isn&apos;t posted yet.
        </p>
        <LinkList>
          <li><Link href="/heat-pumps/cost">Heat pump cost guide: what goes into the price</Link></li>
        </LinkList>
      </MoreItem>

      <MoreItem title="My income is low. Is there more help?">
        <p>
          <b>Weatherization (HWAP), open now:</b> free work that makes a home use less energy, and it can include repairing or replacing the heating system. The income limit is $31,920 for one person or $66,000 for four. Each county has a waiting list, so apply early. The rules don&apos;t mention heat pumps, so ask if one is an option.
        </p>
        <p>
          <b>Ohio Power customers:</b> HELP is due to reopen in January 2027. The income limit was $47,880 for one person or $99,000 for four in 2026. Call 888-642-9363 with questions.
        </p>
        <p>
          <b>FirstEnergy customers:</b> Community Connections can check your home and seal air leaks for free. The income limits are the same as for weatherization. A local agency takes the application.
        </p>
        <p>
          <b>AES Ohio customers:</b> it has its own weatherization program, with the same income limits. Call 800-433-8500.
        </p>
        <p>
          <b>Duke Energy Ohio customers:</b> the state approved an energy efficiency program for low-income customers through May 2028. Call the number on your bill and ask what it covers.
        </p>
        <p>
          <b>Columbia Gas customers:</b> WarmChoice is free and can include insulation, air sealing, and repair or replacement of a gas furnace. The income limits are the same as for weatherization. Call the agency for your county: 1-614-621-1171 for central Ohio, or see the list on its page.
        </p>
        <p>
          <b>Enbridge Gas customers:</b> the Housewarming Program helps with insulation and weather-stripping. Call 216-574-7100 to ask who can use it.
        </p>
        <p>
          <b>CenterPoint Energy Ohio customers:</b> it has a weatherization program. Call 800-227-1376 to ask what it covers and who can use it.
        </p>
        <LinkList>
          <li>
            <a href="https://energyhelp.ohio.gov/" target="_blank" rel="noopener noreferrer">
              Apply for HWAP, or for help with energy bills
            </a>
          </li>
          <li>
            <a href="https://www.firstenergycorp.com/save_energy/save_energy_ohio/for_your_home/community_connections.html" target="_blank" rel="noopener noreferrer">
              FirstEnergy Community Connections: find your agency
            </a>
          </li>
          <li>
            <a href="https://www.columbiagasohio.com/WarmChoice" target="_blank" rel="noopener noreferrer">
              WarmChoice: income limits and agencies
            </a>
          </li>
        </LinkList>
      </MoreItem>

      <MoreItem title="Are there low-interest loans for a heat pump?">
        <p>
          <b>In Cincinnati:</b> Revive + Thrive lends homeowners $5,000 to $25,000 at 2% for repairs that can include heating and cooling. The Port&apos;s Legacy loan has no money left for now. The Revive + Thrive loan for the rest of Hamilton County is closed.
        </p>
        <p>
          <b>Butler Rural Electric members:</b> the co-op has loans at a fixed 4.25%. Call 513-867-4400.
        </p>
        <p>
          <b>ECO-Link:</b> this was the state treasurer&apos;s lower-rate loan for home energy work. The treasurer&apos;s list of programs doesn&apos;t include it now. Call (800) 228-1102 before you plan on it.
        </p>
      </MoreItem>

      <MoreItem title="What temperatures do installers plan for in Ohio?">
        <p>
          Ohio winters get cold enough that the size and model you pick matter. These are the temperatures installers plan around:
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
              <td>Cleveland (Cuyahoga)</td>
              <td>9°F</td>
              <td>88°F</td>
            </tr>
            <tr>
              <td>Columbus (Franklin)</td>
              <td>5°F</td>
              <td>92°F</td>
            </tr>
            <tr>
              <td>Cincinnati (Hamilton)</td>
              <td>5°F</td>
              <td>91°F</td>
            </tr>
            <tr>
              <td>Akron (Summit)</td>
              <td>5°F</td>
              <td>88°F</td>
            </tr>
            <tr>
              <td>Dayton (Montgomery)</td>
              <td>2°F</td>
              <td>91°F</td>
            </tr>
            <tr>
              <td>Toledo (Lucas)</td>
              <td>1°F</td>
              <td>90°F</td>
            </tr>
          </tbody>
        </table>
        <p>
          These are the 99% winter and 1% summer design temperatures used to size a system. The guide lists them by county and can use a weather station some distance away. Ask your installer which number they use for your town.
        </p>
        <LinkList>
          <li>
            <a href="https://www.energystar.gov/sites/default/files/Design%20Temperature%20Limit%20Reference%20Guide%20(2019%20Ed)%20-%20ENERGY%20STAR%20Single-Family%20New%20Homes_Rev11.pdf#page=94" target="_blank" rel="noopener noreferrer">
              Source: ENERGY STAR design temperatures by county, 2019 edition
            </a>
          </li>
        </LinkList>
        <p>
          Ask your installer for a Manual J load calculation, and what takes over when it&apos;s colder than the design temperature. Backup can be electric or a gas or propane furnace, and the kind you choose can decide which rebate you get.
        </p>
      </MoreItem>

      <MoreItem title="Can I still get the federal tax credit?">
        <p>
          No. The Section 25C Energy Efficient Home Improvement Credit (up to $2,000 a year for heat pumps) and the Section 25D Residential Clean Energy Credit (30% of the cost of a geothermal heat pump) both ended December 31, 2025. What counts is when the installation is finished, so <b>a system you paid for in 2025 but had installed in 2026 doesn&apos;t qualify</b>. If yours was installed in 2025, claim the credit on your 2025 tax return.
        </p>
        <LinkList>
          <li><Link href="/federal-heat-pump-tax-credit-expired">Full details on the federal credit expiration</Link></li>
        </LinkList>
      </MoreItem>

      <MoreItem title="Sources: where these numbers come from">
        <SourcesBox>
          <SourceList sources={ohIncentive.sources} />
        </SourcesBox>
      </MoreItem>

      <MoreItem title="See also">
        <LinkList>
          <li><Link href="/heat-pumps/states/pa">Pennsylvania Heat Pump Rebates &amp; Incentives</Link></li>
          <li><Link href="/heat-pumps/states/mi">Michigan Heat Pump Rebates &amp; Incentives</Link></li>
          <li><Link href="/heat-pumps/states/in">Indiana Heat Pump Rebates &amp; Incentives</Link></li>
          <li><Link href="/heat-pumps/states/ky">Kentucky Heat Pump Rebates &amp; Incentives</Link></li>
          <li><Link href="/heat-pumps/states/wv">West Virginia Heat Pump Rebates &amp; Incentives</Link></li>
          <li><Link href="/federal-heat-pump-tax-credit-expired">Federal Heat Pump Tax Credits Ended — What It Means</Link></li>
          <li><Link href="/heat-pumps">All State Heat Pump Incentives</Link></li>
        </LinkList>
      </MoreItem>
    </>
  );

  return (
    <>
      <JsonLd data={faqJsonLd} />
      <JsonLd data={articleJsonLd} />

      <StateSheets
        sheet={ohio}
        incentive={ohIncentive}
        title="Ohio Heat Pump Rebates & Incentives (2026)"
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
          <b>Disclaimer:</b> This page covers the main statewide, utility, and IRA heat pump incentives available to Ohio homeowners in 2026. It does not estimate your energy bill savings, guarantee eligibility, or represent any incentive program. Not every Ohio co-op or city utility has its own sheet here. Ohio&apos;s HEAR and HOMES programs aren&apos;t open, and the amounts may change before they are. Utility rebate amounts and program rules vary by provider and are subject to change. We verify status regularly but programs can change without notice. Always confirm current amounts and eligibility with your utility, the Ohio Department of Development, and your contractor before making decisions.
        </p>
      </StateSheets>
    </>
  );
}

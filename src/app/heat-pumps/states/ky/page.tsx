import Link from "next/link";
import type { Metadata } from "next";
import { incentives } from "@/data/incentives";
import { kentucky } from "@/data/states/ky";
import JsonLd from "@/components/JsonLd";
import SourceList from "@/components/SourceList";
import StateSheets, { LinkList, MoreItem, SourcesBox } from "@/components/state/StateSheets";

export const metadata: Metadata = {
  title:
    "Kentucky Heat Pump Rebates 2026: $400 From LG&E and KU | Home Energy Basics",
  description:
    "LG&E and KU pay $400 for a heat pump. With electric heat, East Kentucky Power co-ops pay $500 to $1,000 and TVA pays $500 or $800.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/ky",
  },
  openGraph: {
    title: "Kentucky Heat Pump Rebates 2026: $400 From LG&E and KU",
    description:
      "LG&E and KU pay $400 for a heat pump. With electric heat, East Kentucky Power co-ops pay $500 to $1,000 and TVA pays $500 or $800.",
    url: "https://homeenergybasics.com/heat-pumps/states/ky",
    type: "article",
    publishedTime: "2026-03-24T08:17:07-05:00",
    modifiedTime: `${incentives.KY.lastUpdated}T00:00:00Z`,
  },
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

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What heat pump rebates are available in Kentucky in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on your electric company. LG&E and KU pay $400 for a ducted heat pump or a mini-split. In homes that already heat with electricity, East Kentucky Power\u2019s 16 co-ops pay $500 to $1,000 for a ducted heat pump. TVA\u2019s power companies pay $500 or $800, or $1,500 for geothermal, and Kentucky Power pays $400 or $500 for a ducted one. Duke Energy Kentucky pays $300 to $800, and Henderson\u2019s city utility pays $150 to $350. Paducah Power pays too, but you have to call for the amount. Kentucky\u2019s HEAR and HOMES rebates haven\u2019t opened, and the federal tax credits ended December 31, 2025.",
        },
      },
      {
        "@type": "Question",
        name: "Can I get a rebate for replacing my gas furnace with a heat pump?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Ask before you buy, because many of these rebates are for homes that already heat with electricity. Kentucky Power doesn\u2019t allow switching from another fuel. East Kentucky Power says its co-ops\u2019 rebates are only for homes with electric heat. Owen Electric and Fleming-Mason describe one of theirs more loosely, so call if you\u2019re a member. TVA\u2019s rules from October 2023 say a new all-electric heat pump has to replace all-electric equipment, but TVA\u2019s own rebate page doesn\u2019t mention that. LG&E, KU and Duke don\u2019t say if it matters, so ask them first. Ask Henderson too, because its form lists only electric resistance heat or a heat pump as the old system. Paducah Power pays for a heat pump paired with a natural gas furnace. If HEAR opens, it won\u2019t pay to replace gas, propane or oil heat, but federal rules let you keep that system and add a heat pump.",
        },
      },
      {
        "@type": "Question",
        name: "When will Kentucky\u2019s HEAR and HOMES rebates open?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "There\u2019s no date. Kentucky can\u2019t open them until the Department of Energy gives its full approval, tells the state it can start, and releases the money. The state hasn\u2019t set its final rebate amounts either. Its site, energyrebates.ky.gov, says anyone offering these rebates now is misinformed. Work finished before the program opens won\u2019t count. The money is available through September 30, 2031.",
        },
      },
      {
        "@type": "Question",
        name: "Can I combine a utility rebate with HEAR in Kentucky?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Don\u2019t count on a combined amount yet. Kentucky\u2019s FAQ says a household can get a state rebate and a utility rebate, but the state hasn\u2019t finished its rules or set its amounts. When HEAR opens, ask the state and your utility how the two work on the same heat pump. HEAR and HOMES can\u2019t both pay for the same upgrade.",
        },
      },
      {
        "@type": "Question",
        name: "Are there rebates for heat pump water heaters in Kentucky?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, from several companies. TVA takes $900 off with a coupon you get before you buy. Kentucky Power pays $500, Duke Energy Kentucky pays $350, LG&E and KU pay $300, and East Kentucky Power\u2019s co-ops pay $250. Kentucky Power\u2019s and the co-ops\u2019 are for homes that heat with electricity. Each one has its own rules, and these are separate from the heat pump rebates.",
        },
      },
      {
        "@type": "Question",
        name: "Do I need a cold-climate heat pump in Kentucky?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on where you live and the model. Installers plan for a winter temperature of about 5\u00b0F in Covington, 10\u00b0F in Louisville, 13\u00b0F in Lexington, and 15\u00b0F in Bowling Green and Paducah. Ask how much heat the model you\u2019re quoted makes at your area\u2019s temperature, and what takes over when it\u2019s colder. If you\u2019re in an East Kentucky Power co-op and replacing a heat pump, a cold-climate one gets $1,000 instead of $500.",
        },
      },
    ],
  };

  // Closed until tapped. The amounts for each company are in src/data/states/ky.ts.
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
              <td>East Kentucky Power co-op, ENERGY STAR model replacing an electric furnace or baseboards</td>
              <td>$1,000</td>
              <td>$11,000 to $17,000</td>
            </tr>
            <tr>
              <td>TVA power company, 17 SEER2, in a home with electric heat</td>
              <td>$800</td>
              <td>$11,200 to $17,200</td>
            </tr>
            <tr>
              <td>Duke, 17 SEER2, replacing a system that still works</td>
              <td>$800</td>
              <td>$11,200 to $17,200</td>
            </tr>
            <tr>
              <td>East Kentucky Power co-op, ENERGY STAR model replacing a heat pump</td>
              <td>$500</td>
              <td>$11,500 to $17,500</td>
            </tr>
            <tr>
              <td>Kentucky Power, 16.2 SEER2, in a home with electric heat</td>
              <td>$500</td>
              <td>$11,500 to $17,500</td>
            </tr>
            <tr>
              <td>LG&amp;E or KU</td>
              <td>$400</td>
              <td>$11,600 to $17,600</td>
            </tr>
            <tr>
              <td>Henderson, 17 SEER2</td>
              <td>$350</td>
              <td>$11,650 to $17,650</td>
            </tr>
            <tr>
              <td>A company with no rebate</td>
              <td>None</td>
              <td>$12,000 to $18,000</td>
            </tr>
          </tbody>
        </table>
        <p>
          The rebate comes after the work, so plan to pay the full price first. A model with a high enough rating may cost more than a basic one. Only one electric company serves your home, so you can&apos;t add up rebates from two of them.
        </p>
        <LinkList>
          <li><Link href="/heat-pumps/cost">Heat pump cost guide: what goes into the price</Link></li>
        </LinkList>
      </MoreItem>

      <MoreItem title="My income is low. Is there more help?">
        <p>
          <b>Weatherization, in every county:</b> free work that makes a home use less energy, and it can include new heating equipment if you need it. The income limit is $31,920 for one person or $66,000 for four in 2026. Call 211 or text your ZIP code to 898211 to find your agency.
        </p>
        <p>
          <b>LG&amp;E and KU customers:</b> WeCare does free upgrades for homeowners and renters, which can include insulation and duct sealing. The income limit is 200% of the federal poverty level, the same as for weatherization. You can also get in if you already get help such as LIHEAP, Medicaid or SNAP. You need a month of service first, and a home can&apos;t have had WeCare in the last three years. Renters need the owner&apos;s consent. Call 502-589-1444 for LG&amp;E or 800-981-0600 for KU.
        </p>
        <p>
          <b>TVA power companies:</b> Home Uplift gives an average of $10,000 in free upgrades, where the power company offers it. It&apos;s for single-family homes and some manufactured homes. Call 1-888-986-7262.
        </p>
        <p>
          <b>East Kentucky Power co-ops:</b> CARES adds up to $3,000 to the weatherization work on a home with electric heat, and that can go toward a heat pump. You apply through your community action agency, and the money goes to the agency.
        </p>
        <p>
          <b>Kentucky Power customers:</b> Targeted Energy Efficiency pays for upgrades in homes with electric heat that use about 700 kWh a month. Heat pumps are on its list. Your income can&apos;t be above the federal poverty guidelines. Ask your community action agency.
        </p>
        <p>
          <b>Duke Energy Kentucky customers:</b> Duke has free help for homes up to 200% of the federal poverty level. It can include repairing or replacing a furnace.
        </p>
        <p>
          <b>Henderson customers:</b> HMP&amp;L and Audubon Area Community Services do weatherization for homes up to 200% of the federal poverty level. It can include repairing or replacing heating equipment. Call 270-775-6145.
        </p>
        <LinkList>
          <li>
            <a href="https://www.kyhousing.org/programs/administering-weatherization" target="_blank" rel="noopener noreferrer">
              Weatherization in Kentucky
            </a>
          </li>
          <li>
            <a href="https://lge-ku.com/wecare" target="_blank" rel="noopener noreferrer">
              WeCare, for LG&amp;E and KU customers
            </a>
          </li>
          <li>
            <a href="https://energyright.com/residential/energy-upgrades-bill-assistance/home-uplift/" target="_blank" rel="noopener noreferrer">
              Home Uplift, for TVA power companies
            </a>
          </li>
        </LinkList>
      </MoreItem>

      <MoreItem title="Are there low-interest loans for a heat pump?">
        <p>
          <b>TVA power companies:</b> some of them lend $2,500 to $20,000 with nothing down, and you may qualify with a credit score of 625 or higher. The equipment backs the loan. Warren RECC, Tri-County Electric, Hopkinsville Electric and West Kentucky RECC list heat pump loans at 8% interest, for up to 10 years. Ask your own power company if it offers one.
        </p>
        <p>
          <b>Inter-County Energy members:</b> the co-op lends up to $10,000 for a heat pump, for up to 5 years. Call 859-936-7821 for the rate.
        </p>
        <p>
          <b>Farmers RECC members:</b> its How$mart program is a low-interest loan for energy work that you pay back on your electric bill. Call 270-651-2191 and ask if a heat pump counts. Big Sandy, Fleming-Mason, Grayson, Jackson and Licking Valley have the same kind of program in their rates filed with the state, so ask yours if it&apos;s still offered.
        </p>
      </MoreItem>

      <MoreItem title="What temperatures do installers plan for in Kentucky?">
        <p>
          All of Kentucky is in climate zone 4A, but some places get colder than others. These are the temperatures installers plan around:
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
              <td>Covington (Kenton)</td>
              <td>5°F</td>
              <td>91°F</td>
            </tr>
            <tr>
              <td>Louisville (Jefferson)</td>
              <td>10°F</td>
              <td>93°F</td>
            </tr>
            <tr>
              <td>Owensboro (Daviess)</td>
              <td>10°F</td>
              <td>94°F</td>
            </tr>
            <tr>
              <td>Lexington (Fayette)</td>
              <td>13°F</td>
              <td>90°F</td>
            </tr>
            <tr>
              <td>Bowling Green (Warren)</td>
              <td>15°F</td>
              <td>92°F</td>
            </tr>
            <tr>
              <td>Paducah (McCracken)</td>
              <td>15°F</td>
              <td>95°F</td>
            </tr>
          </tbody>
        </table>
        <p>
          These are the 99% winter and 1% summer design temperatures used to size a system. The guide lists them by county and can use a weather station some distance away. Ask your installer which number they use for your town.
        </p>
        <LinkList>
          <li>
            <a href="https://www.energystar.gov/sites/default/files/Design%20Temperature%20Limit%20Reference%20Guide%20(2019%20Ed)%20-%20ENERGY%20STAR%20Single-Family%20New%20Homes_Rev11.pdf#page=46" target="_blank" rel="noopener noreferrer">
              Source: ENERGY STAR design temperatures by county, 2019 edition
            </a>
          </li>
        </LinkList>
        <p>
          Ask your installer for a Manual J load calculation, and what takes over when it&apos;s colder than the design temperature. Backup can be electric or a gas or propane furnace, and what you choose can affect your rebate.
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
          <SourceList sources={kyIncentive.sources} />
        </SourcesBox>
      </MoreItem>

      <MoreItem title="See also">
        <LinkList>
          <li><Link href="/heat-pumps/utilities/tva-energyright">TVA EnergyRight rebates, across its whole region</Link></li>
          <li><Link href="/heat-pumps/utilities/duke-energy">Duke Energy heat pump rebates, state by state</Link></li>
          <li><Link href="/heat-pumps/states/va">Virginia Heat Pump Rebates &amp; Incentives</Link></li>
          <li><Link href="/heat-pumps/states/tn">Tennessee Heat Pump Rebates &amp; Incentives</Link></li>
          <li><Link href="/heat-pumps/states/in">Indiana Heat Pump Rebates &amp; Incentives</Link></li>
          <li><Link href="/heat-pumps/states/oh">Ohio Heat Pump Rebates &amp; Incentives</Link></li>
          <li><Link href="/heat-pumps/states/wv">West Virginia Heat Pump Rebates &amp; Incentives</Link></li>
          <li><Link href="/federal-heat-pump-tax-credit-expired">Federal Heat Pump Tax Credits Have Expired</Link></li>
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
        sheet={kentucky}
        incentive={kyIncentive}
        title="Kentucky Heat Pump Rebates & Incentives (2026)"
        more={more}
      >
        <LinkList>
          <li><Link href="/heat-pumps/rebates-by-state">Heat Pump Rebates by State (2027)</Link></li>
          <li><Link href="/heat-pumps">Heat Pumps overview</Link></li>
          <li><Link href="/heat-pumps/cost">Heat pump cost guide</Link></li>
          <li><Link href="/battery">Guide to home batteries in 2026</Link></li>
          <li><Link href="/federal-heat-pump-tax-credit-expired">Federal tax credits have ended</Link></li>
        </LinkList>
        <p>
          <b>Disclaimer:</b> This page covers the main statewide, utility, and IRA heat pump incentives available to Kentucky homeowners in 2026. It does not estimate your energy bill savings, guarantee eligibility, or represent any incentive program. Not every Kentucky co-op or city utility has its own sheet here. Kentucky&apos;s HEAR and HOMES programs aren&apos;t open, and the amounts may change before they are. Utility rebate amounts and program rules vary by provider and are subject to change. We verify status regularly but programs can change without notice. Always confirm current amounts and eligibility with your utility, the Kentucky Energy and Environment Cabinet, and your contractor before making decisions.
        </p>
      </StateSheets>
    </>
  );
}

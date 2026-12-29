import Link from "next/link";
import type { Metadata } from "next";
import { incentives } from "@/data/incentives";
import { arizona } from "@/data/states/az";
import JsonLd from "@/components/JsonLd";
import SourceList from "@/components/SourceList";
import StateSheets, { LinkList, MoreItem, SourcesBox } from "@/components/state/StateSheets";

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

export default function ArizonaPage() {
  const azIncentive = incentives.AZ;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What heat pump rebates are available in Arizona in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Efficiency Arizona, the state’s rebate program, pays up to $8,000 if your household earns 150% of the area median income or less. Your electric company may pay too. SRP pays $75 to $225 a ton, up to $1,125. TEP pays up to $720 and UniSource up to $450. SSVEC pays $500 for an all-electric heat pump, or $200 for one paired with a gas furnace. ED3 pays $350 to $500. Columbus Electric pays $1,500 for a heat pump above 1.5 tons, or $500 for a smaller one. Mohave Electric lists $200 to $2,000 for income-qualified members. Garkane lists $100 a ton on a 2023 form, and Dixie Power pays $200 a ton in new homes only. APS doesn’t list a heat pump rebate. Flagstaff’s city rebate is out of money, and the federal tax credits ended December 31, 2025.",
        },
      },
      {
        "@type": "Question",
        name: "Can I get a rebate if I heat with gas, propane or oil?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, but it depends on the program. Efficiency Arizona can help pay for a heat pump you add while keeping your gas, propane or oil heat. It can’t pay to replace that heat. Columbus Electric’s form lists natural gas and propane heat among the systems you can replace. SRP, TEP, UniSource, SSVEC, ED3, Mohave Electric and Garkane don’t say if replacing gas, propane or oil heat counts, so call yours before you buy. SSVEC also pays $200 for a heat pump paired with a gas furnace. Dixie Power’s rebate is only for new homes.",
        },
      },
      {
        "@type": "Question",
        name: "Can I combine Efficiency Arizona with a utility rebate?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes, if your utility’s rules allow it too. Efficiency Arizona lets you add utility rebates, as long as the total isn’t more than the project cost. TEP and UniSource each need a contractor from their own program, and Efficiency Arizona needs one of its Qualified Contractors, so ask if one contractor can handle both. You can’t add another federal grant or rebate for the same upgrade.",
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

  // Closed until tapped. The amounts for each company are in src/data/states/az.ts.
  const more = (
    <>
      {faqJsonLd.mainEntity.map((faq) => (
        <MoreItem key={faq.name} title={faq.name}>
          <p>{faq.acceptedAnswer.text}</p>
        </MoreItem>
      ))}

      <MoreItem title="What will I pay after the rebate?">
        <p>
          We estimate <b>$12,000 to $18,000</b> for a typical ducted heat pump, installed. With Efficiency Arizona alone, that leaves:
        </p>
        <table>
          <thead>
            <tr>
              <th>Household income</th>
              <th>Rebate</th>
              <th>You pay</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Below 80% of the area median</td>
              <td>$8,000</td>
              <td>$4,000 to $10,000</td>
            </tr>
            <tr>
              <td>80% to 150%</td>
              <td>$6,000 to $8,000</td>
              <td>$6,000 to $10,000</td>
            </tr>
            <tr>
              <td>Above 150%</td>
              <td>None</td>
              <td>$12,000 to $18,000</td>
            </tr>
          </tbody>
        </table>
        <p>
          This assumes the whole price counts toward the rebate. The program says you also pay taxes and installation fees, so you could pay more. Ask your contractor what counts.
        </p>
        <p>
          With only your electric company&apos;s rebate, that leaves:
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
              <td>Columbus Electric, above 1.5 tons</td>
              <td>$1,500</td>
              <td>$10,500 to $16,500</td>
            </tr>
            <tr>
              <td>SRP, 5 tons, variable-capacity</td>
              <td>$1,125</td>
              <td>$10,875 to $16,875</td>
            </tr>
            <tr>
              <td>TEP</td>
              <td>Up to $720</td>
              <td>$11,280 to $17,280</td>
            </tr>
            <tr>
              <td>SSVEC, all-electric</td>
              <td>$500</td>
              <td>$11,500 to $17,500</td>
            </tr>
            <tr>
              <td>ED3, 18 SEER2 or higher</td>
              <td>$500</td>
              <td>$11,500 to $17,500</td>
            </tr>
            <tr>
              <td>UniSource</td>
              <td>Up to $450</td>
              <td>$11,550 to $17,550</td>
            </tr>
            <tr>
              <td>A company with no rebate</td>
              <td>None</td>
              <td>$12,000 to $18,000</td>
            </tr>
          </tbody>
        </table>
        <p>
          Some homes get more. Columbus Electric adds $500 for a ducted heat pump paired with gas or propane heat, and ED3 may add up to 50% for lower incomes. Mohave Electric isn&apos;t in the table because it&apos;s for income-qualified members, and Garkane isn&apos;t because you need to call to confirm what you&apos;d get. Dixie Power pays only for new homes.
        </p>
        <p>
          <b>Getting both:</b> take the utility rebate off too. With SRP&apos;s $1,125, a home below 80% of the area median would pay $2,875 to $8,875. A home from 80% to 150% would pay $4,875 to $8,875.
        </p>
        <LinkList>
          <li><Link href="/heat-pumps/cost">Heat pump cost guide: what goes into the price</Link></li>
        </LinkList>
      </MoreItem>

      <MoreItem title="My income is low. Is there more help?">
        <p>
          <b>Efficiency Arizona:</b> below 80% of the area median income, it can cover the full product cost of a heat pump, up to $8,000.
        </p>
        <p>
          <b>Free weatherization:</b> for households at or below 200% of the federal poverty level. In 2026, that&apos;s $31,920 a year for one person or $66,000 for four. In some cases, it can repair or replace heating and cooling equipment. Homeowners and renters can apply. In Phoenix, call 602-534-4444.
        </p>
        <p>
          <b>APS customers with a broken air conditioner:</b> limited-income homeowners may get help to fix or replace it. APS says AllThrive365 covers La Paz, Maricopa, Pinal, Yavapai and Yuma counties, and Wildfire covers all of Arizona.
        </p>
        <p>
          <b>In Flagstaff:</b> Energy Upgrades for Healthy Homes gives free upgrades worth up to $10,000 to households below the area median income. You can apply all year.
        </p>
        <p>
          <b>ED3 customers:</b> ED3 may add up to 50% to its rebate. Ask for its income limits.
        </p>
        <p>
          <b>Mohave Electric members:</b> its $200 to $2,000 heat pump rebate is for income-qualified members. Call (928) 763-1100 and ask for the limit.
        </p>
      </MoreItem>

      <MoreItem title="Are there low-interest loans for a heat pump?">
        <p>
          <b>Trico Electric members:</b> the co-op lends at 1.99%, and you repay it on your electric bill. You need a credit score of at least 620, or 701 and a lien for more than $10,000.
        </p>
        <p>
          <b>SHILA:</b> this nonprofit lends to Arizona homeowners at 8% to 11%, with no minimum credit score. Air conditioning is one of the projects it funds, so ask if a heat pump counts. Call (602) 753-6705.
        </p>
        <LinkList>
          <li>
            <a href="https://trico.coop/sustainable-programs/energy-efficiency-loan-program/" target="_blank" rel="noopener noreferrer">
              Trico Electric&apos;s loan
            </a>
          </li>
          <li>
            <a href="https://shilaaz.org/home-improvement/" target="_blank" rel="noopener noreferrer">
              SHILA&apos;s home improvement loans
            </a>
          </li>
        </LinkList>
      </MoreItem>

      <MoreItem title="What temperatures do installers plan for in Arizona?">
        <p>
          It depends a lot on how high up you live. These are winter temperatures installers plan around:
        </p>
        <table>
          <thead>
            <tr>
              <th>County</th>
              <th>Winter</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Yuma</td>
              <td>27°F</td>
            </tr>
            <tr>
              <td>Maricopa (Phoenix)</td>
              <td>24°F</td>
            </tr>
            <tr>
              <td>Pima (Tucson)</td>
              <td>22°F</td>
            </tr>
            <tr>
              <td>Cochise (Sierra Vista)</td>
              <td>16°F</td>
            </tr>
            <tr>
              <td>Yavapai (Prescott)</td>
              <td>11°F</td>
            </tr>
            <tr>
              <td>Coconino (Flagstaff)</td>
              <td>-3°F</td>
            </tr>
          </tbody>
        </table>
        <p>
          These are 99% design temperatures. The guide gives one number for a whole county, and its weather station can be much higher or lower than your town. In summer, it lists 111°F for Maricopa County and 109°F for Pima County. Ask your installer which numbers they use for your town.
        </p>
        <LinkList>
          <li>
            <a href="https://www.energystar.gov/sites/default/files/Design%20Temperature%20Limit%20Reference%20Guide%20(2019%20Ed)%20-%20ENERGY%20STAR%20Single-Family%20New%20Homes_Rev11.pdf#page=8" target="_blank" rel="noopener noreferrer">
              Source: ENERGY STAR design temperatures by county, 2019 edition
            </a>
          </li>
        </LinkList>
        <p>
          Ask your installer for a Manual J load calculation, so the system is the right size for your summers and your winters.
        </p>
      </MoreItem>

      <MoreItem title="Can I still get the federal tax credit?">
        <p>
          No. Section 25C, which paid up to $2,000 a year for a heat pump, and Section 25D, the clean energy credit, both ended December 31, 2025. What counts is when the installation is finished, so <b>a system you paid for in 2025 but had installed in 2026 doesn&apos;t qualify</b>. If yours was installed by December 31, 2025, you may still be able to claim it on your 2025 tax return.
        </p>
        <LinkList>
          <li><Link href="/federal-heat-pump-tax-credit-expired">Full details on the federal credit expiration</Link></li>
        </LinkList>
      </MoreItem>

      <MoreItem title="Sources: where these numbers come from">
        <SourcesBox>
          <SourceList sources={azIncentive.sources} />
        </SourcesBox>
      </MoreItem>

      <MoreItem title="See also">
        <LinkList>
          <li><Link href="/heat-pumps/states/nv">Nevada Heat Pump Rebates</Link></li>
          <li><Link href="/heat-pumps/states/nm">New Mexico Heat Pump Rebates</Link></li>
          <li><Link href="/heat-pumps/states/ca">California Heat Pump Rebates</Link></li>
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
        sheet={arizona}
        incentive={azIncentive}
        title="Arizona Heat Pump Rebates & Incentives (2026)"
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
          <b>Disclaimer:</b> This page covers the main state, utility and federal heat pump incentives for Arizona homeowners in 2026. It does not calculate savings, guarantee eligibility, or represent any incentive program. Not every Arizona co-op or city utility has its own sheet here. Utility rebates depend on which company delivers your electricity. We verify status regularly but programs can change without notice. Always confirm current amounts and eligibility with Efficiency Arizona, your utility, and your contractor before making decisions.
        </p>
      </StateSheets>
    </>
  );
}

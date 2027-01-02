import Link from "next/link";
import type { Metadata } from "next";
import { incentives } from "@/data/incentives";
import { kansas } from "@/data/states/ks";
import JsonLd from "@/components/JsonLd";
import SourceList from "@/components/SourceList";
import StateSheets, { LinkList, MoreItem, SourcesBox } from "@/components/state/StateSheets";

export const metadata: Metadata = {
  title:
    "Kansas Heat Pump Rebates 2026: What Each Utility Pays | Home Energy Basics",
  description:
    "What Evergy, Wheatland, FreeState, Caney Valley and the KEPCo co-ops pay for a heat pump in Kansas, how your current heat changes it, and where the state rebates stand.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/ks",
  },
  openGraph: {
    title: "Kansas Heat Pump Rebates 2026: What Each Utility Pays",
    description:
      "What Kansas electric companies pay for a heat pump, the deadlines to apply, and where the state rebates stand.",
    url: "https://homeenergybasics.com/heat-pumps/states/ks",
    type: "article",
    publishedTime: "2026-03-24T19:30:41-05:00",
    modifiedTime: `${incentives.KS.lastUpdated}T00:00:00Z`,
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Kansas Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-24T19:30:41-05:00",
  dateModified: `${incentives.KS.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/ks",
};

export default function KansasPage() {
  const ksIncentive = incentives.KS;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What heat pump rebates are available in Kansas in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on your electric company. In 2026, Evergy paid $500 to $1,000 for a ducted air-source heat pump and $1,000 for a ground-source one. Either one had to replace a heat pump, or a central air conditioner in a home with electric heat. A mini-split got $150 if it replaced a mini-split or was added to a home with electric heat. Call 855-667-7594 for its 2027 amounts. Wheatland Electric pays $50 per half ton, or $200 per unit for a mini-split. FreeState Electric pays $50 to $125 per half ton in its East District. KEPCo, which supplies 17 co-ops, lists the same $50 to $125 per half ton for its members to pass on, and Caney Valley adds $200 of its own. Midwest Energy has financing you repay on your bill, but we found no rebate there. Kansas City BPU\u2019s budget mentions rebates, but it doesn\u2019t post an amount, so call. The state\u2019s HEAR and HOMES rebates aren\u2019t open yet. The federal tax credits ended December 31, 2025.",
        },
      },
      {
        "@type": "Question",
        name: "Can I get a rebate if I heat with gas, propane or oil?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Evergy won\u2019t pay for a heat pump that replaces gas, propane or oil heat. It does pay $400 to $600 if you replace a central air conditioner with a new one that\u2019s SEER2 15.2 or higher. Wheatland pays $200 per unit for a new air conditioner with a gas or electric furnace. Wheatland, FreeState, Caney Valley and KEPCo don\u2019t say if your old heat matters for a heat pump, so call before you buy. Wheatland\u2019s and FreeState\u2019s forms both have a choice for gas or propane backup. When the state\u2019s HEAR rebate opens, federal rules won\u2019t let it pay to replace gas, propane or oil heat. They do let a home keep that system and add a heat pump. Kansas hasn\u2019t posted its own rule yet.",
        },
      },
      {
        "@type": "Question",
        name: "When will the Kansas HEAR and HOMES rebates open?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "There\u2019s no date. The state first expected to open them in 2025, and now says it\u2019s reviewing new federal guidance. The Kansas Energy Office, part of the Kansas Corporation Commission, is in charge, with help from a company called HORNE. Kansas is set to get $105.6 million for the two programs. Under federal limits, HEAR could pay up to $8,000 for a heat pump. HOMES could usually pay up to $8,000, or more to lower incomes if the federal government approves it. Kansas hasn\u2019t posted its own amounts. Work done before your application is accepted won\u2019t count, but the state also says not to wait if you need the work now.",
        },
      },
      {
        "@type": "Question",
        name: "Can I combine a utility rebate with HEAR or HOMES?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Kansas hasn\u2019t said yet. Federal rules encourage states to let HEAR work with other programs, but HEAR can\u2019t be combined with another federal rebate, including HOMES, for the same upgrade. Neither one is open in Kansas, so a utility rebate is the one to use today. When they open, ask both programs before you sign a contract.",
        },
      },
      {
        "@type": "Question",
        name: "Are Evergy\u2019s rebates continuing in 2027?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Evergy\u2019s chart says the program runs until December 31, 2027, but its terms only held the 2026 amounts through December 31, 2026. We haven\u2019t confirmed the 2027 amounts. Call 855-667-7594 and ask what you\u2019ll get before you sign. Your contractor\u2019s application has to reach Evergy within 30 days after the work is done.",
        },
      },
      {
        "@type": "Question",
        name: "Do I need a cold-climate heat pump in Kansas?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on where you live. Installers plan for a winter temperature of about 7\u00b0F in Wichita, Topeka, Lawrence and Salina, and 8\u00b0F in Dodge City. It\u2019s about 5\u00b0F in Johnson County and Hays, 4\u00b0F in Goodland and 2\u00b0F in Kansas City, Kansas. Ask how much heat the model you\u2019re quoted makes at your area\u2019s temperature, and what takes over when it\u2019s colder. If it falls short, ask for a quote on a cold-climate model too.",
        },
      },
    ],
  };

  // Closed until tapped. The amounts for each company are in src/data/states/ks.ts.
  const more = (
    <>
      {faqJsonLd.mainEntity.map((faq) => (
        <MoreItem key={faq.name} title={faq.name}>
          <p>{faq.acceptedAnswer.text}</p>
        </MoreItem>
      ))}

      <MoreItem title="What will I pay after the rebate?">
        <p>
          Prices vary a lot, so get at least two quotes and take the rebate off each one. Our cost guide explains what goes into the price. Here&apos;s what a <b>3-ton ducted air-source heat pump</b> gets:
        </p>
        <table>
          <thead>
            <tr>
              <th>Electric company</th>
              <th>Rebate</th>
              <th>What to know</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Evergy, replacing a heat pump, or a central air conditioner in a home with electric heat</td>
              <td>$500, $700, $900 or $1,000</td>
              <td>2026 amounts, so call for 2027. A higher SEER2 rating gets more. An Evergy-authorized contractor has to do the work</td>
            </tr>
            <tr>
              <td>Evergy, home heated with gas, propane or oil</td>
              <td>None</td>
              <td>A new central air conditioner in place of an old one gets $400 to $600 if it&apos;s SEER2 15.2 or higher</td>
            </tr>
            <tr>
              <td>Wheatland Electric</td>
              <td>$300</td>
              <td>$50 per half ton. Existing single-family homes only</td>
            </tr>
            <tr>
              <td>FreeState Electric, East District</td>
              <td>$300, $450 or $600</td>
              <td>You have to use its Time of Use rate for 2 years</td>
            </tr>
            <tr>
              <td>Caney Valley Electric</td>
              <td>$500, $650 or $800</td>
              <td>The co-op has to inspect the work</td>
            </tr>
            <tr>
              <td>Another KEPCo co-op</td>
              <td>$300, $450 or $600</td>
              <td>From KEPCo&apos;s 2023 page. Confirm it with your co-op</td>
            </tr>
          </tbody>
        </table>
        <p>
          For FreeState, Caney Valley and KEPCo, the lowest amount starts at 14.3 SEER2, the middle one at 15.2 and the highest at 16.
        </p>
        <p>
          Many Evergy contractors can take the rebate off your price upfront. Ask the co-ops how and when they pay.
        </p>
        <LinkList>
          <li><Link href="/heat-pumps/cost">Heat pump cost guide: what goes into the price</Link></li>
        </LinkList>
      </MoreItem>

      <MoreItem title="My income is low. Is there more help?">
        <p>
          <b>Weatherization, open now:</b> free work that makes a home use less energy, for owners and renters. It can include repairing or replacing the heating system. The state&apos;s rules tell agencies to consider a heat pump when a home has electric resistance heat, such as baseboards. Switching from gas or propane is approved only case by case.
        </p>
        <p>
          <b>Who can get it:</b> the income limit is $31,920 for one person or $66,000 for four. An older table on the state&apos;s website shows lower limits, so check with your agency. You also meet the income rule if someone in your home gets SSI, TANF or LIEAP, the state&apos;s help with energy bills. A home weatherized in the past 15 years usually can&apos;t get it again.
        </p>
        <p>
          <b>How to apply:</b> call the agency that covers your county, or the state housing office at 785-217-2001 if you aren&apos;t sure which one that is:
        </p>
        <ul>
          <li>North Central Regional Planning Commission: 800-432-0303</li>
          <li>Northeast Kansas Community Action Program: 785-742-2222, ext. 109</li>
          <li>South Central Kansas Economic Development: 316-262-7035</li>
          <li>East Central Kansas Economic Opportunity Corporation: 888-833-0832</li>
        </ul>
        <p>
          <b>Evergy customers:</b> your account has to be active to get weatherization through Evergy, and renters need the landlord&apos;s written permission. The landlord also has to agree not to raise the rent for at least two years after the work is done. If your income is too high for it, Evergy also has 0% financing for middle incomes. The details are on its sheet above.
        </p>
        <p>
          <b>Not open yet:</b> HEAR could pay up to $8,000 for a heat pump. It can cover up to the full cost if your income is below 80% of the median for your area.
        </p>
        <LinkList>
          <li>
            <a href="https://kshousingcorp.org/wp-content/uploads/2023/10/Weatherization-Map-3.25-1.pdf" target="_blank" rel="noopener noreferrer">
              Weatherization: find the agency for your county (PDF map)
            </a>
          </li>
          <li>
            <a href="https://kshousingcorp.org/wp-content/uploads/2024/06/Standardized-Weatherization-Application-2.23.26.pdf" target="_blank" rel="noopener noreferrer">
              Weatherization: the application and income limits (PDF)
            </a>
          </li>
        </LinkList>
      </MoreItem>

      <MoreItem title="What temperatures do installers plan for in Kansas?">
        <p>
          These are the temperatures installers plan around:
        </p>
        <table>
          <thead>
            <tr>
              <th>County (city)</th>
              <th>Winter</th>
              <th>Summer</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Ford (Dodge City)</td>
              <td>8°F</td>
              <td>98°F</td>
            </tr>
            <tr>
              <td>Sedgwick (Wichita)</td>
              <td>7°F</td>
              <td>99°F</td>
            </tr>
            <tr>
              <td>Saline (Salina)</td>
              <td>7°F</td>
              <td>99°F</td>
            </tr>
            <tr>
              <td>Shawnee (Topeka)</td>
              <td>7°F</td>
              <td>96°F</td>
            </tr>
            <tr>
              <td>Douglas (Lawrence)</td>
              <td>7°F</td>
              <td>96°F</td>
            </tr>
            <tr>
              <td>Riley (Manhattan)</td>
              <td>6°F</td>
              <td>97°F</td>
            </tr>
            <tr>
              <td>Finney (Garden City)</td>
              <td>6°F</td>
              <td>97°F</td>
            </tr>
            <tr>
              <td>Johnson (Overland Park, Olathe)</td>
              <td>5°F</td>
              <td>96°F</td>
            </tr>
            <tr>
              <td>Ellis (Hays)</td>
              <td>5°F</td>
              <td>99°F</td>
            </tr>
            <tr>
              <td>Sherman (Goodland)</td>
              <td>4°F</td>
              <td>95°F</td>
            </tr>
            <tr>
              <td>Wyandotte (Kansas City)</td>
              <td>2°F</td>
              <td>96°F</td>
            </tr>
          </tbody>
        </table>
        <p>
          These are the 99% winter and 1% summer design temperatures used to size a system. The guide lists them by county and can use a weather station some distance away. Ask your installer which number they use for your town.
        </p>
        <LinkList>
          <li>
            <a href="https://www.energystar.gov/sites/default/files/Design%20Temperature%20Limit%20Reference%20Guide%20(2019%20Ed)%20-%20ENERGY%20STAR%20Single-Family%20New%20Homes_Rev11.pdf#page=42" target="_blank" rel="noopener noreferrer">
              Source: ENERGY STAR design temperatures by county, 2019 edition
            </a>
          </li>
        </LinkList>
        <p>
          Ask your installer for a Manual J load calculation, and what takes over when it&apos;s colder than the design temperature. Ask who gets the permits, too.
        </p>
      </MoreItem>

      <MoreItem title="Can I still get the federal tax credit?">
        <p>
          No. The Section 25C Energy Efficient Home Improvement Credit (up to $2,000 a year for heat pumps) and the Section 25D Residential Clean Energy Credit (30% of the cost of a geothermal heat pump) both ended December 31, 2025. What counts is when the installation is finished, so <b>a system you paid for in 2025 but had installed in 2026 doesn&apos;t qualify</b>. If yours was installed in 2025, claim the credit with IRS Form 5695 on your 2025 tax return.
        </p>
        <p>
          Kansas doesn&apos;t list a state tax credit for heat pumps either.
        </p>
        <LinkList>
          <li><Link href="/federal-heat-pump-tax-credit-expired">Full details on the federal credit expiration</Link></li>
        </LinkList>
      </MoreItem>

      <MoreItem title="Sources: where these numbers come from">
        <SourcesBox>
          <SourceList sources={ksIncentive.sources} />
        </SourcesBox>
      </MoreItem>

      <MoreItem title="See also">
        <LinkList>
          <li><Link href="/heat-pumps/states/co">Colorado Heat Pump Rebates &amp; Incentives</Link></li>
          <li><Link href="/heat-pumps/states/mo">Missouri Heat Pump Rebates &amp; Incentives</Link></li>
          <li><Link href="/heat-pumps/states/ok">Oklahoma Heat Pump Rebates &amp; Incentives</Link></li>
          <li><Link href="/heat-pumps/states/ne">Nebraska Heat Pump Rebates &amp; Incentives</Link></li>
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
        sheet={kansas}
        incentive={ksIncentive}
        title="Kansas Heat Pump Rebates & Incentives (2026)"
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
          <b>Disclaimer:</b> This page covers the main statewide, utility, and IRA heat pump incentives available to Kansas homeowners in 2026. It does not estimate your energy bill savings, guarantee eligibility, or represent any incentive program. Not every Kansas co-op or municipal utility has its own sheet here. Utility rebate amounts and program rules vary by provider and are subject to change. We verify status regularly but programs can change without notice. Always confirm current amounts and eligibility with your utility, the Kansas Energy Office, and your contractor before making decisions.
        </p>
      </StateSheets>
    </>
  );
}

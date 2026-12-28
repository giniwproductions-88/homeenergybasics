import Link from "next/link";
import type { Metadata } from "next";
import { incentives } from "@/data/incentives";
import { washington } from "@/data/states/wa";
import JsonLd from "@/components/JsonLd";
import SourceList from "@/components/SourceList";
import StateSheets, { LinkList, MoreItem, SourcesBox } from "@/components/state/StateSheets";

export const metadata: Metadata = {
  title:
    "Washington Heat Pump Rebates 2026: What Each Utility Pays | Home Energy Basics",
  description:
    "What PSE, Seattle City Light, Snohomish PUD, Avista and Washington\u2019s other utilities pay for a heat pump, and how to find the state\u2019s HEAR money near you.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/wa",
  },
  openGraph: {
    title: "Washington Heat Pump Rebates 2026: What Each Utility Pays",
    description:
      "What each Washington utility pays for a heat pump, what replacing gas or oil heat gets, and where the state and federal rebates stand.",
    url: "https://homeenergybasics.com/heat-pumps/states/wa",
    type: "article",
    publishedTime: "2026-03-21T23:25:20-05:00",
    modifiedTime: `${incentives.WA.lastUpdated}T00:00:00Z`,
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Washington Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-21T23:25:20-05:00",
  dateModified: `${incentives.WA.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/wa",
};

export default function WashingtonPage() {
  const waIncentive = incentives.WA;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What heat pump rebates are available in Washington in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on who sends your electric and gas bills. PSE pays $1,500 for a heat pump that replaces electric heat, replaces an old heat pump, or works with a gas furnace, and up to $4,000 if you replace gas heat and your income qualifies. Seattle City Light pays $1,250 or $1,500, and Snohomish County PUD pays $1,800 or $2,500, for homes with electric heat. Tacoma Power pays $1,000 or $2,000, Clark Public Utilities pays $500 to $1,250, and Pacific Power pays up to $2,500. Avista gives your contractor a discount of $300, $400 or $600. Many PUDs pay $600 to $1,560, and Chelan PUD pays up to $3,300. The state\u2019s HEAR money is open through local groups for incomes up to 150% of the area median. The federal HARP rebate is expected in February 2027. The federal tax credits ended December 31, 2025.",
        },
      },
      {
        "@type": "Question",
        name: "What is the difference between the state HEAR program and the federal HARP?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "They use different money. State HEAR is paid for by Washington\u2019s Climate Commitment Act and is open now. Local groups run it, and each one sets its own amounts and income limit, up to 150% of the area median. HARP is federal money. The U.S. Department of Energy approved it on December 2, 2026, and the state expects to take applications in February 2027. It can pay up to $8,000 for a heat pump. It covers up to the whole cost if your income is below 80% of the area median, or up to half from 80% to 150%. HARP won\u2019t pay to replace gas, propane or oil heat, but you can keep that system and add a heat pump. The state says you can use both programs.",
        },
      },
      {
        "@type": "Question",
        name: "How do I apply for Washington\u2019s state HEAR program?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Contact the group that covers your area. There\u2019s no single state application. Open State HEAR in the list above to find yours, such as the City of Seattle, Energy Smart Eastside or South Puget Sound Habitat for Humanity. Ask how much it pays, what its income limit is and whether there\u2019s money left. Do that before you buy, because the state advises these groups not to pay for work that\u2019s already done. If nothing is listed for your area, email HomeRebates@commerce.wa.gov.",
        },
      },
      {
        "@type": "Question",
        name: "What PSE rebates are available for heat pumps?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "PSE pays $1,500 for a heat pump that replaces electric resistance heat, for a cold-climate ducted one that replaces an old ducted heat pump, or for one that works with a gas furnace. Each goes up to $2,400 if your income is within PSE\u2019s Efficiency Boost limits and the equipment is installed by December 31, 2026. Ask what it will pay in 2027. Replacing PSE natural gas heat with a heat pump pays $4,000, also based on income. You have to use a contractor in PSE\u2019s network, and you can\u2019t do the work yourself.",
        },
      },
      {
        "@type": "Question",
        name: "What is Initiative 2066 and does it affect heat pump rebates?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Voters approved Initiative 2066, about natural gas rules, in November 2024. The Washington Supreme Court overturned it on September 17, 2026, in a 6-3 decision that agreed with an earlier King County court ruling. It said the initiative broke the state constitution\u2019s single-subject rule. It isn\u2019t in effect, so it doesn\u2019t change the rebates on this page.",
        },
      },
      {
        "@type": "Question",
        name: "Do I need a cold-climate heat pump in Washington?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on where you live and which rebate you want. West of the Cascades, installers plan for winter temperatures of about 24\u00b0F in Pierce, Snohomish, Thurston and Clark counties. East of them it\u2019s colder: about 12\u00b0F in Yakima and Chelan counties, 8\u00b0F in Spokane County and 0\u00b0F in Whitman County. PSE only pays to replace an old heat pump if the new one is cold-climate, and Pacific Power asks for the same. Ask how much heat the model you\u2019re quoted makes at your area\u2019s temperature, and what takes over when it\u2019s colder.",
        },
      },
    ],
  };

  // Closed until tapped. The amounts for each company are in src/data/states/wa.ts.
  const more = (
    <>
      {faqJsonLd.mainEntity.map((faq) => (
        <MoreItem key={faq.name} title={faq.name}>
          <p>{faq.acceptedAnswer.text}</p>
        </MoreItem>
      ))}

      <MoreItem title="What will I pay after the rebate?">
        <p>
          Prices vary a lot, so get at least two quotes and take the rebate off each one. Our cost guide explains what goes into the price. Here&apos;s what a <b>variable-speed heat pump with ducts that replaces an electric furnace</b> gets, at any income:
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
              <td>PSE</td>
              <td>$1,500</td>
              <td>$2,400 within its income limits, if installed by December 31, 2026</td>
            </tr>
            <tr>
              <td>Seattle City Light</td>
              <td>$1,500</td>
              <td>Ask your contractor for the $300, $400 or $600 discount too</td>
            </tr>
            <tr>
              <td>Snohomish County PUD</td>
              <td>$2,500</td>
              <td>It has to be rated at least 8.5 HSPF2 and 13.8 SEER2</td>
            </tr>
            <tr>
              <td>Avista</td>
              <td>$300, $400 or $600</td>
              <td>Your contractor gets it and can choose to pass it on</td>
            </tr>
            <tr>
              <td>Clark Public Utilities</td>
              <td>$1,250</td>
              <td>Use a contractor from its network</td>
            </tr>
            <tr>
              <td>Tacoma Power</td>
              <td>$2,000</td>
              <td>Use one of its Participating Contractors</td>
            </tr>
            <tr>
              <td>Pacific Power</td>
              <td>Up to $2,000</td>
              <td>Up to $2,250 at some addresses. Get approval first</td>
            </tr>
            <tr>
              <td>Grays Harbor, Lewis County, Mason 3 and Pend Oreille PUDs, Richland, and Inland Power</td>
              <td>$1,560</td>
              <td>Each has its own rules, so open its sheet</td>
            </tr>
            <tr>
              <td>Chelan PUD</td>
              <td>$3,300</td>
              <td>$4,300 within its income limit. Your contractor has to get approval first</td>
            </tr>
            <tr>
              <td>Peninsula Light</td>
              <td>$1,700</td>
              <td>The invoice has to say what heated the home before</td>
            </tr>
            <tr>
              <td>Cowlitz PUD</td>
              <td>$1,500</td>
              <td>The installer has to send the form within 45 days</td>
            </tr>
            <tr>
              <td>Modern Electric</td>
              <td>$1,200</td>
              <td>Apply before the work is scheduled</td>
            </tr>
          </tbody>
        </table>
        <p>
          Ask whether the rebate comes off the invoice or you wait for a check. A heat pump water heater is a separate purchase, and its rebate comes off its own price.
        </p>
        <LinkList>
          <li><Link href="/heat-pumps/cost">Heat pump cost guide: what goes into the price</Link></li>
        </LinkList>
      </MoreItem>

      <MoreItem title="My income is low. Is there more help?">
        <p>
          <b>State HEAR, open now:</b> local groups pay for heat pumps for incomes up to 80%, 120% or 150% of the area median, depending on the group. Some cover the whole cost. Ask before you buy.
        </p>
        <p>
          <b>Weatherization:</b> a government program that makes homes use less energy. You may qualify if your income is up to 200% of the federal poverty level, 60% of the state median or 80% of the area median. Homeowners and renters apply through a local agency, and some have long waitlists.
        </p>
        <p>
          <b>From your utility:</b> PSE pays $2,400 instead of $1,500, or $4,000 to replace gas heat. Mason County PUD 3 and Peninsula Light pay $9,000, Benton PUD pays $7,500 to $9,000 and Richland pays $7,500 or $9,000 for a ducted heat pump. Chelan PUD pays $4,300 instead of $3,300 to replace an electric furnace. Tacoma Power has a rebate and a loan you pay back when you sell. You need approval first, Benton PUD has a waitlist, and most of these are only for homes with electric heat.
        </p>
        <p>
          <b>In Seattle:</b> HomeWise puts in free heat pumps for some homes. The income limit is $81,700 for one person or $116,650 for four.
        </p>
        <p>
          <b>Expected in February 2027:</b> HARP, the federal rebate, up to $8,000 for a heat pump. Don&apos;t buy before you&apos;re approved.
        </p>
        <LinkList>
          <li>
            <a href="https://www.commerce.wa.gov/weatherization/" target="_blank" rel="noopener noreferrer">
              Weatherization: how to apply
            </a>
          </li>
          <li>
            <a href="https://www.commerce.wa.gov/energy/clean-buildings/energy-incentives/hear/" target="_blank" rel="noopener noreferrer">
              State HEAR: who qualifies and what it covers
            </a>
          </li>
        </LinkList>
      </MoreItem>

      <MoreItem title="What temperatures do installers plan for in Washington?">
        <p>
          It&apos;s much colder east of the Cascades. These are the temperatures installers plan around:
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
              <td>Clallam (Port Angeles)</td>
              <td>27°F</td>
              <td>80°F</td>
            </tr>
            <tr>
              <td>Cowlitz (Longview)</td>
              <td>25°F</td>
              <td>88°F</td>
            </tr>
            <tr>
              <td>Snohomish (Everett)</td>
              <td>24°F</td>
              <td>84°F</td>
            </tr>
            <tr>
              <td>Pierce (Tacoma)</td>
              <td>24°F</td>
              <td>84°F</td>
            </tr>
            <tr>
              <td>Thurston (Olympia)</td>
              <td>24°F</td>
              <td>84°F</td>
            </tr>
            <tr>
              <td>Clark (Vancouver)</td>
              <td>24°F</td>
              <td>89°F</td>
            </tr>
            <tr>
              <td>Whatcom (Bellingham)</td>
              <td>23°F</td>
              <td>84°F</td>
            </tr>
            <tr>
              <td>Chelan (Wenatchee)</td>
              <td>12°F</td>
              <td>93°F</td>
            </tr>
            <tr>
              <td>Yakima (Yakima)</td>
              <td>12°F</td>
              <td>94°F</td>
            </tr>
            <tr>
              <td>Benton (Kennewick)</td>
              <td>11°F</td>
              <td>98°F</td>
            </tr>
            <tr>
              <td>Spokane (Spokane)</td>
              <td>8°F</td>
              <td>91°F</td>
            </tr>
            <tr>
              <td>Grant (Moses Lake)</td>
              <td>7°F</td>
              <td>95°F</td>
            </tr>
            <tr>
              <td>Whitman (Pullman)</td>
              <td>0°F</td>
              <td>90°F</td>
            </tr>
          </tbody>
        </table>
        <p>
          These are the 99% winter and 1% summer design temperatures used to size a system. The guide lists them by county and can use a weather station some distance away. King County isn&apos;t in the table because its winter number, 11°F, comes from a station at Stampede Pass, in the mountains. Ask your installer which number they use for Seattle.
        </p>
        <LinkList>
          <li>
            <a href="https://www.energystar.gov/sites/default/files/Design%20Temperature%20Limit%20Reference%20Guide%20(2019%20Ed)%20-%20ENERGY%20STAR%20Single-Family%20New%20Homes_Rev11.pdf#page=133" target="_blank" rel="noopener noreferrer">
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
          No. The Section 25C Energy Efficient Home Improvement Credit (up to $2,000 a year for heat pumps) and the Section 25D Residential Clean Energy Credit (30% of the cost of a geothermal heat pump) both ended December 31, 2025. What counts is when the installation is finished, so <b>a system you paid for in 2025 but had installed in 2026 doesn&apos;t qualify</b>. If yours was installed in 2025, claim the credit on your 2025 tax return.
        </p>
        <LinkList>
          <li><Link href="/federal-heat-pump-tax-credit-expired">Full details on the federal credit expiration</Link></li>
        </LinkList>
      </MoreItem>

      <MoreItem title="Sources: where these numbers come from">
        <SourcesBox>
          <SourceList sources={waIncentive.sources} />
        </SourcesBox>
      </MoreItem>

      <MoreItem title="See also">
        <LinkList>
          <li><Link href="/heat-pumps/states/or">Oregon Heat Pump Rebates &amp; Incentives</Link></li>
          <li><Link href="/heat-pumps/states/id">Idaho Heat Pump Rebates &amp; Incentives</Link></li>
          <li><Link href="/heat-pumps/states/ca">California Heat Pump Rebates &amp; Incentives</Link></li>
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
        sheet={washington}
        incentive={waIncentive}
        title="Washington Heat Pump Rebates & Incentives (2026)"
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
          <b>Disclaimer:</b> This page covers the main statewide, utility, and IRA heat pump incentives available to Washington homeowners in 2026. It does not estimate your energy bill savings, guarantee eligibility, or represent any incentive program. Not every Washington PUD, co-op or city utility has its own sheet here. Utility rebate amounts and program rules vary by provider and are subject to change. We verify status regularly but programs can change without notice. Always confirm current amounts and eligibility with the Washington State Department of Commerce, your utility, and your contractor before making decisions.
        </p>
      </StateSheets>
    </>
  );
}

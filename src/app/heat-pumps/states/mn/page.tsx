import Link from "next/link";
import type { Metadata } from "next";
import { incentives } from "@/data/incentives";
import { minnesota } from "@/data/states/mn";
import JsonLd from "@/components/JsonLd";
import SourceList from "@/components/SourceList";
import StateSheets, { LinkList, MoreItem, SourcesBox } from "@/components/state/StateSheets";

export const metadata: Metadata = {
  title:
    "Minnesota Heat Pump Rebates 2026: What Each Utility Pays | Home Energy Basics",
  description:
    "Xcel pays $500 to $2,000 through December 31, 2026. See what other Minnesota utilities, co-ops and cities pay, and where the state\u2019s rebates stand.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/mn",
  },
  openGraph: {
    title: "Minnesota Heat Pump Rebates 2026: What Each Utility Pays",
    description:
      "What Xcel, CenterPoint, Minnesota Power, Otter Tail and Minnesota\u2019s co-ops and cities pay for a heat pump, and where the state\u2019s rebates stand.",
    url: "https://homeenergybasics.com/heat-pumps/states/mn",
    type: "article",
    publishedTime: "2026-02-18T18:04:10-06:00",
    modifiedTime: `${incentives.MN.lastUpdated}T00:00:00Z`,
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Minnesota Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-02-18T18:04:10-06:00",
  dateModified: `${incentives.MN.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/mn",
};

export default function MinnesotaPage() {
  const mnIncentive = incentives.MN;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What heat pump rebates are available in Minnesota in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on your electric company. For work installed and invoiced by December 31, 2026, Xcel Energy pays $1,600 or $2,000 for a ducted heat pump if it supplies your gas too, or $500 or $900 if it supplies only your electricity. A mini-split gets $1,600 or $2,000 either way. For a 2027 purchase, Minnesota Power pays $1,000 or $2,000 for an air-source heat pump, and Otter Tail Power pays $300 to $800 a ton. Rochester, Austin and Owatonna pay $1,500 for a ducted one. Many co-ops and smaller city utilities pay $500 to $1,000. CenterPoint Energy pays its gas customers $1,100 for a ducted heat pump that works with a gas furnace. Some cities add their own rebate. The state expects to open its HEAR program and its $4,000 heat pump rebate in early 2027 for lower incomes. The federal tax credits ended December 31, 2025.",
        },
      },
      {
        "@type": "Question",
        name: "Can I combine Xcel and CenterPoint heat pump rebates?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You may be able to, if Xcel sends your electric bill and CenterPoint sends your gas bill. The City of Minneapolis\u2019 2026 rebate form lists both for a ducted cold-climate heat pump: $1,100 from the gas company and $900 from the electric company. A standard model gets $500 from Xcel instead of $900. The form doesn\u2019t say outright that you get both, so ask each company before you sign. Call Xcel at 800-895-4999 and CenterPoint at 612-399-1545. CenterPoint\u2019s rebate needs a gas furnace that stays as backup.",
        },
      },
      {
        "@type": "Question",
        name: "Has Minnesota\u2019s HEAR rebate opened?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Not yet. It was approved in November 2026, and the state is testing it with a few homes in Crow Wing, Morrison and Todd counties. It expects to open applications in every county in early 2027, for single-family homes below 80% of the area median income. It hasn\u2019t given a date for higher incomes. Once it opens, it can pay up to $8,000 for a heat pump if your income is below 80% of the area median, or up to $4,000 from 80% to 150%. It won\u2019t pay for work that\u2019s already done, so don\u2019t buy before you\u2019re approved. The state\u2019s own heat pump rebate, up to $4,000, needs HEAR approval first. A state grant of up to $3,000 for an electrical panel is expected with it.",
        },
      },
      {
        "@type": "Question",
        name: "Do I have to keep my gas furnace?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on the rebate. CenterPoint\u2019s $1,100 needs a gas furnace rated 92% AFUE or better that works with the heat pump. The Bright Energy Solutions cities pay $600 to $1,050 for a ducted heat pump if a gas, propane or oil furnace stays as backup, or $150 to $350 if it doesn\u2019t. Xcel asks for backup heat with a mini-split, such as a gas furnace, a boiler or electric heat. Once HEAR opens, it won\u2019t pay to replace gas, propane or oil heat, but you can keep that system and add a heat pump.",
        },
      },
      {
        "@type": "Question",
        name: "Which Minnesota cities add their own rebate?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Minneapolis pays $1,000, or up to $5,000 in a Green Zone, but its 2026 form was due December 15, so call 612-335-5858 to ask if it\u2019s still open. Coon Rapids adds half of your utility rebate, up to $250. Hopkins adds up to $1,500, or $2,500 for lower incomes, and takes applications from January 1 to December 1. Edina matches half of your utility rebate, or all of it for some homes. Northfield and St. Louis Park have used up their 2026 money. Northfield plans to reopen in January 2027, and St. Louis Park has a waitlist.",
        },
      },
      {
        "@type": "Question",
        name: "Do I need a cold-climate heat pump in Minnesota?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It\u2019s your choice, but it often pays more. Xcel pays $2,000 for a cold-climate mini-split and $1,600 for a standard one. Minnesota Power pays $2,000 or $1,000 for one bought in 2027. The state\u2019s $4,000 rebate, once it opens, is only for cold-climate models. Winter design temperatures, which installers use to size a system, are about 11\u00b0F below zero in Minneapolis and St. Paul, 9\u00b0F below in Rochester and 21\u00b0F below in St. Louis County, which includes Duluth. Ask how much heat the model you\u2019re quoted makes at that temperature, and what takes over when it\u2019s colder.",
        },
      },
    ],
  };

  // Closed until tapped. The amounts for each company are in src/data/states/mn.ts.
  const more = (
    <>
      {faqJsonLd.mainEntity.map((faq) => (
        <MoreItem key={faq.name} title={faq.name}>
          <p>{faq.acceptedAnswer.text}</p>
        </MoreItem>
      ))}

      <MoreItem title="What will I pay after the rebate?">
        <p>
          Prices vary a lot, so get at least two quotes and take the rebate off each one. Our cost guide explains what goes into the price. Here&apos;s what a <b>3-ton cold-climate heat pump with ducts</b> gets from some of the bigger companies, at 2026 amounts:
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
              <td>Xcel, and it supplies your gas</td>
              <td>$2,000</td>
              <td>$2,600 with the insulation bonus below</td>
            </tr>
            <tr>
              <td>Xcel, electricity only</td>
              <td>$900</td>
              <td>Less than above, because another company supplies your gas</td>
            </tr>
            <tr>
              <td>Minnesota Power</td>
              <td>$2,000</td>
              <td>Use a contractor from its list</td>
            </tr>
            <tr>
              <td>Otter Tail Power</td>
              <td>$2,400</td>
              <td>$3,000 with a certified installer</td>
            </tr>
            <tr>
              <td>Rochester, Austin or Owatonna</td>
              <td>$1,500</td>
              <td>It has to be your main system, or switch to backup heat at 30°F or colder</td>
            </tr>
            <tr>
              <td>Bright Energy Solutions cities</td>
              <td>$350 or $1,050</td>
              <td>The higher amount is with a gas, propane or oil furnace as backup</td>
            </tr>
          </tbody>
        </table>
        <p>
          Xcel&apos;s insulation bonus is $600. You get it if you do insulation and air sealing that qualify for Xcel&apos;s rebates, then put in the heat pump within two years. That work has its own cost.
        </p>
        <p>
          Ask whether your contractor takes the rebate off the invoice or you wait for a check or a bill credit. A heat pump water heater is a separate purchase, and its rebate comes off its own price.
        </p>
        <LinkList>
          <li><Link href="/heat-pumps/cost">Heat pump cost guide: what goes into the price</Link></li>
        </LinkList>
      </MoreItem>

      <MoreItem title="My income is low. Is there more help?">
        <p>
          <b>Weatherization Assistance Program:</b> a government program that makes homes use less energy. A local provider checks your home, then does the work that saves the most. You may qualify if your income is at or below 200% of the federal poverty guidelines, or if you get Supplemental Security Income. Renters can apply too, with the landlord&apos;s permission. There&apos;s a waitlist.
        </p>
        <p>
          <b>From the state, expected in early 2027:</b> HEAR, up to $8,000 for a heat pump if your income is below 80% of the area median. The state&apos;s $4,000 heat pump rebate and its electrical panel grant go with it. Don&apos;t buy before you&apos;re approved.
        </p>
        <p>
          <b>From your city:</b> Hopkins pays up to $2,500 instead of $1,500 at lower incomes. St. Louis Park and Edina match all of your utility rebate for some homes, instead of half. Minneapolis pays the most in its Green Zones, whatever your income.
        </p>
        <LinkList>
          <li>
            <a href="https://www.energy.gov/cmei/scep/wap/how-apply-weatherization-assistance" target="_blank" rel="noopener noreferrer">
              Weatherization Assistance Program: how to apply
            </a>
          </li>
          <li>
            <a href="https://mn.gov/commerce/energy/consumer/energy-programs/save-energy-mn.jsp" target="_blank" rel="noopener noreferrer">
              Save Energy Minnesota: news about HEAR and the state rebates
            </a>
          </li>
        </LinkList>
      </MoreItem>

      <MoreItem title="What temperatures do installers plan for in Minnesota?">
        <p>
          The north is about 12 degrees colder than the south. These are the temperatures installers plan around:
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
              <td>International Falls (Koochiching)</td>
              <td>&minus;21°F</td>
              <td>83°F</td>
            </tr>
            <tr>
              <td>Duluth (St. Louis)</td>
              <td>&minus;21°F</td>
              <td>83°F</td>
            </tr>
            <tr>
              <td>Bemidji (Beltrami)</td>
              <td>&minus;18°F</td>
              <td>84°F</td>
            </tr>
            <tr>
              <td>Brainerd (Crow Wing)</td>
              <td>&minus;18°F</td>
              <td>87°F</td>
            </tr>
            <tr>
              <td>Moorhead (Clay)</td>
              <td>&minus;16°F</td>
              <td>88°F</td>
            </tr>
            <tr>
              <td>St. Cloud (Stearns)</td>
              <td>&minus;13°F</td>
              <td>87°F</td>
            </tr>
            <tr>
              <td>Minneapolis (Hennepin)</td>
              <td>&minus;11°F</td>
              <td>89°F</td>
            </tr>
            <tr>
              <td>St. Paul (Ramsey)</td>
              <td>&minus;11°F</td>
              <td>89°F</td>
            </tr>
            <tr>
              <td>Rochester (Olmsted)</td>
              <td>&minus;9°F</td>
              <td>89°F</td>
            </tr>
            <tr>
              <td>Mankato (Blue Earth)</td>
              <td>&minus;9°F</td>
              <td>88°F</td>
            </tr>
          </tbody>
        </table>
        <p>
          These are the 99% winter and 1% summer design temperatures used to size a system. The guide lists them by county and can use a weather station some distance away, so your own town may differ. Some nights are colder than this.
        </p>
        <LinkList>
          <li>
            <a href="https://www.energystar.gov/sites/default/files/Design%20Temperature%20Limit%20Reference%20Guide%20(2019%20Ed)%20-%20ENERGY%20STAR%20Single-Family%20New%20Homes_Rev11.pdf#page=60" target="_blank" rel="noopener noreferrer">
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
          No. The Section 25C Energy Efficient Home Improvement Credit (up to $2,000 a year for heat pumps) and the Section 25D Residential Clean Energy Credit (30% of the cost of a geothermal heat pump) both ended December 31, 2025. What counts is when the installation is finished, so <b>a system you paid for in 2025 but had installed in 2026 doesn&apos;t qualify</b>.
        </p>
        <LinkList>
          <li><Link href="/federal-heat-pump-tax-credit-expired">Full details on the federal credit expiration</Link></li>
        </LinkList>
      </MoreItem>

      <MoreItem title="Sources: where these numbers come from">
        <SourcesBox>
          <SourceList sources={mnIncentive.sources} />
        </SourcesBox>
      </MoreItem>

      <MoreItem title="See also">
        <LinkList>
          <li><Link href="/heat-pumps/utilities/xcel-energy">Xcel Energy Heat Pump Rebates: Minnesota and its other states</Link></li>
          <li><Link href="/heat-pumps/states/wi">Wisconsin Heat Pump Rebates &amp; Incentives</Link></li>
          <li><Link href="/heat-pumps/states/ia">Iowa Heat Pump Rebates &amp; Incentives</Link></li>
          <li><Link href="/heat-pumps/states/nd">North Dakota Heat Pump Rebates &amp; Incentives</Link></li>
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
        sheet={minnesota}
        incentive={mnIncentive}
        title="Minnesota Heat Pump Rebates & Incentives (2026)"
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
          <b>Disclaimer:</b> This page covers the main statewide, utility, and IRA heat pump incentives available to Minnesota homeowners in 2026. It does not estimate your energy bill savings, guarantee eligibility, or represent any incentive program. When the sheet multiplies a rebate by your system&apos;s size, that&apos;s an estimate. Not every Minnesota co-op or city utility is listed here. Utility rebate amounts and program rules vary by provider and are subject to change. We verify status regularly but programs can change without notice. Always confirm current amounts and eligibility with the Minnesota Department of Commerce, your utility, and your contractor before making decisions.
        </p>
      </StateSheets>
    </>
  );
}

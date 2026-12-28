import Link from "next/link";
import type { Metadata } from "next";
import { incentives } from "@/data/incentives";
import { colorado } from "@/data/states/co";
import JsonLd from "@/components/JsonLd";
import SourceList from "@/components/SourceList";
import StateSheets, { LinkList, MoreItem, SourcesBox } from "@/components/state/StateSheets";

export const metadata: Metadata = {
  title:
    "Colorado Heat Pump Rebates 2026: What Each Utility Pays | Home Energy Basics",
  description:
    "Xcel pays $750 or $1,500 a ton but has paused payments until 2027. See what other Colorado utilities pay, plus the state tax credit and Power Ahead.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/co",
  },
  openGraph: {
    title: "Colorado Heat Pump Rebates 2026: What Each Utility Pays",
    description:
      "What Xcel, Black Hills, Colorado Springs, Holy Cross and Colorado\u2019s electric co-ops pay for a heat pump, plus the state tax credit and Power Ahead.",
    url: "https://homeenergybasics.com/heat-pumps/states/co",
    type: "article",
    publishedTime: "2026-03-22T12:31:12-05:00",
    modifiedTime: `${incentives.CO.lastUpdated}T00:00:00Z`,
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Colorado Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-22T12:31:12-05:00",
  dateModified: `${incentives.CO.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/co",
};

export default function ColoradoPage() {
  const coIncentive = incentives.CO;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What heat pump rebates are available in Colorado in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on your electric company. Xcel Energy pays $1,500 a ton for a cold-climate heat pump if you heat with gas, propane or oil, or $750 a ton if you heat with electricity. The work has to be installed and invoiced by December 31, 2026, and Xcel has paused most payments until 2027. Black Hills Energy pays $3,648 to replace gas heat, with approval first. Colorado Springs Utilities pays $1,500 or $3,000. In Fort Collins, Loveland, Longmont and Estes Park, a ducted cold-climate heat pump gets $2,000 or $3,000 in 2027. Holy Cross Energy pays $3,500 or $7,000, depending on income. Many rural co-ops pay $500 or $1,500. The state tax credit takes at least $333 off, whichever utility you have, and Power Ahead pays $1,500 in the Denver area. HEAR is closed for single-family homes, and the federal tax credits ended December 31, 2025.",
        },
      },
      {
        "@type": "Question",
        name: "What is the Xcel Energy heat pump rebate in Colorado?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Under the rebate sheet that took effect October 1, 2026, homes that heat with gas, propane or oil get $1,500 a ton for a cold-climate heat pump, $600 a ton for a standard one, $1,900 a ton for air-to-water and $2,200 a ton for geothermal. Homes that heat with electricity get half as much. The work has to be installed and invoiced by December 31, 2026, and the application is due by September 30, 2027. Xcel hasn\u2019t posted its 2027 amounts. Payments are paused until 2027, except for income-qualified rebates and the Mountain Energy Project. That project pays up to $7,500 a ton for a cold-climate heat pump in Breckenridge, Leadville, Silverthorne and a few nearby towns.",
        },
      },
      {
        "@type": "Question",
        name: "Is the Colorado state heat pump tax credit still available?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. It\u2019s a state credit, so it didn\u2019t end with the federal ones, and it\u2019s open to all Colorado residents. For heat pumps installed in 2026 or 2027, it\u2019s $1,000 for air-source, $2,000 for geothermal or water-source, and $250 for a heat pump water heater. Your contractor claims it and has to take at least a third off your price: $333, $667 or $83. Some of the rest may come to you too, so ask before you sign. The contractor has to be registered with the state. The air-source credit was $1,500 for 2024 and 2025, and the amounts drop again in 2029.",
        },
      },
      {
        "@type": "Question",
        name: "Can I combine heat pump rebates in Colorado?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Often, yes. You can add Power Ahead\u2019s $1,500 to utility and local rebates. The state allows its tax credit with HEAR or HER if your contractor is registered for both. HEAR, HER and Power Ahead are all federal money, so only one of them can pay for the same upgrade. If you already have a HEAR reservation, ask your contractor whether you can add your utility\u2019s rebate. A home in Xcel\u2019s Mountain Energy Project can\u2019t get a second Xcel rebate for the same work. Most programs won\u2019t pay more than the project costs.",
        },
      },
      {
        "@type": "Question",
        name: "Can I keep my gas furnace as backup heat?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on the rebate. Xcel asks homes with gas heat to keep gas as backup unless they buy a cold-climate or geothermal heat pump. One part of its application also asks for gas backup with a ductless cold-climate heat pump, so ask first. Colorado Springs Utilities lets you keep a gas furnace with a cold-climate model. In 2027, Efficiency Works pays $2,000 for a ducted cold-climate heat pump with electric or gas backup, or $3,000 with no backup. Many co-ops add $500 for a ducted heat pump with propane backup, and some count gas too. Xcel\u2019s Mountain Energy Project is the opposite: the old gas equipment has to come out completely. Black Hills Energy\u2019s $3,648 is for replacing gas heat, and the old equipment has to be removed. HEAR is closed to single-family homes, but a federal rule from May 29, 2026 says it can\u2019t pay to replace gas, propane or oil heat. A home may keep that system and add a heat pump.",
        },
      },
      {
        "@type": "Question",
        name: "Do I need a cold-climate heat pump in Colorado?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It\u2019s your choice, but it can decide which rebate you get. For homes that heat with gas, propane or oil, Xcel pays $1,500 a ton for a cold-climate model and $600 a ton for a standard one. Power Ahead\u2019s $1,500 is only for cold-climate models. Winter design temperatures, which installers use to size a system, are about 2\u00b0F below zero in Denver, 1\u00b0F in Fort Collins, 3\u00b0F in Colorado Springs, 9\u00b0F in Grand Junction and 14\u00b0F below zero in Breckenridge. Ask how much heat the model you\u2019re quoted makes at that temperature and at your elevation, and what takes over when it\u2019s colder.",
        },
      },
    ],
  };

  // Closed until tapped. The amounts for each company are in src/data/states/co.ts.
  const more = (
    <>
      {faqJsonLd.mainEntity.map((faq) => (
        <MoreItem key={faq.name} title={faq.name}>
          <p>{faq.acceptedAnswer.text}</p>
        </MoreItem>
      ))}

      <MoreItem title="What will I pay after the rebate?">
        <p>
          Power Ahead&apos;s cost guide says a 3-ton cold-climate system costs <b>$18,000 to $24,000</b> installed, before any electrical panel or duct work. Here&apos;s that system for an Xcel customer who replaces gas heat, at Xcel&apos;s 2026 amounts:
        </p>
        <table>
          <thead>
            <tr>
              <th>Step</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Installed price</td>
              <td>$18,000 to $24,000</td>
            </tr>
            <tr>
              <td>Xcel, 3 tons at $1,500 a ton</td>
              <td>&minus;$4,500</td>
            </tr>
            <tr>
              <td>State tax credit, the least you get</td>
              <td>&minus;$333</td>
            </tr>
            <tr>
              <td><b>You pay about</b></td>
              <td><b>$13,200 to $19,200</b></td>
            </tr>
          </tbody>
        </table>
        <p>
          In the Denver area, take off another <b>$1,500</b> if Power Ahead approves the project before work begins. That leaves about $11,700 to $17,700.
        </p>
        <p>
          Xcel pays by the heat a unit makes at 5°F, so a 3-ton system can count as fewer or more tons. Its rebate won&apos;t be paid until 2027, so ask whether your contractor takes it off the invoice or you wait for a check.
        </p>
        <p>
          Have a different utility? Take its rebate off the installed price instead, then the $333. A heat pump water heater is a separate purchase, and its rebate comes off its own price.
        </p>
        <LinkList>
          <li>
            <a href="https://poweraheadcolorado.org/resources/homes/cost-summary-guide" target="_blank" rel="noopener noreferrer">
              Source: Power Ahead Colorado&apos;s cost guide
            </a>
          </li>
          <li><Link href="/heat-pumps/cost">Heat pump cost guide: what goes into that price</Link></li>
        </LinkList>
      </MoreItem>

      <MoreItem title="My income is low. Is there more help?">
        <p>
          <b>Weatherization Assistance Program:</b> free home improvements from the state, such as insulation, air sealing and other work a home energy audit recommends. It offers heat pumps to some homes. You may qualify automatically if you get SNAP, LEAP, TANF, SSI or Aid to the Needy Disabled. Renters need the owner&apos;s permission. There can be a waiting list.
        </p>
        <p>
          <b>CARE:</b> free upgrades from Energy Outreach Colorado, such as insulation, air sealing and efficient appliances. It&apos;s for households at or below 80% of the area median income, in participating counties and with participating utilities. Call 888-266-3139.
        </p>
        <p>
          <b>LEAP:</b> help with heating bills from November through April. Applications are open through April 30, 2027. It may also help repair or replace a heating system. Call 866-432-8435.
        </p>
        <p>
          <b>Your utility:</b> Xcel may cover 50% to 100% of the cost of upgrades for income-qualified customers, and those rebates aren&apos;t paused. Call 303-446-7910. Black Hills, Holy Cross, La Plata and San Luis Valley also pay more at lower incomes. Their sheets above have the details.
        </p>
        <LinkList>
          <li>
            <a href="https://energyoffice.colorado.gov/weatherization-assistance-program" target="_blank" rel="noopener noreferrer">
              Weatherization Assistance Program: find your local provider
            </a>
          </li>
          <li>
            <a href="https://www.energyoutreach.org/care/" target="_blank" rel="noopener noreferrer">
              CARE: check your county and apply
            </a>
          </li>
          <li>
            <a href="https://cdhs.colorado.gov/leap" target="_blank" rel="noopener noreferrer">
              LEAP: apply for help with heating bills
            </a>
          </li>
        </LinkList>
      </MoreItem>

      <MoreItem title="What temperatures do installers plan for in Colorado?">
        <p>
          They vary a lot between the plains, the Front Range and the mountains. These are the temperatures installers plan around:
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
              <td>Breckenridge (Summit)</td>
              <td>&minus;14°F</td>
              <td>84°F</td>
            </tr>
            <tr>
              <td>Denver (Denver)</td>
              <td>&minus;2°F</td>
              <td>93°F</td>
            </tr>
            <tr>
              <td>Fort Collins (Larimer)</td>
              <td>1°F</td>
              <td>91°F</td>
            </tr>
            <tr>
              <td>Colorado Springs (El Paso)</td>
              <td>3°F</td>
              <td>96°F</td>
            </tr>
            <tr>
              <td>Durango (La Plata)</td>
              <td>4°F</td>
              <td>88°F</td>
            </tr>
            <tr>
              <td>Pueblo (Pueblo)</td>
              <td>5°F</td>
              <td>96°F</td>
            </tr>
            <tr>
              <td>Grand Junction (Mesa)</td>
              <td>9°F</td>
              <td>96°F</td>
            </tr>
          </tbody>
        </table>
        <p>
          These are the 99% winter and 1% summer design temperatures used to size a system. The guide lists them by county and can use a weather station some distance away, so your own town may differ, especially in the mountains.
        </p>
        <LinkList>
          <li>
            <a href="https://www.energystar.gov/sites/default/files/Design%20Temperature%20Limit%20Reference%20Guide%20(2019%20Ed)%20-%20ENERGY%20STAR%20Single-Family%20New%20Homes_Rev11.pdf#page=14" target="_blank" rel="noopener noreferrer">
              Source: ENERGY STAR design temperatures by county, 2019 edition
            </a>
          </li>
        </LinkList>
        <p>
          Ask your installer for a Manual J load calculation that uses your elevation, and what takes over when it&apos;s colder than the design temperature. Ask who gets the permits, too.
        </p>
      </MoreItem>

      <MoreItem title="Can I still get the federal tax credit?">
        <p>
          No. The Section 25C Energy Efficient Home Improvement Credit (up to $2,000 a year for heat pumps) and the Section 25D Residential Clean Energy Credit (30% of the cost of a geothermal heat pump) both ended December 31, 2025. What counts is when the installation is finished, so <b>a system you paid for in 2025 but had installed in 2026 doesn&apos;t qualify</b>.
        </p>
        <p>
          Colorado&apos;s own tax credit is separate, and it&apos;s still open.
        </p>
        <LinkList>
          <li>
            <Link href="/federal-heat-pump-tax-credit-expired">Full details on the federal credit expiration</Link>
          </li>
        </LinkList>
      </MoreItem>

      <MoreItem title="Sources: where these numbers come from">
        <SourcesBox>
          <SourceList sources={coIncentive.sources} />
        </SourcesBox>
      </MoreItem>

      <MoreItem title="See also">
        <LinkList>
          <li><Link href="/heat-pumps/utilities/xcel-energy">Xcel Energy Heat Pump Rebates: Colorado and its other states</Link></li>
          <li><Link href="/heat-pumps/states/nm">New Mexico Heat Pump Rebates &amp; Incentives</Link></li>
          <li><Link href="/heat-pumps/states/az">Arizona Heat Pump Rebates &amp; Incentives</Link></li>
          <li><Link href="/heat-pumps/states/ut">Utah Heat Pump Rebates</Link></li>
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
        sheet={colorado}
        incentive={coIncentive}
        title="Colorado Heat Pump Rebates & Incentives (2026)"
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
          <b>Disclaimer:</b> This page covers the main statewide, utility, and IRA heat pump incentives available to Colorado homeowners in 2026. It does not estimate your energy bill savings, guarantee eligibility, or represent any incentive program. When the sheet multiplies a rebate by your system&apos;s size, that&apos;s an estimate. Colorado has more local and co-op programs that may apply in your area. Utility rebate amounts and program rules vary by provider and are subject to change. We verify status regularly but programs can change without notice. Always confirm current amounts and eligibility with the Colorado Energy Office, your utility, and your contractor before making decisions.
        </p>
      </StateSheets>
    </>
  );
}

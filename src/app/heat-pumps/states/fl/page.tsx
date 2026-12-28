import Link from "next/link";
import type { Metadata } from "next";
import { incentives } from "@/data/incentives";
import { florida } from "@/data/states/fl";
import JsonLd from "@/components/JsonLd";
import SourceList from "@/components/SourceList";
import StateSheets, { LinkList, MoreItem, SourcesBox } from "@/components/state/StateSheets";

export const metadata: Metadata = {
  title:
    "Florida Heat Pump Rebates 2026: What Each Utility Pays | Home Energy Basics",
  description:
    "What FPL, Duke Energy, Tampa Electric, JEA, OUC, and smaller Florida utilities pay for a heat pump, who qualifies, and how to apply. HEAR and HOMES aren\u2019t open.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/fl",
  },
  openGraph: {
    title: "Florida Heat Pump Rebates 2026",
    description:
      "What Florida\u2019s electric companies pay for a heat pump, and who qualifies. The state\u2019s HEAR and HOMES rebates aren\u2019t open yet.",
    url: "https://homeenergybasics.com/heat-pumps/states/fl",
    type: "article",
    publishedTime: "2026-03-23T17:21:12-05:00",
    modifiedTime: `${incentives.FL.lastUpdated}T00:00:00Z`,
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Florida Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-23T17:21:12-05:00",
  dateModified: `${incentives.FL.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/fl",
};

export default function FloridaPage() {
  const flIncentive = incentives.FL;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What heat pump rebates are available in Florida?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on your electric company. FPL pays $200 through an approved contractor. Duke Energy Florida pays $600 or $1,000 to replace electric heat strips, or $500 to replace an older heat pump. Tampa Electric pays $40 or $550, depending on efficiency, and JEA pays $200. OUC pays $45 to $1,150 by size and efficiency, and a 3-ton system rated 16 SEER2 gets $165. Many smaller city utilities and co-ops pay too. We found no heat pump rebate on the energy-saving pages of LCEC, Withlacoochee River Electric, or SECO Energy. The state\u2019s HEAR and HOMES rebates aren\u2019t open, and the federal tax credits ended December 31, 2025.",
        },
      },
      {
        "@type": "Question",
        name: "Can I get a rebate if I heat with gas or propane?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Not from Duke Energy, which says the entire home has to be heated and cooled with electricity. Most other companies\u2019 rules don\u2019t say whether it matters how you heat now, so call before you buy. Three Panhandle co-ops, CHELCO, West Florida Electric, and Escambia River Electric, pay for a dual fuel heat pump, which works with a gas or propane furnace. Once HEAR opens, federal rules won\u2019t let it pay to replace gas, propane, or oil heat, but a home may keep that system and add a heat pump. This page covers electric heat pumps. If you want one that runs on natural gas, Peoples Gas lists $500 a ton to replace an electric system or $150 a ton to replace a gas one, and you have to be on its gas heat pump rate. Call 813-228-4755.",
        },
      },
      {
        "@type": "Question",
        name: "When will Florida\u2019s HEAR and HOMES rebates open?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The state hasn\u2019t given a date. It says a pilot of HEAR, which it calls HEEHR, comes first, then the full program. HOMES will follow at a later date. Florida has about $346 million in federal money for the two. You can register on the Florida Energy Saver Program site to get an email when applications open. Registering isn\u2019t an application.",
        },
      },
      {
        "@type": "Question",
        name: "Can I combine a utility rebate with HEAR or HOMES in Florida?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "There\u2019s nothing to combine yet, because HEAR and HOMES aren\u2019t open. Federal rules encourage states to let homes use HEAR along with other money, but HEAR can\u2019t be combined with another federal grant or rebate for the same project. The state says HEAR and HOMES can\u2019t be combined for the same upgrade. We found no Florida rule on utility rebates, so ask the state before you count on both. For now, plan on one electric heat pump rebate, from the company that sends your electric bill.",
        },
      },
      {
        "@type": "Question",
        name: "Do I need a cold-climate heat pump in Florida?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Probably not. The winter temperature installers plan for is about 29\u00b0F in Tallahassee and Pensacola, 38\u00b0F in Orlando, and 48\u00b0F in Miami. Ask your installer how much heat the model makes at the temperature for your county, and how big the backup heat strip is. Lakeland Electric and Florida Public Utilities both limit the size of that strip.",
        },
      },
    ],
  };

  // Closed until tapped. The amounts for each company are in src/data/states/fl.ts.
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
              <td>Duke Energy, replacing heat strips, at 16 SEER2 or higher</td>
              <td>$1,000</td>
              <td>$11,000 to $17,000</td>
            </tr>
            <tr>
              <td>Tampa Electric, at 16.2 SEER2 or higher</td>
              <td>$550</td>
              <td>$11,450 to $17,450</td>
            </tr>
            <tr>
              <td>Lakeland Electric</td>
              <td>$450</td>
              <td>$11,550 to $17,550</td>
            </tr>
            <tr>
              <td>FPL or JEA</td>
              <td>$200</td>
              <td>$11,800 to $17,800</td>
            </tr>
          </tbody>
        </table>
        <p>
          In most of Florida the rebate covers a small part of the price, so compare quotes and running costs first. The bigger saving can be on heating. Tallahassee&apos;s city utility says a heat pump can use about 50% to 70% less electricity than heat strips in a typical North Florida winter.
        </p>
        <p>
          A heat pump water heater is a separate purchase, and its rebate comes off its own price, not the heat pump&apos;s.
        </p>
        <LinkList>
          <li><Link href="/heat-pumps/cost">Heat pump cost guide: what goes into that price</Link></li>
        </LinkList>
      </MoreItem>

      <MoreItem title="My income is low. Is there more help?">
        <p>
          <b>From the state:</b> the Weatherization Assistance Program does free energy-saving work for households at or below 200% of the federal poverty level. Homeowners and renters can both apply. An energy audit decides what your home gets, so ask whether heating and cooling work is possible. It&apos;s a small program. The state&apos;s 2025 plan covered <b>280 homes</b>, so expect a wait. A home that was weatherized in the last 15 years generally can&apos;t get this help again.
        </p>
        <LinkList>
          <li>
            <a href="https://www.energy.gov/cmei/scep/wap/how-apply-weatherization-assistance" target="_blank" rel="noopener noreferrer">
              How to apply for weatherization, and who to contact
            </a>
          </li>
        </LinkList>
        <p>
          <b>In Gainesville:</b> GRU&apos;s LEEP plus program can replace or service central heating and cooling for homeowners at or below 80% of the area median income. The limit is <b>$55,550</b> for one person or <b>$79,300</b> for a family of four. Call 352-393-1460.
        </p>
        <p>
          <b>From FPL and Tampa Electric:</b> both do free energy-saving work in certain neighborhoods. FPL&apos;s list includes duct repair and ceiling insulation, and Tampa Electric customers may qualify for free duct sealing and insulation. Neither one lists a heat pump. Call FPL at 800-342-5375 or Tampa Electric at 813-275-3909 to ask about your area.
        </p>
        <p>
          <b>In Tallahassee:</b> the city pays the full cost of ceiling insulation, up to <b>$500</b>, for customers who qualify by income. Homeowners who qualify can also get up to <b>$500</b> for repairs such as fixing duct or refrigerant leaks. Call 850-891-4968 and ask for a free energy audit.
        </p>
        <p>
          <b>From OUC:</b> the Efficiency Delivered program covers part of up to <b>$2,500</b> in home upgrades. OUC pays 85% for homeowners with household income under <b>$40,000</b>, and 50% from <b>$40,001</b> to <b>$59,999</b>. Ask which upgrades count, because a heat pump isn&apos;t on its list.
        </p>
      </MoreItem>

      <MoreItem title="What temperatures do installers plan for in Florida?">
        <p>
          Florida&apos;s energy code puts seven southern counties in Climate Zone 1A: Broward, Collier, Hendry, Lee, Miami-Dade, Monroe, and Palm Beach. The rest of the state is in Zone 2A. These are the temperatures installers plan around:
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
              <td>Miami (Miami-Dade)</td>
              <td>48°F</td>
              <td>92°F</td>
            </tr>
            <tr>
              <td>Orlando (Orange)</td>
              <td>38°F</td>
              <td>93°F</td>
            </tr>
            <tr>
              <td>Tampa (Hillsborough)</td>
              <td>33°F</td>
              <td>95°F</td>
            </tr>
            <tr>
              <td>Jacksonville (Duval)</td>
              <td>32°F</td>
              <td>94°F</td>
            </tr>
            <tr>
              <td>Tallahassee (Leon)</td>
              <td>29°F</td>
              <td>95°F</td>
            </tr>
            <tr>
              <td>Pensacola (Escambia)</td>
              <td>29°F</td>
              <td>95°F</td>
            </tr>
          </tbody>
        </table>
        <p>
          These are the 99% winter and 1% summer design temperatures used to size a system. The guide lists them by county and can use a nearby weather station, so your own town may differ by a few degrees.
        </p>
        <LinkList>
          <li>
            <a href="https://www.energystar.gov/sites/default/files/Design%20Temperature%20Limit%20Reference%20Guide%20(2019%20Ed)%20-%20ENERGY%20STAR%20Single-Family%20New%20Homes_Rev11.pdf#page=18" target="_blank" rel="noopener noreferrer">
              Source: ENERGY STAR design temperatures by county, 2019 edition
            </a>
          </li>
        </LinkList>
        <p>
          Humidity matters as much as heat here. A system that&apos;s too big cools the house quickly and shuts off before it takes out much moisture, so ask for a Manual J load calculation. A variable-speed system runs longer at a lower speed, which helps it dry the air.
        </p>
      </MoreItem>

      <MoreItem title="Can I still get the federal tax credit?">
        <p>
          No. The Section 25C credit, which covered heat pumps, and the Section 25D credit, which covered geothermal heat pumps, both ended December 31, 2025. For the 25C credit, what counts is when the system was installed and ready to use, so <b>a heat pump you paid for in 2025 but had installed in 2026 doesn&apos;t qualify</b>.
        </p>
        <p>
          That leaves utility rebates for now, and the HEAR and HOMES rebates once Florida opens them.
        </p>
        <LinkList>
          <li>
            <Link href="/federal-heat-pump-tax-credit-expired">Full details on the federal credit expiration</Link>
          </li>
        </LinkList>
      </MoreItem>

      <MoreItem title="Sources: where these numbers come from">
        <SourcesBox>
          <SourceList sources={flIncentive.sources} />
        </SourcesBox>
      </MoreItem>

      <MoreItem title="See also">
        <LinkList>
          <li><Link href="/heat-pumps/utilities/fpl">FPL Heat Pump Rebates</Link></li>
          <li><Link href="/heat-pumps/utilities/duke-energy">Duke Energy Heat Pump Rebates</Link></li>
          <li><Link href="/heat-pumps/states/ga">Georgia Heat Pump Rebates</Link></li>
          <li><Link href="/heat-pumps/states/al">Alabama Heat Pump Rebates</Link></li>
          <li><Link href="/heat-pumps/states/sc">South Carolina Heat Pump Rebates</Link></li>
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
        sheet={florida}
        incentive={flIncentive}
        title="Florida heat pump rebates and incentives in 2026"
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
          <b>Disclaimer:</b> This page covers the main statewide, utility, and IRA heat pump incentives available to Florida homeowners in 2026. It does not estimate your energy bill savings, guarantee eligibility, or represent any incentive program. When the sheet multiplies a rebate by your system&apos;s size, that&apos;s an estimate. Florida has no state income tax, so there&apos;s no state tax credit for a heat pump. Utility rebate amounts and program rules vary by provider and are subject to change. We verify status regularly but programs can change without notice. Always confirm current amounts and eligibility with your utility and contractor before making decisions.
        </p>
      </StateSheets>
    </>
  );
}

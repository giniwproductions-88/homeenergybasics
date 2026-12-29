import Link from "next/link";
import type { Metadata } from "next";
import { incentives } from "@/data/incentives";
import { hawaii } from "@/data/states/hi";
import JsonLd from "@/components/JsonLd";
import SourceList from "@/components/SourceList";
import StateSheets, { LinkList, MoreItem, SourcesBox } from "@/components/state/StateSheets";

export const metadata: Metadata = {
  title:
    "Hawaii Heat Pump Rebates 2026: Hawaii Energy Instant Rebates + eHale Status | Home Energy Basics",
  description:
    "Hawaii Energy pays $400 to $550 for a mini-split and $500 or $700 for a heat pump water heater. Kauai homes use KIUC. The state\u2019s eHale program isn\u2019t open yet.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/hi",
  },
  openGraph: {
    title: "Hawaii Heat Pump Rebates 2026",
    description:
      "What Hawaii Energy and KIUC pay for mini-splits and heat pump water heaters, who applies, and where the state\u2019s eHale program stands.",
    url: "https://homeenergybasics.com/heat-pumps/states/hi",
    type: "article",
    publishedTime: "2026-03-23T21:52:26-05:00",
    modifiedTime: `${incentives.HI.lastUpdated}T00:00:00Z`,
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Hawaii Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-23T21:52:26-05:00",
  dateModified: `${incentives.HI.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/hi",
};

export default function HawaiiPage() {
  const hiIncentive = incentives.HI;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What heat pump rebates are available in Hawaii in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "On every island except Kauai, Hawaii Energy pays $400 to $550 for each mini-split that qualifies and $500 or $700 for a heat pump water heater. It also pays $1,250 to replace an old central AC, but its form doesn\u2019t say if a heat pump counts, so ask first. On Kauai, KIUC pays $500 for a heat pump water heater. It also pays $250 or $350 for a new split air conditioner that replaces an old one, but its form doesn\u2019t mention heat pumps either, so ask KIUC too. The state\u2019s eHale program isn\u2019t open yet, and federal tax credits ended December 31, 2025.",
        },
      },
      {
        "@type": "Question",
        name: "What size mini-split gets a Hawaii Energy rebate?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Units from 8,000 BTU to just under 65,000 BTU. From 8,000 to 13,999 BTU, it has to be rated at least 17.2 SEER2, and the rebate is $450. From 14,000 to 29,999 BTU, the rebate depends on the size: $400 or $450 for a unit rated at least 15.3 SEER2, and $450 or $500 for one rated 17.2 or higher. From 30,000 BTU up, the rebate is $550, and the unit has to be rated at least 17.2, or 17.4 from 45,000 BTU. Hawaii Energy\u2019s form doesn\u2019t list a rebate for a unit under 8,000 BTU.",
        },
      },
      {
        "@type": "Question",
        name: "Does KIUC pay for heat pumps on Kauai?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes for a heat pump water heater: $500 if it replaces an electric one, or a solar or heat pump one that no longer works. KIUC also pays $250 or $350 for a split air conditioner that replaces one you have. That form doesn\u2019t mention heat pumps, so call 808-246-4300 and ask if yours counts. You may also see \u201Cspecial pricing\u201D for heat pumps from KIUC on ENERGY STAR\u2019s rebate list. Its link goes to KIUC\u2019s page for businesses, not homes.",
        },
      },
      {
        "@type": "Question",
        name: "Is eHale open, and when will it start?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It isn\u2019t open. It\u2019s waiting for federal approval, and the state\u2019s page gives two answers about when. The top of the page says early 2027. The questions at the bottom say the state can\u2019t estimate the timeline. Hawaii hasn\u2019t published any dollar amounts, only the share of the project it may pay: up to 100% below 80% of the area median income, and up to 50% above that. Its HEAR part stops at 150%. Work done before it opens won\u2019t get a rebate.",
        },
      },
      {
        "@type": "Question",
        name: "Can I combine rebates in Hawaii?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Not always. Hawaii Energy says its heat pump water heater rebate can\u2019t be combined with any of its other rebates or offers, so don\u2019t count on that and a mini-split rebate together until you\u2019ve asked. Each mini-split that qualifies may get its own rebate. Once eHale opens, a home can use both HEAR and HOMES, but not for the same upgrade. The state\u2019s 2024 plan encouraged adding other rebates, as long as the total isn\u2019t more than the cost, but nobody has named Hawaii Energy or KIUC yet. HEAR can\u2019t be combined with another federal rebate for the same upgrade.",
        },
      },
      {
        "@type": "Question",
        name: "What if I use gas or propane at home?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Ask before you buy. Hawaii Energy\u2019s mini-split and water heater rebates don\u2019t say anything about replacing gas or propane. KIUC\u2019s water heater page lists only electric, solar and heat pump units, while its form has a box for gas. When eHale opens, its HEAR rebates won\u2019t pay to replace gas or propane equipment. That\u2019s been the federal rule since May 29, 2026. The federal rule does let a home keep its gas, propane or oil heating and add a heat pump, but Hawaii hasn\u2019t said if it will.",
        },
      },
    ],
  };

  // Closed until tapped. The amounts for each program are in src/data/states/hi.ts.
  const more = (
    <>
      {faqJsonLd.mainEntity.map((faq) => (
        <MoreItem key={faq.name} title={faq.name}>
          <p>{faq.acceptedAnswer.text}</p>
        </MoreItem>
      ))}

      <MoreItem title="What will I pay after the rebate?">
        <p>
          We estimate <b>$3,500 to $5,500</b> for a mini-split that serves one room, installed, and <b>$12,000 to $18,000</b> for a typical ducted heat pump. These are our general estimates, not Hawaii prices, so get quotes. After the rebate, that leaves:
        </p>
        <table>
          <thead>
            <tr>
              <th>Your project</th>
              <th>Rebate</th>
              <th>You pay</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>One 12,000 BTU mini-split, at least 17.2 SEER2, from Hawaii Energy</td>
              <td>$450</td>
              <td>$3,050 to $5,050</td>
            </tr>
            <tr>
              <td>One 12,000 BTU mini-split, at least 18 SEER, from KIUC, if yours counts</td>
              <td>$250</td>
              <td>$3,250 to $5,250</td>
            </tr>
            <tr>
              <td>A ducted heat pump replacing old central AC, if Hawaii Energy says it counts</td>
              <td>$1,250</td>
              <td>$10,750 to $16,750</td>
            </tr>
          </tbody>
        </table>
        <p>
          <b>A heat pump water heater:</b> Hawaii Energy&apos;s guide says they typically cost <b>$1,700 to $2,500</b>, plus installation. The guide has no date, so check prices in the store. Most use a 240-volt connection, and a regular electric water heater may already have one that works. There are 120-volt plug-in models too. You also need a drain and a ceiling at least 6 feet high, and a space of about 10 by 10 feet is ideal.
        </p>
        <LinkList>
          <li><Link href="/heat-pumps/cost">Heat pump cost guide: what goes into that price</Link></li>
          <li>
            <a href="https://hawaiienergy.com/for-homes/water-heating/heat-pump/" target="_blank" rel="noopener noreferrer">Hawaii Energy&apos;s heat pump water heater guide</a>
          </li>
        </LinkList>
      </MoreItem>

      <MoreItem title="My income is low. Is there more help?">
        <p>
          <b>Free upgrades:</b> the Weatherization Assistance Program can install a heat pump water heater for free, if your income is at or below 200% of the federal poverty guideline. Some homes over that limit qualify too. Its sheet above has a phone number for each county.
        </p>
        <p>
          <b>Hawaii Energy:</b> it says it has extra discounts on appliances and water heaters for homes with lower incomes or in remote areas. Call 877-231-8222.
        </p>
        <p>
          <b>Free small upgrades:</b> Hawaii Energy&apos;s Energy Smart 4 Homes program installs things like LED bulbs, showerheads and power strips at no cost in homes that qualify. It isn&apos;t for Kauai. Call the same number.
        </p>
        <p>
          <b>Kauai, age 60 or older:</b> KIUC and the county replace broken electric water heaters and old refrigerators for free if your income is low. Call the county&apos;s Agency on Elderly Affairs at 808-241-4470.
        </p>
        <p>
          <b>If you can wait:</b> once eHale opens, it may pay up to 100% of a project if your income is below 80% of the area median. Its sheet above has the 80% limits.
        </p>
      </MoreItem>

      <MoreItem title="How much does electricity cost in Hawaii?">
        <p>
          Homes paid an average of <b>49.68 cents</b> a kilowatt-hour in October 2026. The U.S. average was 18.64 cents. Your own rate depends on your island and your plan, so use the one on your bill when you compare models. A higher SEER2 rating means less electricity for the same cooling.
        </p>
        <LinkList>
          <li>
            <a href="https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_6_a" target="_blank" rel="noopener noreferrer">Source: U.S. Energy Information Administration, prices by state</a>
          </li>
        </LinkList>
      </MoreItem>

      <MoreItem title="What temperatures should my contractor plan for?">
        <p>
          In Hawaii a heat pump is mostly an air conditioner, so the summer number matters more. These are ENERGY STAR&apos;s 2019 design temperatures for new homes:
        </p>
        <table>
          <thead>
            <tr>
              <th>County</th>
              <th>Summer</th>
              <th>Winter</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Honolulu (Oahu)</td>
              <td>90°F</td>
              <td>59°F</td>
            </tr>
            <tr>
              <td>Maui (with Molokai and Lanai)</td>
              <td>89°F</td>
              <td>59°F</td>
            </tr>
            <tr>
              <td>Kauai</td>
              <td>85°F</td>
              <td>62°F</td>
            </tr>
            <tr>
              <td>Hawaii (Hawaii Island)</td>
              <td>87°F</td>
              <td>31°F</td>
            </tr>
          </tbody>
        </table>
        <p>
          Hawaii Island&apos;s winter number comes from a station on Mauna Loa, so it doesn&apos;t fit a home near the coast. Live at a high elevation? Ask your contractor to use a station near your home.
        </p>
        <LinkList>
          <li>
            <a href="https://www.energystar.gov/sites/default/files/Design%20Temperature%20Limit%20Reference%20Guide%20(2019%20Ed)%20-%20ENERGY%20STAR%20Single-Family%20New%20Homes_Rev11.pdf" target="_blank" rel="noopener noreferrer">
              Source: ENERGY STAR design temperatures by county, 2019 edition
            </a>
          </li>
        </LinkList>
      </MoreItem>

      <MoreItem title="Can I still get a tax credit?">
        <p>
          Not for a heat pump installed in 2026. The Section 25C Energy Efficient Home Improvement Credit (up to $2,000 a year for heat pumps) ended December 31, 2025. What counts is when the installation is finished, so <b>a system you paid for in 2025 but had installed in 2026 doesn&apos;t qualify</b>. The Section 25D Residential Clean Energy Credit ended the same day.
        </p>
        <p>
          Was yours installed by December 31, 2025? The credit belongs to the tax year it was installed, so you claim it on that year&apos;s return with IRS Form 5695. For 2025 you also need the manufacturer&apos;s ID number for the equipment, called a QMID.
        </p>
        <p>
          Hawaii Energy&apos;s water heater guide still mentions federal tax credits. Don&apos;t count on them for a new installation.
        </p>
        <p>
          Hawaii&apos;s own renewable energy tax credit is for solar panels, solar water heaters and wind. Its page doesn&apos;t list heat pumps. Did you put in solar in 2026? You have to apply for the State Energy Office&apos;s certification by <b>March 1, 2027</b> before you can claim it. New income limits start with the 2027 tax year.
        </p>
        <LinkList>
          <li>
            <Link href="/federal-heat-pump-tax-credit-expired">Full details on the federal credit expiration</Link>
          </li>
          <li>
            <a href="https://energy.hawaii.gov/retitc/" target="_blank" rel="noopener noreferrer">Hawaii&apos;s renewable energy tax credit</a>
          </li>
        </LinkList>
      </MoreItem>

      <MoreItem title="Sources: where these numbers come from">
        <SourcesBox>
          <SourceList sources={hiIncentive.sources} />
        </SourcesBox>
      </MoreItem>

      <MoreItem title="See also">
        <LinkList>
          <li><Link href="/heat-pumps/states/ca">California Heat Pump Rebates</Link></li>
          <li><Link href="/heat-pumps/states/or">Oregon Heat Pump Rebates</Link></li>
          <li><Link href="/heat-pumps/states/wa">Washington Heat Pump Rebates</Link></li>
          <li><Link href="/heat-pumps/states/mn">Minnesota Heat Pump Rebates</Link></li>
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
        sheet={hawaii}
        incentive={hiIncentive}
        title="Hawaii Heat Pump Rebates and Incentives (2026)"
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
          <b>Disclaimer:</b> This page covers the main Hawaii Energy, KIUC and state heat pump incentives available to Hawaii homeowners in 2026. It does not estimate your energy bill savings, guarantee eligibility, or represent any incentive program. Rebate amounts and program rules are subject to change. We verify status regularly but programs can change without notice. Always confirm current amounts and eligibility with Hawaii Energy or KIUC and your contractor before making decisions.
        </p>
      </StateSheets>
    </>
  );
}

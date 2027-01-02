import Link from "next/link";
import type { Metadata } from "next";
import { incentives } from "@/data/incentives";
import { districtOfColumbia } from "@/data/states/dc";
import JsonLd from "@/components/JsonLd";
import SourceList from "@/components/SourceList";
import StateSheets, { LinkList, MoreItem, SourcesBox } from "@/components/state/StateSheets";

export const metadata: Metadata = {
  title:
    "Washington DC Heat Pump Rebates 2027: $1,000 to $5,000 | Home Energy Basics",
  description:
    "DCSEU pays $4,000 or $5,000 for a heat pump that replaces gas heat, and $1,000 or $1,500 if you heat with electricity. See the rules and deadlines.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/dc",
  },
  openGraph: {
    title: "Washington DC Heat Pump Rebates 2027",
    description:
      "What DCSEU pays for a heat pump in Washington DC, who qualifies, and where the free program for lower incomes stands.",
    url: "https://homeenergybasics.com/heat-pumps/states/dc",
    type: "article",
    publishedTime: "2026-03-23T21:36:24-05:00",
    modifiedTime: `${incentives.DC.lastUpdated}T00:00:00Z`,
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Washington DC Heat Pump Rebates & Incentives (2027)",
  datePublished: "2026-03-23T21:36:24-05:00",
  dateModified: `${incentives.DC.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/dc",
};

export default function WashingtonDCPage() {
  const dcIncentive = incentives.DC;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What heat pump rebates are available in Washington DC?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The DC Sustainable Energy Utility (DCSEU) pays $4,000 or $5,000 for a heat pump that replaces gas heat, and $1,000 or $1,500 for one that replaces electric heat. The higher amount is for ENERGY STAR Most Efficient models. Ducted heat pumps and ductless mini-splits pay the same, and any income can apply. It also pays $750 to $1,600 for a heat pump water heater. If you replace gas or oil equipment, there\u2019s up to $2,000 for an electric panel upgrade and $400 for each new circuit, up to three. Federal tax credits ended December 31, 2025.",
        },
      },
      {
        "@type": "Question",
        name: "Can I get a DC rebate if I heat with gas, oil or propane?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "With gas, yes: $4,000 or $5,000 from DCSEU, as long as you prove the heat pump replaced gas. Photos of the capped gas line work, and so do gas bills if your home no longer uses any gas. With oil or propane, ask before you buy. DCSEU\u2019s forms list heat pump and water heater amounts for replacing gas or electric equipment, and don\u2019t say which one an oil or propane home gets. Its panel and circuit rebates do cover homes replacing oil equipment.",
        },
      },
      {
        "@type": "Question",
        name: "When do I have to apply for a DCSEU rebate?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Within 30 days of installation. That\u2019s the limit on DCSEU\u2019s rebate pages. Its terms and forms say six months from purchase, so don\u2019t count on the longer one. DCSEU also has to approve the rebate by September 30, 2027, so it asks for complete applications before September 15. You or your contractor can apply, online or by mail.",
        },
      },
      {
        "@type": "Question",
        name: "Is DC\u2019s Affordable Home Electrification Program open?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can apply, but every application goes on a waitlist. The program does the work for free in homes at or below 80% of the area median income. Since July 2026 that\u2019s $132,900 for a household of four. The rules are changing too. Since May 29, 2026, federal HEAR money can\u2019t pay for new projects that replace gas, propane or oil heat, though a home may keep that system and add a heat pump. Rebates already approved under the old rules can still go ahead. The program also uses DC\u2019s own money. DCSEU says it\u2019s updating its single-family application to meet the new federal requirements, so call 202-479-2222 and ask what it covers now.",
        },
      },
      {
        "@type": "Question",
        name: "Does Pepco or Washington Gas pay for heat pumps in DC?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Not that they list. Pepco\u2019s DC energy savings page doesn\u2019t show a heat pump rebate, but it\u2019s an old page that still describes plans for 2023. Washington Gas sends its DC customers to DCSEU. DCSEU runs DC\u2019s rebates under contract to the Department of Energy & Environment. Pepco does give bill credits through Energy Wise Rewards if you let it cycle your thermostat or outdoor unit at busy times.",
        },
      },
      {
        "@type": "Question",
        name: "Do heat pumps work in DC winters?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "That depends on the model and how it\u2019s sized. The 99% winter design temperature for DC is 14\u00b0F, which means most winter hours are warmer. Ask how much heat the model you\u2019re quoted makes at that temperature, and what takes over when it\u2019s colder. If you want to keep a gas furnace as the backup, ask DCSEU first, because its higher rebates need proof that you replaced gas.",
        },
      },
    ],
  };

  // Closed until tapped. The amounts for each program are in src/data/states/dc.ts.
  const more = (
    <>
      {faqJsonLd.mainEntity.map((faq) => (
        <MoreItem key={faq.name} title={faq.name}>
          <p>{faq.acceptedAnswer.text}</p>
        </MoreItem>
      ))}

      <MoreItem title="What will I pay after the rebate?">
        <p>
          We estimate <b>$12,000 to $18,000</b> for a typical ducted heat pump, installed. After the DCSEU rebate, that leaves:
        </p>
        <table>
          <thead>
            <tr>
              <th>Your home and model</th>
              <th>Rebate</th>
              <th>You pay</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Replacing gas heat, Most Efficient</td>
              <td>$5,000</td>
              <td>$7,000 to $13,000</td>
            </tr>
            <tr>
              <td>Replacing gas heat, Certified</td>
              <td>$4,000</td>
              <td>$8,000 to $14,000</td>
            </tr>
            <tr>
              <td>Replacing electric heat, Most Efficient</td>
              <td>$1,500</td>
              <td>$10,500 to $16,500</td>
            </tr>
            <tr>
              <td>Replacing electric heat, Certified</td>
              <td>$1,000</td>
              <td>$11,000 to $17,000</td>
            </tr>
          </tbody>
        </table>
        <p>
          A water heater, a panel upgrade and new circuits are separate jobs with their own costs and rebates. For a home that replaces a gas furnace and a gas water heater, upgrades its panel and adds three circuits, the listed amounts add up to $9,800: $5,000, $1,600, $2,000 and $1,200. DCSEU&apos;s electrification page tells you to combine equipment with the panel and circuit rebates, but its terms limit combining its offers. Ask which ones you can get together before you count on that.
        </p>
        <LinkList>
          <li><Link href="/heat-pumps/cost">Heat pump cost guide: what goes into that price</Link></li>
        </LinkList>
      </MoreItem>

      <MoreItem title="My income is low. Is there more help?">
        <p>
          <b>Free electrification:</b> the Affordable Home Electrification Program has a waitlist, and its rules are changing. Its sheet above has the income limits.
        </p>
        <p>
          <b>If your heat, cooling or hot water is broken:</b> the District&apos;s Emergency Mechanical Systems program repairs or replaces it for free. It&apos;s open, and it&apos;s calling people on its waitlist first.
        </p>
        <p>
          <b>Weatherization:</b> insulation, air sealing and heating repairs, free if your income is below 60% of the state median. That&apos;s <b>$63,024</b> a year for one person or <b>$121,200</b> for four. The District says this year&apos;s opening is delayed.
        </p>
        <p>
          For both District programs, call 202-299-3316, Monday to Friday, 8:30 am to 2:30 pm. For the electrification program, call DCSEU at 202-479-2222.
        </p>
        <p>
          <b>Any income:</b> District homeowners can book free one-on-one home energy coaching.
        </p>
        <LinkList>
          <li>
            <a href="https://doee.dc.gov/service/federal-home-energy-rebates-and-healthy-homes-act-2024" target="_blank" rel="noopener noreferrer">The District&apos;s page with the coaching sign-up</a>
          </li>
        </LinkList>
      </MoreItem>

      <MoreItem title="Can I get a loan?">
        <p>
          DC Green Bank&apos;s Clean Energy Advantage loan covers ENERGY STAR heat pumps and heat pump water heaters. You can borrow <b>$3,000 to $35,000</b> for 3, 5 or 10 years. Rates start at 5.75% for a secured loan and 8.25% for an unsecured one.
        </p>
        <p>
          You start with a proposal from one of its participating contractors: EDGE Energy, Energy Efficiency Experts, JD Air, or Noaman &amp; Son Construction. Wait for the loan to be approved before work begins.
        </p>
        <p>
          DCSEU says its rebates can&apos;t be combined with a DC government offer. Ask DCSEU whether this loan counts before you use both.
        </p>
        <LinkList>
          <li>
            <a href="https://cealoan.org/washington-dc/" target="_blank" rel="noopener noreferrer">Loan terms and participating contractors</a>
          </li>
        </LinkList>
      </MoreItem>

      <MoreItem title="What’s the winter design temperature in DC?">
        <p>
          <b>14°F</b>. That&apos;s DC&apos;s 99% heating temperature in ENERGY STAR&apos;s 2019 guide for new homes, so most winter hours are warmer. The guide lets a contractor plan for that number or a warmer one. It can use a nearby weather station, so your own block may differ by a few degrees. DC is in climate zone 4A, which means a mixed, humid climate.
        </p>
        <LinkList>
          <li>
            <a href="https://www.energystar.gov/sites/default/files/Design%20Temperature%20Limit%20Reference%20Guide%20(2019%20Ed)%20-%20ENERGY%20STAR%20Single-Family%20New%20Homes_Rev11.pdf" target="_blank" rel="noopener noreferrer">
              Source: ENERGY STAR design temperatures by county, 2019 edition
            </a>
          </li>
        </LinkList>
        <p>
          In the 2020 federal survey, about 56% of DC homes heated mainly with natural gas and 41% with electricity. If yours is one of the gas homes, ask your contractor to check that your electric panel can handle a heat pump.
        </p>
      </MoreItem>

      <MoreItem title="Can I still get the federal tax credit?">
        <p>
          Not for a heat pump installed in 2026. The Section 25C Energy Efficient Home Improvement Credit (up to $2,000 a year for heat pumps) and the Section 25D Residential Clean Energy Credit (30% of the cost of a geothermal heat pump) both ended December 31, 2025. What counts is when the installation is finished, so <b>a system you paid for in 2025 but had installed in 2026 doesn&apos;t qualify</b>.
        </p>
        <p>
          Was yours installed by December 31, 2025? The credit belongs to the tax year it was installed, so you claim it on that year&apos;s return with IRS Form 5695.
        </p>
        <LinkList>
          <li>
            <Link href="/federal-heat-pump-tax-credit-expired">Full details on the federal credit expiration</Link>
          </li>
        </LinkList>
      </MoreItem>

      <MoreItem title="Sources: where these numbers come from">
        <SourcesBox>
          <SourceList sources={dcIncentive.sources} />
        </SourcesBox>
      </MoreItem>

      <MoreItem title="See also">
        <LinkList>
          <li><Link href="/heat-pumps/states/md">Maryland Heat Pump Rebates</Link></li>
          <li><Link href="/heat-pumps/states/va">Virginia Heat Pump Rebates &amp; Incentives (2026)</Link></li>
          <li><Link href="/heat-pumps/states/pa">Pennsylvania Heat Pump Rebates</Link></li>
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
        sheet={districtOfColumbia}
        incentive={dcIncentive}
        title="Washington DC Heat Pump Rebates & Incentives (2027)"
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
          <b>Disclaimer:</b> This page covers the main DCSEU, District and IRA heat pump incentives available to Washington DC homeowners in 2027. It does not estimate your energy bill savings, guarantee eligibility, or represent any incentive program. Rebate amounts and program rules are subject to change. We verify status regularly but programs can change without notice. Always confirm current amounts and eligibility with DCSEU and your contractor before making decisions.
        </p>
      </StateSheets>
    </>
  );
}

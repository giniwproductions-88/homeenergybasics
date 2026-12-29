import Link from "next/link";
import type { Metadata } from "next";
import { incentives } from "@/data/incentives";
import { oklahoma } from "@/data/states/ok";
import JsonLd from "@/components/JsonLd";
import SourceList from "@/components/SourceList";
import StateSheets, { LinkList, MoreItem, SourcesBox } from "@/components/state/StateSheets";

export const metadata: Metadata = {
  title:
    "Oklahoma Heat Pump Rebates 2026: What Each Utility Pays | Home Energy Basics",
  description:
    "What PSO, Edmond Electric and Oklahoma\u2019s electric co-ops pay for a heat pump, what to ask OG&E, how your current heat changes it, and where the state rebates stand.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/ok",
  },
  openGraph: {
    title: "Oklahoma Heat Pump Rebates 2026: What Each Utility Pays",
    description:
      "What Oklahoma electric companies pay for a heat pump, the deadlines to apply, and where the state rebates stand.",
    url: "https://homeenergybasics.com/heat-pumps/states/ok",
    type: "article",
    publishedTime: "2026-03-24T18:37:37-05:00",
    modifiedTime: `${incentives.OK.lastUpdated}T00:00:00Z`,
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Oklahoma Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-24T18:37:37-05:00",
  dateModified: `${incentives.OK.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/ok",
};

// OGE_ANSWER: OG&E hasn't confirmed its HVAC rebate. When it does, change these
// three constants, then the other places listed in src/data/states/ok.ts.
const OGE_SHORT =
  "OG&E lists up to $1,500 per unit for replacing an HVAC system, but its rules don\u2019t mention heat pumps, so call 877-898-1759 before you count on it.";
const OGE_FULL =
  "We can\u2019t confirm one yet, so call 877-898-1759 before you sign a contract. OG&E lists up to $1,500 per unit for replacing an HVAC system, for up to two units a year. Its rules never mention heat pumps or geothermal systems. Its rebate page also says some Oklahoma rebates \u201cwill return in 2027,\u201d without saying which ones. Ask if it\u2019s taking applications, if a heat pump counts, and how much you\u2019d get. If the answer is yes, the invoice has to be dated from January 1 to December 1, and OG&E has to receive your application within 30 days of installation. Homes built in the last 10 years, apartments and multifamily homes don\u2019t count.";
const OGE_ROW = {
  amount: "Call to confirm",
  note: "Its HVAC rules list up to $1,500 per unit but don\u2019t mention heat pumps. Call 877-898-1759",
};

export default function OklahomaPage() {
  const okIncentive = incentives.OK;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What heat pump rebates are available in Oklahoma in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: `It depends on your electric company. PSO pays $600, $1,000 or $1,400 for a ducted heat pump, depending on its SEER2 rating, $1,400 for a geothermal one, and $600 for a mini-split its contractor installs. Edmond Electric pays $175 to $300 a ton for an all-electric ducted heat pump. Verdigris Valley and East Central pay $300 or $500 a ton for a ducted heat pump with gas, propane or oil backup heat, and Central Rural\u2019s 2025 guide lists the same. Oklahoma Electric Cooperative pays $750 for switching from gas heat to dual fuel, or $600 for switching from electric resistance heat to a ductless mini-split. Cimarron pays $250 to $600. CKenergy pays $2,000 a ton, but only for a new geothermal system. Northeast Oklahoma Electric has rebates but doesn\u2019t post the amounts. ${OGE_SHORT} The state\u2019s HEAR and HOMES rebates aren\u2019t open yet. The federal tax credits ended December 31, 2025.`,
        },
      },
      {
        "@type": "Question",
        name: "Does OG&E have a heat pump rebate?",
        acceptedAnswer: {
          "@type": "Answer",
          text: OGE_FULL,
        },
      },
      {
        "@type": "Question",
        name: "Can I get a rebate if I heat with gas, propane or oil?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "At some companies, yes. Oklahoma Electric Cooperative pays $750 for switching from gas to a heat pump with dual-fuel backup. East Central and Northeast Oklahoma Electric let a heat pump replace gas, propane or oil heat, but a ducted one still needs gas, propane or oil as backup. Verdigris Valley\u2019s forms say the same, but its rebate page doesn\u2019t list replacing a gas furnace, so ask before you buy. PSO says heat pumps can replace most types of existing systems and has no rule about your old heat, so have its contractor confirm it. Edmond and the OMPA cities won\u2019t pay if the replacement raises your power use, so ask about that first. CKenergy and Cimarron don\u2019t say if replacing a gas furnace is a problem, so call. Central Rural\u2019s guide lists replacing gas or propane heat only for geothermal. When the state\u2019s HEAR rebate opens, federal rules won\u2019t let it pay to replace gas, propane or oil heat. They do let a home keep that system and add a heat pump.",
        },
      },
      {
        "@type": "Question",
        name: "When will Oklahoma\u2019s HEAR and HOMES rebates open?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "There\u2019s no date. The Oklahoma Department of Commerce is still looking for a company to run them. It says it will post a timeline once it picks one, \u201clikely in late 2027.\u201d Oklahoma is set to get $129,152,880 for the two programs. HEAR could pay up to $8,000 for a heat pump, and covers the full cost only at 80% of your area\u2019s median income or below. HOMES could pay up to $2,000 or $4,000 depending on how much energy you save, and double that for low and moderate incomes. If you buy now, don\u2019t expect to be paid back later. The state says the answer to that is \u201clikely no.\u201d It also says to be careful if someone offers you a state rebate, because it has no active program.",
        },
      },
      {
        "@type": "Question",
        name: "Can I combine a utility rebate with HEAR or HOMES?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Oklahoma hasn\u2019t said yet. Federal rules encourage states to let HEAR work with other programs, but HEAR can\u2019t be combined with another federal rebate, including HOMES, for the same upgrade. Neither one is open in Oklahoma, so a utility rebate is the one to use today. When they open, ask both programs before you sign a contract.",
        },
      },
      {
        "@type": "Question",
        name: "Will these rebates continue in 2027?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Some amounts are only posted for 2026. CKenergy\u2019s $2,000 a ton and Cimarron\u2019s $250 to $600 are 2026 amounts. PSO\u2019s online form, for mini-splits and water heaters bought at a store, covers purchases through December 31, 2026. None of the three had posted 2027 amounts when we checked. The other companies\u2019 pages don\u2019t give an end date, but several say the amounts can change or the program can end. If your work will be done in 2027, call your company and ask what you\u2019ll get before you sign.",
        },
      },
    ],
  };

  // Closed until tapped. The amounts for each company are in src/data/states/ok.ts.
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
              <td>OG&amp;E</td>
              <td>{OGE_ROW.amount}</td>
              <td>{OGE_ROW.note}</td>
            </tr>
            <tr>
              <td>PSO</td>
              <td>$600, $1,000 or $1,400</td>
              <td>A higher SEER2 rating gets more. You have to use a contractor from PSO&apos;s list</td>
            </tr>
            <tr>
              <td>Oklahoma Electric Cooperative</td>
              <td>$750</td>
              <td>Only for switching from gas heat, with dual-fuel backup</td>
            </tr>
            <tr>
              <td>Edmond Electric, all electric</td>
              <td>$525, $600, $825 or $900</td>
              <td>A higher SEER2 rating gets more. The free energy audit comes first</td>
            </tr>
            <tr>
              <td>Edmond Electric, dual fuel</td>
              <td>$375, $450, $675 or $750</td>
              <td>The same rules</td>
            </tr>
            <tr>
              <td>Verdigris Valley or East Central</td>
              <td>$900 or $1,500</td>
              <td>It needs gas, propane or oil backup heat. New backup heat gets the higher amount</td>
            </tr>
            <tr>
              <td>Central Rural</td>
              <td>$900 or $1,500</td>
              <td>The same backup heat rule. From its 2025 guide, so confirm it. The co-op says a rebate over $600 may be taxable</td>
            </tr>
            <tr>
              <td>Cimarron</td>
              <td>$500</td>
              <td>2026 amount</td>
            </tr>
            <tr>
              <td>Northeast Oklahoma Electric</td>
              <td>Call 918-256-6405</td>
              <td>It has a rebate for dual fuel but doesn&apos;t post the amount</td>
            </tr>
            <tr>
              <td>CKenergy</td>
              <td>None listed</td>
              <td>It pays $2,000 a ton for a new geothermal system, so $6,000 for 3 tons</td>
            </tr>
          </tbody>
        </table>
        <p>
          PSO takes the rebate off your contractor&apos;s invoice. Most of the others want your invoice or receipt with the form, so plan to pay the full price first. Ask how long the money takes.
        </p>
        <LinkList>
          <li><Link href="/heat-pumps/cost">Heat pump cost guide: what goes into the price</Link></li>
        </LinkList>
      </MoreItem>

      <MoreItem title="My income is low. Is there more help?">
        <p>
          <b>Weatherization, open now in most counties:</b> free work that makes a home use less energy, for owners and renters. It can include replacing the heating and cooling system. The state&apos;s page doesn&apos;t name heat pumps, so ask.
        </p>
        <p>
          <b>Not served right now:</b> Canadian, Cleveland, Lincoln, Oklahoma and Pottawatomie counties, which include Oklahoma City and Norman. Call and ask when that will change.
        </p>
        <p>
          <b>Who can get it:</b> the income limit is $31,920 for one person or $66,000 for four, through March 30, 2027. You also meet the income rule if someone in your home gets SSI, TANF or LIHEAP. People 60 and older, people with disabilities, families with children and homes with high energy costs go first.
        </p>
        <p>
          <b>How to apply:</b> call 405-949-1495 to find the Community Action Agency for your county. It takes the applications.
        </p>
        <p>
          <b>PSO customers:</b> free attic insulation, air and duct sealing and more, if your household income is $65,000 or less. The home has to be smaller than 2,200 square feet and at least 10 years old. Call 888-776-1366.
        </p>
        <p>
          <b>OG&amp;E customers:</b> up to $3,000 in free upgrades such as sealing air leaks, duct repair and attic insulation, depending on your income. Call 877-898-1759.
        </p>
        <p>
          <b>Not open yet:</b> HEAR could pay up to $8,000 for a heat pump. It can cover up to the full cost if your income is at 80% of the median for your area or below.
        </p>
        <LinkList>
          <li>
            <a href="https://www.okcommerce.gov/weatherization/" target="_blank" rel="noopener noreferrer">
              Weatherization: apply, or find your agency
            </a>
          </li>
          <li>
            <a href="https://www.okcommerce.gov/wp-content/uploads/Attachment-A-DOE-26-DHS-26-Income-Guidelines.pdf" target="_blank" rel="noopener noreferrer">
              Weatherization: income limits (PDF)
            </a>
          </li>
          <li>
            <a href="https://powerforwardwithpso.com/programs/weatherization-assistance/" target="_blank" rel="noopener noreferrer">
              PSO: ask for free upgrades
            </a>
          </li>
        </LinkList>
      </MoreItem>

      <MoreItem title="What temperatures do installers plan for in Oklahoma?">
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
              <td>Comanche (Lawton)</td>
              <td>19°F</td>
              <td>102°F</td>
            </tr>
            <tr>
              <td>Pittsburg (McAlester)</td>
              <td>19°F</td>
              <td>98°F</td>
            </tr>
            <tr>
              <td>Tulsa (Tulsa)</td>
              <td>17°F</td>
              <td>100°F</td>
            </tr>
            <tr>
              <td>Carter (Ardmore)</td>
              <td>17°F</td>
              <td>100°F</td>
            </tr>
            <tr>
              <td>Payne (Stillwater)</td>
              <td>15°F</td>
              <td>100°F</td>
            </tr>
            <tr>
              <td>Muskogee (Muskogee)</td>
              <td>15°F</td>
              <td>100°F</td>
            </tr>
            <tr>
              <td>Kay (Ponca City)</td>
              <td>14°F</td>
              <td>99°F</td>
            </tr>
            <tr>
              <td>Oklahoma (Oklahoma City, Edmond)</td>
              <td>13°F</td>
              <td>100°F</td>
            </tr>
            <tr>
              <td>Cleveland (Norman)</td>
              <td>13°F</td>
              <td>100°F</td>
            </tr>
            <tr>
              <td>Garfield (Enid)</td>
              <td>13°F</td>
              <td>100°F</td>
            </tr>
            <tr>
              <td>Texas (Guymon)</td>
              <td>11°F</td>
              <td>100°F</td>
            </tr>
            <tr>
              <td>Washington (Bartlesville)</td>
              <td>10°F</td>
              <td>98°F</td>
            </tr>
          </tbody>
        </table>
        <p>
          These are the 99% winter and 1% summer design temperatures used to size a system. The guide lists them by county and can use a weather station some distance away. Ask your installer which number they use for your town.
        </p>
        <LinkList>
          <li>
            <a href="https://www.energystar.gov/sites/default/files/Design%20Temperature%20Limit%20Reference%20Guide%20(2019%20Ed)%20-%20ENERGY%20STAR%20Single-Family%20New%20Homes_Rev11.pdf#page=98" target="_blank" rel="noopener noreferrer">
              Source: ENERGY STAR design temperatures by county, 2019 edition
            </a>
          </li>
        </LinkList>
        <p>
          Ask how much heat the model you&apos;re quoted makes at your area&apos;s winter temperature, and what takes over when it&apos;s colder. If it falls short, ask for a quote on a cold-climate model too. Ask for a Manual J load calculation, and who gets the permits.
        </p>
      </MoreItem>

      <MoreItem title="Can I still get the federal tax credit?">
        <p>
          No. The Section 25C Energy Efficient Home Improvement Credit (up to $2,000 a year for heat pumps) and the Section 25D Residential Clean Energy Credit (30% of the cost of a geothermal heat pump) both ended December 31, 2025. What counts is when the installation is finished, so <b>a system you paid for in 2025 but had installed in 2026 doesn&apos;t qualify</b>. If yours was installed in 2025, claim the credit with IRS Form 5695 on your 2025 tax return.
        </p>
        <p>
          <b>Have unused 25D credit?</b> The IRS says you can carry it forward to lower the tax you owe in future years.
        </p>
        <LinkList>
          <li><Link href="/federal-heat-pump-tax-credit-expired">Full details on the federal credit expiration</Link></li>
        </LinkList>
      </MoreItem>

      <MoreItem title="Sources: where these numbers come from">
        <SourcesBox>
          <SourceList sources={okIncentive.sources} />
        </SourcesBox>
      </MoreItem>

      <MoreItem title="See also">
        <LinkList>
          <li><Link href="/heat-pumps/states/tx">Texas Heat Pump Rebates &amp; Incentives</Link></li>
          <li><Link href="/heat-pumps/states/nm">New Mexico Heat Pump Rebates &amp; Incentives</Link></li>
          <li><Link href="/heat-pumps/states/ar">Arkansas Heat Pump Rebates &amp; Incentives</Link></li>
          <li><Link href="/heat-pumps/states/ks">Kansas Heat Pump Rebates &amp; Incentives</Link></li>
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
        sheet={oklahoma}
        incentive={okIncentive}
        title="Oklahoma Heat Pump Rebates & Incentives (2026)"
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
          <b>Disclaimer:</b> This page covers the main statewide, utility, and IRA heat pump incentives available to Oklahoma homeowners in 2026. It does not estimate your energy bill savings, guarantee eligibility, or represent any incentive program. Not every Oklahoma co-op or municipal utility has its own sheet here. Utility rebate amounts and program rules vary by provider and are subject to change. We verify status regularly but programs can change without notice. Always confirm current amounts and eligibility with your utility, the Oklahoma Department of Commerce, and your contractor before making decisions.
        </p>
      </StateSheets>
    </>
  );
}

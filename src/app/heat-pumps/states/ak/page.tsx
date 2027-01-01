import Link from "next/link";
import type { Metadata } from "next";
import { incentives } from "@/data/incentives";
import { alaska } from "@/data/states/ak";
import JsonLd from "@/components/JsonLd";
import SourceList from "@/components/SourceList";
import StateSheets, { LinkList, MoreItem, SourcesBox } from "@/components/state/StateSheets";

export const metadata: Metadata = {
  title:
    "Alaska Heat Pump Rebates 2026: ACES, Fairbanks + Utility Rebates | Home Energy Basics",
  description:
    "ACES pays $4,000, $6,000 or $8,500 in coastal Alaska, by income. Fairbanks pays to replace wood, pellet or coal heat. HEAR and HOMES aren\u2019t open yet.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/ak",
  },
  openGraph: {
    title: "Alaska Heat Pump Rebates 2026",
    description:
      "What ACES, the Fairbanks change-out program and Alaska\u2019s electric companies pay for a heat pump, who qualifies, and where HEAR and HOMES stand.",
    url: "https://homeenergybasics.com/heat-pumps/states/ak",
    type: "article",
    publishedTime: "2026-03-24T19:40:20-05:00",
    modifiedTime: `${incentives.AK.lastUpdated}T00:00:00Z`,
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Alaska Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-24T19:40:20-05:00",
  dateModified: `${incentives.AK.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/ak",
};

export default function AlaskaPage() {
  const akIncentive = incentives.AK;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What heat pump rebates are available in Alaska in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on where you live. In coastal towns from Metlakatla to Kodiak, ACES pays $8,500, $6,000 or $4,000, by income, if your main heat is oil, propane, gas or wood. In part of the Fairbanks area, the borough pays up to $7,500 to replace a wood, pellet or coal stove with a heat pump, and up to $17,500 to replace a wood, pellet or coal hydronic heater. Chugach Electric pays up to $900. Homer Electric gives the member $500, for 20 systems only. The state\u2019s HEAR and HOMES programs aren\u2019t open yet, and federal tax credits ended December 31, 2025.",
        },
      },
      {
        "@type": "Question",
        name: "Can I get ACES if I heat with electric baseboards?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Not if they\u2019re your main heat. ACES says the home\u2019s primary heating system must use oil, propane, gas or wood. If you have baseboards but mostly heat with one of those, tell Alaska Heat Smart what you use, because it checks three years of fuel and electric records. Homes with electric heat can still get its free energy assessment and ask about a credit union heat pump loan. Call 907-209-5717.",
        },
      },
      {
        "@type": "Question",
        name: "Does Fairbanks pay to replace oil heat with a heat pump?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "No. The Fairbanks North Star Borough lists heat pumps only as a replacement for wood, pellet or coal heaters. Its oil program pays for a switch to gas: up to $9,000 for a new gas system, or up to $3,000 to convert the one you have. If you heat with oil and also burn wood, pellets or coal, ask about replacing that heater. Call 907-459-1005 before you remove anything.",
        },
      },
      {
        "@type": "Question",
        name: "Do I have to pay the whole bill first with ACES?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "With the $4,000 and $6,000 rebates, yes. You pay your contractor, send in the paperwork, and get a check about 60 days later. With the $8,500 rebate you can choose. If your town has one of the program\u2019s own contractors, ACES pays them directly, up to $8,500, and you pay anything above that. Not every town has one. You can also pick your own contractor, pay the whole bill and get the rebate after. Either way, get approved first. Then you have one year to install.",
        },
      },
      {
        "@type": "Question",
        name: "Can I combine heat pump rebates in Alaska?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Sometimes, but ask first. ACES says it\u2019s \u201Chopeful\u201D that programs can be combined, which isn\u2019t a yes. The Alaska Carbon Reduction Fund does add money to the $8,500 ACES rebate. Homer Electric\u2019s own page suggests ACES as extra money, and Chugach Electric says another rebate doesn\u2019t affect its own, but Anchorage isn\u2019t in the ACES area. If you want ACES, don\u2019t buy anything until it approves you, even if another rebate says yes first. Once HEAR opens, it can\u2019t be combined with another federal rebate for the same work, and ACES is federal money.",
        },
      },
      {
        "@type": "Question",
        name: "When will HEAR and HOMES open in Alaska, and will they cover oil heat?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The Alaska Housing Finance Corporation projects 2027 for both. Since May 29, 2026, the federal rules only let HEAR replace electric equipment with better electric equipment, so it can\u2019t pay to replace oil, gas, propane or wood heat. They do let a home keep its oil, propane or gas system when it adds a heat pump. Alaska\u2019s page doesn\u2019t say how it will use those rules. ACES\u2019s page still says HEAR will cover homes that heat with fuel or wood, but the federal rules are newer. There won\u2019t be rebates for work done before the programs open.",
        },
      },
    ],
  };

  // Closed until tapped. The amounts for each program are in src/data/states/ak.ts.
  const more = (
    <>
      {faqJsonLd.mainEntity.map((faq) => (
        <MoreItem key={faq.name} title={faq.name}>
          <p>{faq.acceptedAnswer.text}</p>
        </MoreItem>
      ))}

      <MoreItem title="What will I pay after the rebate?">
        <p>
          It depends on the system. We estimate <b>$3,500 to $5,500</b> for a ductless heat pump that serves one room, installed, and <b>$12,000 to $18,000</b> for a ducted one that heats the whole home. These are our general estimates, not Alaska prices, so get quotes. Juneau&apos;s electric company, AEL&amp;P, says the usual choice there is ductless, and that installation runs from around $5,000 to as much as $50,000, mostly near the low end.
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
              <td>Ducted, ACES, income at 80% of the area median or less</td>
              <td>$8,500</td>
              <td>$3,500 to $9,500</td>
            </tr>
            <tr>
              <td>Ducted, ACES, income above 80% and up to 150%</td>
              <td>$6,000</td>
              <td>$6,000 to $12,000</td>
            </tr>
            <tr>
              <td>Ducted, ACES, any income</td>
              <td>$4,000</td>
              <td>$8,000 to $14,000</td>
            </tr>
            <tr>
              <td>Ducted, Fairbanks, replacing a wood, pellet or coal stove, at the most it pays</td>
              <td>$7,500</td>
              <td>$4,500 to $10,500</td>
            </tr>
            <tr>
              <td>Ducted, Chugach Electric, at the most it pays</td>
              <td>$900</td>
              <td>$11,100 to $17,100</td>
            </tr>
            <tr>
              <td>Ducted, Homer Electric, the member&apos;s part</td>
              <td>$500</td>
              <td>$11,500 to $17,500</td>
            </tr>
            <tr>
              <td>One room, Chugach Electric, at the most it pays</td>
              <td>$900</td>
              <td>$2,600 to $4,600</td>
            </tr>
            <tr>
              <td>One room, Homer Electric, the member&apos;s part</td>
              <td>$500</td>
              <td>$3,000 to $5,000</td>
            </tr>
          </tbody>
        </table>
        <p>
          <b>One room with ACES or Fairbanks:</b> the rebate could cover most or all of a job that small. Fairbanks sets a maximum, and Southeast Conference, which runs ACES, says &ldquo;up to&rdquo; for each amount. Don&apos;t expect to be paid more than the job costs.
        </p>
        <p>
          <b>Ask about the wiring.</b> A heat pump needs its own electrical circuit, and the electrician is often a separate bill.
        </p>
        <LinkList>
          <li><Link href="/heat-pumps/cost">Heat pump cost guide: what goes into that price</Link></li>
          <li>
            <a href="https://www.aelp.com/Energy-Conservation/Heat-Pumps" target="_blank" rel="noopener noreferrer">AEL&amp;P&apos;s guide to heat pumps in Juneau</a>
          </li>
        </LinkList>
      </MoreItem>

      <MoreItem title="My income is low. Is there more help?">
        <p>
          <b>On the coast:</b> the $8,500 ACES rebate is for incomes at 80% of the area median or less, and it can go straight to the installer in some towns. If you own your home, ask Alaska Heat Smart about the Alaska Carbon Reduction Fund too. It can add to ACES. Call 907-209-5717.
        </p>
        <p>
          <b>Free weatherization, anywhere in Alaska:</b> AHFC&apos;s program works on homes at no cost if your income is under the limit for your area. For four people that&apos;s $120,300 in most places, $135,100 in Anchorage and $137,500 in Juneau. It can include a heat pump in some homes. Its sheet above has the rules and phone numbers.
        </p>
        <p>
          <b>Juneau&apos;s Healthy Homes program:</b> Alaska Heat Smart marks it as closed to applications. It has won a second grant to keep going in Juneau and reach more Southeast towns, so ask when it opens again.
        </p>
        <p>
          <b>Tribal members:</b> Tribes can get their own federal money for home electric rebates. Ask your Tribe or regional housing authority if there&apos;s a program you can use. On Prince of Wales Island, see Spruce Root POWER above. In Sitka, the <a href="https://sitkatribe.org/sta-announces-heat-pump-incentive-program/" target="_blank" rel="noopener noreferrer">Sitka Tribe of Alaska started a heat pump program in 2024</a> for its citizens. We haven&apos;t confirmed that it&apos;s still open, so call its Social Services office at 907-747-7293.
        </p>
        <p>
          <b>Northwest Arctic Borough:</b> a federal award of about $54.8 million, announced in February 2024, was meant to put 850 heat pumps in homes across the region&apos;s 11 communities. That was almost three years ago, so ask the borough or your electric company where it stands.
        </p>
      </MoreItem>

      <MoreItem title="Will a heat pump keep up with an Alaska winter?">
        <p>
          Alaska Heat Smart says many systems in the state keep working down to -13°F or lower, and that many homeowners keep a backup heat source for the coldest days. How much backup you need depends on where you live. These are ENERGY STAR&apos;s 2019 winter design temperatures for new homes. It&apos;s colder than this only about 1% of the time:
        </p>
        <table>
          <thead>
            <tr>
              <th>Area</th>
              <th>Winter</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Ketchikan</td>
              <td>18°F</td>
            </tr>
            <tr>
              <td>Sitka</td>
              <td>16°F</td>
            </tr>
            <tr>
              <td>Kodiak Island</td>
              <td>12°F</td>
            </tr>
            <tr>
              <td>Juneau</td>
              <td>8°F</td>
            </tr>
            <tr>
              <td>Anchorage</td>
              <td>-14°F</td>
            </tr>
            <tr>
              <td>Mat-Su</td>
              <td>-19°F</td>
            </tr>
            <tr>
              <td>Kenai Peninsula</td>
              <td>-19°F</td>
            </tr>
            <tr>
              <td>Fairbanks North Star</td>
              <td>-40°F</td>
            </tr>
          </tbody>
        </table>
        <p>
          ENERGY STAR picks the coldest weather station near the middle of each area, so your town may be milder. Mat-Su&apos;s is in Talkeetna, Kenai&apos;s is in Soldotna, and Fairbanks&apos;s is at Eielson Air Force Base. Ask your contractor to use a station near your home, and ask how much heat the model still makes at that temperature.
        </p>
        <LinkList>
          <li>
            <a href="https://www.energystar.gov/sites/default/files/Design%20Temperature%20Limit%20Reference%20Guide%20(2019%20Ed)%20-%20ENERGY%20STAR%20Single-Family%20New%20Homes_Rev11.pdf" target="_blank" rel="noopener noreferrer">
              Source: ENERGY STAR design temperatures by county, 2019 edition
            </a>
          </li>
          <li>
            <a href="https://akheatsmart.org/heat-pumps/" target="_blank" rel="noopener noreferrer">Alaska Heat Smart&apos;s heat pump guide</a>
          </li>
        </LinkList>
      </MoreItem>

      <MoreItem title="Will a heat pump cost less to run than gas in Anchorage?">
        <p>
          Not at 2025 prices. A University of Alaska study from June 2025 found that heating an average Anchorage home with a heat pump cost about <b>$2,300 more a year</b> than natural gas. Rates may have changed, so compare your own bills before you switch. If you heat with oil or propane, that number isn&apos;t for you. Ask your installer to run the numbers for your fuel.
        </p>
        <LinkList>
          <li>
            <a href="https://npr.brightspotcdn.com/76/a6/c8c349bd40c0b50b5fb58bd79c8d/anchorageheatpumpdeployment.pdf" target="_blank" rel="noopener noreferrer">Source: University of Alaska study on heat pumps in Anchorage (PDF)</a>
          </li>
        </LinkList>
      </MoreItem>

      <MoreItem title="Does the state help if I build, buy or renovate?">
        <p>
          AHFC has three offers for making a home more efficient. None of them is a heat pump rebate.
        </p>
        <p>
          <b>Building or buying a newly built home:</b> $10,000 if it meets the 5-Star Plus energy standard and you live in it. The foundation has to be finished and inspected on or after January 2, 2025, and the home finished within 18 months of applying. It&apos;s first come, first served, until the money runs out. Call 907-330-8203.
        </p>
        <p>
          <b>Renovating:</b> a loan for a home you already own, up to $574,912 with an appraisal, or up to $100,000 with another kind of evaluation, for up to 30 years.
        </p>
        <p>
          <b>Getting an AHFC mortgage:</b> a lower interest rate on the first $250,000 if the home is efficient or you improve its energy rating. For improvements, the cut is 0.125 to 0.75 of a point. Tell your lender when you apply.
        </p>
        <LinkList>
          <li>
            <a href="https://www.alaskahousingenergy.us/applicants/new-home-construction-rebate" target="_blank" rel="noopener noreferrer">New Home Construction Rebate</a>
          </li>
          <li>
            <a href="https://www.ahfc.us/buy/renovation-loan-programs" target="_blank" rel="noopener noreferrer">AHFC renovation loans</a>
          </li>
          <li>
            <a href="https://www.ahfc.us/efficiency/programs-for-homeowners/energy-efficiency-rate-reduction" target="_blank" rel="noopener noreferrer">AHFC energy efficiency interest rate reduction</a>
          </li>
        </LinkList>
      </MoreItem>

      <MoreItem title="Can I still get a federal tax credit?">
        <p>
          Not for a heat pump installed in 2026. The Section 25C Energy Efficient Home Improvement Credit (up to $2,000 a year for heat pumps) ended December 31, 2025. What counts is when the installation is finished, so <b>a system you paid for in 2025 but had installed in 2026 doesn&apos;t qualify</b>. The Section 25D Residential Clean Energy Credit, which covered geothermal heat pumps, ended the same day.
        </p>
        <p>
          Was yours installed by December 31, 2025? You claim it on the return for the year it was installed, with IRS Form 5695.
        </p>
        <p>
          Homer Electric&apos;s page still says a federal credit may run through 2032. Don&apos;t count on it for a new installation.
        </p>
        <LinkList>
          <li>
            <Link href="/federal-heat-pump-tax-credit-expired">Full details on the federal credit expiration</Link>
          </li>
        </LinkList>
      </MoreItem>

      <MoreItem title="Sources: where these numbers come from">
        <SourcesBox>
          <SourceList sources={akIncentive.sources} />
        </SourcesBox>
      </MoreItem>

      <MoreItem title="See also">
        <LinkList>
          <li><Link href="/heat-pumps/states/wa">Washington Heat Pump Rebates</Link></li>
          <li><Link href="/heat-pumps/states/or">Oregon Heat Pump Rebates</Link></li>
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
        sheet={alaska}
        incentive={akIncentive}
        title="Alaska Heat Pump Rebates & Incentives (2026)"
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
          <b>Disclaimer:</b> This page covers the main heat pump rebates and loans available to Alaska homeowners in 2026. It does not estimate your energy bill savings, guarantee eligibility, or represent any incentive program. Rebate amounts and program rules are subject to change. We verify status regularly but programs can change without notice. Always confirm current amounts and eligibility with the program and your contractor before making decisions.
        </p>
      </StateSheets>
    </>
  );
}

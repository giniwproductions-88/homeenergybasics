import Link from "next/link";
import type { Metadata } from "next";
import { incentives } from "@/data/incentives";
import { pennsylvania } from "@/data/states/pa";
import JsonLd from "@/components/JsonLd";
import SourceList from "@/components/SourceList";
import StateSheets, { LinkList, MoreItem, SourcesBox } from "@/components/state/StateSheets";

export const metadata: Metadata = {
  title:
    "Pennsylvania Heat Pump Rebates 2026: What Each Utility Pays | Home Energy Basics",
  description:
    "What FirstEnergy, PECO, PPL, Duquesne Light, UGI Electric and Pennsylvania co-ops pay for a heat pump, and when the state\u2019s Penn Energy Savers rebate is expected.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/states/pa",
  },
  openGraph: {
    title: "Pennsylvania Heat Pump Rebates 2026: What Each Utility Pays",
    description:
      "What each Pennsylvania electric company pays for a heat pump, the deadlines to apply, and where the state rebate stands.",
    url: "https://homeenergybasics.com/heat-pumps/states/pa",
    type: "article",
    publishedTime: "2026-03-22T16:55:34-05:00",
    modifiedTime: `${incentives.PA.lastUpdated}T00:00:00Z`,
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Pennsylvania Heat Pump Rebates & Incentives (2026)",
  datePublished: "2026-03-22T16:55:34-05:00",
  dateModified: `${incentives.PA.lastUpdated}T00:00:00Z`,
  author: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  publisher: { "@type": "Organization", name: "Home Energy Basics", url: "https://homeenergybasics.com" },
  mainEntityOfPage: "https://homeenergybasics.com/heat-pumps/states/pa",
};

export default function PennsylvaniaPage() {
  const paIncentive = incentives.PA;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "What heat pump rebates are available in Pennsylvania in 2026?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on your electric company. FirstEnergy (Met-Ed, Penelec, Penn Power and West Penn Power) pays $750 or $1,000 for a ducted heat pump, $750 for a mini-split, or $1,500 instead for either one if it replaces working electric resistance heat. UGI Electric pays $500 for a ducted heat pump and $175 to $1,500 for a mini-split. PPL pays $225 or $325 for a ducted heat pump and $225 for each mini-split outdoor unit. At a lower income, that\u2019s $350 or $475 for a ducted one and $350 for a mini-split. PECO pays $200 or $300 for a ducted heat pump and $150 or $300 for a mini-split. Duquesne Light takes $215 off a ducted heat pump or $80 off a ductless one. Some co-ops pay too: United Electric lists $500, Claverack lists $100, and Tri-County pays 15% of the price, up to $175. All three are bill credits. The state\u2019s Penn Energy Savers rebate isn\u2019t open yet, and its site says spring 2027. The EAP rebate in the Philadelphia area closed to new contracts on November 13, 2026. The federal tax credits ended December 31, 2025.",
        },
      },
      {
        "@type": "Question",
        name: "What is Penn Energy Savers, and when does it open?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It\u2019s the state\u2019s name for two federally funded rebates, HEAR and HOMES. The Pennsylvania Department of Environmental Protection runs it. Its site says it\u2019s coming in spring 2027, with no exact date. HEAR can pay up to $8,000 for a heat pump. It covers up to the whole cost if your income is below 80% of the area median, or half from 80% to 150%. It won\u2019t pay for work that\u2019s finished, or equipment you bought, before your application is approved. The program also has to do a home energy assessment before anything is installed. The amounts for HOMES aren\u2019t posted yet.",
        },
      },
      {
        "@type": "Question",
        name: "Can I get a rebate if I heat with gas, propane or oil?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "At PPL, yes. Its forms list gas, propane and oil heat among the systems you can replace. UGI Electric suggests mini-splits for homes with oil or propane heat, but its page doesn\u2019t mention natural gas. FirstEnergy, PECO and Duquesne Light don\u2019t say either way, and PECO\u2019s mini-split form has no box for those fuels. Call before you buy. FirstEnergy\u2019s $1,500 is only for replacing electric resistance heat. When Penn Energy Savers opens, federal rules won\u2019t let HEAR pay to replace gas, propane or oil heat. They do let a home keep that system and add a heat pump. The state\u2019s August 2025 contractor manual allows that only if the heat pump is the main heating and cooling. The manual is older than the June 2026 federal change, so ask the state what it will allow.",
        },
      },
      {
        "@type": "Question",
        name: "Can I combine a utility rebate with Penn Energy Savers?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Maybe. The state\u2019s program allows it, but it also depends on your utility\u2019s rules, and the total can\u2019t be more than the project cost. Penn Energy Savers isn\u2019t open yet, and it won\u2019t pay for a heat pump you already bought. If you need one now, use your utility\u2019s rebate. If you can wait, ask both programs before you sign.",
        },
      },
      {
        "@type": "Question",
        name: "When do Pennsylvania\u2019s utility rebates end?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "The FirstEnergy, PECO, PPL and Duquesne Light programs run through May 31, 2031. They\u2019re part of Act 129, the state law that has large electric companies run energy-saving programs. Amounts can change, and money can run out sooner. UGI Electric has its own program. Its current rebates run through May 31, 2027, and it hasn\u2019t posted amounts for after that. Your own deadline is much shorter. For PECO and FirstEnergy, apply within 90 days of purchase. For PPL, it\u2019s 180 days from installation, and for UGI Electric it\u2019s 180 days from purchase. Duquesne Light\u2019s discount comes off when your contractor buys the equipment.",
        },
      },
      {
        "@type": "Question",
        name: "Do I need a cold-climate heat pump in Pennsylvania?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "It depends on where you live. Installers plan for a winter temperature of about 11\u00b0F in Philadelphia and 7\u00b0F or 8\u00b0F around Harrisburg, Lancaster and York. It\u2019s about 5\u00b0F in Pittsburgh, Allentown and Scranton, 4\u00b0F in Erie and 2\u00b0F in McKean County. Ask how much heat the model you\u2019re quoted makes at your area\u2019s temperature, and what takes over when it\u2019s colder. A cold-climate model keeps more of its heating power on the coldest days.",
        },
      },
    ],
  };

  // Closed until tapped. The amounts for each company are in src/data/states/pa.ts.
  const more = (
    <>
      {faqJsonLd.mainEntity.map((faq) => (
        <MoreItem key={faq.name} title={faq.name}>
          <p>{faq.acceptedAnswer.text}</p>
        </MoreItem>
      ))}

      <MoreItem title="What will I pay after the rebate?">
        <p>
          Prices vary a lot, so get at least two quotes and take the rebate off each one. Our cost guide explains what goes into the price. Here&apos;s what a <b>ducted heat pump</b> gets, at any income:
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
              <td>FirstEnergy, replacing working electric resistance heat</td>
              <td>$1,500</td>
              <td>It has to be your main heat. The form asks for at least 2.75 tons</td>
            </tr>
            <tr>
              <td>FirstEnergy, other homes</td>
              <td>$750 or $1,000</td>
              <td>The more efficient tier gets $1,000. The form asks for at least 2.75 tons. Heating with gas, propane or oil? Call first</td>
            </tr>
            <tr>
              <td>PECO</td>
              <td>$200 or $300</td>
              <td>$300 starts at 17.1 SEER2</td>
            </tr>
            <tr>
              <td>PPL</td>
              <td>$225 or $325</td>
              <td>$350 or $475 within its income limit</td>
            </tr>
            <tr>
              <td>Duquesne Light</td>
              <td>$215</td>
              <td>Your contractor has to buy from a distributor on its list</td>
            </tr>
            <tr>
              <td>UGI Electric</td>
              <td>$500</td>
              <td>Buy, install and apply by May 31, 2027</td>
            </tr>
            <tr>
              <td>United Electric Cooperative</td>
              <td>$500</td>
              <td>A bill credit, for whole-house use. Call for the other rules</td>
            </tr>
            <tr>
              <td>Claverack co-op</td>
              <td>$100</td>
              <td>A bill credit. Apply in the year you buy it</td>
            </tr>
            <tr>
              <td>Tri-County co-op</td>
              <td>Up to $175</td>
              <td>A bill credit for 15% of the price, while the year&apos;s money lasts</td>
            </tr>
          </tbody>
        </table>
        <p>
          Do you heat with gas, propane or oil? Only PPL&apos;s forms clearly accept that for a ducted heat pump, so with any other company, call before you buy.
        </p>
        <p>
          Duquesne Light&apos;s discount comes off when the equipment is bought. For the others, you pay first and get a check, prepaid card or bill credit later. A heat pump water heater is a separate purchase, and its rebate comes off its own price.
        </p>
        <LinkList>
          <li><Link href="/heat-pumps/cost">Heat pump cost guide: what goes into the price</Link></li>
        </LinkList>
      </MoreItem>

      <MoreItem title="My income is low. Is there more help?">
        <p>
          <b>Weatherization, open now:</b> free work that makes a home use less energy, and it can include repairing or replacing the heating system. The income limit is $31,920 for one person or $66,000 for four. You also qualify if anyone in your home gets SSI, TANF or LIHEAP. A local agency takes the application. Ask if a heat pump is an option.
        </p>
        <p>
          <b>PPL customers:</b> WRAP starts with a free home assessment. If you have electric heat, you may be able to get a heat pump, a water heater or insulation, whether you own or rent. The income limits are the same as for weatherization. Call 1-888-232-6302.
        </p>
        <p>
          <b>FirstEnergy customers:</b> it pays more if your income is up to $23,940 for one person or $49,500 for four. Call 1-866-787-5237 for the amounts, and ask for the free home energy assessment. It can include up to $500 of energy-saving products, installed free.
        </p>
        <p>
          <b>Duquesne Light customers:</b> it has a free home energy assessment for lower incomes, and it can put in some energy-saving measures. Its page doesn&apos;t mention heat pumps, so ask. Renters need the owner&apos;s permission. Call 1-888-928-8539.
        </p>
        <p>
          <b>UGI Electric customers:</b> its Low Income Usage Reduction Program is free and can include insulation, air sealing and heating system repairs. It&apos;s for homes that use more than average, with income up to 200% of the federal poverty level. Call 1-800-844-9276.
        </p>
        <p>
          <b>No heat, or about to lose it?</b> LIHEAP crisis grants pay $25 to $1,000 a season for a heating emergency. The income limit is $23,940 for one person or $49,500 for four. This season ends April 23, 2027. Call 1-866-857-7095. If your heating system is broken, ask about repair or replacement too.
        </p>
        <p>
          <b>Expected in spring 2027:</b> Penn Energy Savers, up to $8,000 for a heat pump. Don&apos;t buy before you&apos;re approved.
        </p>
        <LinkList>
          <li>
            <a href="https://dced.pa.gov/housing-and-development/weatherization/agency-list/" target="_blank" rel="noopener noreferrer">
              Weatherization: find your local agency
            </a>
          </li>
          <li>
            <a href="https://www.pa.gov/agencies/dhs/resources/liheap" target="_blank" rel="noopener noreferrer">
              LIHEAP: who qualifies and how to apply
            </a>
          </li>
        </LinkList>
      </MoreItem>

      <MoreItem title="What temperatures do installers plan for in Pennsylvania?">
        <p>
          The north and west are colder than the southeast. These are the temperatures installers plan around:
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
              <td>Philadelphia (Philadelphia)</td>
              <td>11°F</td>
              <td>91°F</td>
            </tr>
            <tr>
              <td>Lancaster (Lancaster)</td>
              <td>8°F</td>
              <td>91°F</td>
            </tr>
            <tr>
              <td>York (York)</td>
              <td>8°F</td>
              <td>91°F</td>
            </tr>
            <tr>
              <td>Berks (Reading)</td>
              <td>8°F</td>
              <td>90°F</td>
            </tr>
            <tr>
              <td>Dauphin (Harrisburg)</td>
              <td>7°F</td>
              <td>91°F</td>
            </tr>
            <tr>
              <td>Centre (State College)</td>
              <td>7°F</td>
              <td>87°F</td>
            </tr>
            <tr>
              <td>Blair (Altoona)</td>
              <td>7°F</td>
              <td>87°F</td>
            </tr>
            <tr>
              <td>Allegheny (Pittsburgh)</td>
              <td>5°F</td>
              <td>87°F</td>
            </tr>
            <tr>
              <td>Lehigh (Allentown)</td>
              <td>5°F</td>
              <td>90°F</td>
            </tr>
            <tr>
              <td>Lackawanna (Scranton)</td>
              <td>5°F</td>
              <td>87°F</td>
            </tr>
            <tr>
              <td>Erie (Erie)</td>
              <td>4°F</td>
              <td>87°F</td>
            </tr>
            <tr>
              <td>McKean (Bradford)</td>
              <td>2°F</td>
              <td>86°F</td>
            </tr>
          </tbody>
        </table>
        <p>
          These are the 99% winter and 1% summer design temperatures used to size a system. The guide lists them by county and can use a weather station some distance away. Ask your installer which number they use for your town.
        </p>
        <LinkList>
          <li>
            <a href="https://www.energystar.gov/sites/default/files/Design%20Temperature%20Limit%20Reference%20Guide%20(2019%20Ed)%20-%20ENERGY%20STAR%20Single-Family%20New%20Homes_Rev11.pdf#page=102" target="_blank" rel="noopener noreferrer">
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
          <SourceList sources={paIncentive.sources} />
        </SourcesBox>
      </MoreItem>

      <MoreItem title="See also">
        <LinkList>
          <li><Link href="/heat-pumps/states/nj">New Jersey Heat Pump Rebates &amp; Incentives</Link></li>
          <li><Link href="/heat-pumps/states/ny">New York Heat Pump Rebates &amp; Incentives</Link></li>
          <li><Link href="/heat-pumps/states/md">Maryland Heat Pump Rebates &amp; Incentives</Link></li>
          <li><Link href="/heat-pumps/states/de">Delaware Heat Pump Rebates &amp; Incentives</Link></li>
          <li><Link href="/heat-pumps/states/oh">Ohio Heat Pump Rebates &amp; Incentives</Link></li>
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
        sheet={pennsylvania}
        incentive={paIncentive}
        title="Pennsylvania Heat Pump Rebates & Incentives (2026)"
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
          <b>Disclaimer:</b> This page covers the main statewide, utility, and IRA heat pump incentives available to Pennsylvania homeowners in 2026. It does not estimate your energy bill savings, guarantee eligibility, or represent any incentive program. Not every Pennsylvania co-op or municipal utility has its own sheet here. Utility rebate amounts and program rules vary by provider and are subject to change. We verify status regularly but programs can change without notice. Always confirm current amounts and eligibility with your utility, the Pennsylvania Department of Environmental Protection, and your contractor before making decisions.
        </p>
      </StateSheets>
    </>
  );
}

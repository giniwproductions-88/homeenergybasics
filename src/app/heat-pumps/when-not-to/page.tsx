import Link from "next/link";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title:
    "When NOT to Get a Heat Pump: 7 Situations Where It Doesn't Make Sense (2027) | Home Energy Basics",
  description:
    "Heat pumps aren't for everyone. Cheap natural gas, mild climates, bad ductwork, and disappearing rebates can make the math worse. Here are 7 situations where a heat pump may not be worth it.",
  alternates: {
    canonical: "https://homeenergybasics.com/heat-pumps/when-not-to",
  },
  openGraph: {
    title: "When NOT to Get a Heat Pump (2027)",
    description:
      "Heat pumps are great — except when they're not. Here are 7 real situations where the math doesn't work.",
    url: "https://homeenergybasics.com/heat-pumps/when-not-to",
    type: "article",
  },
};

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Is a heat pump worth it if I have cheap natural gas?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Often not, purely on operating cost. At the national average prices forecast for 2027 (about $1.40/therm for gas and $0.187/kWh for electricity), a new gas furnace already costs a little less to heat with than a heat pump. Below $1.00/therm, the gap is usually wider. The math changes if your state offers large rebates ($5,000+) that offset the higher installation cost, or if you also need air conditioning (a heat pump replaces both systems).",
      },
    },
    {
      "@type": "Question",
      name: "Do heat pumps work in very cold climates?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Modern cold-climate heat pumps work effectively down to -15°F to -20°F. However, efficiency drops as temperatures fall, and in the coldest climates (northern Minnesota, Montana, North Dakota) a heat pump may need backup electric resistance heat for the coldest days, which is expensive. Dual-fuel systems that pair a heat pump with a gas furnace backup are a practical solution in these areas.",
      },
    },
    {
      "@type": "Question",
      name: "Should I get a heat pump if my house is poorly insulated?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Not as a first step. A heat pump in a poorly insulated home will run constantly, drive up electricity bills, and may not keep the house comfortable. Insulation, air sealing, and duct sealing should come first. Many state programs (including HOMES) offer rebates for insulation work, and doing insulation first can also qualify you for larger heat pump rebates through whole-home programs.",
      },
    },
    {
      "@type": "Question",
      name: "Is a heat pump worth it without rebates?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "It depends on what you're replacing and your energy prices. If you're replacing an oil or propane furnace, the fuel savings alone usually justify the cost within 5-8 years even without rebates. If you're replacing a working gas furnace, the heat pump can cost more to run at average energy prices, so without rebates it may never pay for itself.",
      },
    },
    {
      "@type": "Question",
      name: "Should I wait for HEAR rebates before installing a heat pump?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "If your state has approved HEAR funding but hasn't launched the program yet, and your current heating system is still working, it may be worth waiting. HEAR can provide up to $8,000 for income-qualifying households. However, HEAR rebates are not retroactive — installing before the program launches means you cannot claim the rebate later. If your system has failed and you need immediate replacement, waiting isn't practical.",
      },
    },
    {
      "@type": "Question",
      name: "Is a heat pump worth it in the Midwest?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In most Midwestern states, heat pumps work well — especially modern cold-climate models rated to -15°F or below. However, natural gas is cheap in much of the region, and a gas furnace often costs less to run. Poor insulation makes a heat pump's bills higher still. Dual-fuel systems that combine a heat pump with a gas furnace backup are common in the Midwest because they provide efficient heating most of the season while using gas during extreme cold. States like Minnesota, Wisconsin, Michigan, and Illinois all have active utility rebate programs for heat pumps.",
      },
    },
  ],
};

export default function WhenNotToPage() {
  return (
    <>
      <JsonLd data={faqJsonLd} />

      {/* ---- 1. HERO ---- */}
      <section className="bg-gradient-to-b from-blue-50 to-white py-12">
        <div className="container-narrow">
          <nav className="text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-brand-600">Home</Link>
            {" "}/{" "}
            <Link href="/heat-pumps" className="hover:text-brand-600">Heat Pumps</Link>
            {" "}/ When Not To
          </nav>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            When NOT to Get a Heat Pump: 7 Situations Where It Doesn&apos;t Make Sense (2027)
          </h1>

          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            Heat pumps are the right call for most homeowners in most situations. But
            not all of them. Cheap natural gas, disappearing rebates, bad ductwork, mild
            climates, and poor insulation can all make the math worse — sometimes much
            worse. Many installers present heat pumps as the default upgrade, but in
            several real situations a heat pump may not be the most economical option.
            Before you commit to a <strong>$12,000–$18,000</strong> installation,
            here are seven situations where a heat pump may not be worth it. This guide
            covers the real reasons to hold off, based on the{" "}
            <Link href="/heat-pumps/rebates-by-state" className="text-brand-600 hover:underline">
              current incentive landscape
            </Link>,{" "}
            <Link href="/heat-pumps/stacking-rebates" className="text-brand-600 hover:underline">
              stacking rules
            </Link>,{" "}
            and energy pricing in 2027.
          </p>

          <p className="text-sm text-gray-500">
            This guide summarizes our{" "}
            <Link href="/heat-pumps" className="text-brand-600 hover:underline">
              state guides
            </Link>
            . Every figure is maintained on the state page it comes from, which
            carries its own verification date and sources. Amounts and program
            availability change without notice.
          </p>

          <nav className="mt-6 flex flex-wrap gap-x-4 gap-y-2 text-sm">
            <a href="#situations" className="text-brand-600 hover:underline">The 7 situations</a>
            <a href="#when-it-does" className="text-brand-600 hover:underline">When it does make sense</a>
            <a href="#decision" className="text-brand-600 hover:underline">Decision framework</a>
          </nav>
        </div>
      </section>

      {/* ---- 2. THE SHORT VERSION ---- */}
      <section className="py-8">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">The Short Version</h2>

          <div className="grid md:grid-cols-2 gap-4 mb-6">
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">⚠ Probably skip the heat pump if:</p>
              <p className="text-sm text-amber-900">
                Your gas is cheap and your furnace works, your house is poorly insulated,
                your state has no meaningful rebates, or you live in a mild climate where
                you barely use heat or AC.
              </p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Probably get the heat pump if:</p>
              <p className="text-sm text-green-900">
                You heat with oil or propane, your state has strong rebates ($5,000+),
                you need to replace both a furnace and AC, or you live in a climate zone
                where heating and cooling costs are both significant.{" "}
                <Link href="/heat-pumps/rebates-by-state" className="text-brand-600 hover:underline">
                  See rebates in your state →
                </Link>
              </p>
            </div>

            <div className="bg-red-50 border border-red-200 rounded-lg p-5">
              <p className="font-semibold text-red-800 mb-1">✗ The federal credit is gone</p>
              <p className="text-sm text-red-900">
                The Section 25C credit is no longer available for equipment placed in
                service after December 31, 2025. That changes the payback math for
                everyone.{" "}
                <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
                  Details →
                </Link>
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
              <p className="font-semibold text-blue-800 mb-1">Rebates matter more than ever</p>
              <p className="text-sm text-blue-900">
                Without the federal credit, the financial case for a heat pump depends
                heavily on{" "}
                <Link href="/heat-pumps/stacking-rebates" className="text-brand-600 hover:underline">
                  stacking state and utility rebates
                </Link>. In states with $0–$1,500 in total rebates, payback can
                stretch past 15 years.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---- 3. THE 7 SITUATIONS ---- */}
      <section className="py-12 bg-gray-50" id="situations">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            7 Situations Where a Heat Pump Doesn&apos;t Make Sense
          </h2>

          {/* Situation 1 */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              1. Your natural gas is cheap and your furnace still works
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Running a gas furnace is often cheaper than running a heat pump, especially
              in cold climates where the heat pump&apos;s efficiency drops. The{" "}
              <a href="https://www.eia.gov/outlooks/steo/" target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">
                U.S. Energy Information Administration
              </a>{" "}
              expects home prices to average about <strong>$1.40/therm</strong> for gas
              and <strong>$0.187/kWh</strong> for electricity in 2027. At those prices, a
              new gas furnace already costs a little less to heat with. The gap grows if
              your gas costs less than $1.00/therm. Idaho, Iowa, Minnesota, and South Dakota
              have some of the lowest gas prices in our{" "}
              <Link href="/heat-pumps/savings-by-state" className="text-brand-600 hover:underline">
                state-by-state comparison
              </Link>.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              The exception: if your furnace is 15+ years old and you also need a new AC
              unit, a heat pump replaces both systems for roughly the cost of replacing
              both separately. That changes the comparison.
            </p>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">The math</p>
              <p className="text-sm text-gray-600 mt-1">
                A 96% efficient gas furnace costs roughly $1.46 per therm of delivered
                heat with gas at $1.40/therm, or $0.83 with gas at $0.80/therm. A heat
                pump with a COP of 3.0 costs roughly $1.83 with electricity at
                $0.187/kWh. At a lower rate of $0.12/kWh, it costs about $1.17, which
                beats average-priced gas but not cheap gas. In cold weather at COP 2.0,
                the heat pump climbs to $2.74 at $0.187/kWh — far above gas.
              </p>
            </div>
          </div>

          {/* Situation 2 */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              2. Your house is poorly insulated
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              A heat pump in a leaky, poorly insulated house is like pouring water into
              a bucket with holes. The system runs constantly, drives up electricity
              bills, and may not keep rooms comfortable in extreme temperatures. This is
              the single most common reason heat pump installations disappoint homeowners.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              The fix: insulate and air-seal first, then install the heat pump. This order
              also lets you buy a smaller (and cheaper) heat pump because the house needs
              less heating capacity. Many states offer{" "}
              <Link href="/heat-pumps/stacking-rebates" className="text-brand-600 hover:underline">
                HOMES rebates for insulation work
              </Link>{" "}
              that stack with heat pump rebates.
            </p>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-5">
              <p className="font-semibold text-amber-800 mb-1">⚠ Contractor red flag</p>
              <p className="text-sm text-amber-900">
                If a contractor quotes a heat pump without asking about your home&apos;s
                insulation, duct condition, or performing a Manual J load calculation, get
                a second opinion. Oversized heat pumps in under-insulated homes are the
                #1 source of heat pump complaints.
              </p>
            </div>
          </div>

          {/* Situation 3 */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              3. Your state has minimal rebates and you&apos;re above 150% AMI
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              With federal tax credits gone, the financial case for a heat pump depends
              on state and utility rebates.{" "}
              <Link href="/heat-pumps/states/oh" className="text-brand-600 hover:underline">Ohio</Link> pays
              <strong> $100–$750</strong> in some areas and nothing in others. In{" "}
              <Link href="/heat-pumps/states/fl" className="text-brand-600 hover:underline">Florida</Link>,{" "}
              utility rebates run from <strong>$40 to $1,750</strong>, and some companies list none. If you also
              earn above 150% AMI (making you ineligible for HEAR), you are paying
              essentially full price for the equipment.
            </p>

            <p className="text-gray-700 leading-relaxed mb-4">
              <Link href="/heat-pumps/states/id" className="text-brand-600 hover:underline">Idaho</Link> and{" "}
              <Link href="/heat-pumps/states/sd" className="text-brand-600 hover:underline">South Dakota</Link>{" "}
              both declined IRA rebate funding, so what you can get there depends
              entirely on your utility rather than your state. South Dakota runs from{" "}
              <strong>$0</strong> at NorthWestern Energy to <strong>$4,000</strong> at
              Otter Tail Power; Idaho pays <strong>$300–$800</strong> at Idaho Power and
              Avista but up to <strong>$2,400</strong> at Idaho Falls Power. Check your
              utility before assuming there is nothing available.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              On a $15,000 installation with $500 in utility rebates and no tax credit, a
              heat pump that replaces gas heat <strong>may never pay for itself</strong>{" "}
              through lower bills, because gas often costs less to heat with. That&apos;s a
              hard financial case to make unless you are also replacing a failed AC system.
            </p>
            <p className="text-gray-700 leading-relaxed">
              <Link href="/heat-pumps/rebates-by-state" className="text-brand-600 hover:underline">
                Check your state&apos;s current rebate status →
              </Link>
            </p>
          </div>

          {/* Situation 4 */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              4. You live in a mild climate where you barely heat or cool
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Heat pumps save the most money in climates with significant heating and
              cooling loads — the mid-Atlantic, upper South, Midwest, and Pacific
              Northwest. If you live somewhere with low annual heating and cooling
              demand — parts of coastal California or the Pacific Northwest
              lowlands — the annual savings from a heat pump may be too small
              to justify the upfront cost.
            </p>
            <p className="text-gray-700 leading-relaxed">
              If your total annual heating and cooling bill is under{" "}
              <strong>$800–$1,000</strong>, even a 50% reduction from a heat pump only
              saves $400–$500/year. On a $15,000 system with modest rebates, that is a
              25+ year payback.
            </p>
          </div>

          {/* Situation 5 */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              5. Your ductwork is in terrible condition
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              Ducted heat pumps push air through your existing duct system. If your ducts
              are leaky, undersized, poorly routed through unconditioned spaces (like an
              attic or crawl space), or disconnected, you will lose 20–40% of the
              conditioned air before it reaches your rooms. The heat pump will work harder,
              cost more to run, and the house will have hot and cold spots.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Fixing ductwork can cost <strong>$2,000–$5,000+</strong> depending on the
              house. You need to factor that into the total project cost. In some cases,
              ductless mini-splits are a better fit than ducted systems — they avoid the
              duct issue entirely but have their own tradeoffs (aesthetics, per-room
              units, higher per-ton cost).
            </p>
          </div>

          {/* Situation 6 */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              6. You&apos;re planning to sell the house soon
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              A heat pump increases home value, but studies suggest the premium is
              typically <strong>$3,000–$7,000</strong> — not the $12,000–$18,000 you
              spent installing it. If you are planning to sell within 2–3 years, you are
              unlikely to recoup the cost through either energy savings or resale value.
            </p>
            <p className="text-gray-700 leading-relaxed">
              The exception: if your existing HVAC has failed and you need a new system
              regardless, a heat pump is likely a better investment than a new furnace +
              AC because buyers increasingly prefer heat pumps (especially in states with
              strong incentive programs).
            </p>
          </div>

          {/* Situation 7 */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              7. HEAR rebates are about to launch in your state
            </h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              If your state has approved HEAR funding but has not launched the program
              yet, and your current heating system still works, it may be worth waiting.
              HEAR can provide <strong>up to $8,000</strong> for income-qualifying
              households (below 150% AMI). That single rebate can cut your out-of-pocket
              cost in half.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Critically: <strong>HEAR rebates are not retroactive.</strong> If you
              install before the program launches, you cannot claim the rebate later.
              States where HEAR has not launched yet include{" "}
              <Link href="/heat-pumps/states/ct" className="text-brand-600 hover:underline">Connecticut</Link>,{" "}
              <Link href="/heat-pumps/states/pa" className="text-brand-600 hover:underline">Pennsylvania</Link>,{" "}
              <Link href="/heat-pumps/states/nv" className="text-brand-600 hover:underline">Nevada</Link>, and{" "}
              <Link href="/heat-pumps/states/fl" className="text-brand-600 hover:underline">Florida</Link>.
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
              <p className="font-semibold text-blue-800 mb-1">
                But don&apos;t wait forever
              </p>
              <p className="text-sm text-blue-900">
                IRA funding is finite and the political environment around it continues
                to shift. Some states may never launch their programs. If your heating
                system has failed, waiting is not practical — install now and take
                whatever rebates are currently available.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---- 4. WHEN IT DOES MAKE SENSE ---- */}
      <section className="py-12" id="when-it-does">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            When a Heat Pump IS Worth It
          </h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            To be clear: for most homeowners in most of the country, a heat pump is a
            good investment — especially with today&apos;s state rebates. The situations
            above are exceptions, not the rule. Here are the strongest cases for
            installing one.
          </p>

          <div className="space-y-4 mb-6">
            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ You heat with oil or propane</p>
              <p className="text-sm text-green-900">
                The federal forecast for 2027 puts heating oil at about $4.50/gallon and
                winter propane at about $2.70/gallon.
                A heat pump cuts heating costs by 30–60% compared to these fuels even
                without rebates. With rebates, the payback is often 3–5 years. This is the
                strongest financial case for a heat pump in 2027.
              </p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ You need to replace both furnace and AC</p>
              <p className="text-sm text-green-900">
                A heat pump replaces both systems. If your furnace is 15+ years old and
                your AC is failing, installing a heat pump costs roughly the same as
                replacing both a furnace and central AC separately — and you get one
                efficient system instead of two.
              </p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ Your state has strong rebates ($5,000+)</p>
              <p className="text-sm text-green-900">
                In states like{" "}
                <Link href="/heat-pumps/states/ny" className="text-brand-600 hover:underline">New York</Link>,{" "}
                <Link href="/heat-pumps/states/nc" className="text-brand-600 hover:underline">North Carolina</Link>,{" "}
                <Link href="/heat-pumps/states/nh" className="text-brand-600 hover:underline">New Hampshire</Link>, and{" "}
                <Link href="/heat-pumps/states/ri" className="text-brand-600 hover:underline">Rhode Island</Link>,{" "}
                rebates can cover $5,000 or more of the installation cost for qualifying
                households. At that level, a heat pump can cost less to buy than a new
                furnace and AC together.
              </p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ You have electric resistance heat</p>
              <p className="text-sm text-green-900">
                If your house heats with baseboard electric, wall heaters, or an electric
                furnace, a heat pump will cut your heating bill by 50–70%. Electric
                resistance heat is the most expensive heating fuel — a heat pump is almost
                always an upgrade.
              </p>
            </div>

            <div className="bg-green-50 border border-green-200 rounded-lg p-5">
              <p className="font-semibold text-green-800 mb-1">✓ You qualify for HEAR (below 150% AMI)</p>
              <p className="text-sm text-green-900">
                If your income is below 150% AMI and your state has launched HEAR, the
                rebate alone can cover up to $8,000 of the cost if your state includes
                heat pumps and you&apos;re replacing electric equipment. Below 80% AMI, some
                states cover 100%. At those rebate levels, a heat pump is almost always
                worth it financially.{" "}
                <Link href="/heat-pumps/stacking-rebates" className="text-brand-600 hover:underline">
                  See stacking rules →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---- 5. DECISION FRAMEWORK ---- */}
      <section className="py-12 bg-gray-50" id="decision">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Decision Framework: Should You Get a Heat Pump?
          </h2>

          <p className="text-gray-700 leading-relaxed mb-6">
            Walk through these questions in order. If you hit a &ldquo;probably not,&rdquo;
            the heat pump may not make financial sense right now — but check the
            exceptions noted.
          </p>

          <div className="space-y-4 mb-8">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                1
              </div>
              <div>
                <p className="font-semibold text-gray-900">What fuel do you heat with now?</p>
                <p className="text-sm text-gray-700">
                  Oil or propane → <strong className="text-green-700">strong yes.</strong>{" "}
                  Electric resistance → <strong className="text-green-700">strong yes.</strong>{" "}
                  Natural gas → proceed to question 2.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                2
              </div>
              <div>
                <p className="font-semibold text-gray-900">How much are your total rebates?</p>
                <p className="text-sm text-gray-700">
                  $5,000+ → <strong className="text-green-700">good case for a heat pump.</strong>{" "}
                  $1,000–$5,000 → depends on your gas price and system age.{" "}
                  Under $1,000 → probably not, unless replacing failed equipment.{" "}
                  <Link href="/heat-pumps/rebates-by-state" className="text-brand-600 hover:underline">
                    Check your state →
                  </Link>
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                3
              </div>
              <div>
                <p className="font-semibold text-gray-900">Is your house well insulated?</p>
                <p className="text-sm text-gray-700">
                  Yes → proceed.{" "}
                  No → <strong className="text-amber-700">insulate first,</strong> then
                  reconsider the heat pump. You may qualify for HOMES insulation rebates
                  that stack with heat pump rebates.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                4
              </div>
              <div>
                <p className="font-semibold text-gray-900">Do you also need AC replacement?</p>
                <p className="text-sm text-gray-700">
                  Yes → <strong className="text-green-700">strong case.</strong> A heat pump
                  replaces both systems. Compare the cost of heat pump vs furnace + AC
                  separately.{" "}
                  No → the heat pump is only competing against your furnace cost.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-8 h-8 bg-brand-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                5
              </div>
              <div>
                <p className="font-semibold text-gray-900">Are you planning to stay 5+ years?</p>
                <p className="text-sm text-gray-700">
                  Yes → proceed. Payback typically happens in years 3–8 with good rebates.{" "}
                  No → <strong className="text-amber-700">probably not</strong> unless your
                  current system has failed and you need a replacement anyway.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gray-100 rounded-lg p-5">
            <p className="font-semibold text-gray-900 mb-1">
              Bottom line
            </p>
            <p className="text-sm text-gray-700">
              If you answered &ldquo;strong yes&rdquo; or &ldquo;good case&rdquo; on questions
              1–2 and &ldquo;yes&rdquo; on questions 3–5, a heat pump is almost certainly
              worth it. If you hit multiple &ldquo;probably nots,&rdquo; the math may not
              work in your favor right now — but that can change as HEAR programs launch
              in more states and utility rebates evolve.
            </p>
          </div>
        </div>
      </section>

      {/* ---- 6. THE DUAL-FUEL MIDDLE GROUND ---- */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            The Dual-Fuel Middle Ground
          </h2>

          <p className="text-gray-700 leading-relaxed mb-4">
            If you are on the fence — especially if you have cheap gas but want the
            efficiency of a heat pump — a dual-fuel system may be the answer. A dual-fuel
            setup pairs a heat pump with your existing gas furnace. The heat pump runs when
            it is efficient (roughly above 25–35°F depending on the system), and the gas
            furnace kicks in during the coldest weather when the heat pump&apos;s efficiency
            drops.
          </p>

          <p className="text-gray-700 leading-relaxed mb-4">
            This gives you the best of both worlds: heat pump efficiency for 70–80% of
            the heating season, and cheap gas backup for the coldest days. Some utility
            programs specifically offer rebates for dual-fuel systems —{" "}
            <Link href="/heat-pumps/states/mn" className="text-brand-600 hover:underline">
              CenterPoint Energy in Minnesota
            </Link>{" "}
            and Washington Gas in{" "}
            <Link href="/heat-pumps/states/va" className="text-brand-600 hover:underline">
              Virginia
            </Link>{" "}
            are two examples.
          </p>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-5">
            <p className="font-semibold text-blue-800 mb-1">
              When dual-fuel makes the most sense
            </p>
            <p className="text-sm text-blue-900">
              Cold climates (ASHRAE design temp below 0°F) with cheap natural gas
              (under $1.00/therm) and a working gas furnace. You add a heat pump without
              removing the furnace, get most of the efficiency benefits, and keep your
              gas backup for extreme cold. Installation cost is lower because you are not
              replacing the furnace.
            </p>
          </div>
        </div>
      </section>

      {/* ---- 7. WHAT CHANGED FOR 2027 ---- */}
      <section className="py-12 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            What Changed for 2027 That Affects This Decision
          </h2>

          <div className="space-y-4">
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Federal tax credits are still gone</p>
              <p className="text-sm text-gray-600 mt-1">
                The $2,000 Section 25C credit and the 30% Section 25D credit both expired
                December 31, 2025, and nothing replaced them for 2027. This removes $2,000–$6,000+ from the math depending on
                your system. Everyone&apos;s payback period got longer.{" "}
                <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
                  Full details →
                </Link>
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Energy prices moved in gas&apos;s favor</p>
              <p className="text-sm text-gray-600 mt-1">
                The federal forecast for 2027 has the average home electric rate rising
                about 3% while the average home gas price falls about 12%. That makes it
                harder for a heat pump to beat a gas furnace on running cost.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Some rebates got smaller</p>
              <p className="text-sm text-gray-600 mt-1">
                Massachusetts cut its whole-home Mass Save rebate from $2,650 to $2,350 per
                ton for systems installed from January 1, 2027. Maryland lowered its utility
                savings targets through 2029. Many utilities reset amounts each January, so
                confirm yours before you sign a contract.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">HEAR is in more states, with tighter rules</p>
              <p className="text-sm text-gray-600 mt-1">
                About 15 states have launched HEAR, offering up to $8,000 per heat pump for
                households below 150% AMI. Some have since closed, paused or narrowed it. Since May
                2026, federal rules no longer let HEAR pay to replace a gas, oil, or propane
                system.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">IRA funding is uncertain</p>
              <p className="text-sm text-gray-600 mt-1">
                The political environment around IRA-funded programs continues to shift.
                Some states have launched programs; others are holding back. If you are
                counting on HEAR to make the math work, check your{" "}
                <Link href="/heat-pumps/rebates-by-state" className="text-brand-600 hover:underline">
                  state&apos;s current status
                </Link>{" "}
                before committing.
              </p>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <p className="font-semibold text-gray-900">Cold-climate heat pumps have improved</p>
              <p className="text-sm text-gray-600 mt-1">
                Modern cold-climate heat pumps operate effectively down to -15°F to -20°F
                with significantly better efficiency than models from even 3–4 years ago.
                The old advice that &ldquo;heat pumps don&apos;t work in cold
                weather&rdquo; is outdated for current equipment — but efficiency still
                drops, which affects the operating cost comparison vs gas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ---- 8. FAQ ---- */}
      <section className="py-12">
        <div className="container-narrow">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>

          <div className="space-y-6">
            {faqJsonLd.mainEntity.map((faq, index) => (
              <div key={index} className="border-b border-gray-200 pb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {faq.name}
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  {faq.acceptedAnswer.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---- 9. SEE ALSO ---- */}
      <section className="py-8 bg-gray-50">
        <div className="container-narrow">
          <h2 className="text-xl font-bold text-gray-900 mb-3">See also</h2>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/heat-pumps/rebates-by-state" className="text-brand-600 hover:underline">
                Heat Pump Rebates by State — Where Incentives Are Still Available (2027)
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/stacking-rebates" className="text-brand-600 hover:underline">
                Can You Stack Heat Pump Rebates? State-by-State Stacking Rules
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/vs-furnace" className="text-brand-600 hover:underline">
                Heat Pump vs Furnace: The Real Math in 2027
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps/cost" className="text-brand-600 hover:underline">
                The Real Cost of Installing a Heat Pump in 2026
              </Link>
            </li>
            <li>
              <Link href="/heat-pumps" className="text-brand-600 hover:underline">
                All State Heat Pump Incentives — Hub Page
              </Link>
            </li>
            <li>
              <Link href="/federal-heat-pump-tax-credit-expired" className="text-brand-600 hover:underline">
                Federal Heat Pump Tax Credits Ended — Full Explainer
              </Link>
            </li>
            <li>
              <Link href="/battery" className="text-brand-600 hover:underline">
                Are Home Batteries Worth It in 2026?
              </Link>
            </li>
          </ul>
        </div>
      </section>

      {/* ---- AUTHOR BLOCK ---- */}
      <section className="py-8">
        <div className="container-narrow">
          <div className="bg-white border border-gray-200 rounded-lg p-5">
            <p className="text-sm text-gray-500 mb-1">About this guide</p>
            <p className="text-gray-700 leading-relaxed">
              Researched and maintained by Giniw at{" "}
              <Link href="/" className="text-brand-600 hover:underline">
                Home Energy Basics
              </Link>
              , an independent guide tracking U.S. heat pump rebates and home
              electrification incentives. Every rebate amount, program status,
              and source link is verified against official state, utility, and
              federal program pages before publishing.{" "}
              <Link href="/about" className="text-brand-600 hover:underline">
                See our verification methodology
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      {/* ---- 10. DISCLAIMER ---- */}
      <section className="py-8">
        <div className="container-narrow">
          <div className="bg-gray-100 rounded-lg p-6">
            <p className="text-gray-500 text-xs leading-relaxed">
              <strong>Disclaimer:</strong> This page discusses general situations
              where a heat pump may or may not be a good financial decision. It does
              not calculate savings, guarantee outcomes, or represent any incentive
              program. Energy costs, rebate availability, equipment performance, and
              home characteristics vary widely. Always get multiple contractor quotes,
              confirm current rebate amounts with your state energy office and utility,
              and consider a home energy audit before making HVAC decisions.
            </p>
          </div>
          <p className="text-sm text-gray-600 mt-4 text-center">
            See how your state compares →{" "}
            <Link
              href="/heat-pumps/rebates-by-state"
              className="text-brand-600 hover:underline"
            >
              Heat Pump Rebates by State (2027)
            </Link>
          </p>
          <div className="mt-4 text-center">
            <Link
              href="/heat-pumps"
              className="text-brand-600 hover:underline text-sm"
            >
              ← Back to Heat Pumps overview
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

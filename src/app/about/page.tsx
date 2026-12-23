import Link from 'next/link'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About | Home Energy Basics',
  description: 'How we verify incentive status, our methodology, and what our timestamps mean.',
  alternates: {
    canonical: 'https://homeenergybasics.com/about',
  },
}

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-gradient-to-br from-gray-50 via-white to-brand-50 py-12 md:py-16">
        <div className="container-wide">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold text-gray-900 mb-6">
              About Home Energy Basics
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Clear, honest guides to home energy decisions. No calculators that lie. 
              No rebate promises that don't exist.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container-narrow">
          <div className="max-w-none">
            
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Why This Site Exists</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Home energy decisions—batteries, heat pumps, solar—are complicated by bad information. 
              Calculator tools that assume best-case scenarios. Rebate articles that are months out of date. 
              Sales pitches disguised as advice.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              This site exists to provide something simpler: current, verified facts about what's actually available, 
              with honest context about what makes sense (and what doesn't).
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Our Methodology</h2>
            
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Incentive Status Tracking</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              For our heat pump incentive tracker, we:
            </p>
            <ul className="text-sm text-gray-700 space-y-1 list-disc pl-5 mb-4">
              <li>Check official state and utility program pages directly</li>
              <li>Show the date we last checked each state&apos;s sources</li>
              <li>Mark programs as "limited" when funding caps, waitlists, or regional restrictions apply</li>
              <li>Automatically flag data as potentially stale after 90 days without verification</li>
            </ul>

            <h3 className="text-lg font-semibold text-gray-900 mb-3">What Our Timestamps Mean</h3>
            <ul className="text-sm text-gray-700 space-y-1 list-disc pl-5 mb-4">
              <li><strong>"Updated":</strong> The date we last changed what the page says</li>
              <li><strong>"Sources last checked":</strong> The date we last checked the page against official sources</li>
            </ul>
            <p className="text-gray-700 leading-relaxed mb-4">
              If we haven&apos;t checked a page in more than 90 days, we show a warning on it.
              The status shown is the one from our last check.
            </p>

            <h3 className="text-lg font-semibold text-gray-900 mb-3">Our Sources</h3>
            <p className="text-gray-700 leading-relaxed mb-4">
              We check rebate amounts and program status against official sources: state energy agencies,
              utility program pages, and federal government resources. Some pages also cite news reports
              for background, such as a legislature&apos;s vote.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">What We Don't Do</h2>
            <ul className="text-sm text-gray-700 space-y-1 list-disc pl-5 mb-4">
              <li><strong>Calculate savings:</strong> Too many variables we can't know about your situation</li>
              <li><strong>Guarantee eligibility:</strong> Program rules change and have exceptions we can't anticipate</li>
              <li><strong>Sell placement:</strong> No company pays to be mentioned, ranked, or recommended on this site</li>
              <li><strong>Provide tax advice:</strong> Consult a tax professional for credit eligibility</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">How This Site Is Funded</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Some pages may contain affiliate links, limited to commercial-intent content 
              such as buying guides and cost comparisons. When affiliate links are present 
              and you make a purchase through one, we may earn a commission from the retailer 
              at no additional cost to you. State rebate and incentive pages remain 
              informational and free of product promotion. Details are in our{' '}
              <Link href="/affiliate-disclosure" className="text-brand-600 hover:underline">Affiliate Disclosure</Link> and{' '}
              <Link href="/privacy" className="text-brand-600 hover:underline">Privacy Policy</Link>.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Contact</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              Found an error? Have a suggestion? We want to hear from you.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Email: <a href="mailto:contact@homeenergybasics.com" className="text-brand-600 hover:underline">contact@homeenergybasics.com</a>
            </p>

          </div>
        </div>
      </section>

      {/* Back to home */}
      <section className="py-8 bg-gray-50">
        <div className="container-narrow text-center">
          <Link href="/" className="btn-primary">
            ← Back to Home
          </Link>
        </div>
      </section>
    </>
  )
}

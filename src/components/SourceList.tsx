// The "Sources" list at the bottom of every state and utility page.
//
// Short lists show in full. Longer ones show the main sources first and keep
// the rest behind a button. It's a plain HTML details element, so every link
// is still in the page for search engines and for our own checks.
//
// The main sources are the first link for each program, in the order they
// appear in the data. To change what readers see first, reorder the data.

interface Source {
  label: string
  url: string
}

const FOLD_OVER = 12
const MAIN_COUNT = 8

// Background reading (federal rules, news). Goes behind the button.
const BACKGROUND_HOSTS = [
  'congress.gov',
  'cornell.edu',
  'ecfr.gov',
  'eia.gov',
  'energy.gov',
  'energycodes.gov',
  'energystar.gov',
  'epa.gov',
  'federalregister.gov',
  'govinfo.gov',
  'hhs.gov',
  'idahocapitalsun.com',
  'irs.gov',
  'naseo.org',
  'post-gazette.com',
  'rosevilletoday.com',
]

function hostOf(source: Source): string {
  return new URL(source.url).hostname.replace(/^www\./, '')
}

function isBackground(source: Source): boolean {
  const host = hostOf(source)
  return BACKGROUND_HOSTS.some((site) => host === site || host.endsWith('.' + site))
}

// "PGE — High-Efficiency Heat Pumps" and "PGE — Instant rebate" are both "pge".
function programOf(source: Source): string {
  return source.label.split(/ [—–] |: /)[0].trim().toLowerCase()
}

function pickMain(sources: Source[]): Set<Source> {
  const main = new Set<Source>()
  const hosts = new Set<string>()
  const programs: string[] = []
  const candidates = sources.filter((source) => !isBackground(source))

  for (const source of candidates) {
    if (main.size === MAIN_COUNT) break
    const host = hostOf(source)
    const program = programOf(source)
    if (hosts.has(host)) continue
    if (programs.some((seen) => program.startsWith(seen) || seen.startsWith(program))) continue
    main.add(source)
    hosts.add(host)
    programs.push(program)
  }

  // Few programs on the page: fill up with the next links in order.
  for (const source of [...candidates, ...sources]) {
    if (main.size === MAIN_COUNT) break
    main.add(source)
  }

  return main
}

function Links({ sources }: { sources: Source[] }) {
  return (
    <ul className="space-y-2 text-sm">
      {sources.map((source, index) => (
        <li key={index}>
          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-brand-600 hover:underline"
          >
            {source.label}
          </a>
        </li>
      ))}
    </ul>
  )
}

export default function SourceList({ sources }: { sources: Source[] }) {
  if (sources.length <= FOLD_OVER) return <Links sources={sources} />

  const main = pickMain(sources)
  const rest = sources.filter((source) => !main.has(source))

  return (
    <>
      <Links sources={sources.filter((source) => main.has(source))} />
      <details className="group mt-5">
        <summary className="inline-block cursor-pointer list-none rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 [&::-webkit-details-marker]:hidden">
          <span className="group-open:hidden">Show {rest.length} more sources</span>
          <span className="hidden group-open:inline">Show fewer sources</span>
        </summary>
        <div className="mt-5">
          <Links sources={rest} />
        </div>
      </details>
    </>
  )
}

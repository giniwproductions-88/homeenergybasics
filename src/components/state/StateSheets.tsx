import type { ReactNode } from 'react'
import Link from 'next/link'
import { formatDate, type StateIncentive } from '@/data/incentives'
import {
  isGroup,
  type Applies,
  type Drop,
  type Item,
  type Program,
  type Question,
  type Result,
  type Row,
  type StateSheet,
  type Status,
} from '@/data/states/types'
import { isMoney } from './amounts'
import { checkSheet } from './check'
import SheetScript from './SheetScript'
import css from './state.module.css'

// One state's page: the list of companies, a rebate sheet for each, and the
// "More about" section. Everything here is plain HTML from the server, open and
// readable with scripts off. sheets.ts folds it and adds the buttons.

const STATUS: Record<Status, string> = {
  open: 'Open',
  call: 'Call to confirm',
  full: 'Full',
  closed: 'Closed',
  soon: 'Not open yet',
  none: 'None listed',
  find: '',
}

const APPLIES: Record<Applies, string> = {
  you: 'You do.',
  contractor: 'Your contractor does. Before you hire one, ask if they handle this rebate.',
  either: 'You or your contractor can.',
  ask: 'Ask the company. It could be you or your contractor.',
}

const isOff = (status: Status) => ['full', 'closed', 'soon', 'none'].includes(status)
const tone = (status: Status) =>
  isOff(status) ? css.off : status === 'open' ? css.go : css.confirm

// These two run while the page is still loading, before anything is drawn. The
// first hides what the sheet will fold. The second closes the drop-downs, which
// are sent open so they can be read with scripts off. If the rest of our script
// never arrives, everything is shown again.
const HIDE_AT_ONCE = `(function(r){r.setAttribute('data-js','');addEventListener('load',function(){setTimeout(function(){r.hasAttribute('data-started')||r.removeAttribute('data-js')},5000)})})(document.currentScript.parentElement)`
const CLOSE_DROPS = `(function(r){r.querySelectorAll('details[data-drop]').forEach(function(d){d.removeAttribute('open')});r.setAttribute('data-folded','')})(document.currentScript.parentElement)`
const InlineScript = ({ code }: { code: string }) => (
  <script dangerouslySetInnerHTML={{ __html: code }} />
)

// The site header and footer belong to the layout, so the sheet's own styles
// can't reach them. A printed sheet doesn't need them.
const PRINT_ONLY_THE_SHEET = '@media print{body>header,body>footer{display:none}}'

function Items({ items }: { items: readonly Item[] }) {
  return (
    <>
      {items.map((item, index) => (
        <li key={index}>
          {typeof item === 'string' ? item : <><b>{item[0]}</b> {item[1]}</>}
        </li>
      ))}
    </>
  )
}

function Rows({ rows, choices = false }: { rows: readonly Row[]; choices?: boolean }) {
  return (
    <dl className={css.rows} data-tiers={choices ? '' : undefined}>
      {rows.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

function DropDown({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className={css.drop} data-drop="" open suppressHydrationWarning>
      <summary>
        <h4>{title}</h4>
      </summary>
      <div className={css.inside}>{children}</div>
    </details>
  )
}

function DropFrom({ drop }: { drop: Drop }) {
  return (
    <DropDown title={drop.t}>
      {drop.rows && <Rows rows={drop.rows} />}
      {drop.list && <ul><Items items={drop.list} /></ul>}
      {drop.notes?.map((note) => <p key={note}>{note}</p>)}
    </DropDown>
  )
}

function ResultText({ result, id, ask, label }: {
  result: Result
  id: string
  ask?: Question
  label?: string
}) {
  return (
    <div
      className={css.result}
      data-result={id}
      data-big={result.big}
      data-label={label}
      data-own={result.own ? '' : undefined}
      data-on={label ? undefined : ''}
    >
      {label && <p className={css.answer}>{ask!.q} {label}: {result.big}</p>}
      <p className={css.what} data-picked={result.picked}>{result.what}</p>
      {(result.most || result.note) && (
        <p className={css.what} data-note="">
          {result.most && <span data-most="">{result.most} </span>}
          {result.note && <span>{result.note}</span>}
        </p>
      )}
      {result.tiers && (
        <div className={css.tiers}>
          {result.tt && <p>{result.tt}</p>}
          <Rows rows={result.tiers} choices={!result.info} />
        </div>
      )}
      {result.watch && (
        <p className={css.watch} data-watch=""><b>Watch out:</b> {result.watch}</p>
      )}
      {result.own && (
        <>
          <h4>{result.own.h}</h4>
          <ol><Items items={result.own.next} /></ol>
        </>
      )}
    </div>
  )
}

function WhoApplies({ program, applies }: { program: Program; applies: Applies }) {
  const { form, appliesNote, contractors, url } = program
  const answer = [APPLIES[applies]]
  if (form === 'none' && applies !== 'ask') answer.push('Ask the company for the form.')
  if (appliesNote) answer.push(appliesNote)

  return (
    <div className={css.who}>
      <p data-who=""><b>Who applies?</b> {answer.join(' ')}</p>
      {/* If the form is what the main button opens, one link is enough. */}
      {form && form !== 'none' && form[0] !== url && <Away to={form} name="form" />}
      {contractors && <Away to={contractors} name="contractors" />}
    </div>
  )
}

function Away({ to: [url, text], name }: { to: readonly [url: string, text: string]; name: string }) {
  return (
    <p>
      <a className={css.hop} href={url} target="_blank" rel="noopener noreferrer" data-away={name}>{text}</a>
    </p>
  )
}

function Sheet({ program, prefix, parent }: { program: Program; prefix: string; parent?: string }) {
  const { any, ask, v = {}, phone, url } = program
  const id = `${prefix}-${program.id}`
  const asksForTier = [any, ...Object.values(v)].some((result) => result.tiers && !result.info)
  const asksForSize = [any, ...Object.values(v)].some((result) => / a ton/.test(result.big))
  const group = isGroup(program) ? program : undefined
  const size = [
    css.big,
    any.big.length > 17 || !isMoney(any.big) ? css.wordy : '',
    isMoney(any.big) ? '' : css.plain,
  ].join(' ')

  return (
    <section
      className={`${css.sheet} ${tone(program.status)}`}
      id={id}
      aria-labelledby={`${id}-name`}
      data-sheet=""
      data-name={program.name}
      data-parent={parent && `${prefix}-${parent}`}
      data-amount={parent && program.amount}
      data-ask={ask?.q}
      data-ask-hint={ask?.hint}
      data-questions={(ask || asksForTier || asksForSize) && !group ? 'yes' : undefined}
      data-tier-label={asksForTier ? program.tl ?? 'SEER2 rating' : undefined}
      data-tier-hint={program.tf}
      data-pick={group?.pick}
      data-pick-first={group?.opt}
      data-no-ready={isOff(program.status) || program.ready ? '' : undefined}
    >
      <div className={css.line} data-first="">
        <span className={css.number} aria-hidden="true">1</span>
        <p className={css.label} data-label-text="">Electric company or program</p>
        <h3 className={css.value} id={`${id}-name`}>{program.name}</h3>
      </div>

      <div className={css.total} data-total="" aria-live="polite">
        <div className={css.totalHead}>
          <p className={css.label} data-amount-label="">
            {isMoney(any.big) ? 'You may be able to get' : 'What you can get'}
          </p>
          {STATUS[program.status] && !group && (
            <p className={css.status}>{STATUS[program.status]}</p>
          )}
        </div>
        <p className={size} data-big-text="">{any.big}</p>
        <ResultText result={any} id="any" />
        {ask?.o.map(([key, label]) => (
          <ResultText key={key} result={v[key]} id={key} ask={ask} label={label} />
        ))}
      </div>

      <div className={css.steps}>
        {program.next && (
          <div className={css.usual} data-steps="">
            {program.applies && <WhoApplies program={program} applies={program.applies} />}
            <h4>Do this next</h4>
            <ol><Items items={program.next} /></ol>
          </div>
        )}
        {program.hop && (
          <p><a className={css.hop} href={`#${prefix}-${program.hop[0]}`}>{program.hop[1]}</a></p>
        )}
        {(url || phone) && (
          <div className={css.actions}>
            {url && (
              <a className={css.main} href={url} target="_blank" rel="noopener noreferrer">
                {program.link}
              </a>
            )}
            {phone && <a href={`tel:+1${phone.replace(/\D/g, '')}`}>Call {phone}</a>}
          </div>
        )}
      </div>

      {program.rules && (
        <DropDown title={program.rt ?? 'Before you apply'}>
          <ul><Items items={program.rules} /></ul>
        </DropDown>
      )}
      {program.ready && <ReadyList items={program.ready} />}
      {program.also && (
        <DropDown title={program.at ?? 'What else it pays for'}>
          <Rows rows={program.also} />
          {program.alsoNote?.map((note) => <p key={note}>{note}</p>)}
        </DropDown>
      )}
      {program.drops?.map((drop) => <DropFrom key={drop.t} drop={drop} />)}
    </section>
  )
}

function ReadyList({ items }: { items: readonly Item[] }) {
  return (
    <DropDown title="What to have ready">
      <ul><Items items={items} /></ul>
      <p>Keep your account number private. We never ask for it.</p>
    </DropDown>
  )
}

/** Marks the word "yellow" the way the sheet does. */
function WithYellow({ text }: { text: string }) {
  const [before, after] = text.split('yellow')
  return after === undefined ? <>{text}</> : <>{before}<mark>yellow</mark>{after}</>
}

/** One question in the "More about" section, closed until it's tapped. */
export function MoreItem({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className={css.moreItem} data-drop="" open suppressHydrationWarning>
      <summary>
        <h3>{title}</h3>
      </summary>
      <div className={css.inside}>{children}</div>
    </details>
  )
}

/** Links on their own lines, each tall enough to tap. */
export function LinkList({ children }: { children: ReactNode }) {
  return <ul className={css.links}>{children}</ul>
}

/** Holds the shared SourceList and squares it up to match this page. */
export function SourcesBox({ children }: { children: ReactNode }) {
  return <div className={css.sources}>{children}</div>
}

export default function StateSheets({ sheet, incentive, title, more, children }: {
  sheet: StateSheet
  incentive: StateIncentive
  /** The page's H1. */
  title: string
  /** MoreItem elements. */
  more: ReactNode
  /** What stays visible at the bottom: the disclaimer and the links. */
  children: ReactNode
}) {
  checkSheet(sheet)
  const prefix = sheet.code.toLowerCase()
  const name = incentive.stateName
  const checked = formatDate(incentive.lastVerified)

  return (
    <div
      className={css.state}
      id={prefix}
      data-state={name}
      data-checked={incentive.lastVerified}
      suppressHydrationWarning
    >
      <InlineScript code={HIDE_AT_ONCE} />
      <style dangerouslySetInnerHTML={{ __html: PRINT_ONLY_THE_SHEET }} />

      <div className={`${css.wrap} ${css.top}`}>
        <nav className={css.crumbs} aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <Link href="/heat-pumps">Heat Pumps</Link>
          <span aria-hidden="true">/</span>
          <span>{name}</span>
        </nav>
        <h1>{title}</h1>
        <p className={css.lead}><WithYellow text={sheet.lead} /></p>
        <p className={css.small}>
          {incentive.lastUpdated === incentive.lastVerified
            ? `Updated and sources last checked ${checked}.`
            : `Updated ${formatDate(incentive.lastUpdated)} · Sources last checked ${checked}.`}{' '}
          Rates and program availability may change after this date.
        </p>
        <p className={css.stale} data-stale="" hidden suppressHydrationWarning>
          Parts of this page haven’t been re-checked against official sources since {checked}.
        </p>
      </div>

      <div className={`${css.wrap} ${css.finder}`} data-finder="">
        <div className={css.list}>
          {sheet.groups.map((group) => (
            <div key={group.h}>
              <h2>{group.h}</h2>
              <ul>
                {group.items.map((program) => (
                  <li key={program.id}>
                    <a className={css.row} href={`#${prefix}-${program.id}`} data-row="">
                      <span className={css.name}>{program.name}</span>
                      <span className={`${css.amount} ${tone(program.status)}`}>{program.amount}</span>
                      <span className={css.sub}>{program.sub}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={css.side}>
          <div className={css.frame} data-frame="" tabIndex={-1}>
            <div className={css.head}>
              <h2>Your rebate sheet</h2>
              <span>{name}</span>
            </div>

            <div className={css.start} data-start="" data-on="">
              <div className={css.blank} aria-hidden="true">
                <div className={`${css.line} ${css.yellow}`}>
                  <span className={css.number}>1</span>
                  <p className={css.label}>Electric company or program</p>
                  <p className={css.value}>Pick yours from the list</p>
                </div>
                <div className={`${css.line} ${css.wait}`}>
                  <span className={css.number}>2</span>
                  <p className={css.label}>Your home</p>
                  <p className={css.value} />
                </div>
                <div className={`${css.line} ${css.wait}`}>
                  <span className={css.number}>3</span>
                  <p className={css.label}>Your contractor’s quote</p>
                  <p className={css.value} />
                </div>
                <div className={css.total}>
                  <p className={css.label}>You may be able to get</p>
                  <p className={`${css.big} ${css.empty}`}>$</p>
                  <p className={css.what}>
                    <WithYellow text="It fills in as you answer. Anything left in yellow is what to find out before you come back." />
                  </p>
                </div>
              </div>
              <div className={css.glance}>
                <h3>{name} right now</h3>
                <Rows rows={sheet.start} />
              </div>
            </div>

            {sheet.groups.map((group) =>
              group.items.map((program) => (
                <div key={program.id}>
                  <Sheet program={program} prefix={prefix} />
                  {isGroup(program) && (
                    <>
                      {program.items.map((item) => (
                        <Sheet key={item.id} program={item} prefix={prefix} parent={program.id} />
                      ))}
                      {program.shared && (
                        <div className={css.shared} data-shared={`${prefix}-${program.id}`}>
                          <DropFrom drop={program.shared} />
                        </div>
                      )}
                    </>
                  )}
                </div>
              ))
            )}

            <div className={css.shared} data-ready="">
              <ReadyList items={sheet.ready} />
            </div>

            <div className={css.hints}>
              <h3>How to find these out</h3>
              {Object.entries(sheet.hints).map(([key, hint]) => (
                <div key={key} data-hint={key}><ul><Items items={hint} /></ul></div>
              ))}
              <div data-hint="tier"><p>SEER2 is the efficiency rating on your contractor’s quote.</p></div>
              <div data-hint="ton">
                <p>The size in tons is on your contractor’s quote. Don’t guess from the size of your house.</p>
              </div>
            </div>

            <div className={css.foot}>
              <p data-checked-line="">Checked against official sources {checked}. Confirm before you buy.</p>
              <div className={css.tools}>
                <button type="button" data-do="print">Print</button>
                <button type="button" data-do="copy">Copy</button>
                <button type="button" data-do="link">Save my link</button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={`${css.wrap} ${css.more}`}>
        <h2>More about {name} rebates</h2>
        {more}
      </div>

      <div className={`${css.wrap} ${css.bottom}`}>{children}</div>

      <InlineScript code={CLOSE_DROPS} />
      <SheetScript rootId={prefix} />
    </div>
  )
}

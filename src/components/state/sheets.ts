// What makes the rebate sheet work: picking a company, answering the
// questions, working out the amount, and Print, Copy and Save my link.
//
// The server sends every fact as plain HTML. This only folds that away and adds
// the buttons, so nothing a visitor needs depends on it. It finds everything by
// data attributes. The class names are only for the look.

import { isStale } from '@/data/incentives'
import { forSize, isMoney, isPerTon, rangeForSize } from './amounts'
import css from './state.module.css'

type LineKey = 'ask' | 'tier' | 'ton'
type Answers = Partial<Record<LineKey, string>>

const KEYS: LineKey[] = ['ask', 'tier', 'ton']
const UNKNOWN = '?'
const TONS = ['2', '2.5', '3', '3.5', '4', '5']
const LONG_AMOUNT = 17 // more characters than this get the smaller type

const all = <T extends HTMLElement = HTMLElement>(selector: string, within: ParentNode) =>
  Array.from(within.querySelectorAll<T>(selector))
const one = <T extends HTMLElement = HTMLElement>(selector: string, within: ParentNode) =>
  within.querySelector<T>(selector)
const words = (element: Element | null) => (element?.textContent ?? '').replace(/\s+/g, ' ').trim()

function make<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className = '',
  text = ''
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag)
  if (className) element.className = className
  if (text) element.textContent = text
  return element
}

function makeButton(className: string, text: string): HTMLButtonElement {
  const button = make('button', className, text)
  button.type = 'button'
  return button
}

/** Starts the sheets inside `root`. Returns a function that puts the page back. */
export function startSheets(root: HTMLElement): () => void {
  const finder = one('[data-finder]', root)!
  const frame = one('[data-frame]', root)!
  const startSheet = one('[data-start]', root)!
  const sheets = all('[data-sheet]', root)
  const rows = all<HTMLAnchorElement>('[data-row]', root)
  const answers = new Map<string, Answers>()
  const added: HTMLElement[] = []
  const undo: (() => void)[] = []
  const stop = new AbortController()
  const narrow = window.matchMedia('(max-width: 899px)')

  const byId = (id: string) => sheets.find((sheet) => sheet.id === id)
  const answersFor = (sheet: HTMLElement): Answers => {
    if (!answers.has(sheet.id)) answers.set(sheet.id, {})
    return answers.get(sheet.id)!
  }

  /** Adds something the server didn't send, and remembers to take it away. */
  function add(element: HTMLElement, place: (element: HTMLElement) => void) {
    place(element)
    added.push(element)
    return element
  }

  /* ---------------------------- the amount ---------------------------- */

  function work(sheet: HTMLElement) {
    const given = answersFor(sheet)
    const known = (key: LineKey) => given[key] !== undefined && given[key] !== UNKNOWN
    const results = all('[data-result]', sheet)
    const result =
      results.find((item) => known('ask') && item.dataset.result === given.ask) ?? results[0]
    const tiers = all('[data-tiers] > div', result).map((row) => ({
      label: words(one('dt', row)),
      amount: words(one('dd', row)),
    }))
    const tier = known('tier') ? tiers[Number(given.tier)] : undefined
    const amount = tiers.length ? tier?.amount : result.dataset.big!
    const perTon = amount ? isPerTon(amount) : tiers.every((item) => isPerTon(item.amount))
    const tons = known('ton') ? Number(given.ton) : 0

    let big = amount ?? result.dataset.big!
    let sum = ''
    if (perTon && tons) {
      // "$300 or $500 a ton" stays "or". A range is only for sheets whose large amount isn't a rate.
      const rate = amount ?? (isPerTon(result.dataset.big!) ? result.dataset.big! : undefined)
      big = rate ? forSize(rate, tons) : rangeForSize(tiers.map((item) => item.amount), tons)
      sum = amount ? `${amount} × ${tons} tons` : `For a ${tons}-ton system`
    }
    return { given, result, own: 'own' in result.dataset, tiers, tier, perTon, big, sum }
  }

  /* ---------------------------- the lines ----------------------------- */

  interface Line {
    key: LineKey
    label: string
    options: [value: string, text: string][]
    unsure: string
    hint: string
  }

  /** The questions that still make sense, given what's been answered so far. */
  function linesFor(sheet: HTMLElement, now: ReturnType<typeof work>): Line[] {
    const { ask, askHint, tierLabel } = sheet.dataset
    const results = all('[data-result]', sheet)
    const anyTiers = !!one('[data-tiers]', sheet)
    const anyPerTon = results.some(
      (item) =>
        isPerTon(item.dataset.big!) ||
        all('[data-tiers] dd', item).some((amount) => isPerTon(words(amount)))
    )
    const askOpen = !!ask && (now.given.ask === undefined || now.given.ask === UNKNOWN)
    const lines: Line[] = []

    if (ask) {
      lines.push({
        key: 'ask',
        label: ask,
        options: results
          .filter((item) => item.dataset.label)
          .map((item) => [item.dataset.result!, item.dataset.label!]),
        unsure: 'I’m not sure',
        hint: askHint!,
      })
    }
    if (now.own) return lines
    if (now.tiers.length || (anyTiers && askOpen)) {
      const from = now.tiers.length ? now.result : one('[data-tiers]', sheet)!.parentElement!
      lines.push({
        key: 'tier',
        label: tierLabel!,
        options: all('[data-tiers] dt', from).map((label, index) => [
          String(index),
          words(label).replace(/^SEER2 /, ''),
        ]),
        unsure: 'Don’t know yet',
        hint: 'tier',
      })
    }
    if (now.perTon || (anyPerTon && !anyTiers && askOpen)) {
      lines.push({
        key: 'ton',
        label: 'Size in tons',
        options: TONS.map((size) => [size, size]),
        unsure: 'Don’t know yet',
        hint: 'ton',
      })
    }
    return lines
  }

  function drawLine(line: Line, number: number, answer: string | undefined, isOpen: boolean) {
    const unknown = answer === undefined || answer === UNKNOWN
    const chosen = line.options.find(([value]) => value === answer)
    const element = make('div', css.line)
    element.dataset.line = line.key
    if (isOpen) element.classList.add(css.open)
    if (unknown) element.classList.add(css.yellow)
    element.append(make('span', css.number, String(number)), make('p', css.label, line.label))

    if (isOpen) {
      const options = make('div', css.options)
      options.setAttribute('role', 'group')
      options.setAttribute('aria-label', line.label)
      if (line.key === 'ton') options.classList.add(css.sizes)
      for (const [value, text] of [...line.options, [UNKNOWN, line.unsure]]) {
        const button = makeButton(css.option, text)
        button.dataset.pick = value
        if (value === UNKNOWN) button.classList.add(css.unsure)
        options.append(button)
      }
      element.append(options)
    } else if (answer !== undefined) {
      const change = makeButton(css.change, unknown ? 'Fill in' : 'Change')
      change.dataset.change = line.key
      change.setAttribute('aria-label', `${change.textContent}: ${line.label}`)
      element.append(make('p', css.value, chosen ? chosen[1] : 'Find this out'), change)
    }
    return element
  }

  function drawNeeds(sheet: HTMLElement, own: boolean, lines: Line[], given: Answers) {
    const box = one('[data-needs]', sheet)!
    const open = lines.filter((line) => given[line.key] === undefined || given[line.key] === UNKNOWN)
    const unsure = open.filter((line) => given[line.key] === UNKNOWN)
    box.hidden = own || (open.length > 0 && !unsure.length)
    box.classList.toggle(css.ready, !open.length)
    box.replaceChildren(make('h4', '', open.length ? 'Come back with' : 'You’re ready for the next step.'))
    if (!unsure.length) return

    const list = make('ul')
    for (const line of unsure) {
      const item = make('li')
      const body = make('div')
      body.append(make('b', '', line.label))
      const how =
        (line.hint === 'tier' && sheet.dataset.tierHint) ||
        one(`[data-hint="${line.hint}"]`, root)
      if (typeof how === 'string') body.append(make('p', '', how))
      else if (how) body.append(...Array.from(how.cloneNode(true).childNodes))
      item.append(body)
      list.append(item)
    }
    box.append(list)
  }

  function draw(sheet: HTMLElement) {
    const holder = one('[data-lines]', sheet)
    if (!holder) return
    const now = work(sheet)
    const lines = linesFor(sheet, now)
    const firstOpen = lines.find((line) => now.given[line.key] === undefined)

    holder.replaceChildren(
      ...lines.map((line, index) =>
        drawLine(line, index + 2, now.given[line.key], line === firstOpen)
      )
    )
    all('[data-result]', sheet).forEach((item) => item.toggleAttribute('data-on', item === now.result))
    const what = one('[data-picked]', now.result)
    if (what) {
      what.dataset.what ??= what.textContent ?? ''
      what.textContent = now.tier ? what.dataset.picked! : what.dataset.what
    }
    const most = one('[data-most]', now.result)
    if (most) most.hidden = !!now.tier && now.tier !== now.tiers[now.tiers.length - 1]
    sheet.toggleAttribute('data-tier-picked', !!now.tier)
    sheet.toggleAttribute('data-own-steps', now.own)
    showAmount(sheet, now.big)
    one('[data-sum]', sheet)!.textContent = now.sum
    drawNeeds(sheet, now.own, lines, now.given)
  }

  function showAmount(sheet: HTMLElement, big: string) {
    const amount = one('[data-big-text]', sheet)!
    amount.textContent = big
    amount.classList.toggle(css.wordy, big.length > LONG_AMOUNT || !isMoney(big))
    amount.classList.toggle(css.plain, !isMoney(big))
    one('[data-amount-label]', sheet)!.textContent = isMoney(big)
      ? 'You may be able to get'
      : 'What you can get'
  }

  /* --------------------------- the sheets ----------------------------- */

  /** Adds the buttons and the empty places to a sheet the first time it opens. */
  function build(sheet: HTMLElement) {
    if ('built' in sheet.dataset) return
    sheet.dataset.built = ''
    const first = one('[data-first]', sheet)!
    const change = makeButton(css.change, 'Change')
    change.dataset.list = ''
    change.setAttribute('aria-label', 'Change electric company or program')

    if (sheet.dataset.pick) {
      first.hidden = true
      undo.push(() => { first.hidden = false })
      change.textContent = 'Back to the list'
      change.removeAttribute('aria-label')
      const line = make('div', `${css.line} ${css.open}`)
      const label = make('label', css.label, sheet.dataset.pick)
      const options = make('div', `${css.options} ${css.single}`)
      const menu = make('select', css.menu)
      menu.id = label.htmlFor = `${sheet.id}-menu`
      menu.dataset.menu = ''
      menu.append(new Option(sheet.dataset.pickFirst, ''))
      for (const item of sheets.filter((other) => other.dataset.parent === sheet.id)) {
        menu.append(new Option(`${item.dataset.name}: ${item.dataset.amount}`, item.id))
      }
      options.append(menu)
      line.append(make('span', css.number, '1'), label, change, options)
      add(line, (element) => first.after(element))
      return
    }

    add(change, (element) => first.append(element))
    if (!sheet.dataset.questions) return
    const holder = make('div')
    holder.dataset.lines = ''
    add(holder, (element) => first.after(element))
    const sum = make('p', css.sum)
    sum.dataset.sum = ''
    add(sum, (element) => one('[data-big-text]', sheet)!.after(element))
    const needs = make('div', css.needs)
    needs.dataset.needs = ''
    add(needs, (element) => one('[data-total]', sheet)!.after(element))
    const sent = words(one('[data-big-text]', sheet))
    undo.push(() => showAmount(sheet, sent))
  }

  function show(id: string, move = false) {
    const sheet = byId(id)
    const listed = sheet?.dataset.parent ?? sheet?.id
    startSheet.toggleAttribute('data-on', !sheet)
    sheets.forEach((item) => item.toggleAttribute('data-on', item === sheet))
    all('[data-shared]', root).forEach((item) => item.toggleAttribute('data-on', item.dataset.shared === listed))
    one('[data-ready]', root)?.toggleAttribute('data-on', !!sheet && !('noReady' in sheet.dataset))
    rows.forEach((row) => {
      if (row.hash.slice(1) === listed) row.setAttribute('aria-current', 'true')
      else row.removeAttribute('aria-current')
    })
    root.toggleAttribute('data-chosen', !!sheet)
    if (sheet) {
      build(sheet)
      draw(sheet)
      if (sheet.dataset.pick) one<HTMLSelectElement>('[data-menu]', sheet)!.value = ''
    }
    if (!move) return
    const header = parseFloat(getComputedStyle(finder).scrollMarginTop) || 0
    if (narrow.matches || finder.getBoundingClientRect().top < header) {
      finder.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
    if (sheet && narrow.matches) frame.focus({ preventScroll: true })
  }

  /** Opens the sheet named in the address, with any answers saved in it. */
  function openFromAddress() {
    const [id, ...saved] = window.location.hash.slice(1).split('&')
    const sheet = byId(id)
    if (!sheet) return
    const given: Answers = {}
    for (const part of saved) {
      const [key, value = ''] = part.split('=')
      if (KEYS.includes(key as LineKey)) given[key as LineKey] = decodeSafely(value)
    }
    answers.set(id, given)
    dropBadAnswers(sheet, given)
    show(id)
  }

  /** A saved link can be old or mistyped. Forget any answer that isn't a choice now. */
  function dropBadAnswers(sheet: HTMLElement, given: Answers) {
    for (const key of KEYS) {
      if (given[key] === undefined || given[key] === UNKNOWN) continue
      const line = linesFor(sheet, work(sheet)).find((item) => item.key === key)
      if (!line?.options.some(([value]) => value === given[key])) delete given[key]
    }
  }

  /* --------------------- print, copy, save my link -------------------- */

  function linkTo(sheet: HTMLElement) {
    const given = answersFor(sheet)
    const saved = KEYS.filter((key) => given[key] !== undefined)
      .map((key) => `&${key}=${encodeURIComponent(given[key]!)}`)
      .join('')
    return `${window.location.href.split('#')[0]}#${sheet.id}${saved}`
  }

  function asText(sheet: HTMLElement) {
    const now = work(sheet)
    const lines = linesFor(sheet, now)
    const out = [`My rebate sheet: ${root.dataset.state} heat pump`, '']
    out.push(`1. ${words(one('[data-first] [data-label-text]', sheet))}: ${sheet.dataset.name}`)
    lines.forEach((line, index) => {
      const answer = line.options.find(([value]) => value === now.given[line.key])
      out.push(`${index + 2}. ${line.label}${line.label.endsWith('?') ? '' : ':'} ${answer ? answer[1] : 'Still to find out'}`)
    })
    out.push('', `${isMoney(now.big) ? 'I may be able to get' : 'What I can get'}: ${now.big}`)
    if (now.sum) out.push(now.sum)
    const note = all('[data-note] > span', now.result).filter((part) => !part.hidden).map(words)
    if (note.length) out.push(note.join(' '))
    const watch = one('[data-watch]', now.result)
    if (watch) out.push(words(watch))
    const unsure = lines.filter((line) => now.given[line.key] === UNKNOWN)
    if (!now.own && unsure.length) out.push('', 'Come back with:', ...unsure.map((line) => `[ ] ${line.label}`))
    const who = one('[data-who]', sheet)
    if (who && !now.own) {
      out.push('', words(who))
      for (const link of all<HTMLAnchorElement>('[data-away]', sheet)) out.push(`${words(link)}: ${link.href}`)
    }
    const steps = all('li', (now.own ? now.result : one('[data-steps]', sheet)) ?? make('div'))
    if (steps.length) out.push('', 'Do this next:', ...steps.map((step) => `- ${words(step)}`))
    out.push('', words(one('[data-checked-line]', root)))
    return out.join('\n')
  }

  async function copy(button: HTMLButtonElement, text: string, done: string) {
    const label = button.dataset.text ?? (button.dataset.text = words(button))
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const box = make('textarea')
      box.value = text
      document.body.append(box)
      box.select()
      document.execCommand('copy')
      box.remove()
      button.focus({ preventScroll: true })
    }
    button.textContent = done
    window.setTimeout(() => { button.textContent = label }, 2500)
  }

  /* ---------------------------- the clicks ---------------------------- */

  function onClick(event: MouseEvent) {
    const target = (event.target as Element).closest<HTMLElement>('button, a')
    if (!target || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
    const current = sheets.find((sheet) => sheet.hasAttribute('data-on'))

    if (target instanceof HTMLAnchorElement) {
      const id = target.getAttribute('href')!.startsWith('#') ? target.hash.slice(1) : ''
      if (!byId(id)) return
      event.preventDefault()
      show(id, true)
      return
    }
    if (!current) return
    const given = answersFor(current)
    const { pick, change, list } = target.dataset

    if (list !== undefined) {
      const parent = current.dataset.parent
      show(parent ?? '', !!parent)
      if (parent) one('[data-menu]', byId(parent)!)!.focus({ preventScroll: true })
      else {
        const row = rows.find((item) => item.hash.slice(1) === current.id)
        row?.focus({ preventScroll: true })
        row?.scrollIntoView({ block: 'nearest', behavior: 'instant' })
      }
    } else if (pick !== undefined) {
      const key = target.closest<HTMLElement>('[data-line]')!.dataset.line as LineKey
      given[key] = pick
      draw(current)
      const next = one('[data-pick]', current) ?? one(`[data-line="${key}"] [data-change]`, current)
      next?.focus({ preventScroll: true })
    } else if (change !== undefined) {
      delete given[change as LineKey]
      if (change === 'ask') delete given.tier
      draw(current)
      one(`[data-line="${change}"] [data-pick]`, current)?.focus({ preventScroll: true })
    } else if (target.dataset.do === 'print') window.print()
    else if (target.dataset.do === 'copy') copy(target as HTMLButtonElement, asText(current), 'Copied')
    else if (target.dataset.do === 'link') copy(target as HTMLButtonElement, linkTo(current), 'Link copied')
  }

  function onChange(event: Event) {
    const menu = event.target as HTMLSelectElement
    if ('menu' in menu.dataset && menu.value) show(menu.value, true)
  }

  root.setAttribute('data-js', '')
  if (!root.hasAttribute('data-folded')) {
    all('details[data-drop]', root).forEach((drop) => drop.removeAttribute('open'))
    root.setAttribute('data-folded', '')
  }
  const stale = one('[data-stale]', root)
  if (stale) stale.hidden = !isStale(root.dataset.checked!)
  show('')
  openFromAddress()
  root.addEventListener('click', onClick, { signal: stop.signal })
  root.addEventListener('change', onChange, { signal: stop.signal })
  window.addEventListener('hashchange', openFromAddress, { signal: stop.signal })
  root.setAttribute('data-started', '')

  return () => {
    stop.abort()
    undo.forEach((step) => step())
    all('[data-most]', root).forEach((part) => { part.hidden = false })
    all('[data-what]', root).forEach((part) => {
      part.textContent = part.dataset.what!
      delete part.dataset.what
    })
    added.forEach((element) => element.remove())
    sheets.forEach((sheet) => delete sheet.dataset.built)
    answers.clear()
  }
}

function decodeSafely(text: string): string {
  try {
    return decodeURIComponent(text)
  } catch {
    return ''
  }
}

// Stops the build when a state's data is missing something a visitor would
// notice. The build can't tell whether an amount is right. source-proof.mjs and
// the reader do that.

import { isGroup, type StateSheet } from '@/data/states/types'

const KINDS = /^(geothermal|air-to-water|ductless|mini-split)/i

export function checkSheet(sheet: StateSheet): void {
  const programs = sheet.groups.flatMap((group) =>
    group.items.flatMap((item) => (isGroup(item) ? [item, ...item.items] : [item]))
  )
  const ids = programs.map((program) => program.id)
  const problems: string[] = []

  programs.forEach((program, index) => {
    const say = (problem: string) => problems.push(`${program.name}: ${problem}`)
    const { id, status, ask, v = {}, hop, url, link, applies, form, next } = program

    if (ids.indexOf(id) !== index) say(`the id "${id}" is used twice`)
    if ((status === 'open' || status === 'call') && !isGroup(program) && !applies) {
      say('needs "applies". Use "ask" if its page and form don\'t say who applies')
    }
    if (applies && applies !== 'contractor' && !form) {
      say('needs "form", the link to the application. Use "none" if the company doesn\'t post one')
    }
    if (applies && !next) say('needs "next", the steps to take. Who applies is shown with them')
    if (ask && !sheet.hints[ask.hint]) say(`there's no hint called "${ask.hint}"`)
    const answers = ask?.o.map(([key]) => key) ?? []
    for (const key of answers) if (!v[key]) say(`nothing to show for the answer "${key}"`)
    for (const key of Object.keys(v)) if (!answers.includes(key)) say(`"${key}" isn't one of the answers`)
    for (const { tiers, info, picked } of [program.any, ...Object.values(v)]) {
      if (tiers && !info && !picked && tiers.some(([label]) => KINDS.test(label))) {
        say('its tiers are different kinds of heat pump, so it needs "picked"')
      }
    }
    if (hop && !ids.includes(hop[0])) say(`links to "${hop[0]}", which isn't on this page`)
    if (url && !link) say('has a web address but no words for the button')
  })

  if (problems.length) {
    throw new Error(`The ${sheet.code} rebate sheet isn't finished:\n- ${problems.join('\n- ')}`)
  }
}

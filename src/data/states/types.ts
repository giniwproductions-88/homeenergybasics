// The shape of one state's rebate sheet. One file per state sits next to this
// one: mo.ts holds Missouri.
//
// Amounts are always written as text with a dollar sign ("$300 a ton"), never
// as a number or built from one. scripts/source-proof.mjs finds them that way.

import type { ISODate, StateCode } from "@/data/incentives";

/**
 * open    you can apply now
 * call    listed, but the amount or the rules need a call to confirm
 * full    no money left this year
 * closed  not taking anyone new
 * soon    announced, not open yet
 * none    this company lists no heat pump rebate
 * find    not a program: the "not sure" entry
 */
export type Status = "open" | "call" | "full" | "closed" | "soon" | "none" | "find";

/**
 * Who sends in the application, going by the company's own words.
 *
 * you         the homeowner does
 * contractor  the installer does
 * either      it takes the form from both
 * ask         its page and form don't say
 */
export type Applies = "you" | "contractor" | "either" | "ask";

/** A label and its value, such as ["Geothermal", "$750 a ton"]. */
export type Row = readonly [label: string, value: string];

/** A line in a list. With two parts, the first one is shown in bold. */
export type Item = string | readonly [lead: string, text: string];

/** What the sheet says, either before a question is answered or for one answer. */
export interface Result {
  /** The large amount. "$300 a ton" is multiplied by the size once it's known. */
  big: string;
  /** Finishes the sentence the amount starts. */
  what: string;
  /**
   * Replaces `what` once the visitor picks a tier. Needed when the tiers are
   * different kinds of heat pump, because `what` names only one of them.
   */
  picked?: string;
  /**
   * One more line, on its own, under that sentence. If the list shows more than
   * this answer pays, it says who gets the higher amount.
   */
  note?: string;
  /**
   * Comes just before the note, and says this answer's top amount is the most
   * this home can get. It's hidden if the visitor picks a lower tier.
   */
  most?: string;
  /** A line above the tiers. */
  tt?: string;
  /** Amounts by rating, type or size. The visitor picks one. */
  tiers?: readonly Row[];
  /** The tiers are only there to read. Don't ask the visitor to pick one. */
  info?: boolean;
  /**
   * The rule most likely to cost someone the rebate. Never warn about money this
   * answer already rules out, or repeat the large amount as if it were another
   * rebate.
   */
  watch?: string;
  /** This answer replaces the usual next steps with its own. */
  own?: { h: string; next: readonly Item[] };
}

/** The one question a sheet can ask before the contractor's quote. */
export interface Question {
  q: string;
  /** Key and label. "I'm not sure" is always added, so don't list it. */
  o: readonly (readonly [key: string, label: string])[];
  /** Which entry in StateSheet.hints explains how to find the answer. */
  hint: string;
}

/** A section that opens when tapped. */
export interface Drop {
  t: string;
  rows?: readonly Row[];
  list?: readonly Item[];
  notes?: readonly string[];
}

export interface Program {
  /** Part of the visitor's saved link, so don't change it once it's live. */
  id: string;
  name: string;
  status: Status;
  /**
   * Last day of the program, where our page gives one. check-internal.mjs
   * reports an error if the status is still "open" after this day. Write the
   * status and this date as plain text in the same object so it can read them.
   */
  endsOn?: ISODate;
  /** Short amount for the list. */
  amount: string;
  /** Small print under the name in the list. */
  sub?: string;
  ask?: Question;
  /** Shown before the question is answered, or always if there's no question. */
  any: Result;
  /** One result for each answer to the question. */
  v?: Readonly<Record<string, Result>>;
  /** What the tiers are, if they aren't SEER2 ratings, and where to find it. */
  tl?: string;
  tf?: string;
  /** Every sheet that's "open" or "call" needs this. A group's own sheet doesn't. */
  applies?: Applies;
  /** One more sentence after it, such as "The rebate comes off your bill." */
  appliesNote?: string;
  /**
   * The application for the main heat pump rebate: its address, then the words
   * to show, such as "Open the application (PDF)" or "Apply online". Needed
   * unless the contractor applies. "none" means the company doesn't post one.
   */
  form?: readonly [url: string, text: string] | "none";
  /** The program's own list of contractors: the address, then the words to show. */
  contractors?: readonly [url: string, text: string];
  next?: readonly Item[];
  /** Link to another sheet: its id, then the words to show. */
  hop?: readonly [id: string, text: string];
  phone?: string;
  url?: string;
  link?: string;
  /** Heading for the rules. Without one it's "Before you apply". */
  rt?: string;
  rules?: readonly Item[];
  also?: readonly Row[];
  /** Heading for those rows. Without one it's "What else it pays for". */
  at?: string;
  alsoNote?: readonly string[];
  drops?: readonly Drop[];
  /** Replaces the state's "What to have ready" list on this sheet. */
  ready?: readonly Item[];
}

/** Several small companies behind one line in the list, picked from a menu. */
export interface Group extends Program {
  pick: string;
  opt: string;
  items: readonly Program[];
  /** Written once in the page, and shown with every company in the group. */
  shared?: Drop;
}

/** How to find an answer. Shown under "Come back with". */
export type Hint = readonly Item[];

export interface StateSheet {
  code: StateCode;
  /** The word "yellow" is highlighted. */
  lead: string;
  /** "Missouri right now", on the sheet before a company is picked. */
  start: readonly Row[];
  groups: readonly { h: string; items: readonly (Program | Group)[] }[];
  hints: Readonly<Record<string, Hint>>;
  /** Written once in the page, and shown with every sheet that's worth a call. */
  ready: readonly Item[];
}

export function isGroup(program: Program | Group): program is Group {
  return "items" in program;
}

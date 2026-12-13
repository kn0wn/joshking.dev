import { SITE } from "./site";
import { CONTACTS } from "./contacts";
import { WORK_ITEMS } from "./work-items";
import { NOTABLE_PROJECTS } from "./notable-works";

/** A word, which animates in after `delayMs`, or the whitespace between two words. */
export interface Token {
  text: string;
  delayMs?: number;
}

/**
 * The home page reveals its words one after another, in reading order. Each word
 * gets the time on a running clock, which advances by the stagger per word.
 */
function createStream(staggerMs: number) {
  let clockMs = 0;
  const tick = () => {
    const at = clockMs;
    clockMs += staggerMs;
    return at;
  };
  return {
    text: (text: string): Token[] =>
      text
        .split(/(\s+)/)
        .filter(Boolean)
        .map((part) => (/^\s/.test(part) ? { text: part } : { text: part, delayMs: tick() })),
    /** A non-word element that takes a word's place in the stream. */
    slot: tick,
    now: () => clockMs,
    pause: (ms: number) => {
      clockMs += ms;
    },
    setStagger: (ms: number) => {
      staggerMs = ms;
    },
  };
}

const stream = createStream(40);

const nav = {
  name: stream.text("josh king"),
  contacts: CONTACTS.map((contact) => ({ ...contact, delayMs: stream.slot() })),
  clockDelayMs: stream.now(),
};

stream.pause(120);

const who = {
  label: stream.text("Who."),
  headline: stream.text(`${SITE.role}.`),
  body: stream.text("Based in London, United Kingdom."),
};

const where = {
  label: stream.text("Where."),
  items: WORK_ITEMS.map((item) => {
    const company = stream.text(item.company);
    const linkIconDelayMs = stream.now();
    return {
      website: item.website,
      company,
      linkIconDelayMs,
      role: stream.text(item.role),
      timeline: stream.text(item.timeline),
    };
  }),
};

// The works list is long, so it streams in faster.
stream.setStagger(10);

const works = {
  label: stream.text("Works."),
  projects: NOTABLE_PROJECTS.map((project) => ({
    title: stream.text(project.title),
    role: stream.text(project.role),
    description: stream.text(project.description),
  })),
};

const footer = { delayMs: stream.now(), durationMs: 400 };

/** Sections in page order; the page must render them in this order too. */
export const HOME = { nav, who, where, works, footer };

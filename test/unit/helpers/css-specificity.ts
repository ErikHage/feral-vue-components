// Reads CSS rules and their specificity, for tests that check a library rule wins over Vuetify's
// own whatever order the stylesheets load in. jsdom applies no cascade layers, so the cascade
// itself can't be tested there: within one layer, only a higher specificity wins in every order

/** [ids, classes / attributes / pseudo-classes, elements / pseudo-elements] */
export type Specificity = [number, number, number];

export interface CssRule {
  /** One selector of the rule, a selector list split apart */
  selector: string;
  /** The properties the rule sets */
  properties: string[];
}

/** Splits at the commas that are not inside brackets */
function splitTopLevel(list: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < list.length; i++) {
    const char = list[i];
    if (char === '(' || char === '[') depth++;
    else if (char === ')' || char === ']') depth--;
    else if (char === ',' && depth === 0) {
      parts.push(list.slice(start, i));
      start = i + 1;
    }
  }
  parts.push(list.slice(start));
  return parts.map((part) => part.trim().replace(/\s+/g, ' ')).filter(Boolean);
}

/** Every style rule in the CSS, at any depth of @layer or @media, a selector at a time */
export function cssRules(css: string): CssRule[] {
  const text = css.replace(/\/\*[\s\S]*?\*\//g, '');
  const rules: CssRule[] = [];
  const pattern = /([^{}]+)\{([^{}]*)\}/g;
  for (const [, prelude, body] of text.matchAll(pattern)) {
    const head = prelude!.trim();
    if (head.startsWith('@')) continue;
    const properties = body!
      .split(';')
      .filter((declaration) => declaration.includes(':'))
      .map((declaration) => declaration.split(':')[0]!.trim());
    for (const selector of splitTopLevel(head)) {
      rules.push({ selector, properties });
    }
  }
  return rules;
}

const add = (a: Specificity, b: Specificity): Specificity => [
  a[0] + b[0],
  a[1] + b[1],
  a[2] + b[2],
];

/** Compares two specificities: negative when a is lower */
export function compareSpecificity(a: Specificity, b: Specificity): number {
  return a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
}

/** A selector's specificity, as the CSS Selectors Level 4 spec counts it */
export function specificity(selector: string): Specificity {
  let result: Specificity = [0, 0, 0];
  let rest = selector;
  // :is() and :not() count as their most specific argument, :where() as nothing
  const functional = /:(is|not|where|has)\(/;
  for (let match = functional.exec(rest); match; match = functional.exec(rest)) {
    let depth = 1;
    let end = match.index + match[0].length;
    while (depth > 0) {
      if (rest[end] === '(') depth++;
      else if (rest[end] === ')') depth--;
      end++;
    }
    const inner = rest.slice(match.index + match[0].length, end - 1);
    if (match[1] !== 'where') {
      const highest = splitTopLevel(inner).map(specificity).sort(compareSpecificity).at(-1)!;
      result = add(result, highest);
    }
    rest = `${rest.slice(0, match.index)} ${rest.slice(end)}`;
  }
  rest = rest.replace(/\[[^\]]*\]/g, () => {
    result = add(result, [0, 1, 0]);
    return ' ';
  });
  const ids = rest.match(/#[\w-]+/g)?.length ?? 0;
  const classes = rest.match(/\.[\w-]+/g)?.length ?? 0;
  const pseudoElements = rest.match(/::[\w-]+/g)?.length ?? 0;
  const pseudoClasses = rest.replace(/::[\w-]+/g, ' ').match(/:[\w-]+/g)?.length ?? 0;
  const elements =
    rest.replace(/[.#:][\w-]+/g, ' ').match(/(^|[\s>+~])[a-zA-Z][\w-]*/g)?.length ?? 0;
  return add(result, [ids, classes + pseudoClasses, elements + pseudoElements]);
}

/** The classes in a selector's last compound: the element it styles */
export function subjectClasses(selector: string): string[] {
  const compound = selector.split(/[\s>+~]+/).at(-1)!;
  return [...compound.replace(/::[\w-]+/g, '').matchAll(/\.([\w-]+)/g)].map((match) => match[1]!);
}

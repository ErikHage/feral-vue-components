import { readFileSync } from 'node:fs';
import * as library from '../../src';

// USAGE.md is how an app's developer, or an agent, finds the component for a need. A component
// it never names is one they will never pick, so each new component must get its place there
const components = Object.keys(library).filter((name) => /^Fr[A-Z]/.test(name));
const guide = readFileSync('USAGE.md', 'utf8');
const readme = readFileSync('README.md', 'utf8');

describe('USAGE.md', () => {
  it('finds the components', () => {
    expect(components.length).toBeGreaterThan(80);
  });

  it.each(components)('names %s', (name) => {
    expect(guide).toContain(`\`${name}\``);
  });

  it.each(components)('can send the reader to the README for %s', (name) => {
    expect(readme).toContain(`- **\`${name}\`**:`);
  });
});

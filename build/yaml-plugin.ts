import { load } from 'js-yaml';
import type { Plugin } from 'vite';

/**
 * Lets `import data from './x.yaml'` (and `import.meta.glob('*.yaml')`) return parsed data.
 * Parsing happens at build time, so js-yaml never ships to the browser. The data is emitted
 * as a JSON.parse call, which browsers parse faster than the equivalent object literal.
 */
export function yamlAsJson(): Plugin {
  return {
    name: 'yaml-as-json',
    transform(code, id) {
      if (!/\.ya?ml$/.test(id.split('?')[0]) || id.includes('?raw')) return null;
      let data: unknown;
      try {
        data = load(code);
      } catch (e) {
        this.error(`YAML error in ${id}: ${(e as Error).message}`);
      }
      return { code: `export default JSON.parse(${JSON.stringify(JSON.stringify(data))});`, map: null };
    },
  };
}

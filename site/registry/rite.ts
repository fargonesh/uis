import type { ComponentType } from 'react';
import * as UI from '@fargone/uis/rite';
import { COMPONENTS } from '../rite/data/components.ts';
import { DOCS } from '../rite/data/docs.ts';
import type { DocEntry } from '../types';

const demos = UI as unknown as Record<string, ComponentType | undefined>;

export const RITE_ENTRIES: DocEntry[] = COMPONENTS.map((c) => {
  const doc = DOCS[c.name];
  return {
    name: c.name,
    category: c.category,
    description: c.description,
    usage: doc?.usage ?? `import { ${c.name} } from '@fargone/uis/rite';\n\n<${c.name} />`,
    props: doc?.props ?? [],
    Demo: demos[`${c.name}Demo`],
  };
});

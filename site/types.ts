import type { ComponentType, ReactNode } from 'react';
import type { SystemId } from '@fargone/uis';

export type { SystemId };

export interface PropDoc {
  name: string;
  type: string;
  default?: string;
  notes?: string;
}

/** One documented component in a system. */
export interface DocEntry {
  name: string;
  category: string;
  description: string;
  usage: string;
  props: PropDoc[];
  Demo?: ComponentType;
}

/** A prebuilt, copy-pasteable block shown on the showcase page. */
export interface Block {
  id: string;
  title: string;
  blurb: string;
  /** Components the block is assembled from. */
  components: string[];
  /** Concise tsx snippet, shown and copied from the showcase. */
  code: string;
  render: () => ReactNode;
  /** Grouping on the showcase page (Marketing, Forms, App…). */
  group?: string;
}

/** A full-page example site built from one system. */
export interface Template {
  id: string;
  title: string;
  blurb: string;
  tags: string[];
  render: (onBack: () => void) => ReactNode;
}

export interface RootProps {
  dark: boolean;
  children: ReactNode;
  className?: string;
}

export interface SystemDef {
  id: SystemId;
  name: string;
  tagline: string;
  description: string;
  importPath: string;
  /** Swatches used by the site chrome to represent the system. */
  swatch: [string, string, string];
  entries: DocEntry[];
  blocks: Block[];
  templates: Template[];
  /** Wraps previews so the system's scope, fonts and palette apply. */
  Root: ComponentType<RootProps>;
}

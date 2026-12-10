/**
 * @fargone/uis: one component library, three design systems.
 *
 *   import { Button } from '@fargone/uis/rite';
 *   import { BrutalCard } from '@fargone/uis/botanical';
 *   import { Post } from '@fargone/uis/skein';
 *   import '@fargone/uis/style.css';
 *
 * Or take whole systems as namespaces from the root entry:
 *
 *   import { Rite, Botanical, Skein } from '@fargone/uis';
 */
import './styles.css';

export * as Rite from './rite/index';
export * as Botanical from './botanical/index';
export * as Skein from './skein/index';

export const SYSTEMS = ['rite', 'botanical', 'skein'] as const;
export type SystemId = (typeof SYSTEMS)[number];

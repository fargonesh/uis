import type { HTMLAttributes } from 'react';
import { cx } from '../lib/cx.ts';

export interface RiteRootProps extends HTMLAttributes<HTMLDivElement> {
  /** Force dark mode for this subtree (adds the `.dark` class). */
  dark?: boolean;
  /** Overlay rite's film grain on the viewport. */
  grain?: boolean;
  /** Paint the bone / void mesh page background. */
  page?: boolean;
}

/**
 * Scope for rite: sets data-ui="rite" so rite typography (Archivo, IBM Plex
 * Mono, EB Garamond) applies, optionally with dark mode, grain and page mesh.
 */
export function RiteRoot({ dark, grain, page, className, children, ...rest }: RiteRootProps) {
  return (
    <div data-ui="rite" className={cx(dark && 'dark', grain && 'rite-grain', page && (dark ? 'mesh-page-dark' : 'mesh-page'), className)} {...rest}>
      {children}
    </div>
  );
}

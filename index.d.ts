/**
 * Type definitions for is-glob
 * 
 * Adds TypeScript support to the is-glob package
 */

interface IsGlobOptions {
  strict?: boolean;
}

declare function isGlob(pattern: string, options?: IsGlobOptions): boolean;

export = isGlob;

import { createRequire } from "node:module";

/**
 * The version of the package, and so of both programs in it.
 *
 * Read from `package.json`, the one place a release changes and the one file npm always ships. It is one
 * level up from here whether this runs from `src/` or, compiled, from `dist/`.
 */
export const VERSION: string = createRequire(import.meta.url)("../package.json").version;

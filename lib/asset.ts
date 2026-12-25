/** Set when the site lives below a domain root, as on GitHub Pages. */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
/** Address of a file in /public. next/link and next/image add the base path themselves; plain tags need this. */
export const asset = (path: string) => `${basePath}${path}`;

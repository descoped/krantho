/**
 * Route patterns as file names, for the `routes/` directory of SEO
 * definitions: `/services/strategic/*` ↔ `services__strategic____WILD__`.
 */

/** Encode a URL pattern as a file name */
export function encodeRouteSlug(pattern: string): string {
  return trimSlashes(pattern)
    .replace(/\*\*/g, '__GLOB__')
    .replace(/\*/g, '__WILD__')
    .replace(/\//g, '__')
}

/** Decode a file name back to its URL pattern */
export function decodeRouteSlug(slug: string): string {
  // Replace sentinels before path separators — sentinels contain '__' which
  // the path-separator regex would otherwise split.
  const restored = slug
    .replace(/__GLOB__/g, '**')
    .replace(/__WILD__/g, '*')
    .replace(/__/g, '/')
  return `/${restored}`
}

/** `value` without its leading and trailing slashes, in linear time */
function trimSlashes(value: string): string {
  let start = 0
  let end = value.length
  while (start < end && value[start] === '/') start++
  while (end > start && value[end - 1] === '/') end--
  return value.slice(start, end)
}

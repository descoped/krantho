/** Whether a link leaves krantho.com: an http(s) URL whose host is not krantho.com */
export function isExternalLink(href: string): boolean {
  if (!/^https?:\/\//.test(href)) return false
  const host = URL.parse(href)?.hostname
  return host !== undefined && host !== 'krantho.com'
}

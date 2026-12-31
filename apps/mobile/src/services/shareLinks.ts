const WEBSITE_URL = (
  import.meta.env.VITE_WEBSITE_URL || 'https://alfatawa.vercel.app'
).replace(/\/+$/, '')

export function getFatwaShareUrl(slug: string): string {
  return new URL(`/fatwas/${encodeURIComponent(slug)}`, WEBSITE_URL).toString()
}

export function getProgramShareUrl(slug: string): string {
  return new URL(`/youtube/${encodeURIComponent(slug)}`, WEBSITE_URL).toString()
}

export function getEpisodeShareUrl(slug: string, number: number): string {
  return new URL(
    `/youtube/${encodeURIComponent(slug)}/${number}`,
    WEBSITE_URL,
  ).toString()
}

export function getAppRouteFromUrl(rawUrl: string): string | null {
  let url: URL

  try {
    url = new URL(rawUrl)
  } catch {
    return null
  }

  if (url.origin !== new URL(WEBSITE_URL).origin) return null

  if (/^\/fatwas\/[^/]+\/?$/.test(url.pathname)) {
    return url.pathname
  }

  if (/^\/youtube\/[^/]+(?:\/\d+)?\/?$/.test(url.pathname)) {
    return url.pathname
  }

  return null
}

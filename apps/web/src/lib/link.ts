import type { LinkProps } from '@tanstack/react-router'

/**
 * Split a stored href into TanStack `Link` props.
 *
 * The data modules carry hrefs as single strings with the fragment baked in
 * (`"/about#vision"`), which is what Next's `Link` took. TanStack wants the
 * path and the fragment as separate props, so this does the split at the call
 * site and keeps the data modules untouched.
 *
 * `to` is cast because those hrefs are plain strings: route-path type checking
 * can't survive stringly-typed data without rewriting all nine data modules to
 * use typed route literals. The cast is deliberately confined to this one
 * function, so a bad href fails as a 404 at runtime rather than at build time.
 */
export function linkProps(href: string): Pick<LinkProps, 'to' | 'hash'> {
  const [to, hash] = href.split('#')
  return { to: to as LinkProps['to'], hash }
}

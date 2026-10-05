import { cn } from '@/lib/utils'

import type { ComponentPropsWithoutRef } from 'react'

type ImageProps = Omit<
  ComponentPropsWithoutRef<'img'>,
  'loading' | 'fetchPriority'
> & {
  /**
   * Stretch to fill the nearest positioned ancestor, the way `next/image`'s
   * `fill` does. Call sites pair it with `object-cover`.
   */
  fill?: boolean
  /**
   * Load eagerly at high priority instead of lazily — for above-the-fold art
   * such as the header logo and the first hero slide.
   */
  priority?: boolean
}

/**
 * Drop-in stand-in for `next/image`, keeping the same props so the migrated
 * call sites read unchanged. There is no resizing pipeline behind it: Vite
 * serves `public/` verbatim, so this renders a plain `<img>` and only carries
 * over the loading semantics that `next/image` gave us for free.
 */
export function Image({
  fill,
  priority,
  className,
  alt,
  ...props
}: ImageProps) {
  return (
    <img
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding={priority ? 'sync' : 'async'}
      className={cn(fill && 'absolute inset-0 h-full w-full', className)}
      {...props}
    />
  )
}

export default Image

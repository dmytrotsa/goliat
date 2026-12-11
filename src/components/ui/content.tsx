import Image from 'next/image'
import { Fragment, type ComponentProps } from 'react'
import type { Media } from '@/payload-types'
import { siteOrigin } from '@/lib/environment'

export function lines(value: string) {
  return value.split('\n').map((line, index) => index ? <Fragment key={index}><br />{' '}{line}</Fragment> : line)
}

export function Paragraph({ value, className }: { value?: string | null, className?: string }) {
  return value ? <p className={className}>{lines(value)}</p> : null
}

type PictureProps = Omit<ComponentProps<typeof Image>, 'src' | 'alt' | 'width' | 'height'> & {
  image?: number | Media | null,
  alt?: string,
  width?: number,
  height?: number,
}

export function mediaUrl(image?: number | Media | null) {
  if (typeof image !== 'object' || !image?.url) return undefined
  const origin = siteOrigin()
  const url = new URL(image.url, origin)
  return url.origin === origin ? url.pathname + url.search : url.href
}

export function Picture({ image, alt, width, height, ...props }: PictureProps) {
  const src = mediaUrl(image)
  if (typeof image !== 'object' || !image || !src) return null
  return <Image {...props} src={src} alt={alt ?? image.alt} {...(props.fill ? {} : {
    width: width ?? image.width ?? 800,
    height: height ?? image.height ?? 480,
  })} />
}

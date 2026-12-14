import config from '@payload-config'
import { generatePageMetadata, RootPage } from '@payloadcms/next/views'
import { importMap } from '../importMap.js'

type AdminProps = Parameters<typeof RootPage>[0]

export default function Page({ params, searchParams }: Pick<AdminProps, 'params' | 'searchParams'>) {
  return RootPage({ config, params, searchParams, importMap })
}

export function generateMetadata({ params, searchParams }: Pick<AdminProps, 'params' | 'searchParams'>) {
  return generatePageMetadata({ config, params, searchParams })
}

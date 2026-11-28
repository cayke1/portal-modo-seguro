import createMDX from '@next/mdx'
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: '/live', destination: '/fechamento', permanent: true }]
  },
}

const withMDX = createMDX({})

export default withMDX(nextConfig)

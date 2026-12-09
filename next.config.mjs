/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Keep hydration independent of the development debug WebSocket.
    reactDebugChannel: false,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig

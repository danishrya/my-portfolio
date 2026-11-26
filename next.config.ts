/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ['192.168.90.116'],
  async redirects() {
    return [
      {
        source: '/keahlian',
        destination: '/tentang#keahlian',
        permanent: true,
      },
    ]
  },
}

export default nextConfig

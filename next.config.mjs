/**
 * Next.js config.
 * Static export so the site can be served from any static host.
 */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
}
export default nextConfig

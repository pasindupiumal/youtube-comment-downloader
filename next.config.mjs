/** Fully static export: the `out/` folder runs on Vercel, Cloudflare or any static host. */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;

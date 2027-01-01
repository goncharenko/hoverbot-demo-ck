import { fileURLToPath } from "node:url"

/** @type {import('next').NextConfig} */
const nextConfig = {
  // No `env` block here on purpose. demo1 pinned NEXT_PUBLIC_GA_ID in next.config and it
  // shadowed the Vercel dashboard variable, so the deployed site could not be reconfigured
  // without a code change. Read NEXT_PUBLIC_* straight from process.env instead.
  transpilePackages: ["hoverbot-demo-kit"],
  // Pin the Turbopack root explicitly so inference can't walk up past node_modules/next
  // and pick a parent directory as the workspace root when this repo is checked out
  // under a nested work directory.
  turbopack: {
    root: fileURLToPath(new URL(".", import.meta.url)),
  },
}
export default nextConfig

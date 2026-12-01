/** @type {import('next').NextConfig} */
const nextConfig = {
  // Use Vercel's native Next.js deployment. Do not use output: "export";
  // the project includes generated Open Graph image routes.
  images: { unoptimized: true }
};
export default nextConfig;

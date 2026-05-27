/** @type {import('next').NextConfig} */
module.exports = {
  reactStrictMode: true,
  // Strategy 3 is pure classic SSR — no static optimization on dynamic routes.
  images: { unoptimized: true }, // skip next/image optimization for comparison
};

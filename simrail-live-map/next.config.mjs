/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      // Station thumbnails served by SimRail.
      { protocol: 'https', hostname: 'api1.aws.simrail.eu' },
      // Steam avatars.
      { protocol: 'https', hostname: 'avatars.steamstatic.com' },
      { protocol: 'https', hostname: 'avatars.akamai.steamstatic.com' },
      { protocol: 'https', hostname: 'steamcdn-a.akamaihd.net' },
    ],
  },
};

export default nextConfig;

// Makes `getCloudflareContext()` and bindings work in `next dev`.
// Guarded so a plain `next build` in CI without wrangler still succeeds.
if (process.env.NODE_ENV === 'development') {
  try {
    const { initOpenNextCloudflareForDev } = await import('@opennextjs/cloudflare');
    await initOpenNextCloudflareForDev();
  } catch {
    // @opennextjs/cloudflare not installed yet — plain Next dev still works.
  }
}

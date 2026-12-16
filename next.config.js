// Duplicate Supabase blog posts merged into one canonical post (old slug -> kept slug),
// and retired posts (old slug -> absolute path starting with '/', e.g. '/industries/insurance-agents').
// Also excluded from the sitemap, RSS, llms.txt and the blog index.
const mergedBlogPosts = require('./lib/mergedBlogPosts.json');

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Redirect trailing slashes
  trailingSlash: false,

  // Allow external image domains (dynamic blog images)
  images: {
    // Vercel Hobby image-optimisation quota hit 2026-10-11 (/_next/image returned 402, logo broken sitewide): serve originals.
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.outrank.so',
      },
      {
        protocol: 'https',
        hostname: 'cdnimg.co',
      },
      {
        protocol: 'https',
        hostname: '*.supabase.co',
      },
    ],
  },

  // Security headers
  async headers() {
    // Content Security Policy - allows necessary external resources
    const cspHeader = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://googleads.g.doubleclick.net https://connect.facebook.net https://analytics.ahrefs.com https://www.youtube.com https://s.ytimg.com https://platform.twitter.com https://cdn.syndication.twimg.com https://assets.calendly.com https://assets.apollo.io https://*.clarity.ms https://static.cloudflareinsights.com",
      "style-src 'self' 'unsafe-inline' https://assets.calendly.com",
      "img-src 'self' data: https: blob:",
      "font-src 'self' data:",
      "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com https://calendly.com https://platform.twitter.com https://syndication.twitter.com https://www.facebook.com https://ai-slop-checker-by-dooza.vercel.app",
      "connect-src 'self' https://www.googletagmanager.com https://www.google-analytics.com https://www.google.com https://ad.doubleclick.net https://googleads.g.doubleclick.net https://analytics.ahrefs.com https://www.facebook.com https://connect.facebook.net https://*.supabase.co https://syndication.twitter.com https://accounts.dooza.ai https://calendly.com https://assets.apollo.io https://*.apollo.io https://*.clarity.ms https://cloudflareinsights.com https://www.googleadservices.com https://*.googleadservices.com https://aplo-evnt.com",
      "media-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self' https://www.facebook.com",
      "frame-ancestors 'none'",
      "upgrade-insecure-requests",
    ].join('; ');

    // Customer design previews in public/preview (built by Dooza's fulfilment agent):
    // allow Google Fonts, and keep them out of search with noindex.
    // Sales demo pages in public/demo (static, sample data, noindex): inline script + Google Fonts.
    const demoCspHeader = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "img-src 'self' data: https:",
      "font-src 'self' data: https://fonts.gstatic.com",
      "object-src 'none'",
      "base-uri 'self'",
      "frame-ancestors 'none'",
    ].join('; ');

    const previewCspHeader = [
      "default-src 'self'",
      "script-src 'self'",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
      "img-src 'self' data: https:",
      "font-src 'self' data: https://fonts.gstatic.com",
      "object-src 'none'",
      "base-uri 'self'",
      "frame-ancestors 'none'",
      "upgrade-insecure-requests",
    ].join('; ');

    // Relaxed CSP for /voice/* demo pages only: the embedded voice widget
    // loads its script from unpkg and streams audio over the ElevenLabs
    // websocket, and needs microphone access. Kept off the rest of the site.
    const voiceCspHeader = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' blob: https://unpkg.com https://*.elevenlabs.io",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https: blob:",
      "font-src 'self' data:",
      "connect-src 'self' https://*.elevenlabs.io wss://*.elevenlabs.io",
      "media-src 'self' blob: https://*.elevenlabs.io",
      "worker-src 'self' blob:",
      "object-src 'none'",
      "base-uri 'self'",
      "frame-ancestors 'none'",
      "upgrade-insecure-requests",
    ].join('; ');

    return [
      {
        // Everything except /voice/* keeps the strict site-wide policy
        source: '/:path((?!voice|preview).*)',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: cspHeader,
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload',
          },
        ],
      },
      {
        source: '/takeoff',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400' },
        ],
      },
      {
        source: '/takeoff/:path*',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=300, s-maxage=3600, stale-while-revalidate=86400' },
        ],
      },
      {
        source: '/demo/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: demoCspHeader },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
        ],
      },
      {
        source: '/preview/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: previewCspHeader },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains; preload' },
        ],
      },
      {
        source: '/voice/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: voiceCspHeader,
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(self), geolocation=()',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=31536000; includeSubDomains; preload',
          },
        ],
      },
      {
        // Cloudflare staging hosts only (next.dooza.ai, *.workers.dev): keep them out of the index.
        // Host match is anchored (^...$), so www.dooza.ai and dooza.ai never get this header.
        // Static assets on these hosts get the same header from public/_headers.
        source: '/:path*',
        has: [{ type: 'host', value: '(?:next\\.dooza\\.ai|.+\\.workers\\.dev)' }],
        headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
      },
    ];
  },

  // Clean URLs for the static voice demo pages in public/voice
  async rewrites() {
    return [
      {
        source: '/voice/:slug',
        destination: '/voice/:slug/index.html',
      },
      {
        source: '/demo/:slug',
        destination: '/demo/:slug/index.html',
      },
    ];
  },

  // Redirects
  async redirects() {
    return [
      {
        // Apex -> www (was a Vercel domain redirect; on Cloudflare it lives here). Must stay first.
        source: '/:path*',
        has: [{ type: 'host', value: 'dooza.ai' }],
        destination: 'https://www.dooza.ai/:path*',
        permanent: true,
      },
      {
        // One Crew page (Sibi 2026-10-22 16:28): the homepage is the Dooza Crew landing
        source: '/crew',
        destination: '/',
        permanent: true,
      },
      {
        // Nav = 2 sections (Sibi 2026-10-25 08:26): old pages removed, 301 to the nearest live page
        source: '/industries',
        destination: '/',
        permanent: true,
      },
      {
        source: '/industries/insurance-agents',
        destination: '/insurance-agents',
        permanent: true,
      },
      {
        source: '/industries/dispatchers',
        destination: '/truck-dispatchers',
        permanent: true,
      },
      {
        source: '/industries/real-estate',
        destination: '/',
        permanent: true,
      },
      {
        source: '/industries/law-firms',
        destination: '/',
        permanent: true,
      },
      {
        source: '/industries/customer-support',
        destination: '/',
        permanent: true,
      },
      {
        source: '/ai-solutions-for-business',
        destination: '/',
        permanent: true,
      },
      {
        source: '/grow',
        destination: '/',
        permanent: true,
      },
      {
        source: '/grow/:path*',
        destination: '/',
        permanent: true,
      },
      {
        source: '/generative-engine-optimization',
        destination: '/',
        permanent: true,
      },
      {
        source: '/ai-admin-assistant',
        destination: '/pricing',
        permanent: true,
      },
      {
        // Customer previews use relative asset paths, so send them to index.html
        source: '/preview/:slug',
        destination: '/preview/:slug/index.html',
        permanent: false,
      },
      {
        source: '/workforce',
        destination: '/',
        permanent: true,
      },
      {
        source: '/press',
        destination: '/brand#press',
        permanent: false,
      },
      {
        // AI receptionist retired 2026-10-09, offer back 2026-10-21 ($149): retired URLs now point to the matching receptionist page
        source: '/industries/trades',
        destination: '/garage-door-answering-service',
        permanent: true,
      },
      {
        source: '/industries/property-management',
        destination: '/',
        permanent: true,
      },
      {
        source: '/industries/salons',
        destination: '/ai-receptionist',
        permanent: true,
      },
      {
        source: '/industries/hvac',
        destination: '/hvac-answering-service',
        permanent: true,
      },
      {
        source: '/industries/contractors',
        destination: '/hvac-answering-service',
        permanent: true,
      },
      {
        source: '/agents',
        destination: '/',
        permanent: true,
      },
      {
        source: '/workflow',
        destination: '/',
        permanent: true,
      },
      {
        source: '/studio',
        destination: '/',
        permanent: true,
      },
      {
        source: '/agent-builder',
        destination: '/',
        permanent: true,
      },
      {
        source: '/deployment',
        destination: '/',
        permanent: true,
      },
      {
        source: '/blog/better-than-marblism',
        destination: '/marblism-alternatives',
        permanent: true,
      },
      {
        source: '/blog/better-than-sintra-ai',
        destination: '/sintra-alternatives',
        permanent: true,
      },
      {
        source: '/blog/better-than-sintra-ai-agents',
        destination: '/sintra-alternatives',
        permanent: true,
      },
      {
        source: '/blog/how-to-automate-your-business-with-ai',
        destination: '/blog/automate-business-processes',
        permanent: true,
      },
      {
        source: '/blog/how-much-does-an-ai-employee-cost',
        destination: '/blog/ai-staffing',
        permanent: true,
      },
      {
        source: '/blog/ai-answering-service-for-business',
        destination: '/ai-receptionist',
        permanent: true,
      },
      {
        source: '/ai-answering-service-for-small-business',
        destination: '/ai-receptionist',
        permanent: true,
      },
      {
        source: '/features',
        destination: '/workforce',
        permanent: true,
      },
      {
        source: '/customer-service-outsourcing-for-small-business',
        destination: '/blog/customer-service-outsourcing-for-small-business',
        permanent: true,
      },
      {
        source: '/blog/10-best-ai-agents-for-business',
        destination: '/blog/best-ai-agents-for-business',
        permanent: true,
      },
      {
        source: '/blog/automate-invoice-management-with-ai',
        destination: '/ai-automation-examples',
        permanent: true,
      },
      ...Object.entries(mergedBlogPosts).map(([from, to]) => ({
        source: `/blog/${from}`,
        destination: to.startsWith('/') ? to : `/blog/${to}`,
        permanent: true,
      })),
    ];
  },
};

module.exports = nextConfig;

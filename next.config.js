/** @type {import('next').NextConfig} */
/** Tours taken off sale: their old URLs 301 to a live page (see src/lib/data/delisted-tours.ts). */
const DELISTED_TOURS = require('./src/lib/data/delisted-tours.json');

const CANONICAL_HOST = 'www.ctstours.co.nz';

/** Hosts that should 308 to https://www.ctstours.co.nz (same Next.js app on Render). */
const LEGACY_HOSTS = [
  'chinatravel.co.nz',
  'www.chinatravel.co.nz',
  'ctstours.co.nz', // apex → www
];
// Optional: set REDIRECT_ONRENDER_HOST=chinatravel-zloe.onrender.com if that hostname still serves this app.
if (process.env.REDIRECT_ONRENDER_HOST) {
  LEGACY_HOSTS.push(process.env.REDIRECT_ONRENDER_HOST.trim());
}

const nextConfig = {
  images: {
    loader: 'custom',
    loaderFile: './src/lib/image-loader.ts',
  },
  compress: true,
  poweredByHeader: false,
  // 服务端运行时直接 require()，不走 webpack 打包：
  // - pdfkit 自带 .afm 字体文件，走 fs.readFileSync 读取，被 webpack 打包后会 ENOENT
  // - docx 的 CJS/ESM 双模块结构在 webpack 里命名导入会全部 undefined（AlignmentType/Document/...）
  experimental: {
    serverComponentsExternalPackages: ['pdfkit', 'docx'],
  },
  async redirects() {
    const hostRedirects = LEGACY_HOSTS.map((host) => ({
      source: '/:path*',
      has: [{ type: 'host', value: host }],
      destination: `https://${CANONICAL_HOST}/:path*`,
      permanent: true,
    }));

    const pathRedirects = [
      {
        source: '/guide/china-visa-guide-for-new-zealanders',
        destination: '/china-visa-guide-for-new-zealanders',
        permanent: true,
      },
      /**
       * CTS serves travellers based in New Zealand only — the Australian market
       * is out of scope (Product Owner, 2026-08-19). The AU geo-targeted landing
       * page is retired; keep a 301 so indexed URLs land on the NZ equivalent
       * instead of 404ing.
       */
      { source: '/china-tours-from-australia', destination: '/china-tours-from-new-zealand', permanent: true },
      { source: '/china-tours-from-australia/', destination: '/china-tours-from-new-zealand', permanent: true },
      /**
       * 「China Discovery — Natural China」(14 天、价格与班期一直是 TBC) 下线 (Product Owner, 2026-10-12)：
       * 同一条线路的在售版本是 Signature 档的 /tours/china/signature/landscapes。
       * 保留 301，让已被索引或被外链指到旧地址的访客落到在售页，而不是 404。
       */
      { source: '/tours/china/discovery/natural-china', destination: '/tours/china/signature/landscapes', permanent: true },
      /**
       * Retired tours: every entry in src/lib/data/delisted-tours.json 301s (its tour page, the page's
       * sub-pages such as /print, and any extra retired path) to that entry's redirectTo, so indexed,
       * linked or printed-QR visitors land on a live page instead of a 404.
       */
      ...DELISTED_TOURS.flatMap((tour) =>
        [
          `/tours/${tour.destination}/${tour.tier}/${tour.slug}`,
          `/tours/${tour.destination}/${tour.tier}/${tour.slug}/:path*`,
          ...tour.extraPaths,
        ].map((source) => ({ source, destination: tour.redirectTo, statusCode: 301 })),
      ),
      { source: '/marketing-plan', destination: '/marketing/campaign', permanent: true },
      { source: '/marketing-plan/login', destination: '/marketing/campaign/login', permanent: true },
      /**
       * Spotlight hub outgrew the "october-2026" name once the roster moved to
       * Nov/Dec/2027 departures. The October campaign LPs at
       * /campaigns/october-2026/[slug] (still genuinely October-themed) are
       * untouched — this redirect matches only the exact hub path, not its children.
       */
      { source: '/campaigns/october-2026', destination: '/campaigns/spotlight', permanent: true },
      /**
       * The October 2026 campaign pages (14 and 15 October departures, both gone) only said "Sold Out" and linked to the
       * next departures. They now send visitors, ad clicks included, straight to the standard tour pages that carry those
       * departures. Query strings (utm_*, fbclid) pass through, so Meta and Google attribution survives. Ledger
       * 2026-10-19-chinatravel-site-stale-data-cleanup (approved 2026-10-20).
       */
      { source: '/campaigns/october-2026/tale-of-two-cities', destination: '/tours/china/discovery/beijing-xian', permanent: true },
      { source: '/campaigns/october-2026/shanghai-surroundings', destination: '/tours/china/discovery/shanghai-surroundings', permanent: true },
      { source: '/spotlight/october-2026', destination: '/tours/china/discovery', permanent: true },
      /** Liziba pages consolidated 2026-10-14: the standalone landmark page competed with the blog guide for the same queries (13 shared queries, 5.6k impressions / 28d). */
      { source: '/liziba-station-chongqing', destination: '/blog/liziba-station-chongqing-guide', permanent: true },
      /** Suzhou garden posts consolidated 2026-12-22 (#336): two blog guides to the same gardens (293 vs 4,367 impressions / 28d); its unique notes moved into the surviving guide. */
      { source: '/blog/suzhou-gardens-classical-beauty', destination: '/blog/suzhou-gardens-guide-nz', statusCode: 301 },
      /** Fire & Fuzz (chongqing-chengdu) was archived 2026-06-12 and will not return (PM 2026-10-13). Its campaign LPs now send visitors, ad clicks included, to the Chongqing hub. Query strings (UTM) pass through. */
      { source: '/campaigns/fire-fuzz', destination: '/chongqing-tours', permanent: true },
      { source: '/campaigns/chongqing', destination: '/chongqing-tours', permanent: true },
      /** Short URL for organic social grid (same as /marketing/campaign/social; cookie applies after redirect). */
      { source: '/campaign/social', destination: '/marketing/campaign/social', permanent: true },
      {
        source: '/tours/china/discovery/beijing-shanghai',
        destination: '/tours/china/discovery/beijing-xian',
        permanent: true,
      },
      {
        source: '/tours/china/discovery/shanghai-beyond',
        destination: '/tours/china/discovery/shanghai-surroundings',
        permanent: true,
      },
      /** Legacy WordPress /wp-content/ → /tours (backlinks cleanup for SEO) */
      {
        source: '/wp-content/:path*',
        destination: '/tours',
        permanent: true,
      },
      /** Legacy WordPress /wp-json/ → /tours (REST API cleanup) */
      {
        source: '/wp-json/:path*',
        destination: '/tours',
        permanent: true,
      },
      /** Legacy /china/ → /china-tours (old URL still indexed, 92 GSC impressions wasted) */
      { source: '/china', destination: '/china-tours', permanent: true },
      { source: '/china/', destination: '/china-tours', permanent: true },
      /** Legacy /tour/* old URL structure → correct routes (indexed by Google, returning 404) */
      { source: '/tour/two-cities', destination: '/tours/china/discovery/beijing-xian', permanent: true },
      { source: '/tour/two-cities/', destination: '/tours/china/discovery/beijing-xian', permanent: true },
      { source: '/tour/golden-china', destination: '/tours/china/discovery/essentials', permanent: true },
      { source: '/tour/golden-china/', destination: '/tours/china/discovery/essentials', permanent: true },
      { source: '/tour/china-panorama', destination: '/tours/china/signature/grand-tour', permanent: true },
      { source: '/tour/china-panorama/', destination: '/tours/china/signature/grand-tour', permanent: true },
      /** GSC top page: /tour/yunnan-delights/ — 11 clicks, 59 impressions (Yunnan tour landing) */
      { source: '/tour/yunnan-delights', destination: '/yunnan-tours', permanent: true },
      { source: '/tour/yunnan-delights/', destination: '/yunnan-tours', permanent: true },
      { source: '/tour/:path*', destination: '/china-tours', permanent: true },

      /**
       * /tools was a one-off "Phase 4" commit (2026-05-12) duplicating the
       * /travel-tools hub (live since 2026-04-08). /tools/trip-planner
       * renders the exact same TripPlanner component as /trip-planner, just
       * without SchemaMarkup — redirect both into the real, maintained hub.
       * /tools/cost-calculator is NOT a duplicate — it's the only working
       * budget calculator on the site (/travel-tools's card pointed at
       * '/travel-tools#cost-calculator', an anchor that doesn't exist, and
       * was marked "coming soon"); see tools-data.ts fix in the same commit.
       */
      { source: '/tools', destination: '/travel-tools', permanent: true },
      { source: '/tools/trip-planner', destination: '/trip-planner', permanent: true },

      /** GSC top page: /www/ — 154 clicks, 2757 impressions (legacy WP host-prefix leak) → home */
      { source: '/www', destination: '/', permanent: true },
      { source: '/www/', destination: '/', permanent: true },
      { source: '/www/:path*', destination: '/', permanent: true },

      /** GSC top page: /about/about-cts/ — 10 clicks, 391 impressions (old WP slug) → /about */
      { source: '/about/about-cts', destination: '/about', permanent: true },
      { source: '/about/about-cts/', destination: '/about', permanent: true },

      /** Semrush backlink (NZ Herald): /latest-specials/winter-getaway-hainan-island/ → /china-tours */
      { source: '/latest-specials', destination: '/china-tours', permanent: true },
      { source: '/latest-specials/', destination: '/china-tours', permanent: true },
      { source: '/latest-specials/:path*', destination: '/china-tours', permanent: true },

      /** Legacy WordPress taxonomy/feed/author/pagination archives (return 404, no SEO value) */
      { source: '/feed', destination: '/', permanent: true },
      { source: '/feed/', destination: '/', permanent: true },
      { source: '/feed/:path*', destination: '/', permanent: true },
      { source: '/comments/feed', destination: '/', permanent: true },
      { source: '/comments/feed/', destination: '/', permanent: true },
      { source: '/category/:path*', destination: '/china-tours', permanent: true },
      { source: '/tag/:path*', destination: '/china-tours', permanent: true },
      { source: '/author/:path*', destination: '/about', permanent: true },
      { source: '/page/:path*', destination: '/', permanent: true },

      /** WordPress query-string URLs — ?p=, ?page_id=, ?cat=, ?s= etc.
       *  Next.js redirects don't strip query params by default, so use `has` to match.
       *  All redirect to /china-tours (most relevant hub for former WP travel content).
       *
       *  ⚠️  source uses negative lookahead to exclude /china-tours and /tours/find,
       *  otherwise the destination would re-match these rules and cause
       *  ERR_TOO_MANY_REDIRECTS on real product chips like
       *  /tours/find?tag=hangzhou. See PR #(redirect-loop-fix).
       */
      {
        source: '/:path((?!china-tours$|tours/find$).*)',
        has: [{ type: 'query', key: 'p' }],
        destination: '/china-tours',
        permanent: true,
      },
      {
        source: '/:path((?!china-tours$|tours/find$).*)',
        has: [{ type: 'query', key: 'page_id' }],
        destination: '/china-tours',
        permanent: true,
      },
      {
        source: '/:path((?!china-tours$|tours/find$).*)',
        has: [{ type: 'query', key: 'cat' }],
        destination: '/china-tours',
        permanent: true,
      },
      {
        source: '/:path((?!china-tours$|tours/find$).*)',
        has: [{ type: 'query', key: 'tag' }],
        destination: '/china-tours',
        permanent: true,
      },
      {
        source: '/:path((?!china-tours$|tours/find$).*)',
        has: [{ type: 'query', key: 'attachment_id' }],
        destination: '/china-tours',
        permanent: true,
      },
      {
        source: '/:path((?!china-tours$|tours/find$).*)',
        has: [{ type: 'query', key: 's' }],
        destination: '/china-tours',
        permanent: true,
      },

      /**
       * Addresses Search Console reported as Not found (2026-11-27) that have one clear live replacement.
       * Tours that are only switched off in the tour catalogue are deliberately not listed: a redirect here
       * would keep hiding them if they are switched back on. chongqing-chengdu will not return (PM 2026-10-13).
       */
      { source: '/tours/china/discovery/chongqing-chengdu', destination: '/chongqing-tours', permanent: true },
      { source: '/guide/guilin-travel-guide', destination: '/guilin-travel-guide', permanent: true },
      { source: '/great-wall-of-china-travel-guide', destination: '/great-wall-travel-guide', permanent: true },
      { source: '/about/why-book-with-cts', destination: '/about', permanent: true },
      { source: '/about/contact-us', destination: '/contact', permanent: true },
      { source: '/about/contact-us/:path*', destination: '/contact', permanent: true },
      { source: '/information/download-brochures/:path*', destination: '/brochure', permanent: true },
      { source: '/download', destination: '/brochure', permanent: true },

      /** Common legacy travel-site URL shapes → /china-tours hub */
      { source: '/destinations', destination: '/china-tours', permanent: true },
      { source: '/destinations/', destination: '/china-tours', permanent: true },
      { source: '/destinations/:path*', destination: '/china-tours', permanent: true },
      { source: '/destination/:path*', destination: '/china-tours', permanent: true },
      { source: '/packages', destination: '/china-tours', permanent: true },
      { source: '/packages/', destination: '/china-tours', permanent: true },
      { source: '/packages/:path*', destination: '/china-tours', permanent: true },
      { source: '/specials', destination: '/china-tours', permanent: true },
      { source: '/specials/', destination: '/china-tours', permanent: true },
      { source: '/specials/:path*', destination: '/china-tours', permanent: true },
    ];

    return [...hostRedirects, ...pathRedirects];
  },
  async rewrites() {
    return [
      {
        source: '/campaigns/cts-china-2027',
        destination: '/campaigns/cts-china-2027.html',
      },
    ];
  },
  async headers() {
    const staticAssetCacheHeaders = process.env.NODE_ENV === 'production'
      ? [
          {
            source: '/_next/static/:path*',
            headers: [
              { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
            ],
          },
        ]
      : [];

    return [
      ...staticAssetCacheHeaders,
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
        ],
      },
      {
        source: '/images/(.*)',
        headers: [
          { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' },
        ],
      },
    ];
  },
};

module.exports = nextConfig;

// All redirects are 301 (statusCode) rather than Next's default 308.
const moved = (source, destination) => ({ source, destination, statusCode: 301 });

// Target policy, report-only for now (see headers() below).
const CSP_REPORT_ONLY = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://connect.facebook.net https://*.mindbodyonline.com https://*.healcode.com",
  "style-src 'self' 'unsafe-inline' https://*.mindbodyonline.com https://*.healcode.com",
  "img-src 'self' data: blob: https:",
  "font-src 'self' data: https://*.mindbodyonline.com",
  "connect-src 'self' https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://*.doubleclick.net https://www.google.com https://*.facebook.com https://connect.facebook.net https://*.mindbodyonline.com https://*.healcode.com",
  "frame-src https://*.mindbodyonline.com https://*.healcode.com https://www.google.com https://maps.google.com https://www.facebook.com https://*.doubleclick.net https://www.googletagmanager.com",
  "form-action 'self' https://*.mindbodyonline.com",
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Do not advertise the framework in an X-Powered-By header.
  poweredByHeader: false,
  // Trailing slashes are stripped with a 301 in middleware.ts instead of
  // Next's default 308.
  skipTrailingSlashRedirect: true,
  // Blog pages read content/blog at runtime when they regenerate (ISR), so the
  // MDX files must ship with those serverless functions.
  outputFileTracingIncludes: {
    "/blog": ["./content/blog/**/*"],
    "/blog/[slug]": ["./content/blog/**/*"],
    "/blog/page/[page]": ["./content/blog/**/*"],
    "/sitemap.xml": ["./content/blog/**/*"],
    "/llms-full.txt": ["./content/blog/**/*"],
  },
  // No remote image hosts: real studio media lives in /public/media (see
  // lib/media.ts and scripts/import_media.py).
  // Security headers on every response. The full Content-Security-Policy runs
  // in report-only mode first: MindBody's widgets load third-party scripts and
  // frames that cannot be verified from the build sandbox. Check the browser
  // console on the preview for violations, then promote it to enforcing.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=(), usb=(), browsing-topics=()",
          },
          // Enforced: safe directives that cannot break third-party embeds.
          {
            key: "Content-Security-Policy",
            value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; upgrade-insecure-requests",
          },
          { key: "Content-Security-Policy-Report-Only", value: CSP_REPORT_ONLY },
        ],
      },
    ];
  },
  async redirects() {
    return [
      // Bare domain to the canonical www host. Also add the bare domain to the
      // Vercel project (Settings > Domains) so requests reach this rule.
      {
        source: "/:path*",
        has: [{ type: "host", value: "bodiesandpilates.com" }],
        destination: "https://www.bodiesandpilates.com/:path*",
        statusCode: 301,
      },

      // Legacy Wix URLs
      // Instagram bio short link: pretty URL for the bio that lands on the
      // schedule with Instagram attribution baked in. Temporary (307) on
      // purpose, so a real /start landing page can take this path later.
      {
        source: "/start",
        destination: "/schedule?utm_source=instagram&utm_medium=bio&utm_campaign=bio-link",
        statusCode: 307,
      },
      moved("/bookings", "/schedule"),
      moved("/book-online", "/schedule"),
      moved("/faqs", "/faq"),
      moved("/post/:slug", "/blog/:slug"),
      moved("/blog/what-is-reformer-pilates-beginners-guide", "/blog/what-is-reformer-pilates"),
      // Alternate slugs used in the owner's blog drafts; the index slugs are canonical.
      moved("/blog/what-to-look-for-in-a-pilates-studio", "/blog/7-things-to-look-for-in-a-pilates-studio"),
      moved("/blog/what-happens-in-your-first-pilates-class", "/blog/your-first-pilates-class-minute-by-minute"),
      moved("/blog/how-long-until-you-see-results-from-pilates", "/blog/how-often-should-you-do-pilates"),
      // Copy audit (2026-10-14): merged, folded, or cut posts.
      moved("/blog/how-long-until-pilates-results", "/blog/how-often-should-you-do-pilates"),
      moved("/blog/do-you-need-to-be-flexible-to-start-pilates", "/blog/what-is-reformer-pilates"),
      moved("/blog/can-i-do-pilates-while-pregnant", "/faq"),

      // Pricing normalization (old Wix pricing slugs). Uppercase and trailing
      // slash variants (/Pricing, /pricing/) are handled by middleware.ts.
      moved("/plans-pricing", "/pricing"),
      moved("/pricing-plans", "/pricing"),
      moved("/pricing-plans/:path*", "/pricing"),
      moved("/category/all-products", "/pricing"),

      // Consolidated pages (no doorway pages, one team section)
      moved("/classes/reformer", "/classes"),
      // Class lineup change (December 2026): five group classes replaced
      // Beginner, Full Body, Flexibility, and Abs and Assets. "fullbody" was
      // the real slug; "full-body" covers the hyphenated form.
      moved("/classes/beginner", "/classes"),
      moved("/classes/fullbody", "/classes"),
      moved("/classes/full-body", "/classes"),
      moved("/classes/flexibility", "/classes"),
      moved("/classes/abs-and-assets", "/classes"),
      moved("/instructors", "/about#team"),
      moved("/instructors/:slug", "/about#team"),
      moved("/locations", "/about#neighborhoods"),
      moved("/locations/:slug", "/about#neighborhoods"),

      // About is hidden for now (owner request, October 29, 2026) while new
      // photos and bios are prepared. Temporary (307), so search engines keep
      // the URL. To restore: delete this rule and re-add About to NAV_LINKS
      // (components/layout/header.tsx), quickLinks (footer.tsx), app/sitemap.ts
      // and lib/llms.ts. The page source in app/about/ is unchanged.
      { source: "/about", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;

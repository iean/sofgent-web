/** @type {import('next').NextConfig} */
const securityHeaders = [
   { key: "X-Content-Type-Options", value: "nosniff" },
   { key: "X-Frame-Options", value: "SAMEORIGIN" },
   { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
   { key: "X-DNS-Prefetch-Control", value: "on" },
   {
      key: "Strict-Transport-Security",
      value: "max-age=63072000; includeSubDomains; preload",
   },
   {
      key: "Permissions-Policy",
      value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
   },
];

const noIndexHeader = [{ key: "X-Robots-Tag", value: "noindex, nofollow" }];

const nextConfig = {
   // Remove framework disclosure (drops the X-Powered-By: Next.js header)
   poweredByHeader: false,
   // getFallbackServices() reads these files with fs at request time. Next traces
   // them for the pages but not for the sitemap route, so revalidation fails with ENOENT.
   outputFileTracingIncludes: {
      "/sitemap.xml": ["./app/data/services/**/*"],
   },
   images: {
      remotePatterns: [
         {
            protocol: 'https',
            hostname: 'images.unsplash.com',
         },
         {
            protocol: 'https',
            hostname: 'cdn.sanity.io',
         },
      ],
   },
   // Service pages moved to URLs that name what they sell. /services/system-integration keeps
   // its URL and now describes system integration.
   async redirects() {
      return [
         {
            source: "/services/saas-micro-saas-solutions",
            destination: "/services/ai-knowledge-base",
            permanent: true,
         },
         {
            source: "/services/custom-software-development",
            destination: "/services/ai-enabled-custom-crm",
            permanent: true,
         },
      ];
   },
   async headers() {
      return [
         // Baseline security headers on every route
         { source: "/:path*", headers: securityHeaders },
         // Keep the CMS admin + embedded Sanity Studio out of search indexes
         { source: "/admin", headers: noIndexHeader },
         { source: "/studio/:path*", headers: noIndexHeader },
      ];
   },
};

export default nextConfig;

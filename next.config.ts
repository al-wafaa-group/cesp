import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Keep the addresses of the previous version of the site working.
  async redirects() {
    const oldPage = (value: string) => ({
      source: "/page.php",
      has: [{ type: "query" as const, key: "p", value }],
    });
    return [
      { ...oldPage("post-(?<post>.*)"), destination: "/blog/:post", permanent: true },
      { ...oldPage("(?<name>[a-z-]+)"), destination: "/:name", permanent: true },
      { source: "/page.php", destination: "/about", permanent: true },
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/projects.html", destination: "/projects", permanent: true },
    ];
  },
};

export default nextConfig;

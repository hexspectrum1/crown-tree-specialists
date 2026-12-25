import type { NextConfig } from "next";

const immutable = [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }];

/** Static export for GitHub Pages: no server, so no quote API, headers or live image resizing. See README. */
const pages = process.env.NEXT_PUBLIC_STATIC === "1";
const deviceSizes = [420, 640, 828, 1080, 1280, 1600, 1920, 2560];

const staticConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  images: { loader: "custom", loaderFile: "./lib/static-image-loader.ts", deviceSizes, imageSizes: [256], qualities: [75, 82] },
};

const serverConfig: NextConfig = {
  // Files ending in .api.ts exist only in this build.
  pageExtensions: ["tsx", "ts", "api.ts"],
  images: { formats: ["image/avif", "image/webp"], qualities: [75, 82], deviceSizes },
  async headers() {
    return [
      // Hero frames never change in place: re-export into a new folder if the film is ever replaced.
      { source: "/:dir(hero|footer)/:path*", headers: immutable },
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
        ],
      },
    ];
  },
};

export default pages ? { ...staticConfig, pageExtensions: ["tsx", "ts"] } : serverConfig;

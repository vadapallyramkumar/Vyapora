/** @type {import('next').NextConfig} */

/** GitHub Pages project path for vadapallyramkumar/Vyapora. */
const PAGES_BASE_PATH = "/Vyapora";

function normalizeBasePath(value: string | undefined): string {
  if (!value) return "";
  const trimmed = value.trim().replace(/\/+$/, "");
  if (!trimmed || trimmed === "/") return "";
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

const basePath = normalizeBasePath(
  process.env.NEXT_PUBLIC_BASE_PATH ??
    (process.env.NODE_ENV === "production" ? PAGES_BASE_PATH : "")
);

const nextConfig = {
  output: "export",

  images: {
    unoptimized: true,
  },

  trailingSlash: true,

  basePath,
  assetPrefix: basePath ? `${basePath}/` : undefined,

  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },

  async rewrites() {
    return [
      {
        source: "/v1/:path*",
        destination: "https://ecomm-api-pue0.onrender.com/v1/:path*",
      },
    ];
  },
};

module.exports = nextConfig;

import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const cspHeader = `
    default-src 'self';
    script-src 'self'${isDev ? " 'unsafe-eval'" : ""} 'unsafe-inline';
    style-src 'self' 'unsafe-inline';
    img-src 'self' blob: data: https://sonarcloud.io https://shields.io https://img.shields.io;
    font-src 'self';
    object-src 'none';
    base-uri 'self';
    form-action 'self';
    frame-ancestors 'none';
    upgrade-insecure-requests;
`;

const nextConfig: NextConfig = {
  reactCompiler: true,
  experimental: {
    globalNotFound: true,
  },
  headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value: cspHeader.replaceAll("\n", ""),
          },
        ],
      },
    ];
  },
  redirects() {
    return [
      {
        source: "/pt/experience/:path*",
        destination: "/pt/experiencia/:path*",
        permanent: false,
      },
      {
        source: "/en/experiencia/:path*",
        destination: "/en/experience/:path*",
        permanent: false,
      },
      {
        source: "/pt/education/:path*",
        destination: "/pt/formacao-academica/:path*",
        permanent: false,
      },
      {
        source: "/en/formacao-academica/:path*",
        destination: "/en/education/:path*",
        permanent: false,
      },
      {
        source: "/pt/skills/:path*",
        destination: "/pt/competencias/:path*",
        permanent: false,
      },
      {
        source: "/en/competencias/:path*",
        destination: "/en/skills/:path*",
        permanent: false,
      },
      {
        source: "/pt/recommendations/:path*",
        destination: "/pt/recomendacoes/:path*",
        permanent: false,
      },
      {
        source: "/en/recomendacoes/:path*",
        destination: "/en/recommendations/:path*",
        permanent: false,
      },
    ];
  },
  rewrites() {
    return {
      afterFiles: [
        {
          source: "/pt/experiencia/:path*",
          destination: "/pt/experience/:path*",
        },
        {
          source: "/pt/formacao-academica/:path*",
          destination: "/pt/education/:path*",
        },
        {
          source: "/pt/competencias/:path*",
          destination: "/pt/skills/:path*",
        },
        {
          source: "/pt/recomendacoes/:path*",
          destination: "/pt/recommendations/:path*",
        },
        {
          source: "/pt/curriculo/:path*",
          destination: "/pt/resume/:path*",
        },
      ],
    };
  },
};

export default nextConfig;

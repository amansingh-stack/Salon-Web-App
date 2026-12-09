/** @type {import('next').NextConfig} */

import "./src/schemas/env.schema.ts";

const nextConfig = {
    experimental: {
        optimizePackageImports: ["@untitledui/icons"],
    },
};

export default nextConfig;

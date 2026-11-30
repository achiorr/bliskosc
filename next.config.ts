import type { NextConfig } from "next";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

const nextConfig: NextConfig = {
  // Katalog domowy zawiera przypadkowy package-lock.json, przez co Turbopack
  // wykrywał roota poza repo. Przypinamy go na sztywno do folderu projektu.
  turbopack: {
    root: dirname(fileURLToPath(import.meta.url)),
  },
};

export default nextConfig;

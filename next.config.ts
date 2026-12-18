import fs from "node:fs";
import path from "node:path";
import type { NextConfig } from "next";

function photoVersionSearch(filename: string): string {
  const filePath = path.join(process.cwd(), "public", "photo", filename);
  const stat = fs.statSync(filePath);
  return `?v=${Math.round(stat.mtimeMs)}-${stat.size}`;
}

const nextConfig: NextConfig = {
  images: {
    localPatterns: [
      { pathname: "**", search: "" },
      { pathname: "/photo/DAQ.jpeg", search: photoVersionSearch("DAQ.jpeg") },
      { pathname: "/photo/EPT.jpeg", search: photoVersionSearch("EPT.jpeg") },
    ],
  },
};

export default nextConfig;

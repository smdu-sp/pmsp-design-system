import { defineConfig } from "tsup";
import path from "node:path";

export default defineConfig({
  entry: {
    index: "src/components/index.ts",
    core: "src/components/core/index.ts",
    cipa: "src/components/cipa/index.ts",
    intranet: "src/components/intranet/index.ts",
    "sistema-caf": "src/components/sistema-caf/index.ts",
  },
  format: ["esm", "cjs"],
  dts: true,
  sourcemap: true,
  clean: true,
  treeshake: true,
  splitting: false,
  external: [
    "react",
    "react-dom",
    "next",
    "next/link",
    "next/image",
    "next/navigation",
    "lucide-react",
    "framer-motion",
    "sonner",
    "tesseract.js",
  ],
  esbuildOptions(options) {
    options.alias = {
      "@": path.resolve(__dirname, "./src"),
    };
  },
});

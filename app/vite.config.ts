import fs from "fs";
import path from "path";
import { defineConfig, transformWithEsbuild, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import viteTsconfigPaths from "vite-tsconfig-paths";
import svgr from "vite-plugin-svgr";
import commonjs from "vite-plugin-commonjs";
import { sentryVitePlugin } from "@sentry/vite-plugin";
import { nodePolyfills } from "vite-plugin-node-polyfills";
import { getThemeVariables } from "antd/dist/theme";
import { theme } from "./src/lib/design-system/theme";

const firebaseShim = (mod: string) => path.resolve(__dirname, `src/shims/firebase/${mod}.ts`);

// Either this with vite.config.mjs file or non top-level-import like below
// import { viteStaticCopy } from "vite-plugin-static-copy";

const config = async ({ mode }) => {
  // To Be used withing the vite.config.ts file
  process.env = { ...process.env, ...loadEnv(mode, process.cwd(), "") };

  const { viteStaticCopy } = await import("vite-plugin-static-copy");

  const generateSourcemap = process.env.VITE_GENERATE_SOURCEMAP === "true";
  // GitHub Pages project site: https://aviadgawl.github.io/aviad-interceptor/
  // Override with VITE_BASE_PATH=/ for user-site or custom domain root.
  const base = process.env.VITE_BASE_PATH || "/";

  return defineConfig({
    base,
    define: {
      global: "globalThis",
      "process.env": {
        ...loadEnv(mode, process.cwd(), "VITE_"),
        NODE_ENV: process.env.NODE_ENV,
        GITHUB_SHA: process.env.GITHUB_SHA,
      },
    },
    plugins: [
      nodePolyfills(),
      // SPA fallback for GitHub Pages (serves index.html for unknown paths via 404.html)
      {
        name: "spa-github-pages-404",
        closeBundle() {
          const outDir = path.resolve(__dirname, "build");
          const indexHtml = path.join(outDir, "index.html");
          const notFoundHtml = path.join(outDir, "404.html");
          if (fs.existsSync(indexHtml)) {
            fs.copyFileSync(indexHtml, notFoundHtml);
          }
        },
      },
      // curlconverter's browser Parser hardcodes /tree-sitter*.wasm at the origin root.
      // On GitHub Pages (base /aviad-interceptor/) that 404s — force our BASE_URL-aware shim
      // and rewrite the upstream file if it still gets pulled in.
      {
        name: "curlconverter-wasm-base-path",
        enforce: "pre",
        resolveId(source, importer) {
          const shim = path.resolve(__dirname, "src/shims/curlconverter-web-parser.ts");
          if (/curlconverter[/\\].*[/\\](webParser|Parser)\.js$/.test(source)) {
            return shim;
          }
          if (
            importer &&
            /curlconverter[/\\]/.test(importer) &&
            (source === "./Parser.js" ||
              source === "./webParser.js" ||
              source.endsWith("/Parser.js") ||
              source.endsWith("/webParser.js") ||
              source.endsWith("\\Parser.js") ||
              source.endsWith("\\webParser.js"))
          ) {
            return shim;
          }
          return null;
        },
        transform(code, id) {
          if (!/curlconverter[/\\].*[/\\]webParser\.js$/.test(id)) {
            return null;
          }
          const wasmBase = base.endsWith("/") ? base : `${base}/`;
          if (wasmBase === "/") {
            return null;
          }
          return {
            code: code
              .replace(/return\s*["']\/["']\s*\+\s*(\w+)/g, `return "${wasmBase}" + $1`)
              .replace(/["']\/tree-sitter-bash\.wasm["']/g, `"${wasmBase}tree-sitter-bash.wasm"`),
            map: null,
          };
        },
      },

      // For files which has JSX elements in .js files
      {
        name: "treat-js-files-as-jsx",
        async transform(code, id) {
          if (!id.match(/src\/.*\.js$/)) return null; // include ts or tsx for TypeScript support
          // checks for .js files containing jsx code
          return transformWithEsbuild(code, id, {
            loader: "jsx",
            jsx: "automatic",
          });
        },
      },
      react(),

      // For setting home for relative imports to `src/`
      viteTsconfigPaths(),
      commonjs(),
      svgr(),
      // To support curlconverter
      viteStaticCopy({
        targets: [
          { src: "node_modules/web-tree-sitter/tree-sitter.wasm", dest: "." },
          { src: "node_modules/curlconverter/dist/tree-sitter-bash.wasm", dest: "." },
        ],
      }),
      generateSourcemap &&
        sentryVitePlugin({
          // No authToken here: the plugin reads SENTRY_AUTH_TOKEN from the CI env.
          // A VITE_* value would be inlined into the public bundle by `define` above.
          org: "requestly",
          project: "web-app",
          sourcemaps: {
            filesToDeleteAfterUpload: ["**/*.js.map"],
          },
        }),
    ],
    resolve: {
      // { find: '@', replacement: path.resolve(__dirname, 'src') },
      // fix less import by: @import ~
      // https://github.com/vitejs/vite/issues/2185#issuecomment-784637827
      alias: [
        {
          find: /^~/,
          replacement: "",
        },
        // Local-only: redirect all Firebase SDK imports to offline stubs
        // Exact "firebase" must come before subpath aliases that Vite matches first by specificity
        { find: /^firebase$/, replacement: path.resolve(__dirname, "src/firebase.js") },
        { find: "firebase/app", replacement: firebaseShim("app") },
        { find: "firebase/auth", replacement: firebaseShim("auth") },
        { find: "firebase/firestore", replacement: firebaseShim("firestore") },
        { find: "firebase/database", replacement: firebaseShim("database") },
        { find: "firebase/storage", replacement: firebaseShim("storage") },
        { find: "firebase/functions", replacement: firebaseShim("functions") },
        { find: "@firebase/app", replacement: firebaseShim("app") },
        { find: "@firebase/auth", replacement: firebaseShim("auth") },
        { find: "@firebase/firestore", replacement: firebaseShim("firestore") },
        { find: "@firebase/database", replacement: firebaseShim("database") },
        { find: "@firebase/storage", replacement: firebaseShim("storage") },
        { find: "@firebase/functions", replacement: firebaseShim("functions") },
      ],
    },
    optimizeDeps: {
      esbuildOptions: {
        target: "esnext",
        loader: {
          ".js": "jsx",
        },
      },
    },
    css: {
      preprocessorOptions: {
        less: {
          javascriptEnabled: true,
          additionalData: "@root-entry-name: default;",
          modifyVars: { ...getThemeVariables({ dark: true }), ...theme },
        },
        scss: {
          api: "modern",
        },
      },
    },
    build: {
      outDir: "build",
      target: "esnext",
      sourcemap: generateSourcemap,
    },
    server: {
      open: false,
      port: 3000,
      fs: {
        allow: [".."],
      },
    },
  });
};

export default config;

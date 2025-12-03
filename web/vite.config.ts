import { resolve } from 'node:path';

// vite.config.js
import { type Plugin, defineConfig, searchForWorkspaceRoot } from 'vite';

// vite plugins
import tsConfigPaths from 'vite-tsconfig-paths';
import solid from 'vite-plugin-solid';
import wasm from 'vite-plugin-wasm';
import dts from 'unplugin-dts/vite'

// package
import pkg from "./package.json";

////////////////////////////////////////////////////////////////////////////////

export default defineConfig({
  plugins: [
    solid(),
    wasm(),
    tsConfigPaths(),
    dts({ bundleTypes: true, tsconfigPath: "./tsconfig.lib.json" }),
  ],
  // optimizeDeps: {
  //   include: ["../crate/pkg"]
  // },
  build: {
    target: "esnext",
    lib: {
      formats: ["es"],
      entry: resolve(__dirname, 'lib/main.ts')
    },
    rollupOptions: {
      // dependencies will be installed by the consumer,
      // so tell rollup not to bundle them with the package
      external: [
        // "wasm-physics/wasm_physics",
        // "wasm-physics/wasm_physics_bg.wasm",
        ...Object.keys(pkg["dependencies"]     || {}),
        // ...Object.keys(pkg["peerDependencies"] || {}),
        ...Object.keys(pkg["devDependencies"]  || {}),
      ],
    },
  },
  server: {
    fs: {
      // Allow serving files from one level up to the project root
      allow: ['..'],
    },
  },
})
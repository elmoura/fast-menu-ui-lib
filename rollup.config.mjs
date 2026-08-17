import { nodeResolve } from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import babel from "@rollup/plugin-babel";
import image from "@rollup/plugin-image";
import externals from "rollup-plugin-node-externals";
import del from "rollup-plugin-delete";
import postcss from "rollup-plugin-postcss";

export default {
  input: "./src/index.ts",
  plugins: [
    image(),
    del({ targets: "build/*" }),
    externals({ deps: true }),
    nodeResolve({
      extensions: [".js", ".ts", ".tsx"],
    }),
    commonjs(),
    postcss({
      config: {
        path: "./postcss.config.cjs",
      },
      minimize: true,
      modules: false,
      extract: "styles.css",
    }),
    babel({
      babelHelpers: "runtime",
      skipPreflightCheck: true,
      exclude: "*/node_modules/*",
      extensions: [".js", ".jsx", ".ts", ".tsx"],
    }),
  ],
  output: [
    { file: "build/index.cjs.js", format: "cjs", exports: "named" },
    { file: "build/index.esm.js", format: "es", exports: "named" },
  ],
};

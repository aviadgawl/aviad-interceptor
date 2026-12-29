// Replaces curlconverter's browser Parser so WASM loads under Vite's base path
// (e.g. /aviad-interceptor/ on GitHub Pages) instead of the origin root.
import Parser from "web-tree-sitter";

const base = import.meta.env.BASE_URL || "/";
const wasmBase = base.endsWith("/") ? base : `${base}/`;

await Parser.init({
  locateFile(scriptName: string) {
    return `${wasmBase}${scriptName}`;
  },
});

const Bash = await Parser.Language.load(`${wasmBase}tree-sitter-bash.wasm`);
const parser = new Parser();
parser.setLanguage(Bash);

export default parser;
export type { Parser };

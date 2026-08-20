import { register } from "node:module";
import { pathToFileURL } from "node:url";

register("./ts-resolve-loader.mjs", pathToFileURL("./scripts/"));

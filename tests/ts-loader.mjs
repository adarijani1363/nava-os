import { existsSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve as resolvePath } from "node:path";

export async function resolve(specifier, context, nextResolve) {
  if (specifier.startsWith("@/")) {
    return {
      shortCircuit: true,
      url: pathToFileURL(resolvePath(specifier.slice(2) + ".ts")).href,
    };
  }

  if (specifier.startsWith(".") && context.parentURL) {
    const candidate = new URL(`${specifier}.ts`, context.parentURL);

    if (existsSync(candidate)) {
      return { shortCircuit: true, url: candidate.href };
    }
  }

  return nextResolve(specifier, context);
}

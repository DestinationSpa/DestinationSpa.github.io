import { spawn, type ChildProcess } from "node:child_process";
import { fileURLToPath } from "node:url";
import react from "@astrojs/react";
import type { AstroIntegration } from "astro";
import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://spadestination.fr",
  integrations: [react(), typecheckInDev()],
  // Accessible depuis les autres appareils du réseau local (pour tester sur téléphone).
  server: { host: true },
});

/**
 * Pendant `npm run dev`, vérifie les types en continu (comme `npm run check`) :
 * les erreurs s'affichent dans le terminal à chaque enregistrement.
 */
function typecheckInDev(): AstroIntegration {
  let tsc: ChildProcess | undefined;
  return {
    name: "typecheck-in-dev",
    hooks: {
      "astro:server:start": () => {
        const bin = fileURLToPath(new URL("node_modules/typescript/bin/tsc", import.meta.url));
        tsc = spawn(process.execPath, [bin, "--watch", "--preserveWatchOutput"], { stdio: "inherit" });
      },
      "astro:server:done": () => {
        tsc?.kill();
      },
    },
  };
}

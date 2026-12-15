// import react from '@vitejs/plugin-react'
// import { defineConfig } from 'vite'

// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react()],
// })

import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import { execFile } from "node:child_process";

const UA =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";

// Dev-only: answers /tastedive/... by running curl, which TasteDive lets through
function tastediveCurlProxy(apiKey) {
  return {
    name: "tastedive-curl-proxy",
    configureServer(server) {
      server.middlewares.use("/tastedive", (req, res) => {
        // req.url is everything after "/tastedive", like "/api/similar?q=..."
        if (!req.url.startsWith("/api/similar?")) {
          res.statusCode = 400;
          res.end("Bad request");
          return;
        }
        if (!apiKey) {
          res.statusCode = 500;
          res.end("VITE_TASTEDIVE_KEY is not configured");
          return;
        }

        const url = new URL("https://tastedive.com" + req.url);
        url.searchParams.set("k", apiKey);
        const bin = process.platform === "win32" ? "curl.exe" : "curl";

        execFile(bin, ["-s", "-A", UA, url.toString()], { maxBuffer: 5 * 1024 * 1024 }, (err, stdout) => {
          console.log("TasteDive via curl:", err ? "curl error" : stdout.slice(0, 60));
          if (err) {
            res.statusCode = 502;
            res.end("curl failed");
            return;
          }
          // An HTML reply means Cloudflare blocked it again
          if (stdout.trim().startsWith("<")) res.statusCode = 403;
          res.setHeader("Content-Type", "application/json");
          res.end(stdout);
        });
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [react(), tastediveCurlProxy(env.VITE_TASTEDIVE_KEY)],
  };
});
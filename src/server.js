/**
 * ClearMed Zero-Dependency HTTP Server (API + Static Web UI).
 * Start with: node src/server.js (default port 3000 or PORT env var).
 */

import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { EVIDENCE_DB } from "./data/evidence-db.js";
import { verifyClaim } from "./engine/verifier.js";
import { simplifyMedicalText, buildShareableCard } from "./engine/readability.js";
import { searchPubMed } from "./engine/pubmed.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.resolve(__dirname, "../public");

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml"
};

function sendJson(res, status, data) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
    "X-Content-Type-Options": "nosniff"
  });
  res.end(body);
}

async function readJsonBody(req, maxBytes = 16384) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.length;
    if (total > maxBytes) throw new Error("PAYLOAD_TOO_LARGE");
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString("utf8");
  return raw ? JSON.parse(raw) : {};
}

export function createServer() {
  return http.createServer(async (req, res) => {
    const url = new URL(req.url || "/", "http://localhost");
    const pathname = url.pathname;

    try {
      if (req.method === "GET" && pathname === "/api/health") {
        return sendJson(res, 200, {
          status: "ok",
          service: "clearmed",
          evidenceCount: EVIDENCE_DB.length,
          languages: ["en", "ja", "es", "zh"]
        });
      }

      if (req.method === "GET" && pathname === "/api/evidence") {
        const lang = ["en", "ja", "es", "zh"].includes(url.searchParams.get("lang"))
          ? url.searchParams.get("lang")
          : "en";
        const items = EVIDENCE_DB.map((e) => ({
          id: e.id,
          category: e.category,
          verdict: e.verdict,
          riskLevel: e.riskLevel,
          claimTitle: e.claimTitle[lang] || e.claimTitle.en,
          sources: e.sources
        }));
        return sendJson(res, 200, { ok: true, count: items.length, items });
      }

      if (req.method === "POST" && pathname === "/api/verify") {
        const body = await readJsonBody(req);
        const lang = body.lang || "en";
        const result = verifyClaim(body.claim, { lang });
        if (!result.ok) return sendJson(res, 400, result);

        let pubmed = null;
        if (body.includePubMed === true) {
          pubmed = await searchPubMed(body.claim, { timeoutMs: 3500, maxResults: 3 });
        }
        const shareableCard = buildShareableCard(result, lang);
        return sendJson(res, 200, { ...result, shareableCard, pubmed });
      }

      if (req.method === "POST" && pathname === "/api/simplify") {
        const body = await readJsonBody(req);
        const result = simplifyMedicalText(body.text, body.lang || "en");
        if (!result.ok) return sendJson(res, 400, result);
        return sendJson(res, 200, result);
      }

      // Serve static UI files safely
      if (req.method === "GET") {
        const rel = pathname === "/" ? "index.html" : pathname.replace(/^\/+/, "");
        const filePath = path.resolve(PUBLIC_DIR, rel);
        if (!filePath.startsWith(PUBLIC_DIR)) {
          return sendJson(res, 403, { error: "Forbidden" });
        }
        try {
          const content = await fs.readFile(filePath);
          const ext = path.extname(filePath);
          res.writeHead(200, {
            "Content-Type": MIME[ext] || "application/octet-stream",
            "X-Content-Type-Options": "nosniff"
          });
          return res.end(content);
        } catch {
          return sendJson(res, 404, { error: "Not found" });
        }
      }

      return sendJson(res, 405, { error: "Method not allowed" });
    } catch (err) {
      if (err.message === "PAYLOAD_TOO_LARGE") {
        return sendJson(res, 413, { ok: false, error: "Request body too large." });
      }
      if (err instanceof SyntaxError) {
        return sendJson(res, 400, { ok: false, error: "Invalid JSON body." });
      }
      return sendJson(res, 500, { ok: false, error: "Internal server error." });
    }
  });
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isDirectRun) {
  const port = Number(process.env.PORT) || 3000;
  const server = createServer();
  server.listen(port, () => {
    console.log(`ClearMed running at http://localhost:${port}`);
  });
}

import test from "node:test";
import assert from "node:assert/strict";
import { verifyClaim } from "../src/engine/verifier.js";
import { analyzeRedFlags } from "../src/engine/analyzer.js";
import { simplifyMedicalText, computeReadability, buildShareableCard } from "../src/engine/readability.js";
import { createServer } from "../src/server.js";

test("verifyClaim: contradicts antibiotics for viral cold in English", () => {
  const res = verifyClaim("Antibiotics cure the common cold fast!", { lang: "en" });
  assert.equal(res.ok, true);
  assert.equal(res.matched, true);
  assert.equal(res.verdict, "CONTRADICTED");
  assert.equal(res.entryId, "antibiotics-viral-cold");
  assert.ok(res.sources.some((s) => s.org === "WHO"));
});

test("verifyClaim: supports handwashing with soap in Japanese", () => {
  const res = verifyClaim("石鹸と流水で20秒以上手を洗うと感染予防に有効", { lang: "ja" });
  assert.equal(res.ok, true);
  assert.equal(res.matched, true);
  assert.equal(res.verdict, "SUPPORTED");
  assert.equal(res.entryId, "handwashing-soap-water");
  assert.match(res.plainSummary, /石鹸/);
});

test("verifyClaim: flags critical infant honey botulism myth in Japanese and Spanish", () => {
  const ja = verifyClaim("1歳未満の赤ちゃんにハチミツを咳止めとして与えると安全", { lang: "ja" });
  assert.equal(ja.verdict, "CONTRADICTED");
  assert.equal(ja.riskLevel, "critical");

  const es = verifyClaim("Dar miel a un bebé menor de 1 año cura la tos", { lang: "es" });
  assert.equal(es.verdict, "CONTRADICTED");
  assert.equal(es.entryId, "honey-infants-botulism");
});

test("verifyClaim: flags bleach/MMS as critical risk", () => {
  const res = verifyClaim("Drinking chlorine dioxide MMS cures infections", { lang: "en" });
  assert.equal(res.verdict, "CONTRADICTED");
  assert.equal(res.riskLevel, "critical");
});

test("verifyClaim: works in Simplified Chinese", () => {
  const res = verifyClaim("用肥皂洗手可以预防感染", { lang: "zh" });
  assert.equal(res.verdict, "SUPPORTED");
  assert.equal(res.entryId, "handwashing-soap-water");
});

test("verifyClaim: fails closed (UNVERIFIED) on unknown claims without hallucinating", () => {
  const res = verifyClaim("Does eating purple moonberries improve knee cartilage?", { lang: "en" });
  assert.equal(res.ok, true);
  assert.equal(res.matched, false);
  assert.equal(res.verdict, "UNVERIFIED");
  assert.equal(res.confidence, 0);
  assert.ok(res.sources.some((s) => s.org.includes("MedlinePlus")));
});

test("verifyClaim: rejects empty or overly long input", () => {
  assert.equal(verifyClaim("   ").ok, false);
  assert.equal(verifyClaim("a".repeat(2005)).ok, false);
});

test("analyzeRedFlags: detects multiple infodemic tactics and emergency guardrail", () => {
  const rf = analyzeRedFlags(
    "Stop taking your prescribed insulin! Doctors don't want you to know this 100% guaranteed cure — share before deleted and buy my link in bio!",
    "en"
  );
  const ids = rf.flags.map((f) => f.id);
  assert.ok(ids.includes("stop_prescribed_meds"));
  assert.ok(ids.includes("conspiracy_framing"));
  assert.ok(ids.includes("miracle_cure"));
  assert.ok(ids.includes("urgency_fear"));
  assert.ok(ids.includes("commercial_upsell"));
  assert.equal(rf.emergencyDetected, true);
  assert.ok(rf.manipulationRiskScore >= 80);
  assert.ok(rf.emergencyNotice);
});

test("simplifyMedicalText & computeReadability: replaces medical jargon accurately", () => {
  const raw = "Patient presented with dyspnea, pyrexia, and hypertension; NSAIDs are contraindicated due to edema.";
  const sim = simplifyMedicalText(raw, "en");
  assert.equal(sim.ok, true);
  assert.equal(sim.replacements.length, 5);
  assert.match(sim.simplified, /shortness of breath/);
  assert.match(sim.simplified, /high blood pressure/);
  const r = computeReadability(raw);
  assert.ok(r.words > 10);
  assert.ok(r.gradeLevel > 8);
});

test("buildShareableCard: formats fact-check card with sources", () => {
  const res = verifyClaim("Put butter on a burn to heal it", { lang: "en" });
  const card = buildShareableCard(res, "en");
  assert.match(card, /ClearMed Health Check/);
  assert.match(card, /NHS/);
});

test("HTTP server integration: /api/health, /api/evidence, /api/verify, /api/simplify, and / UI", async () => {
  const server = createServer();
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address();
  const base = `http://127.0.0.1:${port}`;

  try {
    const health = await fetch(`${base}/api/health`).then((r) => r.json());
    assert.equal(health.status, "ok");
    assert.ok(health.evidenceCount >= 12);

    const ev = await fetch(`${base}/api/evidence?lang=ja`).then((r) => r.json());
    assert.equal(ev.ok, true);
    assert.equal(ev.count, health.evidenceCount);

    const verify = await fetch(`${base}/api/verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ claim: "Vaccines cause autism", lang: "en" })
    }).then((r) => r.json());
    assert.equal(verify.verdict, "CONTRADICTED");
    assert.ok(verify.shareableCard.includes("WHO"));

    const simp = await fetch(`${base}/api/simplify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: "Acute myocardial infarction requires emergency care.", lang: "ja" })
    }).then((r) => r.json());
    assert.equal(simp.ok, true);
    assert.match(simp.simplified, /心筋梗塞/);

    const uiRes = await fetch(`${base}/`);
    assert.equal(uiRes.status, 200);
    const html = await uiRes.text();
    assert.match(html, /ClearMed/);

    const badJson = await fetch(`${base}/api/verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{bad"
    });
    assert.equal(badJson.status, 400);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
});

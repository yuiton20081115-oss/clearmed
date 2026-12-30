/**
 * Fail-Closed Multilingual Health Claim Verification Engine.
 * Matches input claims against the audited EVIDENCE_DB without hallucinating citations.
 * Returns UNVERIFIED when no evidence entry meets the strict match threshold.
 */

import { EVIDENCE_DB } from "../data/evidence-db.js";
import { analyzeRedFlags } from "./analyzer.js";

const VERDICT_LABELS = {
  SUPPORTED: {
    en: "Supported by Public-Health Evidence",
    ja: "公的医療根拠により支持",
    es: "Respaldado por evidencia científica",
    zh: "有公共卫生证据支持"
  },
  CONTRADICTED: {
    en: "Contradicted by Medical Evidence",
    ja: "医学的根拠と矛盾（誤情報の可能性が高い）",
    es: "Contradicho por la evidencia médica",
    zh: "与医学证据相悖（高度疑似谣言）"
  },
  MISLEADING: {
    en: "Misleading / Lacks Clinical Proof",
    ja: "誤解を招く主張（臨床根拠が不十分）",
    es: "Engañoso / sin prueba clínica suficiente",
    zh: "具有误导性（缺乏充分临床依据）"
  },
  UNVERIFIED: {
    en: "Unverified — Not in Audited Evidence Base (Fail-Closed)",
    ja: "未検証（検証済みデータベース外のため断定しません）",
    es: "No verificado — fuera de la base auditada",
    zh: "暂未核实（超出已审核证据库，不作臆断）"
  }
};

function normalize(text) {
  return String(text || "")
    .toLowerCase()
    .normalize("NFKC")
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

function scoreEntry(normText, entry) {
  // Check required concept groups first (prevents false positives like "cold weather" matching antibiotics)
  let groupsMatched = 0;
  for (const group of entry.requiredGroups) {
    const hit = group.some((term) => normText.includes(term.toLowerCase().normalize("NFKC")));
    if (hit) groupsMatched++;
  }
  if (groupsMatched < entry.requiredGroups.length) {
    return 0;
  }

  let kwHits = 0;
  for (const kw of entry.keywords) {
    if (normText.includes(kw.toLowerCase().normalize("NFKC"))) {
      kwHits++;
    }
  }
  // Confidence scales cleanly between 0.72 and 0.98 based on group + keyword coverage
  return Math.min(0.98, 0.72 + Math.min(0.26, kwHits * 0.05));
}

export function verifyClaim(claimText, options = {}) {
  const lang = ["en", "ja", "es", "zh"].includes(options.lang) ? options.lang : "en";
  const raw = String(claimText || "").trim();

  if (!raw) {
    return {
      ok: false,
      error: "Please enter a health claim to check."
    };
  }
  if (raw.length > 2000) {
    return {
      ok: false,
      error: "Claim text must be 2000 characters or fewer."
    };
  }

  const norm = normalize(raw);
  const redFlags = analyzeRedFlags(raw, lang);

  let bestEntry = null;
  let bestScore = 0;

  for (const entry of EVIDENCE_DB) {
    const s = scoreEntry(norm, entry);
    if (s > bestScore) {
      bestScore = s;
      bestEntry = entry;
    }
  }

  const disclaimer = {
    en: "ClearMed is an educational health-literacy tool, not a substitute for professional medical diagnosis or treatment.",
    ja: "ClearMedは健康リテラシー向上のための教育ツールであり、医師による診断・治療の代替ではありません。",
    es: "ClearMed es una herramienta educativa de alfabetización en salud y no sustituye el diagnóstico ni tratamiento médico.",
    zh: "ClearMed 是一款健康素养科普工具，不能替代执业医师的诊断或治疗。"
  }[lang];

  if (bestEntry && bestScore >= 0.72) {
    const isCritical = bestEntry.riskLevel === "critical" || redFlags.emergencyDetected;
    return {
      ok: true,
      matched: true,
      entryId: bestEntry.id,
      category: bestEntry.category,
      verdict: bestEntry.verdict,
      verdictLabel: VERDICT_LABELS[bestEntry.verdict][lang],
      confidence: Number(bestScore.toFixed(2)),
      riskLevel: isCritical ? "critical" : bestEntry.riskLevel,
      claimTitle: bestEntry.claimTitle[lang] || bestEntry.claimTitle.en,
      plainSummary: bestEntry.plainSummary[lang] || bestEntry.plainSummary.en,
      whatToDo: bestEntry.whatToDo[lang] || bestEntry.whatToDo.en,
      sources: bestEntry.sources,
      redFlags,
      disclaimer
    };
  }

  // Fail-closed: never fabricate an answer or fake citation
  const q = encodeURIComponent(raw.slice(0, 120));
  return {
    ok: true,
    matched: false,
    entryId: null,
    category: "unverified",
    verdict: "UNVERIFIED",
    verdictLabel: VERDICT_LABELS.UNVERIFIED[lang],
    confidence: 0,
    riskLevel: redFlags.emergencyDetected ? "critical" : (redFlags.manipulationRiskScore >= 25 ? "medium" : "unknown"),
    claimTitle: raw.slice(0, 140),
    plainSummary: {
      en: "This exact claim is not yet in ClearMed's audited offline evidence base. Rather than guessing or inventing a citation, ClearMed fails closed: review any persuasion red flags below and verify directly with WHO, CDC, or MedlinePlus.",
      ja: "この主張はまだClearMedの検証済みオフラインデータベースに収録されていません。根拠のない推測や出典の捏造を防ぐため断定を避けます。下の誤情報サインを確認し、WHO・CDC・MedlinePlus等の公式機関で直接ご確認ください。",
      es: "Esta afirmación aún no está en la base auditada de ClearMed. Para evitar inventar citas, ClearMed no adivina: revise las señales de alerta y consulte fuentes oficiales.",
      zh: "该说法尚未收录在 ClearMed 已审核的离线证据库中。为避免臆测或编造文献，ClearMed 采取保守拒答机制：请参考下方的误导特征提示，并通过世卫组织或官方医学库核查。"
    }[lang],
    whatToDo: {
      en: "Ask a doctor or pharmacist, and search trusted public-health portals below before sharing or acting on this claim.",
      ja: "拡散や実践の前に、医師・薬剤師に相談するか下記の公的医療サイトで確認してください。",
      es: "Consulte a un médico o farmacéutico y verifique en los portales oficiales antes de compartir.",
      zh: "在转发或采信前，请先咨询医生/药师，或通过下方权威公共卫生平台检索。"
    }[lang],
    sources: [
      { org: "MedlinePlus (NIH)", title: "Search MedlinePlus for this topic", url: `https://vsearch.nlm.nih.gov/vivisimo/cgi-bin/query-meta?v%3Aproject=medlineplus&query=${q}` },
      { org: "WHO", title: "Search WHO Health Topics", url: `https://www.who.int/home/search-results?indexCatalogue=genericsearchindex1&searchQuery=${q}` }
    ],
    redFlags,
    disclaimer
  };
}

/**
 * Plain-Language Readability Scorer, Medical Jargon Simplifier, and Shareable Fact-Check Card Generator.
 */

import { JARGON_GLOSSARY } from "../data/jargon-dict.js";

function countSyllables(word) {
  const w = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!w) return 0;
  if (w.length <= 3) return 1;
  const cleaned = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "").replace(/^y/, "");
  const matches = cleaned.match(/[aeiouy]{1,2}/g);
  return matches ? Math.max(1, matches.length) : 1;
}

export function computeReadability(text) {
  const raw = String(text || "").trim();
  if (!raw) {
    return { words: 0, sentences: 0, fleschReadingEase: 0, gradeLevel: 0, levelLabel: "Empty" };
  }
  const sentences = Math.max(1, (raw.match(/[.!?。！？]+/g) || []).length);
  const wordsArr = raw.split(/\s+/).filter(Boolean);
  const words = wordsArr.length;
  const syllables = wordsArr.reduce((acc, w) => acc + countSyllables(w), 0);

  // Standard Flesch-Kincaid Grade Level for English text
  const fkGrade = Math.max(0, 0.39 * (words / sentences) + 11.8 * (syllables / Math.max(1, words)) - 15.59);
  const fre = Math.max(0, Math.min(100, 206.835 - 1.015 * (words / sentences) - 84.6 * (syllables / Math.max(1, words))));

  let levelLabel = "Plain Language (Grade 6 or below)";
  if (fkGrade > 12) levelLabel = "Technical / University Level";
  else if (fkGrade > 8) levelLabel = "High School Level";
  else if (fkGrade > 6) levelLabel = "Middle School Level";

  return {
    words,
    sentences,
    fleschReadingEase: Number(fre.toFixed(1)),
    gradeLevel: Number(fkGrade.toFixed(1)),
    levelLabel
  };
}

export function simplifyMedicalText(text, lang = "en") {
  const safeLang = ["en", "ja", "es", "zh"].includes(lang) ? lang : "en";
  const raw = String(text || "").trim();
  if (!raw) {
    return { ok: false, error: "Please provide medical text to simplify." };
  }

  let simplified = raw;
  const replacements = [];

  for (const item of JARGON_GLOSSARY) {
    const escaped = item.term.replace(/[.*+?^$()|[\]\\]/g, "\\$&");
    const re = new RegExp(`\\b${escaped}\\b`, "gi");
    if (re.test(simplified)) {
      const target = item.plain[safeLang] || item.plain.en;
      replacements.push({ term: item.term, plain: target });
      simplified = simplified.replace(re, `${target} (${item.term})`);
    }
  }

  return {
    ok: true,
    original: raw,
    simplified,
    replacements,
    originalReadability: computeReadability(raw),
    simplifiedReadability: computeReadability(simplified)
  };
}

export function buildShareableCard(result, lang = "en") {
  const sourceList = (result.sources || []).map((s) => `- ${s.org}: ${s.title} (${s.url})`).join("\n");
  const flagsLine = result.redFlags?.flags?.length
    ? result.redFlags.flags.map((f) => f.label).join(", ")
    : (lang === "ja" ? "特段の煽り表現なし" : "None detected");

  return [
    `[ClearMed Health Check] ${result.verdictLabel}`,
    `Claim: ${result.claimTitle}`,
    `Summary: ${result.plainSummary}`,
    `Next Step: ${result.whatToDo}`,
    `Red Flags: ${flagsLine}`,
    `Sources:\n${sourceList}`,
    `Note: ${result.disclaimer}`
  ].join("\n\n");
}

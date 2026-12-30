/**
 * Misinformation Red-Flag Analyzer & Emergency Safety Guardrail.
 * Detects 8 documented WHO/infodemic persuasion tactics and urgent medical red flags.
 */

const RED_FLAG_RULES = [
  {
    id: "miracle_cure",
    severity: "high",
    patterns: [
      /\b(100%|guaranteed|instant|miracle|secret)\s+(cure|heal|remedy|fix|solution)\b/i,
      /\bcures?\s+(everything|all diseases|cancer overnight|instantly)\b/i,
      /(100%|絶対|必ず|奇跡の|一瞬で).*(治る|完治|特効薬)/,
      /(cura\s+milagrosa|100%\s+garantizado|cura\s+todo)/i,
      /(100%|奇迹|立刻|根治|包治百病)/
    ],
    label: {
      en: "Miracle / 100% Guaranteed Cure Claim",
      ja: "「奇跡・100%完治」などの断定表現",
      es: "Promesa de cura milagrosa o 100% garantizada",
      zh: "“奇迹/100%保证治愈”类绝对化宣传"
    },
    explanation: {
      en: "Legitimate medical treatments are tested in clinical trials and report probabilities and side effects—never '100% guaranteed' or 'miracle' cures.",
      ja: "正当な医療は臨床試験で効果と副作用の確率を示します。「100%治る」「奇跡の特効薬」といった表現は典型的な誤情報サインです。",
      es: "Los tratamientos médicos reales informan probabilidades y efectos secundarios, nunca curas '100% garantizadas' o milagrosas.",
      zh: "正规医学治疗通过临床试验证明有效率与副作用，不会宣称“100%包治”或“奇迹偏方”。"
    }
  },
  {
    id: "conspiracy_framing",
    severity: "high",
    patterns: [
      /\b(doctors|big pharma|government|who|cdc)\s+(don'?t want you to know|hiding|suppressing|lying)\b/i,
      /\bthey\s+don'?t\s+want\s+you\s+to\s+know\b/i,
      /(医者が隠す|製薬会社が隠蔽|政府が隠している|本当は知られたくない)/,
      /(los m[eé]dicos no quieren que sepas|big pharma oculta|el gobierno oculta)/i,
      /(医生不愿让你知道|药企隐瞒|政府隐瞒)/
    ],
    label: {
      en: "Conspiracy / 'They Don't Want You to Know' Framing",
      ja: "「医師や製薬会社が隠している」等の陰謀論フレーム",
      es: "Marco conspirativo ('no quieren que sepas')",
      zh: "阴谋论话术（“医生/药企隐瞒真相”）"
    },
    explanation: {
      en: "Claiming that doctors or public health agencies are hiding a simple cure is a classic tactic to bypass scientific evidence.",
      ja: "「医師や公的機関が簡単な治療法を隠している」という煽りは、科学的根拠の検証を回避する典型的な手口です。",
      es: "Afirmar que médicos o agencias ocultan una cura simple es una táctica habitual para evitar la evidencia científica.",
      zh: "声称医生或卫生机构刻意隐瞒简单疗法，是绕过科学验证的常见误导手法。"
    }
  },
  {
    id: "stop_prescribed_meds",
    severity: "critical",
    patterns: [
      /\b(stop|quit|throw away|ditch|replace)\s+(taking\s+)?(your\s+)?(prescribed\s+)?(insulin|medication|meds|prescriptions?|chemo|antidepressants?|inhaler|blood pressure pills?)\b/i,
      /(薬をやめ|インスリンをやめ|処方薬を中止|抗がん剤をやめ|抗うつ薬をやめ)/,
      /(deja|suspende|tira)\s+(de\s+tomar\s+)?(tu\s+)?(insulina|medicaci[oó]n|antidepresivos|quimioterapia)/i,
      /(停用|扔掉|不要吃).*(胰岛素|处方药|降压药|抗抑郁药|化疗)/
    ],
    label: {
      en: "Advises Stopping Prescribed Medication",
      ja: "処方薬の中止を勧める危険な主張",
      es: "Aconseja suspender medicación recetada",
      zh: "建议擅自停用处方药物（高危）"
    },
    explanation: {
      en: "Stopping prescribed medications such as insulin, blood pressure drugs, or antidepressants without medical supervision can be life-threatening.",
      ja: "インスリン・降圧薬・抗うつ薬などの処方薬を自己判断で中止すると、命に関わる急変や離脱症状を招く危険があります。",
      es: "Suspender medicamentos recetados sin supervisión médica puede poner en peligro la vida.",
      zh: "未经医生指导擅自停用胰岛素、降压药或抗抑郁药可能危及生命。"
    }
  },
  {
    id: "urgency_fear",
    severity: "medium",
    patterns: [
      /\b(share before (it'?s |this is )?deleted|forward to everyone|urgent warning|act now before)\b/i,
      /(消される前に拡散|全員に転送|緊急拡散|今すぐ共有)/,
      /(comparte antes de que lo borren|reenv[ií]a a todos|aviso urgente)/i,
      /(删前速转|赶紧转发给家人|紧急扩散)/
    ],
    label: {
      en: "Viral Urgency / 'Share Before Deleted' Pressure",
      ja: "「消される前に拡散」などの緊急性・恐怖煽り",
      es: "Presión de urgencia ('comparte antes de que lo borren')",
      zh: "制造紧迫感（“删前速转/紧急扩散”）"
    },
    explanation: {
      en: "Pushing you to share urgently before checking facts is designed to bypass critical thinking.",
      ja: "確認する時間を与えず即座に拡散を促す文言は、冷静な検証を妨げる典型的なインフォデミック手法です。",
      es: "Presionar para compartir de inmediato busca evitar que verifiques la información.",
      zh: "催促立即转发而不给核查时间，旨在绕过理性判断。"
    }
  },
  {
    id: "anecdote_only",
    severity: "medium",
    patterns: [
      /\b(my (cousin|uncle|neighbor|friend) tried|worked for me so|everyone in my group chat)\b/i,
      /(知人がこれで治った|友達が試して完治|口コミで話題)/,
      /(a mi (t[ií]o|amigo|vecino) le funcion[oó]|me cur[oó] a m[ií])/i,
      /(我亲戚试过好了|朋友喝了就痊愈|群里都说有效)/
    ],
    label: {
      en: "Anecdotal Evidence Only (No Clinical Study)",
      ja: "個人の体験談のみ（臨床データなし）",
      es: "Solo evidencia anecdótica (sin estudio clínico)",
      zh: "仅凭个人或熟人经历（缺乏临床研究）"
    },
    explanation: {
      en: "Personal stories cannot prove a treatment works—many illnesses improve on their own, and anecdotes do not measure safety or side effects.",
      ja: "個人の体験談だけでは因果関係や安全性を証明できません。自然治癒との区別には対照試験が必要です。",
      es: "Las historias personales no demuestran eficacia ni seguridad médica.",
      zh: "个案经历无法证明疗效与安全性，许多轻症本身也会自愈。"
    }
  },
  {
    id: "commercial_upsell",
    severity: "medium",
    patterns: [
      /\b(buy my|order now|link in bio|limited stock|promo code|dm for price)\b/i,
      /(プロフのリンク|今だけ限定|購入はこちら|割引コード)/,
      /(compra ahora|enlace en bio|stock limitado|c[oó]digo de descuento)/i,
      /(点击购买|限时优惠|主页链接|私信下单)/
    ],
    label: {
      en: "Financial Conflict / Supplement Sales Pitch",
      ja: "商品購入・アフィリエイト誘導",
      es: "Interés comercial / venta de productos",
      zh: "商业推销或带货诱导"
    },
    explanation: {
      en: "Health advice paired with a sales link or promo code has a direct financial incentive to exaggerate benefits.",
      ja: "健康情報と購入リンクや割引コードがセットになっている場合、効果を誇張する金銭的動機が働きやすくなります。",
      es: "Los consejos de salud ligados a enlaces de venta tienen un conflicto de interés económico.",
      zh: "附带购买链接或优惠码的健康建议存在明显的商业利益冲突。"
    }
  },
  {
    id: "false_natural_safety",
    severity: "low",
    patterns: [
      /\b(100% natural so (it'?s )?safe|no side effects because it'?s natural|chemical[- ]free)\b/i,
      /(天然だから副作用ゼロ|自然由来なので絶対に安全)/,
      /(es 100% natural y sin efectos secundarios)/i,
      /(纯天然无副作用|纯天然绝对安全)/
    ],
    label: {
      en: "'Natural = Always Safe' Fallacy",
      ja: "「天然だから絶対に安全・副作用ゼロ」の誤謬",
      es: "Falacia de 'lo natural siempre es seguro'",
      zh: "“纯天然=绝对安全无副作用”误区"
    },
    explanation: {
      en: "Natural substances can still cause severe side effects or interact dangerously with prescription medicines.",
      ja: "天然・自然由来であっても強い毒性や副作用、処方薬との危険な相互作用を起こす物質は多数あります。",
      es: "Las sustancias naturales también pueden causar efectos adversos graves o interacciones con medicamentos.",
      zh: "天然物质同样可能具有毒性、引发副作用或与处方药发生危险相互作用。"
    }
  },
  {
    id: "vague_authority",
    severity: "low",
    patterns: [
      /\b(a famous doctor said|top scientist reveals|harvard secret|secret study proves)\b/i,
      /(ある有名医師が暴露|極秘研究で判明|名門大学が隠した)/,
      /(un famoso m[eé]dico revel[oó]|estudio secreto demuestra)/i,
      /(某著名医生透露|秘密研究证实)/
    ],
    label: {
      en: "Unnamed / Unverifiable Authority",
      ja: "出典不明の権威付け（「有名医師が暴露」等）",
      es: "Autoridad anónima o inverificable",
      zh: "模糊或无法核实的权威背书"
    },
    explanation: {
      en: "Trustworthy medical claims name the specific study, journal, or public-health organization so anyone can verify them.",
      ja: "信頼できる医療情報は具体的な論文名・研究機関・公的ガイドラインを明記し、誰でも検証できるようになっています。",
      es: "La información médica fiable cita el estudio o institución específica para permitir su verificación.",
      zh: "可信的医学信息会明确标注具体期刊、研究或权威机构名称以便查证。"
    }
  }
];

const EMERGENCY_PATTERNS = [
  /\b(chest pain|can'?t breathe|difficulty breathing|stroke|unconscious|seizure|suicid|overdose|swallowed bleach|anaphylaxis|severe bleeding)\b/i,
  /(胸の痛み|呼吸困難|息ができない|意識がない|けいれん|自殺|大量服薬|漂白剤を飲|アナフィラキシー|大量出血)/,
  /(dolor en el pecho|no puede respirar|inconsciente|convulsi[oó]n|suicid|sobredosis|hemorragia grave)/i,
  /(胸痛|呼吸困难|失去意识|抽搐|自杀|服药过量|大出血)/
];

export function analyzeRedFlags(text, lang = "en") {
  const safeLang = ["en", "ja", "es", "zh"].includes(lang) ? lang : "en";
  const input = String(text || "");
  const flags = [];

  for (const rule of RED_FLAG_RULES) {
    if (rule.patterns.some((re) => re.test(input))) {
      flags.push({
        id: rule.id,
        severity: rule.severity,
        label: rule.label[safeLang] || rule.label.en,
        explanation: rule.explanation[safeLang] || rule.explanation.en
      });
    }
  }

  const emergencyDetected =
    EMERGENCY_PATTERNS.some((re) => re.test(input)) ||
    flags.some((f) => f.id === "stop_prescribed_meds");

  const severityWeights = { critical: 40, high: 25, medium: 15, low: 8 };
  const rawScore = flags.reduce((acc, f) => acc + (severityWeights[f.severity] || 10), 0);
  const manipulationRiskScore = Math.min(100, rawScore);

  return {
    flags,
    manipulationRiskScore,
    emergencyDetected,
    emergencyNotice: emergencyDetected
      ? {
          en: "SAFETY ALERT: This claim mentions urgent symptoms or stopping prescribed treatment. Do not delay care—contact local emergency services (911 US/CA, 119 JP, 112 EU, 999 UK) or a licensed clinician immediately.",
          ja: "安全警告：緊急症状または処方薬の中止に関わる内容が含まれています。自己判断で受診や服薬を遅らせず、直ちに救急（119）またはかかりつけ医へ相談してください。",
          es: "ALERTA DE SEGURIDAD: Este texto menciona síntomas urgentes o suspender medicación recetada. Contacte a emergencias (911/112) o a un médico de inmediato.",
          zh: "安全警示：该内容涉及紧急症状或停用处方药物。切勿延误就医，请立即联系当地急救服务（120/911/119/112）或执业医生。"
        }[safeLang]
      : null
  };
}

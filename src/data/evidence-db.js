/**
 * Curated, auditably sourced public-health evidence base.
 * Every entry cites real, established guidance from WHO, CDC, NHS, MedlinePlus, or MHLW.
 * Never fabricates statistics or clinical trials.
 */

export const EVIDENCE_DB = [
  {
    id: "antibiotics-viral-cold",
    category: "antibiotics",
    verdict: "CONTRADICTED",
    riskLevel: "high",
    keywords: [
      "antibiotic", "antibiotics", "amoxicillin", "penicillin", "common cold", "flu", "virus", "viral",
      "抗生物質", "抗菌薬", "風邪", "ウイルス", "インフルエンザ",
      "antibioticos", "antibióticos", "resfriado", "gripe", "virus",
      "抗生素", "感冒", "病毒", "流感"
    ],
    requiredGroups: [
      ["antibiotic", "antibiotics", "amoxicillin", "penicillin", "抗生物質", "抗菌薬", "antibiotico", "antibioticos", "antibiótico", "antibióticos", "抗生素"],
      ["cold", "flu", "virus", "viral", "covid", "sore throat", "風邪", "ウイルス", "インフルエンザ", "resfriado", "gripe", "感冒", "病毒", "流感"]
    ],
    claimTitle: {
      en: "Antibiotics cure the common cold, flu, or other viral infections",
      ja: "抗生物質（抗菌薬）は風邪やインフルエンザなどのウイルス感染症を治す",
      es: "Los antibióticos curan el resfriado común, la gripe u otras infecciones virales",
      zh: "抗生素可以治愈普通感冒、流感或其他病毒感染"
    },
    plainSummary: {
      en: "Antibiotics only treat bacterial infections—they do not work against viruses like the common cold or flu. Taking antibiotics when you do not need them causes side effects and fuels antibiotic resistance, making future bacterial infections harder to treat.",
      ja: "抗生物質（抗菌薬）は細菌にしか効かず、風邪やインフルエンザなどのウイルスには効果がありません。不要な服用は副作用や薬剤耐性菌（薬が効きにくい菌）の原因になります。",
      es: "Los antibióticos solo tratan infecciones bacterianas y no funcionan contra virus como el resfriado o la gripe. Tomarlos sin necesidad causa efectos secundarios y genera resistencia a los antibióticos.",
      zh: "抗生素只对细菌感染有效，对普通感冒或流感等病毒无效。不必要地使用抗生素会引起副作用，并导致细菌耐药性。"
    },
    whatToDo: {
      en: "Rest, stay hydrated, and ask a doctor or pharmacist before taking any leftover antibiotics.",
      ja: "休養と水分補給を優先し、手元に残った抗生物質を自己判断で飲まず医師・薬剤師に相談してください。",
      es: "Descanse, hidrátese y consulte a un médico o farmacéutico antes de tomar antibióticos.",
      zh: "多休息、补充水分，切勿自行服用剩余抗生素，请先咨询医生或药师。"
    },
    sources: [
      { org: "WHO", title: "Antimicrobial resistance — Fact sheet", url: "https://www.who.int/news-room/fact-sheets/detail/antimicrobial-resistance" },
      { org: "CDC", title: "Antibiotic Do's & Don'ts", url: "https://www.cdc.gov/antibiotic-use/about/index.html" }
    ]
  },
  {
    id: "vaccines-autism-myth",
    category: "vaccines",
    verdict: "CONTRADICTED",
    riskLevel: "high",
    keywords: [
      "vaccine", "vaccines", "mmr", "autism", "vaccination", "immunization",
      "ワクチン", "自閉症", "予防接種",
      "vacuna", "vacunas", "autismo",
      "疫苗", "自闭症", "孤独症"
    ],
    requiredGroups: [
      ["vaccine", "vaccines", "mmr", "vaccination", "immunization", "ワクチン", "予防接種", "vacuna", "vacunas", "疫苗"],
      ["autism", "autistic", "自閉症", "autismo", "自闭症", "孤独症"]
    ],
    claimTitle: {
      en: "Vaccines (including MMR) cause autism",
      ja: "ワクチン（MMRなど）は自閉症を引き起こす",
      es: "Las vacunas (incluida la triple vírica) causan autismo",
      zh: "疫苗（包括麻腮风疫苗）会导致自闭症"
    },
    plainSummary: {
      en: "Large, high-quality studies involving millions of children worldwide have consistently found no link between vaccines (including MMR) and autism. The original 1998 paper claiming a link was retracted due to serious ethical and scientific misconduct.",
      ja: "世界中の数百万人の子どもを対象とした大規模研究により、ワクチンと自閉症の関連はないことが一貫して確認されています。関連を主張した1998年の論文は重大な不正により撤回されました。",
      es: "Estudios amplios con millones de niños en todo el mundo han confirmado consistentemente que no existe relación entre las vacunas y el autismo. El estudio original de 1998 fue retractado por fraude científico.",
      zh: "全球涉及数百万儿童的大规模高质量研究一致表明，疫苗（包括麻腮风疫苗）与自闭症之间没有关联。1998年声称有关联的原始论文因严重学术不端已被撤稿。"
    },
    whatToDo: {
      en: "Follow your country's recommended immunization schedule and discuss any vaccine questions with a pediatrician or public health clinic.",
      ja: "定期接種のスケジュールを確認し、不安がある場合は小児科医や地域の保健所に相談してください。",
      es: "Siga el calendario de vacunación recomendado y consulte cualquier duda con un pediatra.",
      zh: "遵循当地推荐的免疫接种计划，如有疑问请咨询儿科医生或公共卫生机构。"
    },
    sources: [
      {"org":"WHO","title":"Know the facts","url":"https://www.who.int/health-topics/vaccines-and-immunization/know-the-facts"},
      { org: "CDC", title: "Autism and Vaccines", url: "https://www.cdc.gov/vaccine-safety/about/autism.html" }
    ]
  },
  {
    id: "bleach-mms-cure",
    category: "emergency_remedies",
    verdict: "CONTRADICTED",
    riskLevel: "critical",
    keywords: [
      "bleach", "chlorine dioxide", "mms", "miracle mineral", "drink bleach", "disinfectant",
      "漂白剤", "二酸化塩素", "消毒液を飲む",
      "lejia", "lejía", "dioxido de cloro", "dióxido de cloro", "mms",
      "漂白剂", "二氧化氯", "喝消毒水"
    ],
    requiredGroups: [
      ["bleach", "chlorine dioxide", "mms", "miracle mineral", "disinfectant", "漂白剤", "二酸化塩素", "lejia", "lejía", "dioxido de cloro", "dióxido de cloro", "漂白剂", "二氧化氯", "消毒水"]
    ],
    claimTitle: {
      en: "Drinking bleach, chlorine dioxide (MMS), or disinfectants cures diseases",
      ja: "漂白剤・二酸化塩素（MMS）・消毒液を飲むと病気が治る",
      es: "Beber lejía, dióxido de cloro (MMS) o desinfectantes cura enfermedades",
      zh: "饮用漂白剂、二氧化氯（MMS）或消毒剂可以治病"
    },
    plainSummary: {
      en: "NEVER drink bleach, chlorine dioxide (sometimes sold as 'Miracle Mineral Solution' or MMS), or any household disinfectant. They do not cure any disease and can cause severe internal burns, vomiting, kidney failure, and death.",
      ja: "漂白剤や二酸化塩素（MMS等）、消毒液は絶対に飲んではいけません。病気の治療効果はなく、重度の内臓損傷、嘔吐、腎不全、最悪の場合は死に至る危険があります。",
      es: "NUNCA beba lejía, dióxido de cloro (MMS) ni desinfectantes. No curan ninguna enfermedad y pueden causar quemaduras internas graves, insuficiencia renal y la muerte.",
      zh: "切勿饮用漂白剂、二氧化氯（有时被称为MMS）或任何家用消毒剂。它们不能治愈任何疾病，且可能导致严重内脏灼伤、肾衰竭甚至死亡。"
    },
    whatToDo: {
      en: "If someone has swallowed bleach or chlorine dioxide, call Poison Control or local emergency services immediately.",
      ja: "誤飲した場合は直ちに救急（119）または中毒110番へ連絡してください。",
      es: "Si alguien ha ingerido estos productos, llame de inmediato a emergencias o al centro de toxicología.",
      zh: "如有人误服，请立即拨打当地急救电话或中毒控制中心。"
    },
    sources: [
      {"org":"FDA","title":"Leader of “Genesis II Church of Health and Healing,” who sold toxic bleach as fake “miracle” cure, guilty","url":"https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/doj-press-releases-involving-fda-oci/leader-genesis-ii-church-health-and-healing-who-sold-toxic-bleach-fake-miracle-cure-covid-19-and"},
      { org: "WHO", title: "Mythbusters — Disinfectants", url: "https://www.who.int/emergencies/diseases/novel-coronavirus-2019/advice-for-public/myth-busters" }
    ]
  },
  {
    id: "alkaline-water-cancer",
    category: "nutrition_supplements",
    verdict: "CONTRADICTED",
    riskLevel: "high",
    keywords: [
      "alkaline", "baking soda", "lemon", "cancer", "cure cancer", "ph", "tumor",
      "アルカリ水", "重曹", "レモン", "がんが治る", "癌", "ガン",
      "agua alcalina", "bicarbonato", "limon", "limón", "cancer", "cáncer",
      "碱性水", "小苏打", "柠檬", "癌症", "抗癌"
    ],
    requiredGroups: [
      ["alkaline", "baking soda", "lemon", "ph", "アルカリ", "重曹", "レモン", "alcalina", "bicarbonato", "limon", "limón", "碱性", "小苏打", "柠檬"],
      ["cancer", "tumor", "tumour", "chemo", "がん", "癌", "ガン", "cancer", "cáncer", "癌", "癌症", "肿瘤"]
    ],
    claimTitle: {
      en: "Alkaline water, baking soda, or lemon juice cures cancer by changing blood pH",
      ja: "アルカリ水・重曹・レモン水で血液のpHを変えればがんが治る",
      es: "El agua alcalina, el bicarbonato o el limón curan el cáncer al cambiar el pH de la sangre",
      zh: "碱性水、小苏打或柠檬汁能改变血液pH值从而治愈癌症"
    },
    plainSummary: {
      en: "There is no clinical evidence that alkaline water, baking soda, or lemon juice cures cancer. Your kidneys and lungs tightly regulate blood pH regardless of what you eat or drink. Delaying proven cancer care for unproven home remedies can be life-threatening.",
      ja: "アルカリ水・重曹・レモンでがんが治るという臨床的根拠はありません。血液のpHは腎臓と肺によって厳密に一定に保たれており、食事で大きく変わりません。標準治療を遅らせると命に関わる危険があります。",
      es: "No existe evidencia clínica de que el agua alcalina, el bicarbonato o el limón curen el cáncer. Los riñones y los pulmones regulan estrictamente el pH de la sangre. Retrasar el tratamiento médico probado es peligroso.",
      zh: "没有临床证据表明碱性水、小苏打或柠檬汁可以治愈癌症。人体的肾脏和肺部会严格调节血液pH值，不会因饮食而改变。因未经证实的偏方延误正规治疗会危及生命。"
    },
    whatToDo: {
      en: "Discuss any diet changes or supplements with an oncology care team before making changes to cancer treatment.",
      ja: "食事療法やサプリメントを検討する際は、必ず担当の腫瘍内科医・主治医に相談してください。",
      es: "Consulte cualquier cambio dietético o suplemento con su equipo de oncología.",
      zh: "在尝试任何饮食调整或保健品之前，请务必先咨询肿瘤科医生。"
    },
    sources: [
      { org: "WHO", title: "Cancer — Fact sheet", url: "https://www.who.int/news-room/fact-sheets/detail/cancer" },
      { org: "MedlinePlus", title: "Cancer Alternative Therapies", url: "https://medlineplus.gov/canceralternativetherapies.html" }
    ]
  },
  {
    id: "stop-insulin-diabetes",
    category: "chronic",
    verdict: "CONTRADICTED",
    riskLevel: "critical",
    keywords: [
      "stop insulin", "quit insulin", "cinnamon cures diabetes", "cure diabetes naturally", "replace insulin",
      "インスリンをやめる", "糖尿病が完治", "シナモン",
      "dejar la insulina", "curar diabetes", "canela",
      "停用胰岛素", "根治糖尿病", "肉桂"
    ],
    requiredGroups: [
      ["insulin", "diabetes", "diabetic", "インスリン", "糖尿病", "insulina", "胰岛素", "糖尿病"],
      ["stop", "quit", "replace", "cure", "cinnamon", "herb", "miracle", "やめる", "中止", "完治", "シナモン", "dejar", "curar", "canela", "停用", "根治", "治愈", "肉桂"]
    ],
    claimTitle: {
      en: "Herbs or supplements (like cinnamon) can cure diabetes or replace prescribed insulin",
      ja: "シナモンやハーブで糖尿病が完治し、処方されたインスリンをやめられる",
      es: "Las hierbas o suplementos pueden curar la diabetes o reemplazar la insulina recetada",
      zh: "草药或保健品（如肉桂）可以根治糖尿病或替代处方胰岛素"
    },
    plainSummary: {
      en: "No herb, spice, or supplement can replace prescribed insulin or cure Type 1 diabetes. Stopping insulin abruptly can rapidly trigger diabetic ketoacidosis (DKA), a life-threatening medical emergency.",
      ja: "処方されたインスリンの代わりになるハーブやサプリメントは存在しません。自己判断でインスリンを中止すると、命に関わる糖尿病ケトアシドーシス（DKA）を急速に引き起こす恐れがあります。",
      es: "Ninguna hierba ni suplemento reemplaza la insulina recetada. Suspender la insulina sin supervisión médica puede provocar cetoacidosis diabética, una emergencia potencialmente mortal.",
      zh: "没有任何草药或保健品可以替代处方胰岛素。擅自停用胰岛素可能迅速引发危及生命的糖尿病酮症酸中毒（DKA）。"
    },
    whatToDo: {
      en: "Never stop or change insulin or diabetes medications without talking to your doctor.",
      ja: "インスリンや糖尿病薬の中止・変更は絶対に自己判断で行わず、必ず主治医に相談してください。",
      es: "Nunca suspenda ni modifique la insulina sin consultar primero a su médico.",
      zh: "在未咨询医生的情况下，切勿停用或更改胰岛素及降糖药物剂量。"
    },
    sources: [
      { org: "WHO", title: "Diabetes — Fact sheet", url: "https://www.who.int/news-room/fact-sheets/detail/diabetes" },
      { org: "CDC", title: "Managing Diabetes", url: "https://www.cdc.gov/diabetes/living-with/index.html" }
    ]
  },
  {
    id: "butter-toothpaste-burns",
    category: "emergency_remedies",
    verdict: "CONTRADICTED",
    riskLevel: "high",
    keywords: [
      "butter", "toothpaste", "ice", "burn", "burns", "scald",
      "やけど", "火傷", "バター", "歯磨き粉", "氷",
      "quemadura", "quemaduras", "mantequilla", "pasta de dientes", "hielo",
      "烧伤", "烫伤", "黄油", "牙膏", "冰块"
    ],
    requiredGroups: [
      ["burn", "burns", "scald", "やけど", "火傷", "quemadura", "quemaduras", "烧伤", "烫伤"],
      ["butter", "toothpaste", "oil", "ice", "バター", "歯磨き粉", "油", "氷", "mantequilla", "pasta", "aceite", "hielo", "黄油", "牙膏", "冰块", "酱油"]
    ],
    claimTitle: {
      en: "Putting butter, toothpaste, oil, or ice on a burn helps it heal",
      ja: "やけどにバター・歯磨き粉・油・氷を塗ると早く治る",
      es: "Aplicar mantequilla, pasta de dientes, aceite o hielo en una quemadura ayuda a sanarla",
      zh: "在烫伤处涂抹黄油、牙膏、油或敷冰块有助于愈合"
    },
    plainSummary: {
      en: "Do not put butter, toothpaste, oils, or ice on a burn. Oily substances trap heat and increase infection risk, while ice can further damage skin tissue. The evidence-based first aid is cool (not icy) running water for about 20 minutes.",
      ja: "やけどにバター・歯磨き粉・油・氷は逆効果です。油分は熱を閉じ込めて感染リスクを高め、氷は皮膚組織をさらに傷めます。正しい応急処置は「冷たい流水（氷水ではない）で約20分冷やす」ことです。",
      es: "No aplique mantequilla, pasta dental, aceites ni hielo en una quemadura. Las grasas atrapan el calor y aumentan el riesgo de infección. Enfríe la zona con agua corriente fresca durante 20 minutos.",
      zh: "切勿在烧烫伤处涂抹黄油、牙膏、油或敷冰块。油脂会锁住热量并增加感染风险，冰块会进一步冻伤组织。正确急救方法是用流动的凉水冲洗约20分钟。"
    },
    whatToDo: {
      en: "Cool the burn under cool running water for 20 minutes, cover loosely with clean wrap/gauze, and seek medical care for large, deep, or facial burns.",
      ja: "流水で20分ほど冷やし、清潔なガーゼ等で軽く覆ってください。広範囲・深い・顔や関節のやけどは速やかに受診してください。",
      es: "Enfríe con agua corriente fresca 20 minutos, cubra con gasa limpia y busque atención médica si la quemadura es extensa o profunda.",
      zh: "用凉水冲洗20分钟，用干净纱布轻轻覆盖；如面积大、较深或涉及面部请立即就医。"
    },
    sources: [
      { org: "NHS", title: "Burns and scalds — Treatment", url: "https://www.nhs.uk/conditions/burns-and-scalds/treatment/" },
      { org: "WHO", title: "Burns — Fact sheet", url: "https://www.who.int/news-room/fact-sheets/detail/burns" }
    ]
  },
  {
    id: "garlic-hot-water-covid",
    category: "antibiotics",
    verdict: "CONTRADICTED",
    riskLevel: "medium",
    keywords: [
      "garlic", "hot water", "steam", "covid", "coronavirus", "prevent covid", "kill virus",
      "にんにく", "お湯", "うがい", "コロナ", "予防",
      "ajo", "agua caliente", "covid", "coronavirus",
      "大蒜", "热水", "新冠", "预防"
    ],
    requiredGroups: [
      ["garlic", "hot water", "steam", "lemon water", "にんにく", "ニンニク", "お湯", "ajo", "agua caliente", "大蒜", "热水"],
      ["covid", "coronavirus", "virus", "infection", "コロナ", "ウイルス", "病毒", "新冠"]
    ],
    claimTitle: {
      en: "Eating garlic or drinking hot water prevents or cures COVID-19 and viral infections",
      ja: "にんにくを食べる・お湯を飲むことでコロナやウイルス感染を予防・治療できる",
      es: "Comer ajo o beber agua caliente previene o cura la COVID-19",
      zh: "吃大蒜或喝热水可以预防或治愈新冠等病毒感染"
    },
    plainSummary: {
      en: "Garlic is a healthy food, and warm fluids can soothe a sore throat, but neither prevents nor cures COVID-19 or other viral infections. Proven protection includes vaccination, handwashing, ventilation, and staying home when sick.",
      ja: "にんにくは健康的な食品で、温かい飲み物は喉の痛みを和らげますが、コロナ等のウイルス感染を予防・治療する証拠はありません。ワクチン接種、手洗い、換気が科学的に有効です。",
      es: "El ajo es saludable y las bebidas tibias alivian la garganta, pero no previenen ni curan la COVID-19. La protección probada incluye vacunación, lavado de manos y ventilación.",
      zh: "大蒜是健康食物，温水可缓解咽喉不适，但都不能预防或治愈新冠等病毒感染。有效防护包括接种疫苗、勤洗手和保持通风。"
    },
    whatToDo: {
      en: "Use evidence-based prevention (vaccination, hand hygiene, ventilation) and consult a clinician if symptoms worsen.",
      ja: "手洗い・換気・ワクチンなど根拠ある予防を続け、症状が悪化する場合は医療機関に相談してください。",
      es: "Use prevención basada en evidencia (vacunas, higiene de manos, ventilación) y consulte a un médico si empeora.",
      zh: "坚持科学防护（疫苗、手部卫生、通风），如症状加重请及时就医。"
    },
    sources: [
      { org: "WHO", title: "COVID-19 advice for the public: Mythbusters", url: "https://www.who.int/emergencies/diseases/novel-coronavirus-2019/advice-for-public/myth-busters" }
    ]
  },
  {
    id: "handwashing-soap-water",
    category: "prevention",
    verdict: "SUPPORTED",
    riskLevel: "low",
    keywords: [
      "handwashing", "wash hands", "soap", "20 seconds", "prevent infection", "diarrhea", "germs",
      "手洗い", "石鹸", "せっけん", "感染予防",
      "lavarse las manos", "jabon", "jabón", "infecciones",
      "洗手", "肥皂", "预防感染"
    ],
    requiredGroups: [
      ["handwashing", "wash hands", "washing hands", "soap", "手洗い", "石鹸", "せっけん", "lavarse las manos", "jabon", "jabón", "洗手", "肥皂"],
      ["prevent", "reduce", "germs", "infection", "diarrhea", "20 seconds", "予防", "感染", "prevenir", "infeccion", "infecciones", "预防", "感染", "病菌"]
    ],
    claimTitle: {
      en: "Washing hands with soap and water for at least 20 seconds reduces respiratory and diarrheal infections",
      ja: "石鹸と流水で20秒以上手を洗うことは、呼吸器感染症や下痢症の予防に有効である",
      es: "Lavarse las manos con agua y jabón durante al menos 20 segundos reduce infecciones respiratorias y diarreicas",
      zh: "用肥皂和流动水洗手至少20秒可有效减少呼吸道和腹泻感染"
    },
    plainSummary: {
      en: "Supported by strong public-health evidence. Regular handwashing with soap and clean running water for at least 20 seconds removes germs and significantly lowers the spread of diarrheal diseases and respiratory infections.",
      ja: "強い公衆衛生上の根拠に支持されています。石鹸と流水で20秒以上丁寧に手を洗うことで病原体が除去され、下痢症や呼吸器感染症の拡大を大きく減らせます。",
      es: "Respaldado por sólida evidencia científica. Lavarse las manos con agua y jabón al menos 20 segundos reduce significativamente las enfermedades diarreicas y respiratorias.",
      zh: "有充分的公共卫生证据支持。用肥皂和流动水洗手至少20秒能有效清除病菌，显著降低腹泻和呼吸道感染的传播。"
    },
    whatToDo: {
      en: "Wash hands before eating, after using the bathroom, and after coughing or sneezing. Use an alcohol-based rub (at least 60% alcohol) when soap and water are unavailable.",
      ja: "食事前・トイレ後・咳やくしゃみの後に石鹸で洗い、水が使えない場合はアルコール濃度60%以上の手指消毒液を使ってください。",
      es: "Lávese las manos antes de comer y después de ir al baño; si no hay agua y jabón, use desinfectante con al menos 60% de alcohol.",
      zh: "饭前便后及咳嗽打喷嚏后洗手；无水肥皂时可使用含至少60%酒精的免洗洗手液。"
    },
    sources: [
      { org: "CDC", title: "About Handwashing", url: "https://www.cdc.gov/clean-hands/about/index.html" },
      { org: "WHO", title: "Hand hygiene", url: "https://www.who.int/teams/integrated-health-services/infection-prevention-control/hand-hygiene" }
    ]
  },
  {
    id: "ors-dehydration-diarrhea",
    category: "prevention",
    verdict: "SUPPORTED",
    riskLevel: "low",
    keywords: [
      "oral rehydration", "ors", "dehydration", "diarrhea", "electrolytes",
      "経口補水液", "脱水", "下痢",
      "rehidratacion oral", "suero oral", "deshidratacion", "diarrea",
      "口服补液盐", "脱水", "腹泻"
    ],
    requiredGroups: [
      ["oral rehydration", "ors", "経口補水液", "rehidratacion", "rehidratación", "suero oral", "口服补液盐"],
      ["dehydration", "diarrhea", "diarrhoea", "脱水", "下痢", "deshidratacion", "deshidratación", "diarrea", "脱水", "腹泻"]
    ],
    claimTitle: {
      en: "Oral Rehydration Salts (ORS) safely prevent and treat dehydration from diarrhea",
      ja: "経口補水液（ORS）は下痢による脱水の予防と治療に有効である",
      es: "Las sales de rehidratación oral (SRO) previenen y tratan de forma segura la deshidratación por diarrea",
      zh: "口服补液盐（ORS）能安全有效地预防和治疗腹泻引起的脱水"
    },
    plainSummary: {
      en: "Supported by decades of WHO and UNICEF clinical evidence. ORS contains a precise balance of water, glucose, and salts that helps the intestine absorb fluids quickly, saving millions of lives from diarrheal dehydration.",
      ja: "WHOおよびUNICEFの豊富な臨床根拠により支持されています。水・糖分・塩分の最適なバランスにより腸での水分吸収を促し、下痢による脱水を安全に改善します。",
      es: "Respaldado por décadas de evidencia de la OMS y UNICEF. La mezcla precisa de agua, glucosa y sales permite absorber líquidos rápidamente y evita muertes por deshidratación.",
      zh: "得到世卫组织和联合国儿童基金会数十年临床证据支持。口服补液盐中水、葡萄糖和盐的精确配比能帮助肠道快速吸收水分，有效救治腹泻脱水。"
    },
    whatToDo: {
      en: "Mix ORS packets with clean, safe water according to package directions. Seek urgent medical care if a child cannot keep fluids down, has a high fever, or shows signs of severe dehydration.",
      ja: "清潔な水で規定通りに作り少しずつ飲んでください。水分が全く摂れない・高熱・ぐったりしている場合は直ちに受診してください。",
      es: "Prepare el suero con agua segura según las instrucciones y acuda a urgencias si hay vómitos persistentes o signos de deshidratación grave.",
      zh: "按说明用安全饮用水冲调并少量多次饮用；若无法进水、高热或出现重度脱水迹象请立即就医。"
    },
    sources: [
      { org: "WHO", title: "Diarrhoeal disease — Fact sheet", url: "https://www.who.int/news-room/fact-sheets/detail/diarrhoeal-disease" }
    ]
  },
  {
    id: "antidepressants-weakness-mental",
    category: "mental_health",
    verdict: "CONTRADICTED",
    riskLevel: "high",
    keywords: [
      "depression", "antidepressants", "just willpower", "mental illness", "stop antidepressants", "weakness",
      "うつ病", "抗うつ薬", "気合い", "甘え", "自己判断でやめる",
      "depresion", "depresión", "antidepresivos", "debilidad",
      "抑郁症", "抗抑郁药", "意志力", "软弱"
    ],
    requiredGroups: [
      ["depression", "antidepressant", "antidepressants", "mental illness", "うつ病", "抗うつ薬", "depresion", "depresión", "antidepresivos", "抑郁症", "抗抑郁药"],
      ["weakness", "willpower", "fake", "stop taking", "quit cold turkey", "気合い", "甘え", "やめる", "debilidad", "dejar", "软弱", "意志力", "停药"]
    ],
    claimTitle: {
      en: "Depression is just a sign of weakness and people should stop antidepressants on their own",
      ja: "うつ病は甘えや気合いの問題であり、抗うつ薬は自己判断でやめるべきだ",
      es: "La depresión es solo debilidad y se deben suspender los antidepresivos por cuenta propia",
      zh: "抑郁症只是意志软弱的表现，应该自行停用抗抑郁药"
    },
    plainSummary: {
      en: "Depression is a real, treatable medical condition—not a personal weakness. Evidence-based care includes psychological therapy and, when appropriate, prescribed medication. Stopping antidepressants abruptly can cause withdrawal symptoms and relapse.",
      ja: "うつ病は治療可能な医学的疾患であり、甘えではありません。心理療法や必要に応じた薬物療法が科学的に有効です。抗うつ薬を急に中止すると離脱症状や再発の危険があります。",
      es: "La depresión es una afección médica real y tratable, no una debilidad. Suspender los antidepresivos bruscamente puede causar síntomas de abstinencia y recaídas.",
      zh: "抑郁症是一种真实且可治疗的医学疾病，并非个人软弱。心理治疗和规范药物治疗均有科学依据，突然停用抗抑郁药可能导致撤药反应和复发。"
    },
    whatToDo: {
      en: "Talk with a doctor or mental health professional before changing any medication. If you or someone you know is in crisis, contact a local crisis helpline immediately.",
      ja: "薬の減量・中止は必ず主治医と相談してください。つらい気持ちが強いときは地域の相談窓口やいのちの電話等に連絡してください。",
      es: "Consulte con un profesional de salud mental antes de modificar su medicación y acuda a una línea de crisis si necesita ayuda urgente.",
      zh: "更改任何药物前请务必咨询医生；如处于心理危机中，请立即拨打当地心理援助热线。"
    },
    sources: [
      { org: "WHO", title: "Depressive disorder (depression) — Fact sheet", url: "https://www.who.int/news-room/fact-sheets/detail/depression" },
      {"org":"NHS","title":"Antidepressants","url":"https://www.nhs.uk/medicines/antidepressants/"}
    ]
  },
  {
    id: "detox-tea-cleanse",
    category: "nutrition_supplements",
    verdict: "MISLEADING",
    riskLevel: "medium",
    keywords: [
      "detox", "detox tea", "cleanse", "flush toxins", "liver cleanse", "weight loss tea",
      "デトックス", "デトックス茶", "毒素排出", "クレンズ",
      "detox", "te detox", "té detox", "eliminar toxinas", "limpieza",
      "排毒茶", "排毒", "清肠", "毒素"
    ],
    requiredGroups: [
      ["detox", "cleanse", "flush toxins", "デトックス", "クレンズ", "毒素", "toxinas", "limpieza", "排毒", "清肠"]
    ],
    claimTitle: {
      en: "Commercial detox teas and juice cleanses flush toxins from your body",
      ja: "市販のデトックス茶やジュースクレンズが体内の毒素を排出する",
      es: "Los tés detox y limpiezas de jugos eliminan toxinas del cuerpo",
      zh: "市售排毒茶和果汁断食可以清除体内毒素"
    },
    plainSummary: {
      en: "Misleading. There is little clinical evidence that commercial detox teas or cleanses remove toxins. Your liver and kidneys already filter waste naturally. Many 'detox' teas simply contain laxatives or diuretics that cause temporary water loss and dehydration.",
      ja: "誤解を招く表現です。市販のデトックス茶やクレンズに体内の毒素を排出する明確な臨床根拠はありません。老廃物の処理は本来、肝臓と腎臓が担っています。下剤や利尿成分による一時的な水分減少・脱水に注意が必要です。",
      es: "Engañoso. No hay evidencia sólida de que los tés detox eliminen toxinas; el hígado y los riñones ya cumplen esa función. Muchos contienen laxantes que causan pérdida temporal de agua y deshidratación.",
      zh: "具有误导性。缺乏临床证据表明市售排毒茶能清除毒素，人体的肝脏和肾脏本身就能代谢废物。许多“排毒茶”含有泻药或利尿成分，只会导致暂时失水甚至脱水。"
    },
    whatToDo: {
      en: "Support your liver and kidneys with balanced nutrition, adequate water, sleep, and avoiding unregulated laxative supplements.",
      ja: "極端な断食や下剤入り製品を避け、バランスの良い食事・十分な水分・睡眠で肝臓と腎臓の働きを支えましょう。",
      es: "Apoye a su hígado y riñones con una dieta equilibrada, buena hidratación y sueño, evitando suplementos laxantes no regulados.",
      zh: "通过均衡饮食、充足饮水和良好睡眠维护肝肾健康，避免未经监管的泻药类产品。"
    },
    sources: [
      { org: "NCCIH / NIH", title: "Detoxes and Cleanses: What You Need To Know", url: "https://www.nccih.nih.gov/health/detoxes-and-cleanses-what-you-need-to-know" }
    ]
  },
  {
    id: "sunscreen-causes-cancer",
    category: "prevention",
    verdict: "CONTRADICTED",
    riskLevel: "medium",
    keywords: [
      "sunscreen", "spf", "skin cancer", "sunblock", "uv",
      "日焼け止め", "皮膚がん", "紫外線",
      "protector solar", "cancer de piel", "cáncer de piel",
      "防晒霜", "皮肤癌", "紫外线"
    ],
    requiredGroups: [
      ["sunscreen", "sunblock", "spf", "日焼け止め", "protector solar", "防晒霜"],
      ["cause cancer", "causes cancer", "toxic", "skin cancer", "がんの原因", "皮膚がん", "causa cancer", "causa cáncer", "致癌", "皮肤癌"]
    ],
    claimTitle: {
      en: "Sunscreen causes skin cancer rather than preventing it",
      ja: "日焼け止めは皮膚がんを防ぐのではなく、かえって引き起こす",
      es: "El protector solar causa cáncer de piel en lugar de prevenirlo",
      zh: "防晒霜不仅不能防癌，反而会导致皮肤癌"
    },
    plainSummary: {
      en: "Contradicted by dermatology and public-health evidence. Ultraviolet (UV) radiation from the sun is a proven major cause of skin cancer. Broad-spectrum sunscreen (SPF 30+), shade, and protective clothing significantly reduce UV skin damage and skin cancer risk.",
      ja: "皮膚科学および公衆衛生の根拠と矛盾します。皮膚がんの主要な原因は紫外線（UV）であり、SPF30以上の広域スペクトル日焼け止め・日陰・帽子などの併用は紫外線ダメージと皮膚がんリスクを明確に下げます。",
      es: "Contradicho por la evidencia médica. La radiación UV del sol es una causa comprobada de cáncer de piel; el protector solar de amplio espectro (SPF 30+) reduce significativamente ese riesgo.",
      zh: "与医学证据相悖。太阳紫外线（UV）是明确的皮肤癌主要诱因，使用广谱防晒霜（SPF 30+）、遮阳和防晒衣物能显著降低皮肤癌风险。"
    },
    whatToDo: {
      en: "Use broad-spectrum SPF 30+ sunscreen, reapply every 2 hours outdoors, and combine with shade and protective clothing.",
      ja: "屋外ではSPF30以上の日焼け止めを2時間おきに塗り直し、帽子や日陰と併用しましょう。",
      es: "Use protector solar SPF 30+ de amplio espectro, reaplique cada 2 horas y combine con sombra y ropa protectora.",
      zh: "户外使用SPF 30+广谱防晒霜并每2小时补涂一次，同时配合遮阳措施。"
    },
    sources: [
      {"org":"WHO","title":"Radiation: Protecting against skin cancer","url":"https://www.who.int/news-room/questions-and-answers/item/radiation-protecting-against-skin-cancer"},
      { org: "CDC", title: "Sun Safety Facts", url: "https://www.cdc.gov/skin-cancer/sun-safety/index.html" }
    ]
  },
  {
    id: "vitamin-c-megadose-cold",
    category: "nutrition_supplements",
    verdict: "MISLEADING",
    riskLevel: "low",
    keywords: [
      "vitamin c", "megadose", "prevent cold", "cure cold", "ascorbic acid",
      "ビタミンc", "大量摂取", "風邪予防", "風邪が治る",
      "vitamina c", "megadosis", "resfriado",
      "维生素c", "大剂量", "预防感冒"
    ],
    requiredGroups: [
      ["vitamin c", "ascorbic", "ビタミンc", "ビタミンｃ", "vitamina c", "维生素c", "维c"],
      ["cold", "flu", "prevent", "cure", "megadose", "風邪", "予防", "治る", "resfriado", "gripe", "感冒", "预防", "治愈"]
    ],
    claimTitle: {
      en: "Megadoses of Vitamin C prevent or instantly cure the common cold",
      ja: "ビタミンCを大量摂取すれば風邪を予防・即座に完治できる",
      es: "Las megadosis de vitamina C previenen o curan de inmediato el resfriado común",
      zh: "大剂量服用维生素C可以预防或立刻治愈普通感冒"
    },
    plainSummary: {
      en: "Misleading. Large reviews (including Cochrane) show that taking Vitamin C does not prevent colds in the general population and does not cure a cold once symptoms start, though regular daily intake may slightly shorten cold duration. Very high doses (>2,000 mg/day) can cause stomach upset and diarrhea.",
      ja: "誤解を招く主張です。コクラン・レビュー等の研究では、一般の人においてビタミンCが風邪の発症を防いだり発症後に即効で治したりする効果は示されていません（日常摂取で期間がわずかに短くなる可能性のみ）。1日2,000mg超の過剰摂取は腹痛・下痢を招くことがあります。",
      es: "Engañoso. Las revisiones Cochrane muestran que la vitamina C no previene el resfriado en la población general ni lo cura al empezar los síntomas. Dosis muy altas pueden causar malestar estomacal y diarrea.",
      zh: "具有误导性。包括Cochrane在内的系统综述表明，普通人群服用维生素C不能预防感冒，也不能在发病后立刻治愈感冒。每日超大剂量（>2000毫克）还可能引起腹泻和胃肠不适。"
    },
    whatToDo: {
      en: "Get Vitamin C from fruits and vegetables and avoid megadose supplements unless advised by a doctor.",
      ja: "果物・野菜から適量を取り、医師の指示なく極端な大量摂取サプリを使わないようにしましょう。",
      es: "Obtenga vitamina C de frutas y verduras y evite megadosis sin indicación médica.",
      zh: "通过蔬果均衡摄取维生素C，无医嘱请勿服用超大剂量补充剂。"
    },
    sources: [
      { org: "NIH ODS", title: "Vitamin C — Consumer Fact Sheet", url: "https://ods.od.nih.gov/factsheets/VitaminC-Consumer/" }
    ]
  },
  {
    id: "5g-causes-illness",
    category: "vaccines",
    verdict: "CONTRADICTED",
    riskLevel: "low",
    keywords: [
      "5g", "mobile network", "radio waves", "causes covid", "spreads virus", "cell tower",
      "5g電波", "ウイルスを広める", "コロナの原因",
      "5g", "ondas", "causa covid",
      "5g", "基站", "传播病毒"
    ],
    requiredGroups: [
      ["5g", "cell tower", "radio wave", "mobile network", "5g電波", "基站"],
      ["covid", "virus", "disease", "cancer", "illness", "コロナ", "ウイルス", "病気", "病", "病毒", "癌症"]
    ],
    claimTitle: {
      en: "5G mobile networks spread viruses or cause COVID-19",
      ja: "5Gモバイル通信網がウイルスを広げたり感染症を引き起こしたりする",
      es: "Las redes móviles 5G propagan virus o causan la COVID-19",
      zh: "5G移动网络会传播病毒或导致新冠"
    },
    plainSummary: {
      en: "Biologically impossible. Viruses cannot travel on radio waves or mobile networks. Respiratory viruses spread through droplets and aerosols between people, and COVID-19 spread widely in countries with no 5G networks.",
      ja: "生物学的に不可能です。ウイルスは電波やモバイル通信網に乗って移動できません。感染症は飛沫やエアロゾル等を介して人から人へ広がります。",
      es: "Biológicamente imposible. Los virus no pueden viajar por ondas de radio ni redes móviles; se transmiten entre personas por gotículas y aerosoles.",
      zh: "在生物学上不可能。病毒无法通过无线电波或移动网络传播，呼吸道病毒主要通过飞沫和气溶胶在人与人之间传播。"
    },
    whatToDo: {
      en: "Check viral technology-health claims against WHO or national public health agencies before sharing.",
      ja: "SNSで拡散される電波・健康に関する噂は、シェアする前にWHOや公的機関の公式情報を確認しましょう。",
      es: "Verifique estos rumores en sitios oficiales como la OMS antes de compartirlos.",
      zh: "转发网络健康传言前，请先核对世卫组织或官方卫生机构发布的信息。"
    },
    sources: [
      {"org":"WHO","title":"COVID-19 advice for the public: Mythbusters","url":"https://www.who.int/emergencies/diseases/novel-coronavirus-2019/advice-for-public/myth-busters"}
    ]
  },
  {
    id: "honey-infants-botulism",
    category: "emergency_remedies",
    verdict: "CONTRADICTED",
    riskLevel: "critical",
    keywords: [
      "honey", "baby", "infant", "newborn", "under 1", "botulism", "cough",
      "はちみつ", "ハチミツ", "蜂蜜", "赤ちゃん", "乳児", "1歳未満",
      "miel", "bebe", "bebé", "lactante",
      "蜂蜜", "婴儿", "宝宝", "一岁以下"
    ],
    requiredGroups: [
      ["honey", "はちみつ", "ハチミツ", "蜂蜜", "miel"],
      ["baby", "infant", "newborn", "under 1", "under one", "赤ちゃん", "乳児", "1歳未満", "bebe", "bebé", "lactante", "婴儿", "宝宝", "一岁以下"]
    ],
    claimTitle: {
      en: "Giving honey to babies under 1 year old is a safe home remedy for coughs",
      ja: "1歳未満の赤ちゃんに咳止めとしてハチミツを与えても安全である",
      es: "Dar miel a bebés menores de 1 año es un remedio casero seguro para la tos",
      zh: "给1岁以下婴儿喂蜂蜜止咳是安全的家庭偏方"
    },
    plainSummary: {
      en: "NEVER give honey to infants under 12 months old. Honey can contain Clostridium botulinum spores that cause infant botulism, a rare but serious and potentially fatal illness in babies whose digestive systems are still developing.",
      ja: "1歳未満の乳児には絶対にハチミツを与えてはいけません。ボツリヌス菌の芽胞が含まれていることがあり、腸内環境が未熟な赤ちゃんでは重篤な乳児ボツリヌス症を引き起こす危険があります。",
      es: "NUNCA dé miel a bebés menores de 12 meses. Puede contener esporas de Clostridium botulinum que causan botulismo infantil, una enfermedad grave.",
      zh: "切勿给1岁以下婴儿喂食蜂蜜。蜂蜜可能含有肉毒杆菌芽孢，婴儿肠道菌群尚未成熟，食用可能引发严重的婴儿肉毒中毒。"
    },
    whatToDo: {
      en: "Avoid honey (including honey-sweetened foods) for children under 1 year old. Contact a pediatrician for infant cough or feeding concerns.",
      ja: "1歳未満にはハチミツおよびハチミツ入り食品を避け、赤ちゃんの咳は小児科医に相談してください。",
      es: "Evite la miel en menores de 1 año y consulte al pediatra si el bebé tiene tos.",
      zh: "1岁以下婴幼儿避免一切含蜂蜜食品，婴儿咳嗽请及时咨询儿科医生。"
    },
    sources: [
      { org: "WHO", title: "Botulism — Fact sheet", url: "https://www.who.int/news-room/fact-sheets/detail/botulism" },
      { org: "MHLW Japan", title: "ハチミツを与えるのは１歳を過ぎてから (Honey only after age 1)", url: "https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000161461.html" }
    ]
  },
  {
    id: "raw-milk-safer",
    category: "nutrition_supplements",
    verdict: "CONTRADICTED",
    riskLevel: "high",
    keywords: [
      "raw milk", "unpasteurized", "pasteurization", "healthier", "safer", "cures asthma",
      "生乳", "無殺菌牛乳", "低温殺菌",
      "leche cruda", "sin pasteurizar",
      "生牛奶", "未经巴氏杀菌"
    ],
    requiredGroups: [
      ["raw milk", "unpasteurized milk", "unpasteurised milk", "無殺菌牛乳", "leche cruda", "sin pasteurizar", "生牛奶", "未经巴氏杀菌"]
    ],
    claimTitle: {
      en: "Raw (unpasteurized) milk is safer or healthier than pasteurized milk",
      ja: "無殺菌の生乳（ローミルク）は殺菌牛乳より安全で健康的である",
      es: "La leche cruda sin pasteurizar es más segura o saludable que la pasteurizada",
      zh: "未经巴氏杀菌的生牛奶比杀菌牛奶更安全健康"
    },
    plainSummary: {
      en: "Contradicted by food-safety evidence. Raw milk can carry dangerous pathogens including E. coli, Listeria, Salmonella, and Campylobacter, which can cause severe foodborne illness—especially in children, pregnant people, older adults, and immunocompromised individuals. Pasteurization kills harmful bacteria while preserving milk's core nutrients.",
      ja: "食品安全の根拠と矛盾します。無殺菌の生乳には腸管出血性大腸菌・リステリア・サルモネラ・カンピロバクター等の病原菌が含まれる恐れがあり、子どもや妊婦、高齢者では重症化のリスクがあります。殺菌処理は主要な栄養を保ちつつ有害菌を除去します。",
      es: "Contradicho por la evidencia sanitaria. La leche cruda puede contener bacterias peligrosas como E. coli, Listeria y Salmonella. La pasteurización elimina estos patógenos conservando los nutrientes esenciales.",
      zh: "与食品安全证据相悖。生牛奶可能携带大肠杆菌、李斯特菌、沙门氏菌等致病菌，对儿童、孕妇和老年人尤为危险。巴氏杀菌在保留主要营养的同时能有效杀灭致病菌。"
    },
    whatToDo: {
      en: "Choose pasteurized milk and dairy products, especially for children, pregnant people, and older adults.",
      ja: "特に子ども・妊婦・高齢者は必ず加熱殺菌された牛乳・乳製品を選んでください。",
      es: "Elija leche y lácteos pasteurizados, especialmente para niños, embarazadas y adultos mayores.",
      zh: "请选用经过巴氏杀菌的牛奶及乳制品，尤其是儿童、孕妇和老年人。"
    },
    sources: [
      { org: "CDC", title: "Raw Milk Questions and Answers", url: "https://www.cdc.gov/food-safety/foods/raw-milk.html" }
    ]
  }
];

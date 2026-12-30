const state = { lang: "en" };

const SAMPLES = {
  en: [
    "Antibiotics cure the common cold fast — doctors don't want you to know this 100% guaranteed cure!",
    "Put butter or toothpaste on a burn to heal it faster.",
    "Washing hands with soap and water for 20 seconds reduces infections.",
    "Stop taking your prescribed insulin and use cinnamon instead — share before deleted!"
  ],
  ja: [
    "抗生物質を飲めば風邪は一瞬で完治する！医者が隠す100%治る特効薬！",
    "1歳未満の赤ちゃんに咳止めとしてハチミツを与えると安全に治る",
    "石鹸と流水で20秒以上手を洗うと感染予防に有効"
  ],
  es: [
    "Los antibióticos curan el resfriado común rápidamente, los médicos no quieren que sepas esto",
    "Aplicar mantequilla o pasta de dientes en una quemadura ayuda a sanarla",
    "Lavarse las manos con agua y jabón durante 20 segundos reduce infecciones"
  ],
  zh: [
    "抗生素可以治愈普通感冒，100%根治，删前速转！",
    "给1岁以下婴儿喂蜂蜜止咳是安全的",
    "用肥皂和流动水洗手20秒可以预防感染"
  ]
};

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderSamples() {
  const container = document.getElementById("sample-chips");
  container.innerHTML = "";
  for (const text of SAMPLES[state.lang] || SAMPLES.en) {
    const btn = document.createElement("button");
    btn.className = "chip";
    btn.textContent = text.length > 52 ? text.slice(0, 52) + "…" : text;
    btn.addEventListener("click", () => {
      document.getElementById("claim-input").value = text;
    });
    container.appendChild(btn);
  }
}

async function loadLibrary() {
  const list = document.getElementById("library-list");
  list.innerHTML = "<p class='muted'>Loading...</p>";
  const res = await fetch(`/api/evidence?lang=${state.lang}`);
  const data = await res.json();
  list.innerHTML = data.items
    .map(
      (it) => `
      <div class="lib-card">
        <span class="verdict-badge verdict-${esc(it.verdict)}">${esc(it.verdict)}</span>
        <h3>${esc(it.claimTitle)}</h3>
        <div class="muted">${it.sources.map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.org)}</a>`).join(" · ")}</div>
      </div>`
    )
    .join("");
}

async function runVerify() {
  const claim = document.getElementById("claim-input").value.trim();
  const includePubMed = document.getElementById("pubmed-toggle").checked;
  const out = document.getElementById("verify-result");
  out.classList.remove("hidden");
  out.innerHTML = "<div class='card'><p class='muted'>Checking against audited public-health evidence...</p></div>";

  const res = await fetch("/api/verify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ claim, lang: state.lang, includePubMed })
  });
  const data = await res.json();
  if (!data.ok) {
    out.innerHTML = `<div class="card"><p style="color:var(--danger)">${esc(data.error)}</p></div>`;
    return;
  }

  const emergencyHtml = data.redFlags.emergencyDetected
    ? `<div class="emergency-banner">${esc(data.redFlags.emergencyNotice)}</div>`
    : "";

  const flagsHtml = data.redFlags.flags.length
    ? data.redFlags.flags
        .map(
          (f) => `<div class="flag-item ${esc(f.severity)}"><strong>${esc(f.label)}</strong><div>${esc(f.explanation)}</div></div>`
        )
        .join("")
    : "<p class='muted'>No manipulation red flags detected in the phrasing.</p>";

  const pubmedHtml = data.pubmed?.articles?.length
    ? `<h3>Live NIH PubMed Literature</h3><ul class="sources-list">${data.pubmed.articles
        .map((a) => `<li><a href="${esc(a.url)}" target="_blank" rel="noopener">${esc(a.title)}</a> (${esc(a.journal)}, ${esc(a.pubdate)})</li>`)
        .join("")}</ul>`
    : "";

  out.innerHTML = `
    ${emergencyHtml}
    <div class="card">
      <span class="verdict-badge verdict-${esc(data.verdict)}">${esc(data.verdictLabel)}</span>
      <h2>${esc(data.claimTitle)}</h2>
      <p>${esc(data.plainSummary)}</p>
      <p><strong>Recommended Next Step:</strong> ${esc(data.whatToDo)}</p>

      <h3>Misinformation Red-Flag Analysis (Manipulation Risk: ${esc(data.redFlags.manipulationRiskScore)}/100)</h3>
      ${flagsHtml}

      <h3>Authoritative Sources</h3>
      <ul class="sources-list">
        ${data.sources.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.org)} — ${esc(s.title)}</a></li>`).join("")}
      </ul>
      ${pubmedHtml}

      <h3>Shareable Fact-Check Card (for WhatsApp / LINE / Group Chats)</h3>
      <button id="btn-copy-card" class="btn-secondary">Copy Fact-Check Card</button>
      <div class="share-box" id="share-card-text">${esc(data.shareableCard)}</div>
      <p class="muted" style="margin-top:12px;">${esc(data.disclaimer)}</p>
    </div>
  `;

  document.getElementById("btn-copy-card")?.addEventListener("click", async () => {
    await navigator.clipboard?.writeText(data.shareableCard);
    const btn = document.getElementById("btn-copy-card");
    if (btn) btn.textContent = "Copied!";
  });
}

async function runSimplify() {
  const text = document.getElementById("jargon-input").value.trim();
  const out = document.getElementById("simplify-result");
  out.classList.remove("hidden");

  const res = await fetch("/api/simplify", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text, lang: state.lang })
  });
  const data = await res.json();
  if (!data.ok) {
    out.innerHTML = `<div class="card"><p style="color:var(--danger)">${esc(data.error)}</p></div>`;
    return;
  }

  out.innerHTML = `
    <div class="card">
      <h3>Plain-Language Version</h3>
      <p style="font-size:1.05rem;">${esc(data.simplified)}</p>
      <p class="muted">Original readability: Grade ${esc(data.originalReadability.gradeLevel)} (${esc(data.originalReadability.levelLabel)}) · Terms explained: ${data.replacements.length}</p>
      ${data.replacements.length ? `<ul>${data.replacements.map((r) => `<li><strong>${esc(r.term)}</strong> → ${esc(r.plain)}</li>`).join("")}</ul>` : ""}
    </div>
  `;
}

document.querySelectorAll(".lang-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".lang-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.lang = btn.dataset.lang;
    renderSamples();
    loadLibrary();
  });
});

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".tab").forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    document.getElementById(`panel-${tab.dataset.tab}`).classList.add("active");
  });
});

document.getElementById("btn-verify").addEventListener("click", runVerify);
document.getElementById("btn-simplify").addEventListener("click", runSimplify);
document.getElementById("btn-sample-jargon").addEventListener("click", () => {
  document.getElementById("jargon-input").value =
    "Patient presented with acute dyspnea, pyrexia, and hypertension. Prophylaxis is recommended; NSAIDs are contraindicated due to edema risk.";
});

renderSamples();
loadLibrary();

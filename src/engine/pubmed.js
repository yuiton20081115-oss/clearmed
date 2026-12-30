/**
 * Optional, zero-cost live PubMed E-Utilities lookup (NCBI / NIH).
 * Gracefully degrades to offline mode on timeout or network failure.
 */

export async function searchPubMed(query, options = {}) {
  const timeoutMs = options.timeoutMs ?? 4000;
  const maxResults = Math.min(3, options.maxResults ?? 3);
  const q = String(query || "").trim().slice(0, 120);
  if (!q) return { available: false, articles: [] };

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const searchUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&retmode=json&retmax=${maxResults}&term=${encodeURIComponent(q)}`;
    const sRes = await fetch(searchUrl, { signal: controller.signal });
    if (!sRes.ok) return { available: false, articles: [] };
    const sData = await sRes.json();
    const ids = sData?.esearchresult?.idlist || [];
    if (!ids.length) return { available: true, articles: [] };

    const sumUrl = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&retmode=json&id=${ids.join(",")}`;
    const sumRes = await fetch(sumUrl, { signal: controller.signal });
    if (!sumRes.ok) return { available: false, articles: [] };
    const sumData = await sumRes.json();

    const articles = ids
      .map((id) => {
        const item = sumData?.result?.[id];
        if (!item) return null;
        return {
          pmid: id,
          title: item.title || "PubMed Article",
          journal: item.fulljournalname || item.source || "",
          pubdate: item.pubdate || "",
          url: `https://pubmed.ncbi.nlm.nih.gov/${id}/`
        };
      })
      .filter(Boolean);

    return { available: true, articles };
  } catch {
    return { available: false, articles: [] };
  } finally {
    clearTimeout(timer);
  }
}

# ClearMed

**A multilingual health claim checker, misinformation warning detector, and plain-language medical glossary.**

Built from scratch on December 30, 2026 for **HackTheCure 2026** (Track: *Health Education & Misinformation*).

## AI use disclosure

**This project was built with AI assistance under the participant's direction.** The participant instructed an AI assistant (Grok Bot) to find and build a project, and later approved entering this project in HackTheCure 2026. The AI assistant wrote the application's code, the multilingual content, the tests, this documentation, and the captioned demo video. The participant is responsible for reviewing the work and submitting it. The app itself does not call a generative AI model; it uses a fixed, curated set of entries and keyword rules.

## What ClearMed does

ClearMed helps people pause before they share or act on a health message they received in a family group chat or on social media.

1. **Claim checking in English, Japanese, Spanish, and Simplified Chinese.** The app compares pasted text with 16 curated entries linked to public-health sources (WHO, CDC, NHS, FDA, NIH, and Japan's MHLW). It returns `SUPPORTED`, `CONTRADICTED`, `MISLEADING`, or `UNVERIFIED`. If no entry matches all required keyword groups, it returns `UNVERIFIED` and offers links to search official sites.
2. **Warning signs.** Eight groups of patterns look for persuasive phrasing such as guaranteed cures, conspiracy framing, advice to stop prescribed medication, pressure to share immediately, and sales pitches. Certain urgent phrases trigger a safety notice.
3. **Medical term simplifier.** Explains 24 English medical terms and adds the explanation in the selected language. An English-only Flesch-Kincaid readability score is shown for the original text.
4. **Shareable fact-check card.** Produces a text summary with source links that can be copied into WhatsApp, LINE, or another chat.
5. **Optional PubMed lookup.** When enabled, queries the free NCBI PubMed API. If the request fails, the rest of the result still appears.

## Limitations

ClearMed is a student prototype and an educational tool, not medical advice. It has not been clinically reviewed. Its keyword matching has limited coverage and does not reliably interpret negation: for example, "antibiotics do not cure the common cold" can match the same topic as the opposite claim. Always read the related explanation and its sources rather than relying on the label alone. The numeric match value returned by the API is a keyword-overlap score, not a statistical probability.

## Quick start

Requires **Node.js 18+**. No `npm install`, account, or API key is needed.

```bash
npm test
npm start
```

Open http://localhost:3000. Set `PORT` to use another port.

## REST API

| Endpoint | Method | Description |
|---|---|---|
| `/api/health` | `GET` | Health check, entry count, supported languages |
| `/api/evidence?lang=en` | `GET` | List entries (`en`, `ja`, `es`, `zh`) |
| `/api/verify` | `POST` | `{ "claim": "...", "lang": "en", "includePubMed": false }` returns the related result, warning signs, and a shareable card |
| `/api/simplify` | `POST` | `{ "text": "...", "lang": "en" }` returns explanations of recognized medical terms |

## Architecture

```
src/
├── data/
│   ├── evidence-db.js   # Curated entries and public-health source links
│   └── jargon-dict.js   # Medical terms explained in four languages
├── engine/
│   ├── analyzer.js      # Warning-sign patterns and safety notices
│   ├── verifier.js      # Multilingual keyword matching
│   ├── readability.js   # Readability score, term explanations, share cards
│   └── pubmed.js        # Optional PubMed lookup
└── server.js            # Node.js HTTP API and static UI server
public/                  # Web UI (HTML/CSS/ES modules)
test/clearmed.test.js    # Automated unit and HTTP integration tests
```

The server does not write submitted claims to a database or to disk.

## License

MIT License — see [LICENSE](LICENSE).

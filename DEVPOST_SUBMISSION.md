# Devpost Submission — ClearMed (HackTheCure 2026)

Deadline: **January 3, 2027, 14:00 JST** (January 2, 2027, 11:59 PM EST).
Fields marked **[PASTE AFTER PUBLISHING]** can only be filled after the repository and video are published.

## Project name

ClearMed

## Elevator pitch (tagline)

A free, four-language tool for checking common health claims against public-health sources and explaining medical terms in plain language.

## Track

Health Education & Misinformation

(Devpost prize category: Healthcare Education & Misinformation)

## Video demo link

[PASTE AFTER PUBLISHING: YouTube URL for clearmed-demo.mp4]

## Code repository

[PASTE AFTER PUBLISHING: public GitHub repository URL]

## Try it out links

[PASTE AFTER PUBLISHING: public GitHub repository URL]
There is no hosted live demo. The app runs locally by following the README.

## Thumbnail

Use `clearmed-thumbnail.png`, saved next to the video outside this repository.

## Team members

Solo entry: Yuito Mori (唯斗 森). No other team members.

## About the project

### Inspiration

Health advice often reaches people as a forwarded message from someone they trust: a grandparent sharing a home remedy, or a friend forwarding a social media post. Some of that advice is harmless, but some is not, such as taking antibiotics for a cold or giving honey to a baby under one year old. Public-health information is available from WHO, CDC, and other agencies, yet it may be written in another language or in technical terms. People without a paid subscription or a reliable internet connection also need a way to check these messages. ClearMed brings a quick check, an explanation, and a reply that can be sent back into the same group chat into one free tool.

### What it does

- **Checks common health claims** pasted in English, Japanese, Spanish, or Simplified Chinese against 16 curated entries linked to WHO, CDC, NHS, FDA, NIH, and Japan's Ministry of Health, Labour and Welfare. It explains the related topic and suggests a safer next step.
- **Says when it does not know.** A claim outside the curated library is labeled unverified, and the user gets links to search MedlinePlus and WHO.
- **Detects warning signs** in eight categories, including guaranteed cures, appeals to conspiracy, advice to stop prescribed medicine, pressure to share immediately, personal anecdotes presented as proof, and product sales. Urgent phrases trigger a safety notice.
- **Explains medical terms.** Recognizes 24 English medical terms, such as dyspnea, pyrexia, and hypertension, and explains them in the selected language.
- **Creates a shareable fact-check card** with source links for WhatsApp, LINE, or other group chats.
- **Optionally searches PubMed** for related scientific literature. This feature needs no API key.

ClearMed is an educational prototype. It does not diagnose or treat anyone.

### How we built it

ClearMed was built from scratch on December 30, 2026, during the HackTheCure event window.

**AI use disclosure:** This project was built with AI assistance under the participant's direction. The participant instructed an AI assistant (Grok Bot) to find and build a project and subsequently approved submitting ClearMed to HackTheCure 2026. The AI assistant wrote the application code, the multilingual content, the tests, the documentation, and the captioned demo video.

The app uses Node.js with no third-party runtime dependencies. Each curated entry stores its topic, explanations in four languages, recommended actions, and source links. A claim matches an entry only when it contains terms from every required keyword group; for example, matching "antibiotics and colds" requires both an antibiotic term and a cold or virus term. Separate patterns detect warning phrases. A small Node.js HTTP server exposes JSON endpoints and serves an HTML, CSS, and JavaScript interface. The running app is rule-based and does not use a generative AI model.

### Challenges we ran into

- **Avoiding unrelated matches.** A single word such as "cold" can refer to weather or illness. Requiring several keyword groups reduced these unrelated matches.
- **Handling different writing systems.** English and Spanish words are separated by spaces, while Japanese and Chinese usually are not. The matcher normalizes text and supports entries written for all four languages.
- **Recognizing varied phrasing.** An early automated test failed because the medication warning pattern did not recognize the phrase "Stop taking your prescribed insulin." The pattern was expanded and the test now passes.
- **Deciding what to do with unknown claims.** Rather than guessing, the app returns an explicit unverified result.

### Accomplishments that we're proud of

- A working web app and REST API with 16 health topics and 24 medical-term explanations in four languages.
- All 11 automated unit and HTTP integration tests pass, covering multilingual checks, unverified claims, warning detection, term explanations, and API error handling.
- No paid services, accounts, API keys, or third-party runtime packages are required.

### What we learned

Checking health information requires showing people where an answer comes from and being clear when there is not enough information. Keyword matching makes a small app transparent and cheap to run, but it cannot reliably understand negation or every way of wording a claim. A useful health tool should therefore show the underlying explanation and source, not only a verdict label. Making a short, sourced reply that a user can forward is also one way to counter misinformation in the same place it spreads.

### What's next for ClearMed

1. Have a clinician or public-health professional review the entries, and have fluent speakers review each translation.
2. Add more topics, such as dengue prevention and maternal health, and improve handling of negated and mixed claims.
3. Run a usability test with students and families, with appropriate permissions. No user testing has been conducted yet.
4. Package ClearMed as an offline app and connect its existing API to a LINE or WhatsApp assistant, so students could share it through schools and community centers.

## Built with

javascript, nodejs, html5, css3, rest-api, pubmed-api, ai-assisted-development

## Additional information / AI disclosure

This project was built with AI assistance under the participant's direction. An AI assistant (Grok Bot) generated the code, content, tests, documentation, and captioned demo video. The video shows the locally running app and uses on-screen text captions; it contains no voice narration. All example messages in the demo are illustrative. ClearMed is an educational prototype and has not been clinically reviewed.

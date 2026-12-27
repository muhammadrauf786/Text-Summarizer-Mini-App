# Text Summarizer Mini App: Three Cards, Honest Limits

Paste a wall of text and get three cards back: a one-sentence TL;DR, a bulleted list of key facts, and an explain-like-I-am-five version. The three model calls run concurrently, with skeleton loaders while you wait.

Write-up with honest limits: https://muhammadrauf.com/text-summarizer-mini-app-tldr-key-facts-eli5/

## Honest scope

- Silent truncation. Only the first 10,000 characters reach the model. The counter shows the 50 character minimum but never a maximum, so a long chapter is summarized from its beginning alone, with no warning, chunking, merging, or refusal. All three cards read the same partial text and corroborate each other.
- Three bills, all or nothing. Every click is three separate billed calls carrying the full text three times. There is no single-card option and no cache. The calls are awaited as one bundle, so one failure discards the two successful summaries, shows an alert, and leaves the skeleton cards pulsing.
- Answers inserted as raw HTML. All three replies go into the page unescaped, bullets included. The pasted text is unfenced in every prompt, so a document containing its own instructions can steer the summary and its markup.
- Faithfulness uncontrolled. No rule to preserve numbers, names, dates, or qualifiers, no citations to source passages, no check that the TL;DR is one sentence, and the three cards are never reconciled with each other. Language and length are left to the model. Treat the cards as triage, not a substitute for the source.
- Credit: button disabled under 50 characters, server repeats the minimum check, concurrency is real, skeleton loaders, button disables while summarizing, responsive one-to-three column grid.
- Page gaps: textarea has a placeholder but no label, results are never announced, no viewport setting, heading level skipped, readiness shown by colour. No copy, download, save, or history, refresh deletes text and summaries.
- Route unauthenticated with no rate limit, quota, timeout, or cost ceiling. Text type never checked, length only. Older hardcoded model, first choices trusted, generic failure sentence. Empty licence and ignore files replaced in this cleanup. Test asserts true equals true.

## Installation

```bash
git clone https://github.com/muhammadrauf786/Text-Summarizer-Mini-App.git
cd Text-Summarizer-Mini-App
npm install
# Create a .env file with your OPENAI_API_KEY, then:
npm start
```

## Usage

Start the server, open the local page, paste text of at least 50 characters, and press Summarize. Keep the text under 10,000 characters or the end is silently ignored. Do not expose it publicly on your own key until limits exist.

## Testing

Syntax checks were run on all three JavaScript files on 28 December 2026 and passed. The existing test was run and passed, but it only asserts true equals true. No server, browser, or model call was run. This README is based on a static trace of the committed source.

## Build order

1. Announce the limit, or chunk and merge partial summaries.
2. Counter shows maximum as well as minimum.
3. Settle each card independently, retry per card.
4. Single-view option and cache for repeat pastes.
5. Render answers as text, fence the pasted document.
6. Faithfulness rules and source citations per fact.
7. Copy, download, save, history.
8. Label, live region, viewport, heading order.
9. Rate limits, quota, timeout, cost ceiling if hosted.
10. Real tests for truncation, escaping, failure handling.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Every summary claim needs a source passage behind it.

## License

MIT, see [LICENSE](LICENSE).

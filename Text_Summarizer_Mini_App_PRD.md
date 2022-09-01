# Product Requirements Document (PRD)

**Project Title:** Text Summarizer Mini-App
**Category:** Vanilla JS & Node.js - AI Frontend/Backend Utilities
**Target Audience:** Students, Researchers.

## 1. Executive Summary & Objective
A clean, distraction-free web app where a user pastes a massive wall of text (like a Wikipedia article) and receives three different versions: A 1-sentence TL;DR, a bulleted list of key facts, and a "Explain like I'm 5" (ELI5) version.

## 2. Core Features & Capabilities
- **Multi-Prompt Execution:** The backend runs three concurrent API calls to OpenAI to generate the three variations simultaneously, minimizing wait time.
- **Character Counter:** Frontend JS validates the input length to ensure it isn't completely empty and doesn't exceed a predefined safe token limit.
- **Skeleton Loaders:** Uses CSS animations to show a skeleton loading state while waiting for the LLM response.

## 3. Technical Specifications & Architecture
- **Language:** HTML, CSS, Vanilla JS, Node.js.
- **Paradigm:** Concurrent API fetching.
- **Dependencies (Backend):** `express`, `openai`.

### 3.1 Required Directory Structure
```text
Text_Summarizer_Mini_App/
├── Text_Summarizer_Mini_App_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── src/
│   ├── index.js
│   ├── public/
│   │   ├── index.html
│   │   ├── style.css
│   │   └── app.js
└── tests/
    └── test.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Utility/Productivity" style.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Setup Text Summarizer API`.
  - **Commit 2:** Message: `Implement Promise.all for concurrent LLM requests`.
  - **Commit 3:** Message: `Build UI with CSS skeleton loaders`.

## 5. Security & Edge Cases
- **Empty Inputs:** Users clicking "Summarize" on an empty text box will waste API calls. The frontend MUST disable the submit button until `text.length > 50`.

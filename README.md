# Text Summarizer Mini-App

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Productivity](https://img.shields.io/badge/Productivity-Utility-green.svg)

## Description
A clean, distraction-free web app where a user pastes a massive wall of text and receives three different summarized versions:
1. A 1-sentence TL;DR
2. A bulleted list of key facts
3. An "Explain like I'm 5" (ELI5) version.

## Features
- **Concurrent Processing**: The backend runs three concurrent API calls to OpenAI to generate the three variations simultaneously, minimizing wait time using `Promise.all`.
- **Skeleton Loaders**: Beautiful CSS animations show a skeleton loading state while waiting.
- **Client-Side Validation**: Ensures inputs are > 50 characters before calling the API.

## Setup
1. Define your `OPENAI_API_KEY` in `.env`.
2. Run `npm start`.
3. Open `localhost:3000`.

**White-Hat Educational Disclaimer:** This project is strictly for educational purposes and productivity enhancement.

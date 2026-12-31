# HOLO MACHI — AI 3D Hologram Assistant

A browser-based 3D AI assistant powered by Three.js, Groq and the Web Speech API.

## Features
- Animated procedural 3D hologram avatar (no paid model asset required)
- Groq-powered AI chat through a protected Express backend
- Browser text-to-speech with voice toggle
- Responsive dark holographic interface
- Quick prompt examples

## Requirements
- Node.js 18+
- A Groq API key (create a new key if a previous one was exposed)

## Local setup
1. Install dependencies:
   `npm install`
2. Copy `.env.example` to `.env`.
3. Put your NEW Groq key in `.env` as `GROQ_API_KEY=...`.
4. Start development:
   `npm run dev`
5. Open the Vite URL shown in the terminal (usually http://localhost:5173).

The Express API runs on port 3000. For production, configure the frontend and backend under one origin or deploy the Express server to a Node-compatible host.

## Security
- Never commit `.env`.
- Never put API keys in frontend JavaScript, HTML, or Vite variables.
- Rotate any key accidentally shared in chat, screenshots, or a public repository.
- The browser's built-in speech synthesis provides voice output; it does not generate realistic human lip-sync.

## Stack
Three.js · Vite · Express · Groq API · Web Speech API

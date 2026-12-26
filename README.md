\# AI GATE Coach 🚀



An AI-powered preparation platform for GATE Electronics and Communication Engineering (EC) exam, powered by Google's Gemini AI.



\## 🌟 Features



\- \*\*🤖 AI Tutor\*\*: Get detailed explanations on any GATE EC topic with live Google Search integration

\- \*\*📚 Complete Syllabus\*\*: All GATE EC subjects with AI-generated study notes

\- \*\*📝 Practice Questions\*\*: Topic-wise questions with instant feedback, hints, and shortcuts

\- \*\*📊 PYQ Bank\*\*: Previous Year Questions from 2016-2026 with detailed solutions

\- \*\*⏱️ Mock Tests\*\*: Timed tests with negative marking and subject-wise analysis

\- \*\*📐 Formula Book\*\*: Complete formula reference with shortcuts for all subjects

\- \*\*⚡ Speed Training\*\*: Mental math drills and formula flashcards with spaced repetition

\- \*\*📈 Dashboard\*\*: Track progress, weak topics, and study streak



\## 📋 Subjects Covered



\- Engineering Mathematics

\- Networks, Signals and Systems

\- Electronic Devices

\- Analog Circuits

\- Digital Circuits

\- Control Systems

\- Communications

\- Electromagnetics

\- General Aptitude



\## 🛠️ Tech Stack



\### Backend

\- Node.js + Express

\- Google Gemini AI API

\- Browser-local progress storage (no shared guest record or user-progress database)



\### Frontend

\- React.js

\- React Router

\- Axios for API calls

\- React Icons



\## 🔐 Privacy & progress storage

- Syllabus checkmarks and dashboard progress are saved in this browser profile using versioned local storage.
- Progress is not synced to an account or across devices. Clearing this site's browser data can remove it.
- The backend does not expose a shared guest-progress record. Legacy `/api/progress` requests return `410 Gone`.
- AI Tutor and study-note prompts are sent to the backend's Gemini integration. Do not enter passwords, API keys, or confidential personal information into prompts.

## 🚀 Quick Start



\### Prerequisites

\- Node.js 22.12 or higher

\- NPM or Yarn

\- Gemini API key (get it from \[Google AI Studio](https://aistudio.google.com/))



\### Installation



1\. Clone the repository

```bash

git clone https://github.com/yourusername/ai-gate-coach.git

cd ai-gate-coach


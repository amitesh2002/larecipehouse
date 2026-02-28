# CaseForge

CaseForge is an AI-powered Case Builder Tool for faculty in management education.

## Tech Stack
- React + Vite + TailwindCSS
- Zustand for app state persistence
- Node.js + Express backend
- Google Gemini (`@google/generative-ai`)

## Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy env file:
   ```bash
   cp .env.example .env
   ```
3. Add your Gemini API key to `.env` as `VITE_GEMINI_API_KEY`.
4. Run app and backend:
   ```bash
   npm run dev
   ```

## Application Stages
1. Case Ideation
2. Input Item Builder
3. Exhibit Generation
4. Rubric Builder
5. Preview & Export

## Export Format
The app exports a single JSON document with case metadata, exhibits, input items, and rubrics, and supports uploading valid exports back into the wizard.

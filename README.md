# EduShare: offline peer-to-peer learning (prototype)

A design prototype of an app for students in places with weak or no internet. The idea: students and teachers share lessons (videos, PDFs, quizzes) with nearby phones over Bluetooth or Wi-Fi Direct, with no internet needed. Teachers can also send one file to a whole class at once.

This repo is the **web front end and one AI feature**. The screens work, but the device-to-device sharing is **simulated**: the nearby devices, the library and the progress numbers are sample data, and the transfer progress bars are animated in the browser. The AI document classifier is real and calls Google's Gemini model.

Built with Next.js, TypeScript, Tailwind CSS and Genkit (Google's toolkit for calling Gemini). It was first made in Firebase Studio.

<a href="https://studio.firebase.google.com/import?url=https%3A%2F%2Fgithub.com%2FSneha2003V%2Fedushare">
  <img
    height="32"
    alt="Continue in Firebase Studio"
    src="https://cdn.firebasestudio.dev/btn/continue_blue_32.svg">
</a>

## What it does

The app has five tabs:

| Tab | What you see |
|---|---|
| **Dashboard** | "My Library" of files received from classmates, and the subject library (Mathematics, Science, History, Languages, Art & Culture, Computer Science). Only Mathematics has sample chapters so far. |
| **Share** | A list of nearby devices. Pick one classmate, or turn on **Teacher Mode** to pick many, then pick a file and press Share. Each transfer shows a progress bar until it completes. |
| **Progress** | Lessons done, files shared, quizzes tried, and badges. |
| **Teacher Tools** | **AI Content Classifier**: paste the text of a document (at least 50 characters) and Gemini returns its school subject and a short description. |
| **Settings** | Language choice (English, Hindi, Bengali, Telugu) and a "Clear cache" option. These are screens only for now. |

## How the code is laid out

| File | What it does |
|---|---|
| `src/app/page.tsx` | The main screen with the five tabs. |
| `src/components/dashboard-tab.tsx` | Library and subject list. |
| `src/components/sharing-tab.tsx` | Device list, Teacher Mode (one-to-many), and the simulated transfers (progress goes up a random amount every half second until 100%). |
| `src/components/progress-tab.tsx` | Stats and badges. |
| `src/components/teacher-tools-tab.tsx` | The classifier form. Uses React's `useActionState` to call the server action and show the result. |
| `src/components/settings-tab.tsx` | Settings screen. |
| `src/app/actions/classify.ts` | Server action: checks the text is at least 50 characters (Zod), then calls the AI flow and returns the subject and description or an error. |
| `src/ai/flows/classify-document.ts` | The AI flow. Sends the text to Gemini and gets back `{ subject, description }`, checked with a Zod schema. |
| `src/ai/genkit.ts` | Sets up Genkit with the `gemini-2.0-flash` model. |
| `src/lib/data.ts` | Sample data: subjects and chapters, nearby devices, received files, stats and badges. |
| `src/components/ui/` | Ready-made UI parts from shadcn/ui. |
| `docs/blueprint.md` | The full product idea (device discovery, resume of broken transfers, duplicate checks, broadcast mode) and style notes. |

How the classifier works:

```
Teacher pastes text → classify.ts checks it (≥ 50 characters)
→ classify-document.ts sends it to Gemini → Gemini answers { subject, description }
→ the Teacher Tools tab shows the result
```

## How to run it

You need Node.js 20 and a Gemini API key (you can get one from Google AI Studio). The key is only needed for the classifier; the other tabs work without it.

```bash
npm install
echo "GEMINI_API_KEY=your-key-here" > .env
npm run dev
```

Then open http://localhost:9002.

Other commands:

- `npm run build`: production build
- `npm run typecheck`: TypeScript check
- `npm run genkit:dev`: opens the Genkit developer UI, to test the classifier flow on its own

## Tech used

Next.js 15 (App Router, server actions), React 18, TypeScript, Tailwind CSS, shadcn/ui (Radix UI), Genkit, Gemini 2.0 Flash, Zod, Firebase App Hosting settings (`apphosting.yaml`).

## Checks

- `.github/workflows/ci.yml`: builds the app and runs the type check on every push.
- `.github/workflows/security.yml`: `npm audit` and a secret scan (gitleaks).
- `PRODUCTION_CHECKLIST.md`: what is done and what is still open before this could go live.

## What is not built yet

- Real device discovery and file transfer. A web page in a normal browser cannot use Wi-Fi Direct, and Web Bluetooth is not built for large file transfers, so this part would need a mobile app (for example Android's Nearby Connections API).
- Resume of broken transfers, duplicate checks and offline storage, from `docs/blueprint.md`.
- Saving progress and settings.
- Tests. `npm audit` also reports known problems in the installed packages.

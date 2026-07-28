# Tie Breaker ⚡

**Tie Breaker** is an AI-powered decision analysis assistant designed to resolve tough choices through structured frameworks—including Pros & Cons analysis, Decision Matrix scoring, SWOT analysis, and weighted AI Tie-Breaker recommendations powered by Google Gemini.

---

## ✨ Key Features

- ⚖️ **Pros & Cons Analysis**: Evaluate options side-by-side with impact weighting (Low, Medium, High).
- 📊 **Decision Matrix**: Score options across weighted criteria (Cost, Feasibility, Impact, Risk, etc.).
- 🎯 **SWOT Analysis**: Breakdown Strengths, Weaknesses, Opportunities, and Threats for each choice.
- ⚡ **AI Tie Breaker**: Generate intelligent, objective recommendations and confidence scores using Gemini.
- 📄 **Export & Share**: Print or export clean PDF reports and decision summaries.
- 🎨 **Professional Polish Theme**: Clean, accessible, modern UI with dark mode support and responsive design.

---

## 🚀 Tech Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide Icons, Motion (Framer Motion)
- **Backend**: Node.js, Express, `tsx`
- **AI Integration**: `@google/genai` (Google Gemini 2.5 Flash API)
- **Build Tooling**: Vite & Esbuild

---

## 🛠️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) or [bun](https://bun.sh/)
- A Google Gemini API Key (obtain from [Google AI Studio](https://aistudio.google.com/))

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   cd YOUR_REPO_NAME
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory (or copy `.env.example`):
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Run the Development Server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

5. **Build for Production:**
   ```bash
   npm run build
   npm start
   ```

---

## 📁 Project Structure

```text
├── src/
│   ├── components/      # UI components & decision views (ProsCons, Matrix, SWOT, AI)
│   ├── types.ts         # Global TypeScript interfaces
│   ├── App.tsx          # Main application layout & state
│   └── main.tsx         # React entry point
├── server.ts            # Express server & Gemini API proxy
├── .env.example         # Template for environment variables
├── package.json         # Project dependencies & scripts
└── vite.config.ts       # Vite build configuration
```

---

## 📄 License

MIT License. Feel free to use and modify for your own decision-making needs!

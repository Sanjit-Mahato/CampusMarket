- **Deployed Link:** https://loquacious-moxie-5f6a2e.netlify.app/

# Campus Market Matchmaker 📚🎓

> Peer-to-peer textbook & academic material exchange platform for university students with AI-powered smart matching, automated condition evaluation, listing suggestions, and real-time deal alerts.

---

## 🌟 Features

- **🛍️ Buy & Sell Textbooks / Supplies:** Browse, filter, and list textbooks, calculators, lab equipment, and class notes with verified campus student profiles.
- **🤖 AI Copilot & Auto-Valuation:** Powered by Google Gemini AI for automated book description generation, condition grading assistance, fair pricing suggestions, and smart book title autocompletion.
- **🔍 Smart Matchmaking Engine:** Automatic buyer-seller match scoring based on course codes, editions, proximity, and budget.
- **📢 "Wanted" Requests & Instant Alerts:** Post requests for hard-to-find books and get notified immediately when a classmate lists a match.
- **⚡ Modern Tech Stack:** React 19, TypeScript, Vite, Tailwind CSS, Lucide icons, and optional Supabase backend sync with offline/mock fallback.

---

## 🚀 Quick Start

### 1. Prerequisites
- Node.js (v18 or newer)
- npm or yarn

### 2. Installation
```bash
git clone https://github.com/Sanjit-Mahato/CampusMarket.git
cd CampusMarket
npm install
```

### 3. Environment Setup (Optional)
Create a `.env` file in the root directory:
```env
# Optional: Supabase configuration
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key

# Optional: Google Gemini AI Key for live AI assistance
VITE_GEMINI_API_KEY=your_gemini_api_key
```
*(Note: If no API keys are provided, the platform runs seamlessly using built-in mock data and local fallback engines!)*

### 4. Run Development Server
```bash
npm run dev
```

### 5. Build for Production
```bash
npm run build
```

---

## 📁 Project Structure

```
├── public/                 # Static assets & SVG icons
├── src/
│   ├── assets/             # Images & visual graphics
│   ├── components/         # Reusable UI components (Navbar, AICopilot, ListingCard, etc.)
│   ├── lib/                # AI services, matchmaking logic, store, mock data & Supabase client
│   ├── pages/              # Main route views (Home, Browse, Sell, Dashboard, Auth, etc.)
│   ├── types/              # TypeScript interfaces & types
│   ├── App.tsx             # Main routing & application wrapper
│   ├── index.css           # Global design system & Tailwind styles
│   └── main.tsx            # Entry point
├── package.json
└── vite.config.ts
```

---

## 📄 License
This project is licensed under the [MIT License](LICENSE).

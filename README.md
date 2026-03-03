# QRForge

> **Professional QR Code Generator** — Instant. Secure. Professional.

QRForge is a clean, production-ready web application that generates QR codes for URLs, plain text, and vCard contact information. Built with React and Vite, styled with Tailwind CSS.

---

## Features

- **URL QR Codes** — Auto-prefixes `https://` if omitted
- **Text QR Codes** — Encode any plain text
- **Contact / vCard QR Codes** — Name, phone, email, organisation, website
- **Download as PNG** — One-click download of the generated QR code
- **Copy encoded data** — Copy raw QR data to clipboard
- **Dark professional UI** — Slate/Indigo theme with smooth transitions
- **Fallback rendering** — Uses QR Server API if the CDN fails

---

## Tech Stack

| Layer      | Technology              |
|------------|-------------------------|
| Framework  | React 18 + Vite         |
| Styling    | Tailwind CSS v4         |
| Icons      | Lucide React            |
| QR Engine  | QRious (CDN) + QR Server API (fallback) |
| Deployment | Vercel (recommended)    |

---

## Project Structure

```
qrforge/
├── public/
│   └── favicon.ico
├── src/
│   ├── App.jsx          ← Main component (QRForge)
│   ├── main.jsx         ← React entry point
│   └── index.css        ← Tailwind import
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js >= 18
- npm >= 9

### Installation

```bash
# 1. Clone or create the project
npm create vite@latest qrforge -- --template react
cd qrforge

# 2. Install dependencies
npm install lucide-react tailwindcss @tailwindcss/vite

# 3. Replace src/App.jsx with the QRForge source code
# 4. Update src/main.jsx (see below)
# 5. Update src/index.css (see below)
# 6. Update vite.config.js (see below)
```

### `src/main.jsx`

```jsx
import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
```

### `src/index.css`

```css
@import "tailwindcss";
```

### `vite.config.js`

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

---

## Running Locally

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Building for Production

```bash
npm run build
```

Output is placed in the `dist/` folder, ready for deployment.

---

## Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

Follow the CLI prompts. Your app will be live at a URL like:
`https://qrforge.vercel.app`

**Auto-deploy via GitHub:**
1. Push your project to a GitHub repository
2. Go to [vercel.com](https://vercel.com) → Import Project → Connect your repo
3. Vercel auto-deploys on every `git push`

### Netlify

```bash
npm run build
# Drag and drop the dist/ folder to netlify.com/drop
```

---

## Environment Variables

No environment variables are required. QRForge runs entirely client-side with no backend or API keys.

---

## Browser Support

| Browser | Support |
|---------|---------|
| Chrome  | ✅ Full  |
| Firefox | ✅ Full  |
| Safari  | ✅ Full  |
| Edge    | ✅ Full  |

---

## License

MIT License — free to use, modify, and distribute.

---

## Author

Built with ❤️ using React + Vite.
# Quick Setup Scripts

This folder contains the complete Automated E-Waste Disposal and Recycling Guide application.

## ⚡ Quick Start

### 1. Backend Setup (Terminal 1)
```bash
cd server
npm install
cp .env.example .env
# Edit .env with your API keys
npm run dev
```

### 2. Frontend Setup (Terminal 2)
```bash
cd client
npm install
cp .env.example .env.local
# Edit .env.local with your API keys
npm run dev
```

### 3. Open Browser
Visit: http://localhost:3000

## 📋 Requirements

- Node.js v18+
- npm or yarn
- OpenAI API Key
- Google Maps API Key
- MongoDB (local or Atlas)

## 📚 Documentation

See [README.md](./README.md) for complete documentation.

## 🚀 Project Files

- **`/server`** - Express.js backend with AI integration
- **`/client`** - Next.js frontend with Tailwind CSS
- **`.env.example`** - Environment variables template
- **`README.md`** - Full documentation and setup guide

# ♻️ Automated E-Waste Disposal and Recycling Guide

> **AI-Powered Web Application for Safe E-Waste Management**
>
> An intelligent platform that helps users safely dispose of electronic waste by identifying device types, detecting hazardous components, generating step-by-step disposal instructions, and suggesting nearby recycling centers.

---

## 🎯 Project Overview

The **Automated E-Waste Disposal and Recycling Guide** is a hackathon-ready full-stack web application powered by AI. It addresses the growing problem of electronic waste by making responsible recycling accessible and easy for everyone.

### Problem Statement
- Over 50 million tons of e-waste are generated globally each year
- Most people don't know how to safely dispose of electronics
- Hazardous materials in devices require proper handling
- Information about nearby certified recycling centers is scattered

### Solution
This application leverages AI to:
- ✅ Automatically identify device types from user descriptions
- ✅ Detect hazardous components (batteries, mercury, lead, etc.)
- ✅ Generate safe, step-by-step disposal instructions
- ✅ Locate nearby certified recycling centers
- ✅ Display environmental impact metrics
- ✅ Maintain a history of analyzed devices for tracking

---

## ✨ Key Features

| Feature | Description |
|---------|-------------|
| 🤖 **AI Device Analysis** | OpenAI-powered device identification and hazard detection |
| ⚠️ **Hazard Detection** | Identifies dangerous components requiring special handling |
| 📋 **Safety Instructions** | Step-by-step safe disposal guidance |
| 📍 **Location Services** | Find nearby recycling centers using Google Maps API |
| 🌍 **Environmental Impact** | CO₂ savings and materials recovery metrics |
| 💾 **History Tracking** | MongoDB storage of analysis records |
| 📱 **Responsive Design** | Works seamlessly on desktop and mobile devices |
| 🎨 **Eco-Friendly UI** | Green gradient design with smooth animations |

---

## 🛠 Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations and transitions
- **Axios** - HTTP client for API calls

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web server framework
- **Mongoose** - MongoDB object modeling
- **OpenAI SDK** - AI integration for device analysis
- **Morgan** - HTTP request logging
- **CORS** - Cross-Origin Resource Sharing

### Database
- **MongoDB** - NoSQL database for storing device records

### External APIs
- **OpenAI API** - GPT-4 for device analysis
- **Google Maps Places API** - Recycling center discovery

---

## 📋 Installation & Setup

### Prerequisites

Before starting, ensure you have:
- **Node.js v18+** - [Download](https://nodejs.org/)
- **npm or yarn** - Comes with Node.js
- **MongoDB** - [Local installation](https://docs.mongodb.com/manual/installation/) or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- **OpenAI API Key** - [Get API key](https://platform.openai.com/api-keys)
- **Google Maps API Key** - [Create API key](https://console.cloud.google.com)

### Quick Start (5-10 minutes)

#### 1. Clone and Navigate
```bash
cd E-Guardian2
```

#### 2. Backend Setup
```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env and add your API keys
# - OPENAI_API_KEY
# - GOOGLE_MAPS_API_KEY
# - MONGO_URI

# Start backend server
npm run dev
# Server runs on http://localhost:5000
```

#### 3. Frontend Setup (New Terminal)
```bash
# Navigate to client directory
cd client

# Install dependencies
npm install

# Create .env.local file
cp ../.env.example .env.local

# Edit .env.local with your API keys (see .env.example)

# Start frontend development server
npm run dev
# Frontend runs on http://localhost:3000
```

#### 4. Open Application
Visit **http://localhost:3000** in your browser.

---

## 📁 Project Structure

```
E-Guardian2/
├── server/                          # Backend
│   ├── controllers/
│   │   └── deviceController.js      # Route handlers
│   ├── services/
│   │   ├── openai.service.js        # OpenAI integration
│   │   └── googlemaps.service.js    # Google Maps integration
│   ├── models/
│   │   └── DeviceHistory.js         # MongoDB schema
│   ├── routes/
│   │   └── deviceRoutes.js          # API routes
│   ├── utils/
│   │   └── errorHandler.js          # Error handling
│   ├── index.js                     # Server entry point
│   ├── package.json
│   └── .env.example
│
├── client/                          # Frontend
│   ├── app/
│   │   ├── page.js                  # Home page (main app)
│   │   └── layout.js                # Root layout
│   ├── components/
│   │   ├── DeviceInputForm.js       # Input form component
│   │   ├── ResultCard.js            # Results display
│   │   ├── HazardBadge.js           # Hazard alerts
│   │   ├── RecyclingMap.js          # Google Maps embed
│   │   ├── ImpactCard.js            # Environmental impact
│   │   └── LoaderSpinner.js         # Loading indicator
│   ├── lib/
│   │   └── api.js                   # API utilities
│   ├── styles/
│   │   └── globals.css              # Global styles
│   ├── package.json
│   ├── next.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── .env.example                     # Environment template
└── README.md                        # This file
```

---

## 🚀 Running the Application

### Development Mode

**Terminal 1 - Backend:**
```bash
cd server
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd client
npm run dev
```

### Production Build

**Backend (stays the same):**
```bash
cd server
npm start
```

**Frontend:**
```bash
cd client
npm run build
npm start
```

---

## 📡 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Endpoints

#### 1. Analyze Device
**Endpoint:** `POST /devices/analyze-device`

**Request:**
```json
{
  "deviceDescription": "Old laptop with lithium battery and aluminum case",
  "latitude": 40.7128,
  "longitude": -74.0060
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "deviceType": "Laptop",
    "riskLevel": "High",
    "hazards": [
      "Lithium-ion Battery",
      "Mercury in circuit boards",
      "Cadmium"
    ],
    "disposalSteps": [
      "Back up all data",
      "Remove battery carefully",
      "Take to certified e-waste facility",
      "Obtain recycling certificate"
    ],
    "environmentalImpact": {
      "CO2_saved_kg": 45,
      "materials_recovered": "Aluminum, copper, rare earth elements"
    },
    "recyclingCenters": [
      {
        "name": "GreenTech Recycling",
        "address": "123 Eco Street, NY",
        "rating": 4.8,
        "isOpen": true
      }
    ],
    "recordId": "65abc123def456ghi789jkl"
  }
}
```

#### 2. Get Device History
**Endpoint:** `GET /devices/history?limit=10&skip=0`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "_id": "65abc123...",
      "deviceDescription": "...",
      "deviceType": "Laptop",
      "riskLevel": "High",
      "hazards": [...],
      "createdAt": "2024-01-15T10:30:00Z"
    }
  ],
  "pagination": {
    "total": 45,
    "limit": 10,
    "skip": 0,
    "pages": 5
  }
}
```

#### 3. Get Device by ID
**Endpoint:** `GET /devices/:id`

**Response:** Specific device record

#### 4. Health Check
**Endpoint:** `GET /health`

**Response:**
```json
{
  "status": "ok",
  "message": "E-Waste Disposal API is running",
  "timestamp": "2024-01-15T10:30:00Z"
}
```

---

## 🔧 Environment Variables

### Backend (.env)
```bash
OPENAI_API_KEY=sk_test_...
GOOGLE_MAPS_API_KEY=AIzaSyD...
MONGO_URI=mongodb://localhost:27017/ewaste-disposal
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env.local)
```bash
NEXT_PUBLIC_BACKEND_URL=http://localhost:5000
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=AIzaSyD...
```

---

## 💡 How It Works

### User Journey
1. **User describes device** → "Old Samsung phone with water damage"
2. **Enable location** → Browser geolocation access
3. **Click Analyze** → App sends to backend
4. **AI Analysis** → OpenAI processes the description
5. **Results Display:**
   - Device type and risk level
   - Hazard list with visual badges
   - Step-by-step disposal instructions
   - Environmental impact metrics
   - Nearby recycling centers on map
6. **History Saved** → Record stored in MongoDB

### AI System Prompt
The OpenAI integration uses structured prompts:
```
You are an environmental safety assistant.
Given a device description, return strict JSON with:
- deviceType
- riskLevel (Low, Medium, High)
- hazards (array)
- disposalSteps (array)
- environmentalImpact (CO2_saved_kg, materials_recovered)
Provide clear, practical, and safety-focused guidance.
Return only valid JSON.
```

---

## 🎨 UI Components

### DeviceInputForm
- Text area for device description
- Location permission button
- Submit button with loading state
- Error messaging

### ResultCard
- Device type display
- Risk level with color coding
  - 🟢 Low: Green
  - 🟡 Medium: Yellow
  - 🔴 High: Red
- Hazard badges with icons
- Numbered disposal steps

### RecyclingMap
- Embedded Google Maps
- Recycling centers list
- Distance and ratings

### ImpactCard
- CO₂ savings in kg
- Materials recovered
- Environmental benefits message

---

## 🚨 Error Handling

The application includes comprehensive error handling:

### Backend Error Handling
- Input validation with clear error messages
- Try-catch blocks in all async functions
- Structured error responses
- API key validation
- MongoDB connection retry logic

### Frontend Error Handling
- API failure notifications
- Loading states with spinners
- User-friendly error messages
- Graceful degradation

### Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| "Backend API is not connected" | Start backend with `npm run dev` in server folder |
| "Invalid OpenAI API key" | Check `.env` file has valid `OPENAI_API_KEY` |
| "MongoDB connection failed" | Ensure MongoDB is running or check `MONGO_URI` |
| "Location permission denied" | Allow browser location access when prompted |
| "Google Maps not loading" | Verify `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` in `.env.local` |

---

## 📦 Getting API Keys

### OpenAI API Key
1. Go to [platform.openai.com](https://platform.openai.com)
2. Click "API keys" in the sidebar
3. Create a new secret key
4. Copy and paste into `.env` as `OPENAI_API_KEY`

### Google Maps API Key
1. Go to [console.cloud.google.com](https://console.cloud.google.com)
2. Create a new project
3. Enable "Places API" and "Maps JavaScript API"
4. Go to "Credentials" and create an API key
5. Restrict key to your domains
6. Copy into `.env` files

### MongoDB
- **Local:** Install MongoDB Community Edition
- **Cloud:** Use [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) for free tier

---

## 🎯 Usage Examples

### Example 1: Analyzing a Laptop
```
Device: "Old MacBook Pro with 13-inch retina display, Intel i7, cracked screen"
Result:
- Device Type: Laptop
- Risk Level: High
- Hazards: Lithium battery, Mercury, Lead
- Steps: Back up data → Remove battery → Take to certified facility
- CO₂ Saved: 45 kg
```

### Example 2: Analyzing a Phone
```
Device: "iPhone 8 with broken screen, no longer turns on"
Result:
- Device Type: Smartphone
- Risk Level: Medium
- Hazards: Lithium battery
- Steps: Power off safely → Remove SIM → Professional recycling
- CO₂ Saved: 15 kg
```

---

## 🔐 Security Best Practices

- Never commit `.env` files to version control
- Keep API keys in environment variables
- Validate user input on both frontend and backend
- Use CORS to restrict API access
- Implement rate limiting for production
- Use HTTPS in production
- Sanitize database queries

---

## 📊 Database Schema

### DeviceHistory Model
```javascript
{
  _id: ObjectId,
  deviceDescription: String,           // User input
  deviceType: String,                  // AI identified
  riskLevel: String,                   // Low, Medium, High
  hazards: [String],                   // Array of hazards
  disposalSteps: [String],             // Step-by-step guide
  environmentalImpact: {
    CO2_saved_kg: Number,
    materials_recovered: String
  },
  latitude: Number,                    // User location
  longitude: Number,
  createdAt: Date,                     // Timestamp
  updatedAt: Date
}
```

---

## 🏆 Hackathon Pitch

### For Judges
**"E-Waste Disposal and Recycling Guide"** combines AI with environmental consciousness to solve a critical global problem. With over 50 million tons of e-waste generated annually, our app makes responsible recycling accessible to everyone.

**Key Differentiators:**
- ✅ AI-powered device analysis using GPT-4
- ✅ Real-time recycling center location services
- ✅ Beautiful, intuitive eco-friendly UI
- ✅ Production-ready architecture
- ✅ Easy setup and deployment

**Impact:**
- Reduces improper e-waste disposal
- Educates users about hazardous materials
- Connects users with certified recycling centers
- Tracks environmental metrics

---

## 🚀 Future Improvements

- [ ] User authentication and accounts
- [ ] Device disposal history with certificates
- [ ] Gamification (eco-points, badges)
- [ ] Manufacturer direct programs integration
- [ ] Mobile app (React Native)
- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Community forum for sharing tips
- [ ] Email notifications and reminders
- [ ] Integration with local government databases
- [ ] AR camera to scan device barcodes
- [ ] AI image recognition from photos

---

## 🤝 Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

## 📞 Support & Contact

- **Issues:** Create an issue on GitHub
- **Questions:** Reach out to the development team
- **Feedback:** We'd love to hear from you!

---

## 🌍 Environmental Impact

By using this application and properly recycling e-waste, you're contributing to:
- ♻️ Reducing landfill waste
- 🌱 Conserving natural resources
- ⚡ Saving energy
- 🌍 Protecting ecosystems

**Every device recycled counts!**

---

## 📚 References

- [E-Waste Statistics](https://www.unep.org/news-and-stories/story/e-waste-exploding-globally)
- [Safe E-Waste Disposal](https://www.epa.gov/recycle/electronics-donation-and-recycling)
- [OpenAI Documentation](https://platform.openai.com/docs)
- [Google Maps API](https://developers.google.com/maps/documentation)

---

**Made with ♻️ for a sustainable future**

*Last Updated: February 2026*

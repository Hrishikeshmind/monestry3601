# Monastery 360 - Digital Heritage Platform

A comprehensive digital platform for exploring Sikkim's monasteries with AI-powered features, interactive maps, and immersive experiences.

## 🏔️ Features

### 🗺️ Interactive Maps
- **Mappls Maps Integration** - Detailed Indian mapping with Sikkim focus
- **Monastery Markers** - 6 major Sikkim monasteries with detailed information
- **Route Planning** - AI-powered navigation between locations
- **Location Services** - Real-time user location and directions

### 🤖 AI-Powered Features
- **AI Chatbot** - Intelligent assistant for monastery and travel information
- **AI Trip Planner** - Personalized itineraries based on user preferences
- **Smart Recommendations** - Context-aware suggestions for visitors

### 🎨 Modern UI/UX
- **Dark Theme** - Tailwind CSS compatible dark mode
- **Responsive Design** - Works on desktop and mobile devices
- **Interactive Components** - Modern React components with smooth animations

### 📱 Additional Features
- **Digital Archives** - Cultural heritage preservation
- **Virtual Tours** - 360° monastery experiences
- **Events & Festivals** - Local cultural event information
- **Travel Services** - Comprehensive travel planning tools

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Hrishikeshmind/monestery-.git
   cd monestery-
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure API Keys**
   
   **For OpenAI (AI Features):**
   ```bash
   cp src/config/openai.example.ts src/config/openai.ts
   # Edit src/config/openai.ts and add your OpenAI API key
   ```
   
   **For Mappls Maps:**
   ```bash
   cp src/config/mappls.example.ts src/config/secure-mappls.ts
   # Edit src/config/secure-mappls.ts and add your Mappls credentials
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   ```
   http://localhost:8081
   ```

## 🔧 Configuration

### API Keys Required

1. **OpenAI API Key** (for AI features)
   - Get from: https://platform.openai.com/
   - Used for: Chatbot and Trip Planner
   - Cost: ~$5-20/month for moderate usage

2. **Mappls API Key & Auth Token** (for maps)
   - Get from: https://developer.mappls.com/
   - Used for: Interactive maps and navigation
   - Cost: Varies based on usage

### Environment Setup

Create the following files with your actual credentials:

- `src/config/openai.ts` - OpenAI configuration
- `src/config/secure-mappls.ts` - Mappls Maps configuration

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Shadcn/ui components
│   ├── ChatBot.tsx     # AI Chatbot component
│   ├── AITripPlanner.tsx # AI Trip Planner
│   └── MapplsAuthDialog.tsx # Map authentication
├── pages/              # Page components
│   ├── Index.tsx       # Homepage
│   ├── MapNavigation.tsx # Map page
│   ├── MapplsMapNavigation.tsx # Mappls Maps
│   └── AITripPlanner.tsx # Trip planning page
├── config/             # Configuration files
│   ├── openai.example.ts # OpenAI template
│   └── mappls.example.ts # Mappls template
├── services/           # API services
│   └── openaiService.ts # OpenAI integration
└── lib/                # Utility functions
    └── utils.ts        # Common utilities
```

## 🎯 Key Pages

- **Homepage** (`/`) - Landing page with hero section
- **Map Navigation** (`/map`) - Interactive Mappls Maps
- **AI Trip Planner** (`/ai-trip-planner`) - AI-powered itinerary generation
- **Explore Monasteries** (`/explore`) - Monastery listings and virtual tours
- **Digital Archives** (`/archives`) - Cultural heritage content
- **Events** (`/events`) - Local festivals and events

## 🤖 AI Features

### Chatbot
- **Access**: Available on all pages (floating button)
- **Capabilities**: 
  - Monastery information and history
  - Travel advice and recommendations
  - Cultural guidance and etiquette
  - Real-time conversation with context

### Trip Planner
- **Access**: `/ai-trip-planner` or Travel menu
- **Features**:
  - Personalized itineraries
  - Budget-conscious planning
  - Interest-based recommendations
  - Detailed daily schedules

## 🗺️ Map Features

### Mappls Maps Integration
- **Indian mapping** with detailed Sikkim coverage
- **Monastery markers** for 6 major locations
- **Route calculation** between user location and destinations
- **Multiple map styles** (streets, satellite, terrain)
- **Location services** with permission handling

### Monastery Locations
1. Rumtek Monastery (East Sikkim)
2. Pemayangtse Monastery (West Sikkim)
3. Tashiding Monastery (West Sikkim)
4. Enchey Monastery (Gangtok)
5. Phodong Monastery (North Sikkim)
6. Lachung Monastery (North Sikkim)

## 🛠️ Development

### Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

### Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS + Shadcn/ui
- **Maps**: Mappls Maps SDK
- **AI**: OpenAI GPT-4o-mini
- **Build Tool**: Vite
- **Package Manager**: npm

## 🔒 Security

### API Key Protection
- Configuration files are gitignored
- Template files provided for setup
- No sensitive data in repository
- Environment-based configuration

### Best Practices
- Input validation and sanitization
- Error handling and user feedback
- Rate limiting for API calls
- Secure credential storage

## 📊 Performance

### Optimizations
- **Code Splitting** - Lazy loading of components
- **Image Optimization** - Optimized assets
- **Caching** - API response caching
- **Bundle Size** - Optimized build output

### Monitoring
- API usage tracking
- Error logging
- Performance metrics
- User analytics

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Deployment Options
- **Vercel** - Recommended for React apps
- **Netlify** - Static site hosting
- **AWS S3** - Static website hosting
- **GitHub Pages** - Free hosting option

### Environment Variables
Set the following in your deployment platform:
- `VITE_OPENAI_API_KEY` - Your OpenAI API key
- `VITE_MAPPLS_API_KEY` - Your Mappls API key
- `VITE_MAPPLS_AUTH_TOKEN` - Your Mappls auth token

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

### Documentation
- [AI Integration Guide](AI_INTEGRATION_GUIDE.md)
- [Mappls Setup Guide](MAPPLS_SETUP.md)
- [Deployment Guide](DEPLOYMENT.md)

### Issues
- GitHub Issues for bug reports
- Feature requests welcome
- Pull requests encouraged

## 🙏 Acknowledgments

- **Sikkim Tourism** - For cultural information
- **Mappls** - For mapping services
- **OpenAI** - For AI capabilities
- **Shadcn/ui** - For UI components

---

**Monastery 360** - Preserving Sikkim's spiritual heritage through digital innovation 🏔️✨
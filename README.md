# Migraine Tracker

A comprehensive web application to track migraine triggers (food, sleep, stress, etc.) with AI-powered analysis.

## Features
- **WhatsApp Integration**: Log meals and sleep via WhatsApp.
- **AI Analysis**: Google Gemini analyzes food photos and patterns.
- **Dashboard**: Visual insights into triggers.
- **Design**: "Deep Serenity" theme for a calming experience.

## Tech Stack
- **Frontend**: Next.js 14, Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: Supabase (PostgreSQL)
- **AI**: Google Gemini API
- **Infrastructure**: Docker, GitHub Actions

## Getting Started

### Prerequisites
- Node.js 18+
- Docker (optional, for containerized run)
- Supabase account
- Google AI Studio API Key
- Meta for Developers account (WhatsApp)

### Installation

1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd migraine-tracker
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env.local` file with:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
   GEMINI_API_KEY=your_key
   WHATSAPP_ACCESS_TOKEN=your_token
   WHATSAPP_PHONE_NUMBER_ID=your_phone_id
   WHATSAPP_BUSINESS_ACCOUNT_ID=your_business_id
   GOOGLE_CLOUD_PROJECT_ID=migrain-tracker-479006
   GOOGLE_APPLICATION_CREDENTIALS=./service-account-key.json
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

### Docker

Build and run with Docker Compose:
```bash
docker-compose up --build
```

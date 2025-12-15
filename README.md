# VisaBridge AI

A comprehensive visa eligibility assessment tool with rule-based evaluation and AI-powered recommendations.

## Features

- **Rule-based Evaluation**: Deterministic scoring for O-1A, EB-1A, EB-2 NIW, and H-1B visas
- **AI Analysis**: OpenAI-powered visa path recommendations with probability scores
- **Personalized Guidance**: Motivating but realistic advice tailored to your profile
- **Attorney Briefs**: Detailed legal summaries for immigration lawyer review

## Project Structure

```
VisaBridge_AI/
├── frontend/
│   ├── index.html
│   ├── assets/
│   │   ├── css/
│   │   │   └── styles.css
│   │   └── js/
│   │       ├── app.js (rule-based logic)
│   │       ├── api-client.js (API calls)
│   │       └── ui-handler.js (AI results rendering)
│   └── .env.example
├── backend/
│   ├── server.js
│   ├── routes/
│   │   └── visa-routes.js
│   ├── services/
│   │   ├── openai-service.js
│   │   └── prompt-builder.js
│   ├── package.json
│   └── .env.example
└── README.md
```

## Setup

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file (copy from `.env.example`):
   ```bash
   cp .env.example .env
   ```

4. Add your OpenAI API key to `.env`:
   ```
   OPENAI_API_KEY=sk-your-api-key-here
   PORT=3000
   ```

5. Start the server:
   ```bash
   npm start
   ```

The server will run on `http://localhost:3000`

### Frontend Setup

1. The frontend is static HTML/CSS/JS - no build step required.

2. For local development, you can use any static file server:
   ```bash
   # Using Python
   cd frontend
   python3 -m http.server 8080
   
   # Using Node.js (http-server)
   npx http-server frontend -p 8080
   ```

3. Open `http://localhost:8080` in your browser.

4. If the backend is running on a different URL, you can set it in the browser console:
   ```javascript
   window.API_URL = 'http://localhost:3000';
   ```

## API Endpoints

### POST `/api/analyze-visa-paths`
Analyzes visa eligibility and returns probability scores.

**Request:**
```json
{
  "profile": { ... },
  "ruleBasedEvaluation": { ... }
}
```

**Response:**
```json
{
  "recommendations": [
    {
      "visa": "O-1A",
      "probability": 75,
      "rationale": "...",
      "strengths": ["..."],
      "gaps": ["..."]
    }
  ],
  "primaryRecommendation": "O-1A"
}
```

### POST `/api/personalized-reasoning`
Generates personalized guidance for a recommended visa path.

**Request:**
```json
{
  "profile": { ... },
  "recommendedVisa": "O-1A",
  "probability": 75
}
```

### POST `/api/lawyer-summary`
Generates a detailed legal brief for attorney review.

**Request:**
```json
{
  "profile": { ... },
  "ruleBasedEvaluation": { ... },
  "aiAnalysis": { ... }
}
```

## Environment Variables

### Backend
- `OPENAI_API_KEY`: Your OpenAI API key (required)
- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment (development/production)

### Frontend
- `API_URL`: Backend API URL (default: http://localhost:3000)

## Development

### Running Locally

1. Start the backend:
   ```bash
   cd backend
   npm install
   npm start
   ```

2. Serve the frontend:
   ```bash
   cd frontend
   python3 -m http.server 8080
   ```

3. Open `http://localhost:8080` in your browser.

## Deployment

### Backend
Deploy to Railway, Render, or any Node.js hosting service. Set environment variables in your hosting platform.

### Frontend
Deploy to Vercel, Netlify, or GitHub Pages. Update `API_URL` to point to your deployed backend.

## License

Educational tool only; not legal advice.


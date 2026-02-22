# CT Thread Machine 🧵

> Paste content. Get viral threads.

Convert any long-form content (articles, video scripts, research reports) into viral-optimized Crypto Twitter threads with one click.

## Features

- **5 Thread Styles**: Alpha Call, Educational, Hot Take, Narrative, Data Driven
- **5 CT Tones**: Miles Deutscher, Cobie, Hsaka, Professional, Degen
- **Hook Generator**: 5 alternative scroll-stopping openers with 🔥 ratings
- **Real-time Preview**: See your thread exactly as it'll look on X/Twitter
- **Inline Editing**: Edit individual tweets, char count validation
- **One-click Copy**: Copy entire thread or individual tweets

## Quick Start

```bash
# Set your OpenRouter API key
export OPENROUTER_API_KEY=your_key_here

# Install deps
cd frontend && npm install && cd ..
pip install fastapi uvicorn httpx pydantic

# Run
chmod +x start.sh && ./start.sh
```

Backend: http://localhost:8003 | Frontend: http://localhost:5173

## Tech Stack

- **Backend**: FastAPI + OpenRouter API (Gemini 2.5 Flash)
- **Frontend**: React + Vite
- **Design**: GitHub-dark theme (#0d1117), accent blue (#58a6ff)

## Author

**BomBiggy.eth**

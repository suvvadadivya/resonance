# 🎵 Resonance — Music-Driven Action RPG

> *A fantasy action RPG where your musical soul shapes your adventure.*

Resonance is a stylized music-inspired action RPG where a player's digital music identity shapes their in-game character, world affinity, abilities, and progression.

## 🌍 Worlds

| World | Style | Gameplay |
|-------|-------|----------|
| **Neon Pulse City** | Cyberpunk, neon, rhythm-combat | Fast-paced combat, combos, beat-synced mechanics |
| **Dreamveil Forest** | Cozy fantasy, dreamlike | Exploration, puzzles, spirit restoration |

## 🏗️ Architecture

```
resonance/
├── frontend/          # Next.js app shell + Phaser.js game
│   ├── src/
│   │   ├── app/           # Next.js App Router pages
│   │   ├── components/    # React UI components
│   │   ├── game/          # Phaser.js game engine
│   │   │   ├── scenes/    # Game scenes (Boot, Menu, World1, World2, etc.)
│   │   │   ├── entities/  # Player, enemies, bosses
│   │   │   ├── systems/   # Combat, rhythm, progression
│   │   │   └── config.ts  # Phaser config
│   │   ├── lib/           # Spotify OAuth, API clients
│   │   └── store/         # Zustand global state
│   └── public/
│       └── assets/        # Sprites, audio, fonts
└── backend/           # FastAPI Python backend
    ├── app/
    │   ├── api/           # Route handlers
    │   ├── models/        # SQLAlchemy models
    │   ├── services/      # Spotify, class generation, game logic
    │   └── core/          # Config, DB, auth
    └── alembic/           # DB migrations
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Python 3.11+
- PostgreSQL
- Spotify Developer App (Client ID + Secret)

### Frontend

```bash
cd frontend
npm install
cp .env.example .env.local
# Fill in SPOTIFY_CLIENT_ID, NEXT_PUBLIC_API_URL
npm run dev
```

### Backend

```bash
cd backend
python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
cp .env.example .env
# Fill in DATABASE_URL, SPOTIFY_CLIENT_SECRET, JWT_SECRET
alembic upgrade head
uvicorn app.main:app --reload
```

## 🎮 Player Classes

| Genre | Class | Affinity |
|-------|-------|----------|
| Electronic / Synthwave | Cyber Bard | Neon Pulse City |
| Indie / Lofi | Dreamwalker | Dreamveil Forest |
| Hip-Hop | Rhythm Rogue | Neon Pulse City |
| Pop | Harmony Dancer | Both |
| Metal / Rock | Bass Titan | Neon Pulse City |
| Classical / Ambient | Melody Sage | Dreamveil Forest |

## 🔑 Spotify Integration

Spotify is used **only** for onboarding (optional):
1. OAuth login → fetch top genres/artists
2. Generate starter class, aura, world affinity
3. Optional daily music-inspired quests

The game is fully playable without Spotify.

## 📦 Tech Stack

- **Frontend**: Next.js 14, Phaser 3, Three.js, Framer Motion, Zustand, Tailwind CSS
- **Backend**: FastAPI, SQLAlchemy, Alembic, PostgreSQL, Redis
- **Auth**: Spotify OAuth + JWT
- **Deploy**: Vercel (frontend), Railway/Fly.io (backend)

## 🗺️ MVP Roadmap

- [x] Project scaffold
- [ ] Spotify OAuth onboarding flow
- [ ] Class generation system
- [ ] Neon Pulse City — combat prototype
- [ ] Dreamveil Forest — exploration prototype
- [ ] Progression & leveling system
- [ ] Boss fights (Distortion King, Hollow Conductor)
- [ ] Cosmetics & weapons system
- [ ] Leaderboards

# AI literacy app

A story-based learning app that teaches university students to use AI tools well. Students follow a
companion character through short missions in which they judge AI answers, write and improve prompts,
and check claims against sources, getting feedback on each decision.

The app is built for a capstone research study on AI literacy. Alongside the learning path it has a
study mode with a pre-test and post-test, consent, and anonymised data export.

## What's inside

- **Missions** in four units: how AI works, prompting, judging AI answers, and using AI responsibly
- **Check desk**: an in-app search over a fixed library of sources, so claims can be verified without leaving the app
- **Prompt sandbox**: students try prompts on a real AI model and get feedback and scores against the CLEAR framework
- **Confidence ratings and score estimates** to measure how well students judge their own accuracy
- **Study mode**: balanced test-form order, a fixed mission order, and CSV export for analysis

## Tech stack

| Part      | Technology                               |
| --------- | ---------------------------------------- |
| Front end | React 19, TypeScript, Vite               |
| Back end  | Node.js 26, Express 5, TypeScript        |
| Database  | PostgreSQL 18 (hosted on Neon), Prisma 7 |
| AI        | OpenAI API                               |
| Content   | YAML files checked with Zod              |
| Testing   | Vitest, Supertest                        |
| Hosting   | Render, with checks on GitHub Actions    |

## Project structure

```
client/    React front end
server/    Express API, database schema and migrations
shared/    Code used by both sides: content format, mission engine, scoring
content/   Missions, sources, AI answers and character lines as YAML
scripts/   Content import and analysis scripts
```

## Running it locally

You need Node.js 24 or newer (26 LTS recommended) and a PostgreSQL database.

```bash
npm install
cp server/.env.example server/.env   # fill in DATABASE_URL and DIRECT_URL
npm run db:migrate                    # create the tables
npm run dev                           # API on :3000, app on http://localhost:5173
```

For a local database instead of Neon:

```bash
docker run -d --name ai-db -e POSTGRES_PASSWORD=app -p 5432:5432 postgres:18
# server/.env:
# DATABASE_URL="postgresql://postgres:app@localhost:5432/postgres"
# DIRECT_URL="postgresql://postgres:app@localhost:5432/postgres"
```

## Scripts

| Command              | What it does                               |
| -------------------- | ------------------------------------------ |
| `npm run dev`        | Run the API and the app, reloading on save |
| `npm test`           | Run the tests                              |
| `npm run lint`       | Check code style                           |
| `npm run format`     | Fix formatting                             |
| `npm run typecheck`  | Check types in every package               |
| `npm run build`      | Build the app and API for production       |
| `npm start`          | Start the production build                 |
| `npm run db:migrate` | Apply database migrations locally          |
| `npm run db:studio`  | Browse the database                        |

## Team

Senior Design Project by Huseyn, Leyla and Rubabe.

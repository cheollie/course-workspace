# Course Workspace

A self-hosted study workspace, planned to turn a student's own course materials into digestible, source-linked lessons and practice. Bring your own API key.

**Status: development scaffold.** The frontend, backend health endpoint, local configuration and development commands work. Uploads, extraction, generation, chat, course storage and rich-text notes are not implemented yet. No model calls are made.

## Local setup

Requires Python 3.11+ and Node.js 22.12+.

```sh
python -m venv .venv
```

Install backend dependencies on Windows:

```powershell
.venv\Scripts\python.exe -m pip install -r backend/requirements-lock.txt
.venv\Scripts\python.exe -m pip install --no-deps -e "./backend[dev]"
Copy-Item .env.example .env
```

On macOS/Linux:

```sh
.venv/bin/python -m pip install -r backend/requirements-lock.txt
.venv/bin/python -m pip install --no-deps -e './backend[dev]'
cp .env.example .env
```

Then on either platform:

```sh
npm ci
npm --prefix frontend ci
npm run dev
```

Open http://127.0.0.1:5173. The backend runs at http://127.0.0.1:8000 and its API docs at /docs. No API key is needed for this scaffold. Future generation/chat will read OPENAI_API_KEY from the root .env on the server; never put it into frontend variables.

```sh
npm run build
npm test
```

## Structure

- `frontend/`: React + TypeScript + Vite; development API proxy.
- `backend/`: FastAPI, configuration loading, health endpoint and smoke test.
- `docs/PLAN.md`: implementation phases and acceptance criteria.
- `data/`: future local user storage; ignored by Git.

The original curated ML/DL study site is a separate prototype. Its private lecture PDFs, mock exams, personal notes and course content are not included here.

This scaffold is intended for local use. Authentication, public hosting and multi-user access controls are not implemented. Do not expose it to the internet.

## License

License selection is pending. No open-source license has been granted yet.

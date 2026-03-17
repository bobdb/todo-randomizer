# todo-randomizer

Full-stack todo app with a randomizer feature. React + TypeScript frontend (Vite), Spring Boot backend, PostgreSQL in Docker.

## Running the App

Three terminals required:

```bash
# 1. Start Postgres
cd backend && docker-compose up

# 2. Start Spring Boot backend (port 8080)
# see Spring project for details

# 3. Start frontend
npm run dev
```

## Current Status

- **Randomizer button** calls `GET /endnote/random-todo-with-motivation` and displays the selected todo with a motivational quote and author.
- **Todo list** fetches from `GET /endnote/onenote-list` — renders description only (delete/edit removed).
- **InputTodo** component removed from the main layout.

## Database Schema

```sql
CREATE TABLE todo (
    id           SERIAL PRIMARY KEY,
    description  VARCHAR(255) NOT NULL,
    dateCreated  TIMESTAMP,
    lastModified TIMESTAMP,
    isCompleted  BOOLEAN
);
```

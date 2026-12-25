# Merchant Payment Tracker

## Description
Many small merchants have no bank credit history. This app lets a field
officer record their bill payments and see a simple on-time score.

## Features
- Add, view, edit and delete merchants
- Add, delete and mark bill payments as paid
- Score based on on-time payments

## Technologies
MongoDB Atlas, Express 5, Mongoose, React (Vite), Node.js

## Architecture
React → routes → controllers → Mongoose models → MongoDB.
The score logic is in `server/src/services/`.

## Setup and run
Create `server/.env` with `MONGO_URI=<your connection string>` and `PORT=5000`.

    cd server && npm install && npm run dev
    cd client && npm install && npm run dev   # second terminal

Open http://localhost:5173. Run tests with `cd server && npm test`.

## Score
On-time payments / counted payments × 100. Counted means paid, or unpaid
and past due. With nothing counted, there is no score.

## Screenshot
![App](docs/screenshot.png)

## AI development experience
I used CodeZero (with Copilot CLI) for review, and another AI assistant
(Claude) for guidance and much of the code. I ran and tested the app.
See AI_LOG.md for the CodeZero tasks.

CodeZero tasks:
1. Understanding the backend: confirmed partial updates with curl.
2. Score edge cases: found and fixed future paid dates.
3. Frontend review: added a guard against duplicate payment submission.

## Known limitations
- No authentication, and CORS is open
- Overdue status uses UTC days, not Nepal time
- Deleting a merchant and its payments is not a transaction
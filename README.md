# Teacher Leads MVP

Minimal React + Express + MongoDB app for teacher-specific lead capture.

## Flow

- Teacher shares `/t/:slug`
- User fills in name and phone
- Lead is stored in MongoDB
- User is redirected to WhatsApp
- Teacher views their leads at `/dashboard/:teacherId`

## Run locally

1. Install dependencies: `npm install`
2. Add `MONGODB_URI` in `backend/.env`
3. Start both apps: `npm run dev`

## Default ports

- Backend: `http://localhost:4000`
- Frontend: `http://localhost:5173`

## WhatsApp number

Replace the placeholder number in [backend/src/seed/seedTeachers.js](backend/src/seed/seedTeachers.js) inside the `defaultTeachers` array.
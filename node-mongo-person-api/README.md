# Node/Mongo Test — Person RESTful Web Service

A minimal, accurate, and well-structured Node.js + MongoDB CRUD app using Express, Mongoose, and EJS. Includes HTML pages that match the assignment requirements.

## Features
- Person model: Name, Age, Gender, Mobile number
- RESTful routes with HTML pages and forms
- Server-side validation and helpful error messages
- Method override to support PUT/DELETE from forms
- Seed script to add sample data

## Tech
- Node.js, Express, EJS (views), Mongoose (MongoDB), method-override, morgan, dotenv

## Endpoints (Assignment Mapping)
- GET `/person`: Displays a table with a list of people
- POST `/person`: Displays a form to create a single person (also handles create on submission)
- PUT `/person/:id`: Displays a form through which a person with a specified id can be edited and updated
- DELETE `/person/:id`: Displays a page through which a person with a specified ID can be deleted

Notes on browser-friendly UX:
- For usability, we also provide:
  - GET `/person/new` — shows the Create form (posts to `/person`)
  - GET `/person/:id/edit` — shows the Edit form (submits PUT to `/person/:id`)
  - GET `/person/:id/delete` — shows a Delete confirmation (submits DELETE to `/person/:id`)
- These GET pages render the “display” parts, while POST/PUT/DELETE perform the actions. If you call POST/PUT/DELETE directly without data, the app will render the corresponding form as requested in the spec.

## Getting Started

1) Clone and install
- Fork this repo to your GitHub, or download and push it
- Install dependencies:
  - `npm install`

2) Configure environment
- Copy `.env.example` to `.env`
- Set `MONGODB_URI`:
  - Local: `mongodb://127.0.0.1:27017/persondb`
  - Atlas: `mongodb+srv://<user>:<pass>@<cluster>/persondb?...`

3) Seed sample data (optional)
- `npm run seed`

4) Run the app
- Development: `npm run dev`
- Production: `npm start`
- Open: http://localhost:3000

## Validation Rules
- Name: required, 2–100 chars
- Age: required, 0–130
- Gender: one of Male, Female, Other
- Mobile number: required, 10–15 digits (international format allowed with +, spaces, dashes)

## Project Structure
- `server.js` — App entry, Express setup, DB connection
- `models/Person.js` — Mongoose schema/model
- `routes/personRoutes.js` — Routes + controllers
- `views/` — EJS templates for pages/forms
- `public/` — CSS
- `scripts/seed.js` — Seed sample people

## Reference Links
- Node.js: https://nodejs.org/en/learn/getting-started/introduction-to-nodejs
- W3Schools: https://www.w3schools.com/nodejs/
- Tutorialspoint: https://www.tutorialspoint.com/nodejs/nodejs_introduction.htm
- Guru99: https://www.guru99.com/node-js-tutorial.html

## License
MIT

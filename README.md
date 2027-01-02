# Job Tracker (Front-end)

A React application to track job and internship applications in one place.
It consumes the [Job Tracker API](https://github.com/AhmedJOUALLA/job-tracker-api) built with Laravel.

## Screenshots

| Dashboard | Login |
|---|---|
| ![Dashboard](docs/dashboard.png) | ![Login](docs/login.png) |

| Add an application | Edit an application |
|---|---|
| ![Add](docs/add.png) | ![Edit](docs/edit.png) |

## Features

- Register, log in, and log out (token authentication)
- Protected routes: private pages redirect to the login page
- Persistent session: stay logged in after a page refresh
- List, create, edit, and delete applications
- Change an application's status directly from the list
- Filter by status (`applied`, `interview`, `offer`, `rejected`)
- Search by company name, debounced to limit API calls
- Statistics cards (total and count per status)
- API validation errors displayed under each field
- Loading, empty, and error states
- Responsive layout

## Tech stack

| Tool | Usage |
|---|---|
| React | UI components and state |
| Vite | Dev server and build tool |
| React Router | Pages and protected routes |
| Axios | HTTP client with an interceptor that attaches the token |
| Context API | Global authentication state |
| Plain CSS | Styling with CSS variables |

## Getting started

### Requirements

- Node.js (recent LTS)
- [Job Tracker API](https://github.com/AhmedJOUALLA/job-tracker-api) running locally with CORS enabled for `http://localhost:5173`

### Installation

```bash
git clone [https://github.com/AhmedJOUALLA/job-tracker-front.git](https://github.com/AhmedJOUALLA/job-tracker-front.git)
cd job-tracker-front
npm install
cp .env.example .env
npm run dev

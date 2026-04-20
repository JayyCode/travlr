# Requirements

This repository contains the Travlr Express backend and the Angular admin SPA required for Module 6.

## Backend (Node/Express)
- Node.js LTS
- npm
- MongoDB server or MongoDB Atlas connection string
- Environment variables
- `MONGODB_URI` (required)
- `PORT` (optional, defaults to app setting)
- `CLIENT_ORIGIN` (optional, defaults to `http://localhost:4200`)
- `JWT_SECRET` (recommended before using auth endpoints)

### Install and Run
```bash
npm install
npm run seed
npm start
```

### API Prerequisites For Module 6
- Register an admin user with `POST /api/register`
- Log in with `POST /api/login` to receive a bearer token
- Use that bearer token for:
- `POST /api/trips`
- `PUT /api/trips/:tripCode`

## Frontend (Angular Admin SPA)
- Node.js LTS
- npm
- Angular CLI dependencies are already defined in `app_admin/package.json`

### Install and Run
```bash
npm --prefix app_admin install
npm run start:admin
```

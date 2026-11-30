# INFR 3120 Assignment 3 - TechVault Directory

TechVault is a CRUD web application built with Node.js, Express, MongoDB Atlas (Mongoose), and EJS that works as an online directory for PC hardware and IT parts.

## Live Site & Repository
- **Live App URL:** https://techvault-assignment-3.onrender.com
- **GitHub Repository:** https://github.com/msobanajmal-cmd/Techvault-Assignment-3
## Features
- Splash home page and shared header/footer across views
- Public directory page listing all documents from the `items` collection in MongoDB Atlas
- Full Create, Read, Update, and Delete (CRUD) functionality
- Delete confirmation modal before removing a record

## Styling & Sources
- **Bootstrap 5 & Bootstrap Icons:** Loaded via CDN in `views/partials/header.ejs` and `views/partials/footer.ejs` (`https://cdn.jsdelivr.net/npm/bootstrap@5.3.3` and `https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3`)
- **Custom CSS:** Added custom layout and badge styles in `public/css/style.css`
- **External Code:** Standard Express, EJS, and Mongoose patterns; no external snippets over 10% were used

## Security & Environment Variables
- Database credentials (`MONGODB_URI`) and `PORT` are stored in `.env` and loaded in `config/db.js` via `dotenv` (not hardcoded in `app.js`).
- `.env` and `node_modules/` are listed in `.gitignore` so secrets stay off GitHub. See `.env.example` for the required keys.

## Running Locally
1. Run `npm install`
2. Copy `.env.example` to `.env` and add your MongoDB Atlas connection string
3. Run `npm run dev` (or `npm start`) and open `http://localhost:3000`

# Employee Management System

A complete MERN Employee Management System with CRUD operations, validation, search, filters, dashboard cards, table/card views, and responsive UI.

## Tech Stack

- React JS
- Node.js
- Express.js
- MongoDB with Mongoose
- CSS

## Setup

1. Install dependencies:

```bash
npm run install:all
```

2. Configure MongoDB:

Update `server/.env` with your MongoDB URL.

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ems_db
PORT=5000
CLIENT_URL=http://localhost:5173
```

3. Run the project:

```bash
npm run dev
```

Frontend: `http://localhost:5173`

Backend: `http://localhost:5000`

## Features

- Add, view, update, and delete employees
- Controlled form inputs with validation
- Employee ID, email, phone, salary, and date validation
- Search by employee ID, name, email, department, or designation
- Filter by department and employment status
- Sort table columns
- Toggle between table and card layout
- Dashboard summary metrics
- Delete confirmation dialog
- Responsive UI

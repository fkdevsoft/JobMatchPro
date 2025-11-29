# Job Description Management System

A full-stack application for managing job descriptions with file upload functionality.

## Tech Stack

- **Frontend**: Angular 18 with Bootstrap
- **Backend**: Express Node.js
- **Database**: Excel file (xlsx)

## Project Structure

```
JobMatchProVibeCode/
├── backend/
│   ├── database/
│   │   └── jds.xlsx (auto-generated)
│   ├── uploads/
│   │   └── JD/ (uploaded files)
│   ├── middleware/
│   │   └── upload.js
│   ├── routes/
│   │   └── jdRoutes.js
│   ├── services/
│   │   └── excelService.js
│   ├── package.json
│   └── server.js
└── frontend/
    ├── src/
    │   ├── app/
    │   │   ├── components/
    │   │   │   └── job-description/
    │   │   ├── models/
    │   │   ├── services/
    │   │   └── app.component.ts
    │   ├── index.html
    │   ├── main.ts
    │   └── styles.css
    ├── angular.json
    ├── package.json
    └── tsconfig.json
```

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
npm start
```

The server will run on `http://localhost:3000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will run on `http://localhost:4200`

## Features

- View all job descriptions in a grid format
- Add new job descriptions with title and file upload (PDF/DOC only)
- Delete job descriptions
- File validation (PDF and DOC files only)
- Title validation (max 100 characters)
- Excel-based database storage

## API Endpoints

- `GET /api/jds` - Get all job descriptions
- `POST /api/jds` - Add a new job description (requires title and file)
- `DELETE /api/jds/:id` - Delete a job description by ID

## File Storage

Uploaded files are stored in `backend/uploads/JD/` directory.

## Database

Job description metadata is stored in `backend/database/jds.xlsx` with the following columns:
- ID
- Title
- UploadedDate
- FileName
- FilePath


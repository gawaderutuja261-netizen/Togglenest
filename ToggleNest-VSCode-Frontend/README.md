# ToggleNest Frontend (VS Code)

This is the React frontend for your ToggleNest MERN project.

## Run in Visual Studio Code

1. Extract `ToggleNest-VSCode-Frontend.zip`.
2. Open the extracted `ToggleNest-VSCode-Frontend` folder in VS Code.
3. Open **Terminal → New Terminal**.
4. Check that Node.js and npm are installed:
   ```bash
   node -v
   npm -v
   ```
5. Install packages:
   ```bash
   npm install
   ```
6. Start the frontend:
   ```bash
   npm run dev
   ```
7. Open the local URL printed in the terminal (usually `http://localhost:5173`).

## Features included

- Dashboard with project/task summary cards and progress chart
- Projects: create, edit and delete
- Tasks: create, edit, delete and change status
- Kanban board with To-Do, In Progress and Done columns
- Upcoming deadlines, activity log, team members and reports
- Search, responsive layout and local browser storage

## MERN backend connection

This version is a working frontend prototype. It stores demo changes in browser `localStorage`, so it runs without a backend. To connect it to your MERN backend later, replace the local state operations in `src/App.jsx` with `fetch()` calls to your Express API. The frontend currently does not include MongoDB, Express or Node backend code.

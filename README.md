# To Do List React

A simple to-do list application for tracking and managing daily tasks. This project is built with React and Vite, with a user interface styled using Tailwind CSS.

## Features

- Add a new task using the **Add** button or the `Enter` key.
- Mark tasks as completed or active again.
- Edit task names.
- Delete tasks.
- Filter tasks by **All**, **Active**, or **Done** status.
- View the total number of tasks, active tasks, and completed tasks.
- Automatically save tasks to `localStorage`, keeping them available after the page is reloaded.

## Technologies

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [ESLint](https://eslint.org/)

## Getting Started

Make sure Node.js and npm are installed, then run:

```bash
npm install
npm run dev
```

Open the local URL displayed by Vite in the terminal, usually `http://localhost:5173`.

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server. |
| `npm run build` | Create a production build in the `dist` directory. |
| `npm run preview` | Preview the production build locally. |
| `npm run lint` | Check the code with ESLint. |

## Project Structure

```text
src/
|-- components/       # Reusable UI components
|-- constants/        # Application constants
|-- contexts/         # React contexts and providers
|-- lib/              # Utility functions
|-- models/           # Data models and factories
|-- pages/            # Pages and page-specific components
|-- App.jsx           # Application root component
|-- main.jsx          # React entry point
`-- style.css         # Global styles and theme configuration
```

## Data Storage

This project does not require a backend or database. Tasks are stored in the browser under the `todo.tasks` key in `localStorage`. Clearing the site's browser data will also remove all saved tasks.

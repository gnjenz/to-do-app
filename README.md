# To-Do App

A clean, responsive task manager built with **React**, **TypeScript** and **Vite**. Create tasks with a priority, category and deadline, then search, filter and sort them. Everything is saved in your browser, so your tasks are still there after a refresh.

<!-- Add a screenshot or GIF of the app here, e.g.:
![App screenshot](./docs/screenshot.png)
-->

## Features

- **Add tasks** with a name, priority, category and optional deadline
- **Priority levels:** low, medium and high, shown as a colored dot (gray, orange, red) with a tooltip on hover
- **Categories:** Job, School, House, Shopping, Personal, Other
- **Edit tasks** in a pop-up window (name, priority, category and deadline)
- **Delete with confirmation:** a pop-up shows the task details and asks "Are you sure?" before removing it
- **Task details window:** status, priority, category, deadline and creation time
- **Mark tasks as done** with a checkbox (completed tasks are crossed out)
- **Search** tasks by name
- **Filter** by All, Active or Done
- **Sort** by newest first, earliest deadline or highest priority
- **Empty-state messages** that depend on the current filter and search
- **Persistent storage** with `localStorage`
- **Responsive layout** that works on desktop, tablet and phone

## Tech Stack

| Area      | Technology                          |
| --------- | ----------------------------------- |
| Framework | React 19                            |
| Language  | TypeScript                          |
| Build     | Vite                                |
| Icons     | [lucide-react](https://lucide.dev/) |
| Styling   | Plain CSS (flexbox, grid, media queries) |
| Storage   | Browser `localStorage`              |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (version 18 or newer is recommended)
- npm (comes with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/gnjenz/react-to-do-app.git

# 2. Go into the project folder
cd <to-do-app>

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open the local address printed in the terminal (usually `http://localhost:5173`).

### Available Scripts

| Command           | Description                                  |
| ----------------- | -------------------------------------------- |
| `npm run dev`     | Starts the development server                |
| `npm run build`   | Type-checks the code and builds for production |
| `npm run preview` | Serves the production build locally          |
| `npm run lint`    | Runs ESLint                                  |

## Project Structure

```
src/
├── App.tsx              # Main component: state, filtering, sorting, forms
├── App.css              # All styles (layout, modals, tooltips, responsive rules)
├── main.tsx             # Application entry point
└── components/
    └── Task.tsx         # Single task row with edit, details and delete modals
```

## How It Works

- **Single source of truth:** all tasks live in one array in the `App` component. The visible list is *calculated* from that array, the selected filter, the search text and the sort option, so there are no duplicate lists to keep in sync.
- **Lifting state up:** `Task` receives data and callbacks (`onToggle`, `onSave`, `onDelete`) as props and tells `App` what changed, while `App` updates the list.
- **Local UI state:** whether a modal is open is stored inside each `Task`, because only that task cares about it.
- **Persistence:** tasks are loaded from `localStorage` on start (with default values for any missing fields) and saved again with `useEffect` whenever the list changes.

### Data Model

```ts
type TaskType = {
  id: number;
  header: string;
  completed: boolean;
  priority: "low" | "medium" | "high";   // priority
  deadline: string;                          // deadline ("" if none)
  category: "job" | "school" | "house" | "shopping" | "personal" | "other";
  created: string;                      // creation time (ISO string)
};
```


## Contributing

Suggestions and pull requests are welcome. For larger changes, please open an issue first to discuss what you would like to change.


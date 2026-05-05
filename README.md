# Todo App — Vue TS

A professional, full-stack Todo Management system converted from React TSX to Vue 3 with TypeScript, built with Vite and Tailwind CSS. This application features advanced server-side communication, custom UI components, and robust state management using Vue's provide/inject pattern.

## Key Features

- **Full CRUD Integration**: Create, Read, Update, and Delete tasks directly with the api.oluwasetemi.dev backend.
- **Optimized Pagination**: A custom "sliding window" pagination that handles hundreds of pages by showing only 5 buttons at a time.
- **Live Search & Filter**: Real-time task filtering by name, status (All, Completed, Pending) and priority (Low, Medium, High) without page reloads.
- **Responsive Task Details**: A dedicated dynamic route (/todo/:id) to view specific task metadata including priority and creation date.
- **Vue Composables**: Business logic extracted into a reusable `useTodos` composable using `ref`, `watch`, and `computed`.
- **Custom 404 Page**: A friendly Not Found page for unmatched routes.

## Tech Stack

- **Frontend**: Vue 3, TypeScript, Vite, Tailwind CSS 4
- **Routing**: Vue Router v4
- **State Management**: Vue provide/inject
- **API Service**: Fetch API with custom service wrappers
- **Build Tool**: Vite

## Getting Started

### Prerequisites

- Node.js (v16+)
- npm or yarn

### Installation

1. Clone the project

```bash
git clone https://github.com/Oluwabukunmi07/todo-app-vue.git
cd todo-app-vue
```

2. Install dependencies

```bash
npm install
```

3. Run development server

```bash
npm run dev
```

4. Build for production

```bash
npm run build
```

## API Documentation

The application connects to the following endpoints:

- `GET /tasks?page=1&limit=10` - Fetch paginated tasks
- `POST /tasks` - Create a new task
- `PATCH /tasks/:id` - Update task status
- `DELETE /tasks/:id` - Remove a task

## Project

This project was made by Oluwabukunmi Akinbisola.

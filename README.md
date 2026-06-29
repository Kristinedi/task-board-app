# Task Board

![Task Board](docs/screenshot.png)

A Kanban-style board to manage tasks.

## Features

- Create, edit and delete tasks
- Drag and drop tasks between columns, change task order
- Search tasks by title or description
- Filter tasks by status
- Data persisted in localStorage

## Tech Stack

- **Framework:** Vue 3 (Composition API)
- **Language:** TypeScript
- **State Management:** Pinia
- **Styling:** Tailwind CSS
- **Drag and Drop:** `vue-draggable-plus`
- **Data Persistence:** localStorage

## Architectural Decisions

- Code is divided into components; types, constants, and utilities are stored in separate folders for maintainability
- Native `<dialog>` element used for modals instead of a library — avoids dependencies
- `vue-draggable-plus` ensures fluid drag and drop animations on both desktop and mobile
- UI adapted for both desktop and mobile views with responsive Tailwind classes

## Project Setup

```sh
npm install
npm run dev
```

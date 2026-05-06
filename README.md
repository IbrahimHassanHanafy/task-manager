# Background Task Manager

## Overview

This project is a **Background Task Manager** built with Angular. It is a single-page application that allows users to create, manage, and monitor background data collection tasks with real-time updates, pause/resume controls, and detailed data viewing.

The application replicates the provided UI designs, including task creation, live progress tracking, activity monitoring, and data visualization.

---

## Features

### Task Management

- Create tasks with:
  - Task name (required)
  - Data type selection
  - Number of records (5–80)
  - Fetch interval (0.5s–5s)

- Real-time task execution with live progress updates
- Task statuses:
  - Pending
  - Running
  - Paused
  - Completed

### Controls

- Pause/Resume individual tasks
- Global Pause All / Resume All functionality
- Remove tasks at any time

### Data Viewer

- Detailed task view with:
  - Live counter (collected / total)
  - Progress bar and percentage
  - Task configuration details

- Displays fetched records with:
  - Avatar/thumbnail
  - Name/title
  - Indexed list

- Live updates while viewing active tasks

### Statistics Dashboard

- Real-time counters for:
  - Running tasks
  - Paused tasks
  - Completed tasks

---

## Data Source

This project uses **all three available APIs**:

- **Users API**: https://randomuser.me/api/?results=1
- **Posts API**: https://jsonplaceholder.typicode.com/posts/{id}
- **Photos API**: https://jsonplaceholder.typicode.com/photos/{id}

### Why all three?

Using all three APIs provides:

- Flexibility in task configuration
- Better demonstration of scalable architecture
- Ability to support multiple data types in a unified system
- A more realistic simulation of background data processing systems

The application is designed in a way that makes adding new data sources straightforward.

---

## Technology Stack

- Angular 21
- TypeScript (strict mode)
- RxJS
- Angular Reactive Forms
- Angular HttpClient
- SCSS for styling

---

## Architecture Highlights

- **State Management**
  - Centralized task management via a dedicated service
  - Components subscribe to reactive state updates

- **Reactive Design**
  - RxJS used for task scheduling and data streams
  - Real-time UI updates

- **Cancellation Handling**
  - HTTP requests are properly canceled using RxJS (`takeUntil` / AbortController)
  - Ensures true pause functionality

- **Performance**
  - OnPush change detection strategy used where appropriate

- **Clean Code Practices**
  - Separation of concerns (components vs services)
  - No business logic in templates
  - Fully typed code (no `any`)

- **Memory Safety**
  - Proper subscription cleanup to avoid memory leaks

---

## How to Run

Clone the repository and run:

```bash
npm install
npm start
```

Then open your browser at:

```
http://localhost:4200
```

The application will load immediately with no additional setup required.

---

## Notes

- The application is fully self-contained and requires no external configuration.
- Designed to be easily extendable for additional APIs or features in the future.

---

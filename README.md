
# TaskFlow – Task Manager

A simple and clean task management application built using React and Tailwind CSS. TaskFlow allows users to create, view, update, and delete tasks with different priority levels.

## Features

- **Add Tasks:** Create new tasks with a title and priority.
- **View Tasks:** Display all tasks fetched from the API.
- **Update Tasks:** Mark tasks as Completed or Pending.
- **Delete Tasks:** Remove tasks from the task list.
- **Priority Levels:** Organize tasks into Low, Medium, and High priority.
- **Persistent Storage:** Tasks are stored using MockAPI, so changes remain after refreshing the page.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | Frontend development |
| JavaScript | Application logic |
| Tailwind CSS | Styling |
| Vite | Development and build tool |
| MockAPI | REST API and data storage |
| Vercel | Deployment and serverless backend |
| Git & GitHub | Version control |

## API Integration

TaskFlow uses MockAPI to perform CRUD operations:

- **GET** – Fetch existing tasks.
- **POST** – Add new tasks.
- **PATCH** – Update task status.
- **DELETE** – Delete tasks.

A Vercel serverless function acts as a backend between the React frontend and MockAPI, keeping the API key private.

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Bhavya-48/TaskFlow.git
```

### 2. Navigate to the project folder

```bash
cd TaskFlow
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env.local` file in the project root:

```env
MOCKAPI_API_KEY=your_api_key_here
```

Do not upload your API key to GitHub.

For deployment, add the same environment variable in your Vercel project settings.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL provided by Vite in your browser.

## Project Structure

```text
TaskFlow/
├── api/
│   └── tasks.js
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Dashboard.jsx
│   │   ├── TaskList.jsx
│   │   ├── TaskCard.jsx
│   │   ├── TaskSummary.jsx
│   │   └── AddTaskForm.jsx
│   ├── App.jsx
│   └── main.jsx
├── public/
├── index.html
├── package.json
└── vite.config.js
```

## Deployment

The application is deployed using **Vercel**, with GitHub integration for automatic deployments whenever changes are pushed to the repository.

## Author

**Bhavya**

Built as a project for the GDG DCS Web Development Cluster.

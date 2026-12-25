# TaskMatrix

A Kanban-style project management app for small software teams. Think of a lighter Jira: create tasks, assign them, drag them across the board, and see what is overdue without asking anyone.

**Track:** Frontend  
**Status:** Sprint 14, walking skeleton: register, log in, log out and a protected dashboard.

## Run locally

1. Create a Supabase project.
2. Copy `.env.example` to `.env.local` and fill in your project URL and publishable key.
3. Run `npm install`, then `npm run dev`.

## Why this project

Most of the work here is on the client side: drag and drop, shared state across several views, role-based UI and responsive layouts. That makes it a good test of frontend engineering, and it can be built without a custom backend.

## Users and roles

| Role | Can do |
|---|---|
| Admin | Create projects, create, edit and delete any task, assign tasks, change member roles |
| Member | Create tasks, edit and move tasks assigned to them, view the whole board |

Authentication uses Supabase Auth. Roles are planned and will only control what the UI shows and allows, so they are not real security yet.

## Core features

**P0: MVP (Sprint 14)**
- Register, log in and log out with Supabase Auth
- Protected dashboard

**P0: Board (moved to Sprint 15)**
- Project board with four columns: To Do, In Progress, In Review, Done
- Create, edit and delete tasks
- Drag and drop tasks between columns and within a column
- Assignee, priority (Low, Medium, High, Urgent) and due date on every task
- Data survives a page refresh

**P1: Full features (Sprint 15)**
- Role-based actions for Admin and Member
- Search, and filters for assignee and priority
- Overdue and due-soon badges, rechecked every minute in the browser
- Activity feed that updates as tasks change, including across open tabs
- Loading, empty and error states

**P2: Polish (Sprint 16 onwards)**
- AI help to break a task into subtasks
- Dark mode
- Keyboard-accessible drag and drop checks and UX polish

**Out of scope:** payments, chat, video calls, file uploads, email notifications.

## Tech stack

| Area | Choice |
|---|---|
| Framework | Next.js (App Router) with TypeScript |
| Styling | Tailwind CSS, shadcn/ui |
| State | Zustand with the persist middleware |
| Drag and drop | dnd-kit |
| Forms and validation | React Hook Form, Zod |
| Auth | Supabase Auth |
| Data | Seed data in `db.json`, changes saved to LocalStorage |
| Deployment | Vercel |

## Wireframes

Figma: Figma: [TaskMatrix Wireframes](https://www.figma.com/design/NTLhD8BkhiMvoUBlXbydnk/TaskMatrix-Wireframes?node-id=0-1&t=JdP0pYFpReBSnAhn-1)

Three viewports, each designed for desktop and mobile.

![Login](docs/wireframes/01-login.svg)
![Board](docs/wireframes/02-board.svg)
![Task details](docs/wireframes/03-task-details.svg)

On mobile the sidebar collapses into a menu, one column is shown at a time with tabs to switch, and task details open full screen. Tasks can also be moved with the status dropdown, so dragging is never the only way.

### Routes

| Route | Screen |
|---|---|
| `/login` | Login |
| `/register` | Register |
| `/dashboard` | Protected dashboard |
| `/projects/[projectId]` | Board |
| `/projects/[projectId]/tasks/[taskId]` | Task details |

## State architecture

![State tree](docs/state-tree.png)

- Tasks are stored by id (`byId`), and each column keeps an ordered list of ids. Moving a card only changes those lists and the task status.
- Filtered and overdue tasks are calculated with selectors and are not stored.
- UI state such as open modals and filters is not persisted.

## Mock API

The UI calls these through one service layer (`lib/api`), never LocalStorage directly, so a real backend can replace it later. Reads start from the `db.json` seed. Writes are saved in the browser.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/users` | List team members |
| PATCH | `/api/users/:id` | Change a member's role (Admin) |
| GET | `/api/projects` | List projects |
| POST | `/api/projects` | Create a project (Admin) |
| GET | `/api/projects/:id/tasks` | Tasks for one board |
| POST | `/api/projects/:id/tasks` | Create a task |
| PATCH | `/api/tasks/:id` | Edit, assign or move a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/projects/:id/activity` | Activity feed |

## Roadmap

| Sprint | Goal |
|---|---|
| 14 | Auth and route protection |
| 15 | Board (P0), full CRUD and P1 features |
| 16 | AI feature and UX polish |
| 17 | CI/CD, final deployment |

## AI usage

See [Prompts.md](Prompts.md).

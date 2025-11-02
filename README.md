# Dashboard Pilet

A **microfrontend (pilet)** for the **Piral framework** that provides a complete dashboard module. It allows users to view a paginated list of posts, see post details, and add new items to the list.

This pilet is built with **React**, **TypeScript**, and **modern state management patterns**, and is designed to be plugged into any Piral instance.

---

## 🚀 Features

* **Live Data:** Fetches posts from [JSONPlaceholder](https://jsonplaceholder.typicode.com/posts) and enriches them with Naija-themed headlines and copy. A curated fallback set keeps the dashboard usable offline.
* **Paginated Dashboard:** Displays posts 10 per page with a custom pagination control and loading shimmer between page transitions.
* **Quick Add Form:** Users can add a new post (title + body). The item appears instantly at the top of the feed for an optimistic experience.
* **Detail Modal:** Selecting a post opens a reusable modal with full content and themed metadata.
* **Dark Theme UI:** Tailwind-powered styling with gradients, blur effects, and responsive layout.
* **Clean Architecture:** Follows a strong separation of concerns:

  * `usePosts` Hook: A dedicated custom hook manages all state, data fetching, and business logic.
  * `DashboardPage`: Responsible only for layout and user interaction.
  * Reusable Components: `ItemCard`, `Modal`, and `Pagination` are fully reusable UI components.

---

## 🧱 Project Structure

```text
src/
├── components/     # Reusable, "dumb" UI components
│   ├── ItemCard.tsx
│   ├── Modal.tsx
│   └── Pagination.tsx
├── hooks/          # Custom hooks for state and business logic
│   └── usePosts.ts
├── pages/          # Page components registered with Piral
│   └── DashboardPage.tsx
├── index.tsx       # Pilet entry point (setup and Piral API integration)
└── types.ts        # TypeScript type definitions
```

---

## ⚙️ Prerequisites

* **Node.js** (LTS version recommended)
* **npm (v7 or later)** or **yarn**
* **Piral CLI** (installed globally)

---

## 🔧 Setup and Installation

### 1. Install Piral CLI (if not already installed)

```bash
npm install -g piral-cli
```

### 2. Clone the Repository

```bash
git clone <repository-url>
cd dashboard-pilet
```

### 3. Install Dependencies

```bash
npm install
```

---

## 🧪 Running the Pilet (Development)

To run the pilet in development mode, navigate to the project's root folder and run:

```bash
pilet debug
```

This command will:

* Start a local development server.
* Automatically create a debug Piral instance (an "app shell") to host the pilet.
* Open your default browser to [http://localhost:1234](http://localhost:1234).

The **"Dashboard"** link will be available in the main navigation.

---

## 📦 Building the Pilet (Production)

To build the pilet for production, run:

```bash
pilet build
```

This will create a production-ready, bundled, and minified version of the pilet in the `dist/` folder. The output is a `.tgz` file (e.g., `dashboard-pilet-1.0.0.tgz`) that can be published to a pilet feed service.

---

## 🧠 Technical Notes

* **Styling:** This pilet is styled with Tailwind CSS and expects it to be available in the host Piral instance. The development (debug) shell loads Tailwind via CDN, injected from `src/index.tsx` for convenience.
* **Data Persistence:** The "Add New Post" form updates the pilet's local state only and does not persist changes to the API. Items are added optimistically so the UI updates immediately.
* **Lazy Loading:** The dashboard route is registered with `React.lazy`, so the code is only loaded when `/dashboard` is visited.
* **Fallback Content:** When the remote API cannot be reached, the dashboard surfaces locally generated Nigerian stories so the experience remains complete.

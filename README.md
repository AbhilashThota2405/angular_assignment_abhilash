# Angular Student Assignment

A simple, clean, and beginner-level Angular 18 project built as a student assignment. It implements a user authentication screen using Reactive Forms, and a search-enabled dashboard that displays user directory records from a public API.

---

## 🚀 Features

1. **Login Page (`/login`)**
   * Built using **Angular Reactive Forms**.
   * Form fields: Name, Email, Password.
   * Simple and clear validation checks:
     * Name: Required, minimum 3 characters.
     * Email: Required, valid email format.
     * Password: Required, minimum 6 characters.
   * Dynamic validation error feedback displayed instantly on typing/touching.
   * Successful login caches the student's name in `localStorage` and redirects to the dashboard.

2. **Dashboard Page (`/dashboard`)**
   * Personalized welcome message utilizing the cached login name.
   * Fetches real user directory data from a public API (`https://jsonplaceholder.typicode.com/users`) using an Angular Service and `HttpClient`.
   * Follows the **Observable pattern** with proper RxJS subscriptions and clean unsubscribe cleanup on component destroy.
   * Displays the retrieved data in a clear HTML table with Name, Email, Phone, and City columns.

3. **Search & Filter Feature**
   * Real-time search input box.
   * Dynamically filters the users list by **Username** OR exact **ID**.
   * Empty states rendered if no matching records are found.

4. **Routing**
   * Configured routes:
     * `/login` - Renders the login card.
     * `/dashboard` - Renders the dashboard user table.
     * Default blank path (`/`) - Automatically redirects to `/login`.
     * Wildcard fallback (`**`) - Redirects invalid paths to `/login`.

---

## 📁 File Structure

```
student-assignment/
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── login/
│   │   │   │   ├── login.component.html
│   │   │   │   ├── login.component.ts
│   │   │   │   └── login.component.css
│   │   │   └── dashboard/
│   │   │       ├── dashboard.component.html
│   │   │       ├── dashboard.component.ts
│   │   │       └── dashboard.component.css
│   │   ├── services/
│   │   │   └── user.service.ts
│   │   ├── app-routing.module.ts
│   │   ├── app.component.html
│   │   ├── app.component.ts
│   │   ├── app.component.css
│   │   └── app.module.ts
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── package.json
└── README.md
```

---

## 🛠️ Step-by-Step Setup & Run Instructions

Follow these simple terminal commands to run this project locally:

### 1. Prerequisites
Ensure you have **Node.js** (v18 or higher) installed on your system.

### 2. Install Dependencies
Navigate into the project directory and install the required npm packages:
```bash
npm install
```

### 3. Run the Project
Start the local development server:
```bash
npm start
```
*Alternatively, you can run:*
```bash
npx ng serve
```

Open your browser and navigate to: **`http://localhost:4200`**

### 4. Build the Project
To compile the production-ready build artifacts, run:
```bash
npm run build
```
The compiled files will be saved in the `dist/student-assignment` directory.

---

## 💡 Notes for Grading
* **Standalone vs NgModule**: Uses the classic NgModule-based architecture (`app.module.ts`) which is highly standard for beginner Angular courses.
* **RxJS Practices**: Subscriptions are handled inside components and manually unsubscribed on `ngOnDestroy` to demonstrate solid understanding of memory management in Angular.
* **CSS System**: Built using basic, vanilla CSS style files without relying on heavy external frameworks.

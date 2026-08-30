# 📋 TaskNest

A sleek, responsive task management application built with **React** — add, track, and organize your daily tasks with persistent local storage and a live progress tracker.

🔗 **Live Demo:** [task-nest-3ur1zyrmn-sabateradal-6466s-projects.vercel.app](https://task-nest-3ur1zyrmn-sabateradal-6466s-projects.vercel.app/)
📦 **Repository:** [github.com/SabaTeradal/TaskNest](https://github.com/SabaTeradal/TaskNest)

---

## ✨ Overview

TaskNest helps you manage your day-to-day tasks with a clean, intuitive interface. Add tasks, mark them complete, track your progress visually, and never lose your data thanks to browser-based persistent storage — all wrapped in a fully responsive design that works seamlessly across desktop, tablet, and mobile.

---

## 🚀 Features

- **📝 Task Input Form** — Add new tasks through a simple input field with validation to prevent empty or duplicate entries.
- **✅ Task List Management** — View all tasks with their completion status; mark tasks as complete or delete them instantly.
- **💾 Persistent Storage** — Tasks are saved to `localStorage`, so your list survives page refreshes and browser restarts.
- **📊 Progress Tracker** — A live visual tracker shows the percentage of tasks completed, updating dynamically as you work.
- **🕘 Task History** — View a history of completed tasks, with the option to restore or permanently delete them.
- **📱 Responsive Design** — Optimized layout that adapts smoothly across desktops, tablets, and mobile devices.

---

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| Frontend Framework | React.js |
| Data Storage | localStorage |
| Version Control | Git & GitHub |
| Deployment | Vercel |

---

## 📂 Project Structure

```
TaskNest/
├── public/
├── src/
│   ├── components/     # Reusable UI components
│   ├── App.js           # Root component
│   ├── index.js          # Entry point
│   └── styles/            # CSS/styling files
├── package.json
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) & npm
- [Git](https://git-scm.com/)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/SabaTeradal/TaskNest.git
   cd TaskNest
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to view the app.

---

## 🧪 Usage

1. Type a task into the input field and click **Add** (or press Enter).
2. Click the checkbox next to a task to mark it as complete.
3. Use the **Delete** icon to remove a task.
4. Watch the **Progress Tracker** update in real time as tasks are completed.
5. Visit the **History** section to view, restore, or permanently delete completed tasks.

---

## 🌐 Deployment

This project is deployed on **Vercel**. To deploy your own version:

```bash
npm run build
```

Then deploy the `build` folder using [Vercel](https://vercel.com/) or [Netlify](https://www.netlify.com/).

---

## 🗺️ Roadmap / Future Enhancements

- [ ] Task filtering (by status, date, priority)
- [ ] Due dates and reminders
- [ ] Dark mode toggle
- [ ] Backend integration for cross-device sync

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 👤 Author

**Saba Teradal**
GitHub: [@SabaTeradal](https://github.com/SabaTeradal)

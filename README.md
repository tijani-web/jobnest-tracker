JobNest – React Job Application Tracker

JobNest is a modern, responsive web app built with React and CSS, as part of my Front-End Web Development Internship at Elevvo Pathways.

It allows users to easily add, edit, delete, and track job applications — all saved in localStorage for persistence. The app also supports JSON import/export, ensuring users never lose their job tracking data.

🚀 Features

📋 Dashboard Overview – Displays all job applications at a glance

➕ Add Job Page – Add a new application with full details

📝 Edit Job – Update job details or status easily

🗂️ Job Details Page – View and manage detailed job info

💾 LocalStorage Persistence – Keeps your data safe even after refresh

🔄 Import/Export JSON – Backup or restore your job list

🌓 Dark/Light Mode – Theme toggle in Settings

⚡ Responsive Design – Seamless on both desktop and mobile

🧭 React Router Navigation – Smooth, multi-page transitions

🛠️ Tech Stack

React – Component-based UI

CSS – Custom modular styles

React Router – Page navigation

Context API – Global job state management

Lucide React – Modern, clean icons

LocalStorage – Persistent data

📂 Project Structure
```
src/
  assets/
  components/
    AddJob.jsx
    Dashboard.jsx
    EditJob.jsx
    EmptyState.jsx
    ExportImportBar.jsx
    JobCard.jsx
    JobDetails.jsx
    JobForm.jsx
    Modal.jsx
    Navbar.jsx
    Settings.jsx
    StatusBadge.jsx
    SummaryCards.jsx
  context/
    JobContext.jsx
  data/
    mockjobs.json
  styles/
    addJob.css
    dashboard.css
    editJob.css
    jobCard.css
    jobDetails.css
    modal.css
    navbar.css
    settings.css
    summaryCards.css
  App.jsx
  main.jsx
```
⚙️ Getting Started
Prerequisites

Node.js (≥ 18.x recommended)

npm or yarn

Installation
```
git clone https://github.com/tijani-web/jobnest-tracker.git
cd clientsphere-dashboard
npm install

```
Run Development Server
```
npm run dev

```


🙌 Acknowledgements

This project was completed as part of the Elevvo Pathways Front-End Web Development Internship.

Special thanks to:

Elevvo Pathways ([https://www.linkedin.com/company/elevvopaths/
]) – for the learning opportunity

Lucide React ([https://lucide.dev/
]) – for icons

Vite ([https://vitejs.dev/
]) – for fast build and dev environment

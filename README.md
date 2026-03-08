# 🎓 Student Portal Management System

A robust, frontend-driven Student Management Dashboard built with **React.js**. This application allows administrators to manage student records with real-time feedback, data persistence, and advanced export features.

## 🚀 Live Demo
**[Insert Your Vercel URL Here]**

---

## 📑 Table of Contents
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Requirements Met](#-requirements-met)
- [Project Structure](#-project-structure)
- [Installation & Setup](#-installation--setup)
- [Future Improvements](#-future-improvements)

---

## ✨ Features

### 🛠️ Full CRUD Operations
- **Create**: Add new students with a dedicated form.
- **Read**: View all students in a clean, responsive table.
- **Update**: Edit existing records with pre-filled data.
- **Delete**: Remove records with a built-in confirmation dialog to prevent accidental data loss.

### 🔍 Search & Filtering
- **Real-time Filter**: Instantly search for students by **Name** or **Email** as you type.

### 📊 Advanced Data Management
- **Persistent Storage**: Integrated with **LocalStorage**; your data remains safe even after a page refresh.
- **Multi-Mode Excel Export**: 
  - **Export Filtered**: Only downloads the rows currently visible in your search results.
  - **Export All**: Downloads the entire student database regardless of filters.
- **Dynamic Sorting**: Clickable table headers allow you to sort students by **Name**, **Email**, or **Age** in ascending or descending order.

### 🎨 User Experience (UX)
- **Simulated Loading**: A 1.2-second loading state with a spinner to mimic real-world data fetching.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop screens using **Tailwind CSS**.
- **Smooth Navigation**: The page automatically scrolls to the top when editing a student for a seamless experience.

---

## 🛠️ Tech Stack

- **Framework**: [React.js](https://react.dev) (Hooks: `useState`, `useEffect`)
- **Styling**: [Tailwind CSS](https://tailwindcss.com)
- **Icons**: [Lucide-React](https://lucide.dev)
- **Data Export**: [SheetJS (XLSX)](https://sheetjs.com)
- **Deployment**: [Vercel](https://vercel.com)

---

## ✅ Requirements Met

This project fulfills all mandatory requirements of the Full Stack Assignment:
- [x] **Student List Table**: Name, Email, Age, and Actions (Edit/Delete).
- [x] **Add/Edit Student Form**: Includes full validation (mandatory fields + email format).
- [x] **Delete Confirmation**: Standard browser confirmation dialog implemented.
- [x] **Loading State**: Simulated 1.2s delay on initial mount.
- [x] **Excel Export**: Both filtered and full data export modes supported.
- [x] **Live Hosting**: Deployed on Vercel.
- [x] **Bonus**: LocalStorage persistence implemented.

---

## 📂 Project Structure

```text
src/
├── components/       # (Optional) Reusable UI components
├── App.js            # Main application logic and state management
├── index.js          # Entry point
└── index.css         # Tailwind global styles


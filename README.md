# FinTrack - Personal Finance Dashboard

FinTrack is a modern, responsive personal finance management application built with React and Tailwind CSS. It provides a comprehensive suite of tools to track income, expenses, and gain financial insights.

## ✨ Features

- **Interactive Dashboard**: Real-time summary of balance, income, and expenses with visual trend charts.
- **Transaction Management**: Full CRUD (Create, Read, Update, Delete) capabilities for transactions with filtering and sorting.
- **Role-Based Access Control**:
  - **Admin**: Full access to add, edit, and delete transactions.
  - **Viewer**: Read-only access to all dashboards and lists.
- **Smart Insights**: Automated analytics highlighting highest spending categories and monthly comparisons.
- **Responsive Design**: Seamless experience across mobile, tablet, and desktop devices.
- **Data Persistence**: LocalStorage integration to keep your data safe between sessions.
- **Modern UI/UX**: Clean, minimal design with smooth animations using Framer Motion.

## 🚀 Tech Stack

- **Frontend**: React 19 + Vite
- **Styling**: Tailwind CSS 4
- **Charts**: Recharts
- **Icons**: Lucide React
- **Animations**: Motion (Framer Motion)
- **State Management**: React Context API
- **Utilities**: Date-fns, clsx, tailwind-merge

## 🛠️ Setup Instructions

1. **Clone the repository**
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Run the development server**:
   ```bash
   npm run dev
   ```
4. **Build for production**:
   ```bash
   npm run build
   ```

## 📁 Project Structure

- `src/components/`: Reusable UI components (Sidebar, Navbar, Cards).
- `src/pages/`: Main application views (Dashboard, Transactions, Insights).
- `src/context/`: Global state management.
- `src/data/`: Mock data and initial state.
- `src/types/`: TypeScript interfaces and types.
- `src/utils/`: Helper functions and utilities.

## 🎨 Design Philosophy

FinTrack follows a "SaaS-first" design aesthetic, focusing on:
- **Clarity**: Large typography and high-contrast values for financial data.
- **Hierarchy**: Clear distinction between primary actions and secondary information.
- **Feedback**: Smooth transitions and hover states for an interactive feel.
- **Accessibility**: Legible font sizes and consistent color coding for financial states.

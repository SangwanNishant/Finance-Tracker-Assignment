# Finance Dashboard UI

A responsive, interactive frontend dashboard built to track and visualize financial activity. This project was developed as an assignment for the Frontend Developer Intern role at Zorvyn.

🌐 **Live Demo:** [View Deployment](https://finance-tracker-assignment-nu.vercel.app/)

## 🚀 Features

- **Dashboard Overview:** Displays high-level summary metrics (Total Balance, Income, Expenses) alongside dynamic data visualizations (Time-based trends and Categorical spending breakdowns).
- **Transaction Ledger:** A comprehensive transaction list with filtering and search capabilities.
- **Role-Based Access Control (RBAC):** A simulated frontend toggle allowing users to switch between 'Viewer' (read-only) and 'Admin' (add/edit transactions) roles.
- **Dynamic Insights:** Auto-calculated observations based on current data (e.g., highest spending category).
- **State Management:** Centralized local state handling to ensure seamless updates across components.
- **Responsive Design:** Fully optimized for desktop, tablet, and mobile views.

## 🛠️ Tech Stack & Approach

- **Framework:** React + TypeScript (via Vite for fast compilation)
- **Styling:** Tailwind CSS (chosen for rapid UI development and easy responsive design)
- **Charts:** Recharts (selected for its seamless integration with React and clean aesthetics)
- **Icons:** Lucide React

**Architectural Decisions:**
I prioritized modularity and clean state management. Components are broken down logically (Cards, Charts, Tables) to ensure reusability. The state is managed locally with a focus on smooth UI updates when the mock data is manipulated (e.g., adding a transaction as an Admin).

## 💻 Local Setup Instructions

To run this project locally, open your terminal and run the following commands one by one:

1. Clone the repository:
git clone https://github.com/SangwanNishant/Finance-Tracker-Assignment.git

2. Navigate to the directory:
cd Finance-Tracker-Assignment

3. Install dependencies:
npm install

4. Start the development server:
npm run dev

5. Open your browser and navigate to:
http://localhost:5173

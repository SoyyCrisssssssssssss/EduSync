import { Toaster } from "react-hot-toast";
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { TaskProvider } from "./context/TaskContext";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TaskProvider>

      <App />

    </TaskProvider>
    <Toaster />
  </StrictMode>,
)

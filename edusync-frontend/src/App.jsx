import { useEffect, useState } from "react";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import "./App.css";
import { Toaster } from "react-hot-toast";
import ProfilePage from "./pages/ProfilePage";
import RegisterPage from "./pages/RegisterPage";

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

function App() {

  const [isLogged, setIsLogged] = useState(false);
  

  useEffect(() => {

    const token = localStorage.getItem("token");

    if (token) {

      setIsLogged(true);
    }

  }, []);

  const logout = () => {

    localStorage.removeItem("token");

    setIsLogged(false);
  };

  return (

  <BrowserRouter>
  

    <Routes>
      

      <Route
        path="/"
        element={
          <LoginPage
            setIsLogged={setIsLogged}
          />
        }
      />

      <Route
        path="/dashboard"
        element={
          <DashboardPage
            logout={logout}
          />
        }
      />
      <Route
        path="/register"
        element={<RegisterPage setIsLogged={setIsLogged} />}
      />
      <Route
        path="/profile"
        element={<ProfilePage />}
      />

    </Routes>

  </BrowserRouter>
);
}

export default App;
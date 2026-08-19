import Register from "../components/Register";
import { Navigate } from "react-router-dom";

function RegisterPage({ setIsLogged }) {
  const token = localStorage.getItem("token");

  if (token) return <Navigate to="/dashboard" />;

  return (
    <div>
      <Register setIsLogged={setIsLogged} />
    </div>
  );
}

export default RegisterPage;

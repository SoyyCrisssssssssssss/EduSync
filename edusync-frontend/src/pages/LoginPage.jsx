import Login from "../components/Login";
import { Navigate } from "react-router-dom";



function LoginPage({ setIsLogged }) {

    const token = localStorage.getItem("token");

    if (token) {

    return <Navigate to="/dashboard" />;
    }

    return (
        <div>
        <Login setIsLogged={setIsLogged} />
        </div>
    );
}

export default LoginPage;
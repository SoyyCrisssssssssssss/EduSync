import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api";
import toast from "react-hot-toast";
import formatError from "../utils/formatError";

function Login({ setIsLogged }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

const handleLogin = async () => {

    try {
      setLoading(true);
      console.log("Login payload:", { email, password });

      const payload = {
        email: email.trim().toLowerCase(),
        password
      };
      console.log("Login payload:", payload);
      const response = await API.post("/login", payload);
      
      console.log("Login response:", response.data);

      localStorage.setItem("token", response.data.token);
      setLoading(false);

      setIsLogged(true);

      // Prefer user name if available in response
      const name = response.data.user?.name || response.data.name || null;
      toast.success(name ? `Bienvenido, ${name}` : "Inicio de sesión exitoso");

      navigate("/dashboard");

    } catch (error) 
    {

        setLoading(false);

        console.log(error);

        const msg = formatError(error);
        toast.error(msg);
      }
  };

  return (

  <div className="min-h-screen flex items-center justify-center bg-slate-950">

    <div className="bg-slate-900 p-10 rounded-2xl shadow-2xl w-[400px]">

      <h1 className="text-4xl font-bold text-center text-white mb-8">
        Login
      </h1>

      <input
        type="email"
        placeholder="Correo"
        value={email}
        className="w-full p-3 rounded-lg mb-4 bg-slate-800 text-white outline-none"
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        type="password"
        placeholder="Password"
        value={password}
        className="w-full p-3 rounded-lg mb-4 bg-slate-800 text-white outline-none"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        onClick={handleLogin}
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 transition p-3 rounded-lg text-white font-bold"
      >

        {
          loading
            ? "Cargando..."
            : "Login"
        }

      </button>

      <p className="text-slate-400 mt-4 text-center">
        ¿No tienes cuenta? <Link to="/register" className="text-cyan-400 font-semibold">Regístrate</Link>
      </p>

    </div>

  </div>
);
}

export default Login;
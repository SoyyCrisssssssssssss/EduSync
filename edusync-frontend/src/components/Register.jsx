import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api";
import toast from "react-hot-toast";
import formatError from "../utils/formatError";

function Register({ setIsLogged }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const navigate = useNavigate();

  const handleRegister = async () => {
    if (!name.trim() || !email.trim() || !age || !password) {
      toast.error("Completa todos los campos");
      return;
    }
    if (password !== confirm) {
      toast.error("Las contraseñas no coinciden");
      return;
    }

    try {
      setLoading(true);
      setErrors({});
      setApiError("");
      const trimmedEmail = email.trim().toLowerCase();
      const payload = { name, email: trimmedEmail, age: Number(age), password };
      console.log("Register payload:", payload);
      const response = await API.post("/register", payload);
      setLoading(false);

      // store token if provided and update app state
      if (response?.data?.token) {
        localStorage.setItem("token", response.data.token);
        if (typeof setIsLogged === "function") setIsLogged(true);
      }

      const nameResp = response.data.user?.name || response.data.name || null;
      toast.success(nameResp ? `Bienvenido, ${nameResp}` : "Registro exitoso");
      navigate("/dashboard");
    } catch (error) {
      setLoading(false);
      // log full backend response for debugging (contains validation details)
      console.error("Register error:", error?.response ?? error);

      // Try to map Pydantic/FastAPI style errors: { detail: [ { loc: [...], msg: "..." } ] }
      const data = error?.response?.data;
      if (Array.isArray(data?.detail)) {
        const fieldErrors = {};
        data.detail.forEach((d) => {
          const loc = d.loc;
          let field = null;
          if (Array.isArray(loc) && loc.length) field = loc[loc.length - 1];
          else field = loc;
          const msg = d.msg || d.message || JSON.stringify(d);
          if (field) {
            if (fieldErrors[field]) fieldErrors[field] += ` ${msg}`;
            else fieldErrors[field] = msg;
          }
        });
        setErrors(fieldErrors);
      }

      const msg = formatError(error);
      setApiError(msg);
      toast.error(msg);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">
      <div className="bg-slate-900 p-10 rounded-2xl shadow-2xl w-[420px]">
        <h1 className="text-3xl font-bold text-center text-white mb-6">Crear cuenta</h1>

        <input
          type="text"
          placeholder="Nombre"
          className="w-full p-3 rounded-lg mb-1 bg-slate-800 text-white outline-none"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setErrors((p) => ({ ...p, name: undefined }));
          }}
        />
        {errors.name && <p className="text-red-400 text-sm mb-3">{errors.name}</p>}

        <input
          type="email"
          placeholder="Correo"
          className="w-full p-3 rounded-lg mb-1 bg-slate-800 text-white outline-none"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setErrors((p) => ({ ...p, email: undefined }));
          }}
        />
        {errors.email && <p className="text-red-400 text-sm mb-3">{errors.email}</p>}

        <input
          type="number"
          placeholder="Edad"
          className="w-full p-3 rounded-lg mb-1 bg-slate-800 text-white outline-none"
          value={age}
          onChange={(e) => {
            setAge(e.target.value);
            setErrors((p) => ({ ...p, age: undefined }));
          }}
        />
        {errors.age && <p className="text-red-400 text-sm mb-3">{errors.age}</p>}

        <input
          type="password"
          placeholder="Contraseña"
          className="w-full p-3 rounded-lg mb-1 bg-slate-800 text-white outline-none"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setErrors((p) => ({ ...p, password: undefined }));
          }}
        />
        {errors.password && <p className="text-red-400 text-sm mb-3">{errors.password}</p>}

        <input
          type="password"
          placeholder="Confirmar contraseña"
          className="w-full p-3 rounded-lg mb-1 bg-slate-800 text-white outline-none"
          value={confirm}
          onChange={(e) => {
            setConfirm(e.target.value);
            setErrors((p) => ({ ...p, confirm: undefined }));
          }}
        />
        {errors.confirm && <p className="text-red-400 text-sm mb-3">{errors.confirm}</p>}

        <button
          onClick={handleRegister}
          disabled={loading}
          className="w-full bg-cyan-600 hover:bg-cyan-700 transition p-3 rounded-lg text-white font-bold"
        >
          {loading ? "Registrando..." : "Registrarse"}
        </button>

        {apiError && <p className="text-red-400 text-sm mt-3">{apiError}</p>}

        <p className="text-slate-400 mt-4 text-center">
          ¿Ya tienes cuenta? <Link to="/" className="text-cyan-400 font-semibold">Inicia sesión</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;

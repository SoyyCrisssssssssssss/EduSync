import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import { useEffect, useState } from "react";
import API from "../api";
import { User, Save, Clipboard, CheckCircle, Clock, BarChart3 } from "lucide-react";
import toast from "react-hot-toast";

function ProfilePage() {

  const { tasks } = useContext(TaskContext);
  const [user, setUser] = useState(null);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [loading, setLoading] = useState(false);

  const completed = tasks.filter(
    task => task.completed
  ).length;

  const pending = tasks.length - completed;

  const productivity =
    tasks.length > 0
      ? Math.round((completed / tasks.length) * 100)
      : 0;

  useEffect(() => {

  const getProfile = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await API.get(
        "/profile",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setUser(response.data);
      setName(response.data.name);
      setAge(response.data.age);
      console.log("USUARIO:", response.data);

    } catch (error) {

      console.log(error);

    }

  };
  getProfile();

}, []);

  const updateProfile = async () => {

    try {

      setLoading(true);

      const token = localStorage.getItem("token");

      await API.put(
        "/profile",
        {
          name,
          age: Number(age)
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setUser({
        ...user,
        name,
        age
      });

      toast.success("Perfil actualizado");

    } catch (error) {

      console.log(error);
      toast.error("Error actualizando perfil");

    } finally {

      setLoading(false);

    }

  };
  return (
    

    <div className="min-h-screen bg-slate-950 text-white p-10">
        

      <div
        className="
          max-w-3xl
          mx-auto
          bg-slate-900
          rounded-2xl
          p-8
          border border-slate-800
          shadow-xl
        "
      >

        <h1 className="text-4xl font-black text-center mb-8">
          <User className="inline mr-1" /> Mi Perfil
        </h1>

       <div className="space-y-5">

  <div>

    <label className="text-slate-400 block mb-2">
      Nombre
    </label>

    <input
      type="text"
      value={name}
      onChange={(e) => setName(e.target.value)}
      className="
        w-full
        bg-slate-800
        border border-slate-700
        rounded-xl
        p-3
      "
    />

  </div>

  <div>

    <label className="text-slate-400 block mb-2">
      Correo
    </label>

    <input
      type="email"
      value={user?.email || ""}
      disabled
      className="
        w-full
        bg-slate-800
        border border-slate-700
        rounded-xl
        p-3
        opacity-60
      "
    />

  </div>

  <div>

      <label className="text-slate-400 block mb-2">
        Edad
      </label>

      <input
        type="number"
        value={age}
        onChange={(e) => setAge(e.target.value)}
        className="
          w-full
          bg-slate-800
          border border-slate-700
          rounded-xl
          p-3
        "
      />

    </div>

      <button
        onClick={updateProfile}
        disabled={loading}
        className="
          mt-4
          bg-cyan-600
          hover:bg-cyan-700
          px-6
          py-3
          rounded-xl
          font-bold
          transition
        "
      >
        {loading ? "Guardando..." : <><Save className="inline mr-1" /> Guardar cambios</>}
      </button>

    </div>

        <hr className="my-8 border-slate-700" />

        <div className="grid md:grid-cols-2 gap-6">

          <div className="bg-slate-800 p-5 rounded-xl">

            <p className="text-slate-400">
              <Clipboard className="inline mr-1" /> Total tareas
            </p>

            <h2 className="text-4xl font-black mt-2">
              {tasks.length}
            </h2>

          </div>

          <div className="bg-slate-800 p-5 rounded-xl">

            <p className="text-slate-400">
              <CheckCircle className="inline mr-1" /> Completadas
            </p>

            <h2 className="text-4xl font-black mt-2 text-green-400">
              {completed}
            </h2>

          </div>

          <div className="bg-slate-800 p-5 rounded-xl">

            <p className="text-slate-400">
              <Clock className="inline mr-1" /> Pendientes
            </p>

            <h2 className="text-4xl font-black mt-2 text-yellow-400">
              {pending}
            </h2>

          </div>

          <div className="bg-slate-800 p-5 rounded-xl">

            <p className="text-slate-400">
              <BarChart3 className="inline mr-1" /> Productividad
            </p>

            <h2 className="text-4xl font-black mt-2 text-cyan-400">
              {productivity}%
            </h2>

          </div>

        </div>

      </div>

    </div>

  );

}

export default ProfilePage;
import { useState, useEffect, useContext } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import Select from "../components/Select";
import { Clipboard, CheckCircle, Clock, Calendar, Flag, AlertTriangle } from "lucide-react";
import { Navigate } from "react-router-dom";
import TaskChart from "../components/TaskChart";
import MainLayout from "../layouts/MainLayout";
import ProfilePage from "./ProfilePage";
import StatisticsPage from "./StatisticsPage";
import { TaskContext } from "../context/TaskContext";
import API from "../api";
import { Toaster } from "react-hot-toast";
function DashboardPage({ logout })
 {
  const [aiAnalysis, setAiAnalysis] = useState("");
  const [loadingAI, setLoadingAI] = useState(false);
  const token = localStorage.getItem("token");
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("recent");
  const [priorityFilter, setPriorityFilter] = useState("all");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [activeSection, setActiveSection] = useState("dashboard");
  const [user, setUser] = useState(null);
  const hour = new Date().getHours();
  const {
    tasks,
    loadingTasks,
    getTasks
  } = useContext(TaskContext);

  let greeting = "Hola";

  if (hour < 12) {
    greeting = "☀️ Buenos días";
  } else if (hour < 19) {
    greeting = "🌤️ Buenas tardes";
  } else {
    greeting = "🌙 Buenas noches";
  }

  const today = new Date();

today.setHours(0, 0, 0, 0);

const getProfile = async () => {
  try {
    const token = localStorage.getItem("token");
    console.log("TOKEN DASH:", token);



    const response = await API.get("/profile", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
     console.log(response.data);
    setUser(response.data);
  } catch (error) {
    console.log(error);
  }
};
useEffect(() => {
  getProfile();
  getTasks();
}, []);

const analyzeTasks = async () => {

  try {

    setLoadingAI(true);

    const token = localStorage.getItem("token");

    const response = await API.post(
      "/ai/analyze",
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    setAiAnalysis(response.data.analysis);

  } catch (error) {

    console.log(error);

  } finally {

    setLoadingAI(false);

  }

};

const expiredTasks = tasks.filter(task => {

  if (!task.dueDate || task.completed) {
    return false;
  }

  const due = new Date(task.dueDate);

  due.setHours(0, 0, 0, 0);

  return due < today;

});

const todayTasks = tasks.filter(task => {

  if (!task.dueDate || task.completed) {
    return false;
  }

  const due = new Date(task.dueDate);

  due.setHours(0, 0, 0, 0);

  return due.getTime() === today.getTime();

});
const tomorrow = new Date(today);

tomorrow.setDate(today.getDate() + 1);

const tomorrowTasks = tasks.filter(task => {

  if (!task.dueDate || task.completed) {
    return false;
  }

  const due = new Date(task.dueDate);

  due.setHours(0, 0, 0, 0);

  return due.getTime() === tomorrow.getTime();

});

  const sortedTasks = [...tasks].sort((a, b) => {

    // 1. Primero: tareas vencidas
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const dueA = a.dueDate ? new Date(a.dueDate) : null;
    const dueB = b.dueDate ? new Date(b.dueDate) : null;

    if (dueA) dueA.setHours(0, 0, 0, 0);
    if (dueB) dueB.setHours(0, 0, 0, 0);

    const expiredA = dueA && dueA < today;
    const expiredB = dueB && dueB < today;

    if (expiredA && !expiredB) return -1;
    if (!expiredA && expiredB) return 1;

    // 2. Después aplica el criterio elegido
    switch (sortBy) {

      case "recent":
        return new Date(b.createdAt) - new Date(a.createdAt);

      case "old":
        return new Date(a.createdAt) - new Date(b.createdAt);

      case "completed":
        return b.completed - a.completed;

      case "pending":
        return a.completed - b.completed;

      default:
        return 0;
    }
 });
 

  if (!token) {

    return <Navigate to="/" />;
  }

  return (

  <MainLayout
    logout={logout}
    activeSection={activeSection}
    setActiveSection={setActiveSection}
  >
      {activeSection === "dashboard" && (
      <div
        className="
          flex-1
          overflow-y-auto
          overflow-x-hidden
          p-4
          md:p-6
          lg:p-10
          min-w-0
        "
      >
        <div className="mb-10">

        <p className="text-cyan-400 font-semibold">
          {greeting}
        </p>

        <h1 className="text-5xl font-black mt-2">
          {user?.name || "Usuario"}
        </h1>

        <p className="text-slate-400 mt-2">
          Aquí tienes el resumen de tus tareas.
        </p>

      </div>
      
      
    <div className="grid md:grid-cols-3 gap-4 mb-8">
     <div
        className={`
          border
          rounded-2xl
          p-4
          text-center
          transition-all
          ${
            expiredTasks.length > 0
              ? "bg-red-500/10 border-red-500"
              : "bg-green-500/10 border-green-500"
          }
        `}
      >

        <p className="text-3xl">
          {expiredTasks.length > 0 ? <AlertTriangle className="inline mr-1" /> : <CheckCircle className="inline mr-1" />}
        </p>

        <p
          className={`text-3xl font-black ${
            expiredTasks.length > 0
              ? "text-red-400"
              : "text-green-400"
          }`}
        >
          {expiredTasks.length}
        </p>

        <p
          className={
            expiredTasks.length > 0
              ? "text-red-300"
              : "text-green-300"
          }
        >
          {expiredTasks.length > 0
            ? "Vencidas"
            : "Sin vencidas"}
        </p>

      </div>

      <div
        className={`
          border
          rounded-2xl
          p-4
          text-center
          transition-all
          ${
            todayTasks.length > 0
              ? "bg-orange-500/10 border-orange-400"
              : "bg-green-500/10 border-green-500"
          }
        `}
      >

        <p className="text-3xl">
          {todayTasks.length > 0 ? <Clock className="inline mr-1" /> : <CheckCircle className="inline mr-1" />}
        </p>

        <p
          className={`text-3xl font-black ${
            todayTasks.length > 0
              ? "text-orange-300"
              : "text-green-400"
          }`}
        >
          {todayTasks.length}
        </p>

        <p
          className={
            todayTasks.length > 0
              ? "text-orange-200"
              : "text-green-300"
          }
        >
          {todayTasks.length > 0
            ? "Para hoy"
            : "Nada para hoy"}
        </p>

      </div>

     <div
        className={`
          border
          rounded-2xl
          p-4
          text-center
          transition-all
          ${
            tomorrowTasks.length > 0
              ? "bg-blue-500/10 border-blue-400"
              : "bg-green-500/10 border-green-500"
          }
        `}
      >

        <p className="text-3xl">
          {tomorrowTasks.length > 0 ? <Calendar className="inline mr-1" /> : <CheckCircle className="inline mr-1" />}
        </p>

        <p
          className={`text-3xl font-black ${
            tomorrowTasks.length > 0
              ? "text-blue-300"
              : "text-green-400"
          }`}
        >
          {tomorrowTasks.length}
        </p>

        <p
          className={
            tomorrowTasks.length > 0
              ? "text-blue-200"
              : "text-green-300"
          }
        >
          {tomorrowTasks.length > 0
            ? "Mañana"
            : "Nada mañana"}
        </p>

      </div>

    </div>

      <div className="  grid md:grid-cols-3 gap-6 mb-10">

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">

          <h2 className="text-slate-400 text-lg">
            <Clipboard className="inline mr-1" /> Total tareas
          </h2>

          <p className="text-5xl font-black mt-2">
            {tasks.length}
          </p>

        </div>

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">

          <h2 className="text-slate-400 text-lg">
            <CheckCircle className="inline mr-1" /> Completadas
          </h2>
          <p className="text-slate-400 mt-2">
            {
              tasks.length > 0
                ? Math.round(
                    (
                      tasks.filter(
                        task => task.completed
                      ).length
                      /
                      tasks.length
                    ) * 100
                  )
                : 0
            }
            % completado

          </p>
          <div className="mb-10">

  <div className="flex justify-between mb-2">

    <span>
      Progreso general
    </span>

    <span>

      {
        tasks.length > 0
          ? Math.round(
              (
                tasks.filter(
                  task => task.completed
                ).length
                /
                tasks.length
              ) * 100
            )
          : 0
      }%

    </span>

  </div>

    <div className="bg-slate-800 rounded-full h-4">

      <div
        className="bg-green-500 h-4 rounded-full transition-all duration-500"
        style={{
          width: `${
            tasks.length > 0
              ? (
                  tasks.filter(
                    task => task.completed
                  ).length
                  /
                  tasks.length
                ) * 100
              : 0
          }%`
        }}
      />

    </div>

  </div>

          <p className="text-5xl font-black mt-2 text-green-500">

            {
              sortedTasks.filter(task => task.completed).length
            }

          </p>

        </div>
        

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">

          <h2 className="text-slate-400 text-lg">
            <Clock className="inline mr-1" /> Pendientes
          </h2>

          <p className="text-5xl font-black mt-2 text-yellow-400">

            {
              sortedTasks.filter(task => !task.completed).length
            }

          </p>

        </div>
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">

      <h2 className="text-lg">
        <Flag className="inline mr-1 text-red-400" /> Altas
      </h2>

      <p className="text-4xl font-black mt-2 text-red-500">

        {
          tasks.filter(
            task => task.priority === "Alta"
          ).length
        }

      </p>

    </div>

    <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">

      <h2 className="text-lg">
        <Flag className="inline mr-1 text-yellow-400" /> Medias
      </h2>

      <p className="text-4xl font-black mt-2 text-yellow-400">

        {
          tasks.filter(
            task => task.priority === "Media"
          ).length
        }

      </p>

    </div>

    <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">

      <h2 className="text-lg">
        <Flag className="inline mr-1 text-green-400" /> Bajas
      </h2>

      <p className="text-4xl font-black mt-2 text-green-500">

        {
          tasks.filter(
            task => task.priority === "Baja"
          ).length
        }

      </p>

    </div>
</div>
<div
  className="
    bg-slate-800
    rounded-2xl
    p-6
    mt-8
    shadow-lg
  "
>

  <h2 className="text-2xl font-bold mb-3">

    🤖 EduSync AI

  </h2>

  <p className="text-slate-300 mb-5">

    Analiza automáticamente todas tus tareas y recibe recomendaciones inteligentes.

  </p>

  <button

    onClick={analyzeTasks}

    disabled={loadingAI}

    className="
      bg-cyan-500
      hover:bg-cyan-600
      px-6
      py-3
      rounded-xl
      font-bold
      transition
    "

  >

    {

      loadingAI

      ?

      "Analizando..."

      :

      "✨ Analizar productividad"

    }

  </button>
  {

aiAnalysis && (

<div
className="
mt-6
bg-slate-900
rounded-xl
p-5
whitespace-pre-line
leading-8
">

{aiAnalysis}

</div>

)

}

</div>
<div className="mb-10">
  <TaskChart tasks={tasks} />
</div>
     
      <div className="mb-6">
      <input
        type="text"
        placeholder="Buscar tarea..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="
          w-full
          bg-slate-900
          border
          border-slate-700
          rounded-xl
          p-3
          focus:outline-none
          focus:ring-2
          focus:ring-cyan-500
        "
      />

    </div>
        <p className="text-sm text-slate-400 mb-2 font-semibold">
        Filtros
      </p>
            

     <div
        className="
          flex
          flex-wrap
          items-center
          gap-4
          mb-8
        "
      >
        

      <button
          onClick={() => setFilter("all")}
          className="
          bg-slate-800
          hover:bg-slate-700
          px-5 py-2
          rounded-xl
          font-bold
          "
      >
          Todas
      </button>

      <button
          onClick={() => setFilter("completed")}
          className="
          bg-green-600
          hover:bg-green-700
          px-5 py-2
          rounded-xl
          font-bold
          "
      >
          Completadas
      </button>

      <button
          onClick={() => setFilter("pending")}
          className="
          bg-yellow-500
          hover:bg-yellow-600
          px-5 py-2
          rounded-xl
          font-bold
          text-black
          "
      >
          Pendientes
      </button>
  

      <div
        className="
          flex
          flex-wrap
          gap-3
          mb-8
        "
      >
      <Select
        id="sortBy"
        value={sortBy}
        onChange={(e) => setSortBy(e.target.value)}
        className="w-52"
        options={[
          { value: "recent", label: "Más recientes" },
          { value: "old", label: "Más antiguas" },
          { value: "completed", label: "Completadas primero" },
          { value: "pending", label: "Pendientes primero" }
        ]}
      />
      <Select
        id="priorityFilter"
        value={priorityFilter}
        onChange={(e) => setPriorityFilter(e.target.value)}
        className="w-52"
        options={[
          { value: "all", label: "Todas las prioridades" },
          { value: "Alta", label: "Alta" },
          { value: "Media", label: "Media" },
          { value: "Baja", label: "Baja" }
        ]}
      />
      <Select
        id="categoryFilter"
        value={categoryFilter}
        onChange={(e) => setCategoryFilter(e.target.value)}
        className="w-52"
        options={[
          { value: "all", label: "Todas las categorías" },
          { value: "Personal", label: "Personal" },
          { value: "Trabajo", label: "Trabajo" },
          { value: "Escuela", label: "Escuela" },
          { value: "Programación", label: "Programación" }
        ]}
      />
  </div>
  </div>

        <TaskForm/>

       <TaskList
          filteredTasks={
            sortedTasks
              .filter(task => {

                if (filter === "completed") {
                  return task.completed;
                }

                if (filter === "pending") {
                  return !task.completed;
                }

                return true;
              })

              .filter(task =>
                (task.title || "")
                  .toLowerCase()
                  .includes(search.toLowerCase())
              )
              .filter(task => {

              if (priorityFilter === "all") {
                return true;
              }

          return task.priority === priorityFilter;

        })
          .filter(task => {

          if (categoryFilter === "all") {
            return true;
          }

          return task.category === categoryFilter;

        })
      }
    />
  </div> )}
  {activeSection === "statistics" && (
    <StatisticsPage />
  )}
  {activeSection === "profile" && (
  <ProfilePage />
)}
</MainLayout>
    
);
     
}

export default DashboardPage;
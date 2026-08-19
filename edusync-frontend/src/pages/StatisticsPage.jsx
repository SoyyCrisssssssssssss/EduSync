import { useContext, useMemo } from "react";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend
} from "chart.js";
import { Bar, Line } from "react-chartjs-2";
import { TaskContext } from "../context/TaskContext";
import TaskChart from "../components/TaskChart";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Tooltip,
  Legend
);

function formatDateLabel(date) {
  return `${date.getDate()}/${date.getMonth() + 1}`;
}

function StatisticsPage() {
  const { tasks } = useContext(TaskContext);

  const totals = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const pending = tasks.filter((t) => !t.completed).length;
    const overdue = tasks.filter((t) => t.dueDate && !t.completed && new Date(t.dueDate) < new Date()).length;
    const upcoming7 = tasks.filter((t) => {
      if (!t.dueDate || t.completed) return false;
      const due = new Date(t.dueDate);
      const today = new Date();
      const next7 = new Date();
      next7.setDate(today.getDate() + 7);
      return due >= today && due <= next7;
    }).length;

    // average completion time (if updatedAt or completedAt available)
    const completedTasksWithDates = tasks.filter((t) => t.completed && (t.updatedAt || t.completedAt));
    let avgDays = null;
    if (completedTasksWithDates.length > 0) {
      const totalMs = completedTasksWithDates.reduce((sum, t) => {
        const created = new Date(t.createdAt || t._createdAt || t.created_at);
        const finished = new Date(t.updatedAt || t.completedAt || t.updated_at);
        return sum + Math.max(0, finished - created);
      }, 0);
      avgDays = Math.round(totalMs / completedTasksWithDates.length / (1000 * 60 * 60 * 24));
    }

    const productivity = total === 0 ? 0 : Math.round((completed / total) * 100);

    return { total, completed, pending, overdue, upcoming7, avgDays, productivity };
  }, [tasks]);

  const activity = useMemo(() => {
    // last 30 days completed counts
    const days = 30;
    const labels = [];
    const counts = [];
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      d.setDate(d.getDate() - i);
      labels.push(formatDateLabel(d));
      const c = tasks.filter((t) => {
        if (!t.completed) return false;
        // prefer completedAt or updatedAt
        const finished = new Date(t.updatedAt || t.completedAt || t.updated_at || t.updatedAt);
        if (!finished || isNaN(finished)) return false;
        finished.setHours(0, 0, 0, 0);
        return finished.getTime() === d.getTime();
      }).length;
      counts.push(c);
    }
    return { labels, counts };
  }, [tasks]);

  const lineData = {
    labels: activity.labels,
    datasets: [
      {
        label: "Tareas completadas",
        data: activity.counts,
        borderColor: "#60a5fa",
        backgroundColor: "rgba(96,165,250,0.2)",
        tension: 0.3,
        fill: true
      }
    ]
  };

  const barData = {
    labels: ["Alta", "Media", "Baja"],
    datasets: [
      {
        label: "Prioridad",
        data: [
          tasks.filter((t) => t.priority === "Alta").length,
          tasks.filter((t) => t.priority === "Media").length,
          tasks.filter((t) => t.priority === "Baja").length
        ],
        backgroundColor: ["#ef4444", "#facc15", "#22c55e"]
      }
    ]
  };

  // simple achievements
  const achievements = useMemo(() => {
    const a = [];
    if (totals.completed >= 1) a.push({ title: "Primera tarea completada", done: true });
    if (totals.completed >= 10) a.push({ title: "10 tareas completadas", done: true });
    if (totals.completed >= 50) a.push({ title: "50 tareas completadas", done: true });
    if (totals.productivity >= 75) a.push({ title: "Productividad 75%+", done: true });
    return a;
  }, [totals]);

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-6">Estadísticas</h1>

      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
          <h3 className="font-semibold text-slate-300">Resumen</h3>
          <p className="text-2xl font-bold mt-3">{totals.total}</p>
          <p className="text-sm text-slate-400">Tareas creadas</p>
        </div>

        <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
          <h3 className="font-semibold text-slate-300">Completadas</h3>
          <p className="text-2xl font-bold mt-3">{totals.completed}</p>
          <p className="text-sm text-slate-400">Completadas hasta ahora</p>
        </div>

        <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
          <h3 className="font-semibold text-slate-300">Pendientes</h3>
          <p className="text-2xl font-bold mt-3">{totals.pending}</p>
          <p className="text-sm text-slate-400">Por completar</p>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-6">
        <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
          <h3 className="font-semibold text-slate-300">Productividad</h3>
          <p className="text-3xl font-bold mt-3">{totals.productivity}%</p>
          <p className="text-sm text-slate-400">Porcentaje de tareas completadas</p>
        </div>

        <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
          <h3 className="font-semibold text-slate-300">Vencidas</h3>
          <p className="text-2xl font-bold mt-3">{totals.overdue}</p>
          <p className="text-sm text-slate-400">Tareas vencidas</p>
        </div>

        <div className="bg-slate-900 p-5 rounded-xl border border-slate-800">
          <h3 className="font-semibold text-slate-300">Próximas 7 días</h3>
          <p className="text-2xl font-bold mt-3">{totals.upcoming7}</p>
          <p className="text-sm text-slate-400">Tareas por vencer</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
          <h3 className="font-bold mb-4">Actividad (últimos 30 días)</h3>
          <div style={{ height: 220 }}>
            <Line data={lineData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
          <h3 className="font-bold mb-4">Prioridades</h3>
          <div style={{ height: 220 }}>
            <Bar data={barData} options={{ responsive: true, maintainAspectRatio: false }} />
          </div>
        </div>
      </div>

      <TaskChart tasks={tasks} />

      <div className="mt-6 grid md:grid-cols-2 gap-6">
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
          <h3 className="font-bold mb-4">Tiempo promedio de completado</h3>
          <p className="text-2xl font-bold">{totals.avgDays !== null ? `${totals.avgDays} días` : "--"}</p>
          <p className="text-sm text-slate-400 mt-2">Basado en tareas completadas con registros de fecha</p>
        </div>

        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
          <h3 className="font-bold mb-4">Logros</h3>
          {achievements.length === 0 ? (
            <p className="text-slate-400">Aún no hay logros. Completa tareas para obtener medallas.</p>
          ) : (
            <ul className="space-y-2">
              {achievements.map((a, i) => (
                <li key={i} className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full ${a.done ? "bg-emerald-500" : "bg-slate-700"}`} />
                  <div>
                    <div className="font-semibold">{a.title}</div>
                    <div className="text-sm text-slate-400">{a.done ? "Completado" : "En progreso"}</div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="mt-6">
        <h3 className="font-bold mb-3">Calendario de actividad (últimos 30 días)</h3>
        <div className="grid grid-cols-10 gap-1">
          {activity.labels.map((label, idx) => {
            const value = activity.counts[idx];
            const intensity = Math.min(4, value); // 0..4
            const bg = ["bg-slate-700", "bg-slate-600", "bg-slate-500", "bg-cyan-700", "bg-cyan-400"][intensity];
            return (
              <div key={label} className={`w-8 h-8 rounded ${bg} flex items-center justify-center text-xs text-white`} title={`${label}: ${value} completadas`}>
                {value > 0 ? value : ""}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}

export default StatisticsPage;

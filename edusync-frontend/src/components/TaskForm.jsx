import { useState } from "react";
import toast from "react-hot-toast";
import { useContext } from "react";
import { TaskContext } from "../context/TaskContext";
import Select from "./Select";
import { PlusCircle, Tag, Briefcase } from "lucide-react";

function TaskForm()
 {
  const { createTask } = useContext(TaskContext);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("Media");
  const [category, setCategory] = useState("Personal");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const { tasks, setTasks } =
  useContext(TaskContext);

  const handleCreateTask = async () => {

    try {

      if (!title.trim()) {

      toast.error("El título es obligatorio");

      return;
}
      setLoading(true);

      const success = await createTask({
        title,
        description,
        priority,
        category,
        dueDate
      });
      toast.success("Tarea creada");

      setTitle("");
      setDescription("");
      setDueDate("");
      setPriority("Media");
      setCategory("Personal");
      setLoading(false);

    } catch (error) {
      setLoading(false);

      console.log(error.response.data);

      toast.error("Error creando tarea");
    }
  };

  return (
    <div>
      

      <h1>Crear tarea</h1>
      {
        message && (
          <p>{message}</p>
        )
      }
      

      <input
        type="text"
        placeholder="Nueva tarea"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      
      <Select
        id="priority"
        label="Prioridad"
        icon={<Tag />}
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        options={[
          { value: "Alta", label: "Alta" },
          { value: "Media", label: "Media" },
          { value: "Baja", label: "Baja" }
        ]}
      />
      <Select
        id="category"
        label="Categoría"
        icon={<Briefcase />}
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        options={[
          { value: "Personal", label: "Personal" },
          { value: "Trabajo", label: "Trabajo" },
          { value: "Escuela", label: "Escuela" },
          { value: "Programación", label: "Programación" }
        ]}
      />
      <textarea
        placeholder="Descripción"
        value={description}
        onChange={(e) =>
          setDescription(e.target.value)
        }
        className="
          w-full
          p-3
          rounded-lg
          bg-slate-900
          border border-slate-700
          mt-3
        "
      />
      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        className="
          w-full
          p-3
          rounded-lg
          bg-slate-900
          border border-slate-700
          mt-3
          shrink-0
        "
      />

      <button
        onClick={handleCreateTask}
        disabled={loading}
        className="
          flex
          items-center
          justify-center
          gap-2
          bg-cyan-500
          hover:bg-cyan-600
          active:scale-95
          disabled:opacity-60
          disabled:cursor-not-allowed
          text-white
          font-bold
          px-8
          py-3
          rounded-xl
          shadow-lg
          transition-all
          duration-200
          hover:shadow-cyan-500/30
          hover:-translate-y-0.5
        "
      >
        <PlusCircle className="inline mr-1" /> {loading ? "Creando..." : "Crear tarea"}
      </button>

    </div>
  );
}

export default TaskForm;
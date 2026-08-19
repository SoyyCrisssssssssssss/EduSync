import { motion } from "framer-motion";
import { TaskContext } from "../context/TaskContext";
import ConfirmModal from "./ConfirmModal";
import { CheckCircle, Clock, Flag, Briefcase, Home, BookOpen, Monitor, Calendar, Save } from "lucide-react";
import Select from "./Select";
import {
  useEffect,
  useState,
  useContext
} from "react";
import toast from "react-hot-toast";


  function TaskList({ filteredTasks }){
    const [editingPriority, setEditingPriority] = useState({});
    const [editingCategory, setEditingCategory] = useState({});
    const [showModal, setShowModal] = useState(false);
    const [taskToDelete, setTaskToDelete] = useState(null);
    const [editingText, setEditingText] = useState({});
    const [editingDescription, setEditingDescription] =
    useState({});
    const {
    loadingTasks,
    deleteTask,
    updateTask
  } = useContext(TaskContext);
const getDueDateStatus = (dueDate) => {

  if (!dueDate) return null;

  const today = new Date();

  today.setHours(0, 0, 0, 0);

  const due = new Date(dueDate);

  due.setHours(0, 0, 0, 0);

  const diffDays = Math.ceil(
    (due - today) / (1000 * 60 * 60 * 24)
  );

  if (diffDays < 0) {
    return {
      text: `Vencida hace ${Math.abs(diffDays)} día(s)`,
      color: "text-red-500"
    };
  }

  if (diffDays === 0) {
    return {
      text: "Vence hoy",
      color: "text-orange-400"
    };
  }

  if (diffDays === 1) {
    return {
      text: "Vence mañana",
      color: "text-yellow-400"
    };
  }

  return {
    text: `Faltan ${diffDays} días`,
    color: "text-green-400"
  };

};


const handleDeleteTask = (id) => {

  setTaskToDelete(id);

  setShowModal(true);

};
const confirmDelete = async () => {

  const success = await deleteTask(taskToDelete);

  if (success) {

    toast.success("Tarea eliminada");

  } else {

    toast.error("Error eliminando");

  }

  setShowModal(false);

  setTaskToDelete(null);

};

const cancelDelete = () => {

  setShowModal(false);

  setTaskToDelete(null);

};
const handleUpdateTask = async (
  id,
  currentTitle,
  currentDescription,
  completed
) => {

  const success = await updateTask(id, {

    title:
      editingText[id] || currentTitle,

    description:
      editingDescription[id] ||
      currentDescription ||
      "",

    completed,

    priority:
    editingPriority[id] ?? currentPriority,

    category:
    editingCategory[id] ?? currentCategory,

  });

  if (success) {

    toast.success("Tarea actualizada");

  } else {

    toast.error("Error actualizando");

  }

};
const getBorderColor = (task) => {

  if (!task.dueDate) return "border-green-500";

  const today = new Date();

  today.setHours(0, 0, 0, 0);

  const due = new Date(task.dueDate);

  due.setHours(0, 0, 0, 0);

  if (due < today) {
    return "border-red-500";
  }

  if (due.getTime() === today.getTime()) {
    return "border-orange-400";
  }

  return "border-slate-700";

};

  if (loadingTasks) {

  return (

    <p className="text-center text-2xl">
      Cargando tareas...
    </p>
  );
}
  return (

  <div>

    <h1 className="text-5xl font-bold mb-8 text-center">
      Mis tareas
    </h1>

    <div className="grid gap-6">
    
      {
        
        
       filteredTasks.map((task) => (
        
          <motion.div
            key={task._id}
            initial={{ opacity: 0, y: 20 }}

            animate={{ opacity: 1, y: 0 }}

            transition={{ duration: 0.3 }}
            className={`
              bg-slate-800
              p-6
              rounded-2xl
              shadow-lg
              border-2
              ${getBorderColor(task)}
              hover:scale-[1.01]
              transition
            `}
          >

            <div className="flex justify-between items-start">

              <div className="flex-1">

                <input
                  type="text"
                  value={
                    editingText[task._id] || task.title
                  }
                  onChange={(e) =>
                    setEditingText({
                      ...editingText,
                      [task._id]: e.target.value
                    })
                  }
                  className="
                    bg-slate-900
                    text-white
                    p-3
                    rounded-lg
                    w-full
                    mb-4
                    border border-slate-600
                  "
                />
                  <textarea
                    value={
                      editingDescription[task._id] ??
                      task.description ??
                      ""
                    }
                    onChange={(e) =>
                      setEditingDescription({
                        ...editingDescription,
                        [task._id]: e.target.value
                      })
                    }
                    className="
                      bg-slate-900
                      text-white
                      p-3
                      rounded-lg
                      w-full
                      mt-3
                      border border-slate-600
                    "
                  />

                  <Select
                    id={`priority-${task._id}`}
                    value={editingPriority[task._id] ?? task.priority}
                    onChange={(e) =>
                      setEditingPriority({
                        ...editingPriority,
                        [task._id]: e.target.value
                      })
                    }
                    options={[
                      { value: "Alta", label: "Alta" },
                      { value: "Media", label: "Media" },
                      { value: "Baja", label: "Baja" }
                    ]}
                  />

                  <Select
                    id={`category-${task._id}`}
                    value={editingCategory[task._id] ?? task.category}
                    onChange={(e) =>
                      setEditingCategory({
                        ...editingCategory,
                        [task._id]: e.target.value
                      })
                    }
                    options={[
                      { value: "Personal", label: "Personal" },
                      { value: "Trabajo", label: "Trabajo" },
                      { value: "Escuela", label: "Escuela" },
                      { value: "Programación", label: "Programación" }
                    ]}
                  />
                 
                <span
                  className={`
                    px-3 py-1 rounded-full text-sm font-bold flex items-center
                    ${
                      task.completed
                        ? "bg-green-600"
                        : "bg-yellow-500 text-black"
                    }
                  `}
                >
                  {task.completed ? (
                    <>
                      <CheckCircle className="inline mr-1" size={16} />
                      Completada
                    </>
                  ) : (
                    <>
                      <Clock className="inline mr-1" size={16} />
                      Pendiente
                    </>
                  )}
                </span>

                <span className="ml-2">
                <p className="mt-4 font-bold">
                Prioridad:
                {
                  task.priority === "Alta" ? (
                    <span className="ml-2 inline-flex items-center"><Flag className="text-red-400 mr-1" size={16} />Alta</span>
                  ) : task.priority === "Media" ? (
                    <span className="ml-2 inline-flex items-center"><Flag className="text-yellow-400 mr-1" size={16} />Media</span>
                  ) : (
                    <span className="ml-2 inline-flex items-center"><Flag className="text-green-400 mr-1" size={16} />Baja</span>
                  )
                }
              </p>
               <p className="mt-2 font-bold">
                  Categoría:
                    {task.category === "Trabajo" ? (
                      <span className="ml-2 inline-flex items-center"><Briefcase className="mr-1" size={16} />Trabajo</span>
                    ) : task.category === "Escuela" ? (
                      <span className="ml-2 inline-flex items-center"><BookOpen className="mr-1" size={16} />Escuela</span>
                    ) : task.category === "Programación" ? (
                      <span className="ml-2 inline-flex items-center"><Monitor className="mr-1" size={16} />Programación</span>
                    ) : (
                      <span className="ml-2 inline-flex items-center"><Home className="mr-1" size={16} />Personal</span>
                    )}
                </p>
              
              </span>
                {task.createdAt && (
                  <p className="text-slate-400 text-sm mt-2">
                  Creada:
                  {" "}
                  {new Date(task.createdAt).toLocaleString()}
              </p>
            )}
            {task.dueDate && (
              <p className="text-slate-300 text-sm mt-2 flex items-center gap-2">
                <Calendar size={16} /> Fecha límite: {" "}{new Date(task.dueDate).toLocaleDateString()}
              </p>
            )}
            {task.dueDate && (
              <p
                className={`font-bold mt-1 ${
                  getDueDateStatus(task.dueDate).color
                }`}
              >

                {
                  getDueDateStatus(task.dueDate).text
                }

              </p>

            )}
            {
              task.description && (
                <p className="text-slate-400 mt-2">
                  {task.description}
                </p>
              )
            }

              </div>
              


              <button
                onClick={() =>
                  handleUpdateTask(
                    task._id,
                    task.title,
                    task.description,
                    task.completed
                  )
                }
                  className="
                  flex
                  items-center
                  gap-2
                  bg-emerald-500
                  hover:bg-emerald-600
                  active:scale-95
                  text-white
                  font-semibold
                  px-6
                  py-2.5
                  rounded-xl
                  shadow-md
                  transition-all
                  duration-200
                  hover:-translate-y-0.5
                  shadow-lg
                  hover:shadow-cyan-500/30
                "
              >
                <Save className="inline mr-2" /> Guardar
            </button>

            </div>

            <div className="flex gap-4 mt-6">

              <button
                onClick={() => handleDeleteTask(task._id)}
                className="
                  bg-red-600
                  hover:bg-red-700
                  px-4 py-2
                  rounded-lg
                  font-bold
                  transition
                "
              >
                Eliminar
              </button>

              <button
                onClick={() =>
                  handleUpdateTask(
                    task._id,
                    task.title,
                    task.description,
                    !task.completed
                  )
                }
                className="
                  bg-green-600
                  hover:bg-green-700
                  px-4 py-2
                  rounded-lg
                  font-bold
                  transition
                "
              >
                {
                  task.completed
                    ? "Marcar pendiente"
                    : "Completar"
                }
              </button>

            </div>

          </motion.div>
        ))
      }

    </div>
      <ConfirmModal
          isOpen={showModal}
          title="Eliminar tarea"
        message="¿Seguro que deseas eliminar esta tarea? Esta acción no se puede deshacer."
        onConfirm={confirmDelete}
        onCancel={cancelDelete}
      />
  </div>
);
}


export default TaskList;
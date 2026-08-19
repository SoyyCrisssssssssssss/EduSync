import {
  createContext,
  useState
} from "react";
import API from "../api";
export const TaskContext = createContext();

export function TaskProvider({ children }) {
  
  const [tasks, setTasks] = useState([]);
  const [loadingTasks, setLoadingTasks] =
  useState(true);
  const getTasks = async () => {

  try {

    const token = localStorage.getItem("token");

    if (!token) {
      return;
    }

    setLoadingTasks(true);

    const response = await API.get("/tasks", {
      headers: {
        Authorization: `Bearer ${token}`
      }
    });

    setTasks(response.data);

  } catch (error) {

    console.log(error);

  } finally {

    setLoadingTasks(false);

  }

};

 const createTask = async (taskData) => {

  try {

    const token = localStorage.getItem("token");

    const response = await API.post(
      "/tasks",
      taskData,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    setTasks(prev => [
      ...prev,
      response.data
    ]);

    return true;

  } catch (error) {

    console.log(error);

    return false;

  }

};
 
const deleteTask = async (id) => {

  try {

    const token = localStorage.getItem("token");

    await API.delete(
      `/tasks/${id}`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    setTasks(prev =>
      prev.filter(task => task._id !== id)
    );

    return true;

  } catch (error) {

    console.log(error);

    return false;

  }

};

const updateTask = async (id, taskData) => {

  try {

    const token = localStorage.getItem("token");
  
    await API.put(
      `/tasks/${id}`,
      taskData,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    await getTasks();

    return true;

      } catch (error) {

       console.log(error);

      return false;

    }
};

  return (

    <TaskContext.Provider
     value={{
        tasks,
        setTasks,
        loadingTasks,
        setLoadingTasks,
        getTasks,
        createTask,
        deleteTask,
        updateTask
      }}
    >

      {children}

    </TaskContext.Provider>
  );
}
import { useState, useEffect } from 'react'
import TaskForm from './components/TaskForm'
import { getDataFromStorage, saveDataToStorage } from './utils/storage'
import Tasks from './components/Tasks'
const STATUS = ["Todo", "InProgress", "Completed"]

const STORAGE_KEY = "kanban-tasks";
const App = () => {
  const [setIsDragging] = useState(false);
  const [tasks, setTasks] = useState([]);

  // Getting Tasks Data from localstorage
  useEffect(() => {
    const localStoredTasks = getDataFromStorage(STORAGE_KEY, []);
    if (localStoredTasks.length > 0) {
      setTasks(localStoredTasks);
    }
  }, []);

  // Saving Tasks Data to localstorage
  useEffect(() => {
    saveDataToStorage(STORAGE_KEY, tasks);
  }, [tasks]);

  // Add Tasks handler
  const handleAddTask = ({ title, desc }) => {
    if (!title && title.trim("") || !desc && desc.trim("")) {
      alert("Please add required fields");
    }
    const newTask = {
      id: Date.now(),
      title,
      desc,
      status: STATUS[0],
    };
    setTasks((prev) => [...prev, newTask]);
  };
  const handleDragging = (flag) => {
    setIsDragging(flag);
  }

  // Draging start handler after getting from item via id
  const handleDragStart = (e, item) => {
    e.dataTransfer.setData("id", `${item.id}`)
    handleDragging(true);
  }

  // Updating list with id & status 
  const handleUpdateList = (id, status) => {
    const itemIndex = tasks?.findIndex((item) => item?.id === id);
    if (itemIndex !== -1 && tasks[itemIndex].status !== status) {
      setTasks((prev) => {
        const tempArr = [...prev];
        tempArr[itemIndex].status = status;
        return tempArr;
      })
    }
  }

  // Handle drop and sent via handle list handler
  const handleDrop = (e, status) => {
    const id = +e.dataTransfer.getData("id");
    handleUpdateList(id, status);
    handleDragging(false);
  }

  return (
    <div className='main__container'>
      <h1>Kanban Borad</h1>
      <TaskForm onAddTask={handleAddTask} />
      <div className="drag_drop">
        {STATUS?.map((status) => (
          <Tasks
            key={status}
            status={status}
            tasks={tasks?.filter((t) => t.status === status)}
            onDrop={handleDrop}
            onDragStart={handleDragStart}
            onDragEnd={() => setIsDragging(false)}
          />
        ))}
      </div>
    </div>
  )
}

export default App

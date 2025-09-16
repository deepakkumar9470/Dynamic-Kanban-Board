import { useState } from "react";

const TaskForm = ({ onAddTask }) => {
    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;
        onAddTask({ title, desc });
        setTitle("");
        setDesc("");
    };

    return (
        <form onSubmit={handleSubmit} className="task__form">
            <h3>Add Task Form</h3>
            <input
                type="text"
                placeholder="Task Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
            />
            <input
                type="text"
                placeholder="Task Description"
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
            />
            <button type="submit">Add Task</button>
        </form>
    );
};

export default TaskForm;

import { useState } from "react";

const emptyTask = {
    title: "" ,
    description: "" ,
    priority: "medium" ,
    dueDate: ""
};

const TaskForm = ({ initialTask , onSave , onCancel }) => {

    const [formData, setFormData] = useState( initialTask || emptyTask );

    const handleChange = (e) => {

        const { name , value } = e.target;

        setFormData({ ...formData , [name] : value })

    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if(!formData.title.trim()){
            alert("Please enter a task title.");
            return;
        }

        onSave(formData);
        setFormData(emptyTask)

    };

  return (
    <form onSubmit={handleSubmit} className="task-form">

        <h2>{initialTask ? "Edit Task" : "Create Task"}</h2>

        <label>Task Title</label>
        <input 
            type="text" 
            name="title"
            placeholder="Enter task title"
            value={formData.title}
            onChange={handleChange}
             />

             <label>Description</label>
             <textarea 
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter task description"
                 />

            <label>Priority</label>
            <select 
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
            </select>

            <label>Due Data</label>
            <input 
            type="date"
            name="dueDate"
            value={formData.dueDate}
            onChange={handleChange}
             />

            <div className="form-actions">
                <button type="submit">{initialTask ? "Update Task" : "Create Task"}</button>
                <button type="button" onClick={onCancel}>Cancel</button>
            </div>

    </form>
  );
};

export default TaskForm

import { useState } from "react";
import "./To-do-list.css"

function ToDoList() {

    const [tasks, setTasks] = useState([])

    function handleAddTask() {
        
        
        const newTask = document.getElementById("task-input").value;
        document.getElementById("task-input").value = ""
        if (newTask.trim() !== "") {
        setTasks(t => [...t, newTask])
        }
        
    }

    function handleRemoveTask(index) {
        setTasks(t => t.filter((_, i) => i !== index))
    }

    function handleMoveTaskUp(index) {
         const updatedTasks = [...tasks];
        if (index > 0) {
           
            [updatedTasks[index], updatedTasks[index - 1]] =
             [updatedTasks[index - 1], updatedTasks[index]];
             setTasks(updatedTasks)
        }
    }

    function handleMoveTaskDown(index) {
         const updatedTasks = [...tasks];
        if (index < tasks.length - 1) {
            [updatedTasks[index], updatedTasks[index + 1]] =
             [updatedTasks[index + 1], updatedTasks[index]];
             setTasks(updatedTasks)
        }
    }

    return (
        <div className="to-do-list">
        <h1>TO DO LIST</h1>
        <div className="add-task">
            <input type="text" className="task" id="task-input"/>
            <button onClick={handleAddTask}>Add Task</button>
        </div>
        {tasks.length > 0 ?
        <div className="tasks" id="tasks">
            <ul>
            {tasks.map((task, index) => <li key={index}>
                                           <div className="list">
                                           {task}
                                           </div>
                                           <div className="btns">
                                           <button onClick={() => handleRemoveTask(index)}>Delete</button>
                                           <button className="directional"
                                           onClick={() => handleMoveTaskUp(index)}>👆</button>
                                           <button className="directional"
                                           onClick={() => handleMoveTaskDown(index)}>👇</button>
                                           </div>
                                        </li>
                                        
                                    )}
            </ul>
        </div> : null 
        
    }
        
        </div>
    )
}

export default ToDoList
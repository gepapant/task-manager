import { useEffect, useState } from "react"; // hooks from React to store and run code when data loads
import API from "../api";
import { Link } from "react-router-dom";

function TList() {

    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        API.get("/tasks")
        .then(res => setTasks(res.data))
    }, []);

    return(
        <div className="container">
            <h1 className="cont_title">Task Manager</h1>

            <Link className="createbutton" to='/create'>Create a Task</Link>

            <ul className="task_list">
                {tasks.map(task => (
                    <li className="task-card" key={task.id}> 
                        <Link className="task-link" to ={`/tasks/${task.id}`}>
                        <div className="task-title">{task.task_title}</div> <div className="task-status">{task.task_stats}</div>
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default TList;
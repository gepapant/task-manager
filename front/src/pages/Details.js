import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api";

function TDetails() {
    const { id } = useParams();
    const[task, setTask] = useState(null);

    useEffect(() => {
        API.get(`/tasks/${id}/`)
        .then(res => setTask(res.data)) //stores the data
    }, [id]);

    if (!task) return <p>Waiting for the Tasks</p>; //what to show when it is loading 

    return(
        <div className="details-container">

            <div className="details-card">

                <h1 className="details-title">
                    {task.task_title}
                </h1>

                <div className="details-section">

                    <h3>Description</h3>
                    <p>{task.task_descrpt}</p>

                </div>

                <div className="details-section">

                    <h3 className="details-section-h3">Status</h3>

                    <span className={`status ${task.task_stats}`}>
                        {task.task_stats}
                    </span>

                </div>
            </div>
        </div>

    );
}

export default TDetails;

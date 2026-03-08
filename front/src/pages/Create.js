import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";

function CrTask(){
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [status, setStatus] = useState("open");
    const navigate = useNavigate(); // I wanted to get back to the homepage when submitted the task

    const submit = async (e) => {
    
        e.preventDefault(); //stops the browser for refreshing

        try {

            await API.post("/tasks/", {
                task_title: title,
                task_descrpt: description,
                task_stats: status
            });

            alert("Task Created!");

            navigate("/"); //back to homepage


        } catch (error) {
            if (error.response) {
                console.log(error.response.data);
            } else {
                console.log(error.message);
            }}
    };

    return (
        <form onSubmit={submit}>
            <h1 className="create">Create your Task</h1>
            <input placeholder="Task Name" value={title} onChange={e => setTitle(e.target.value)}></input>
            <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)}></textarea>
            <select onChange={e => setStatus(e.target.value)}>
                <option value="open">Open</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
            </select>

            <button type = "submit">Submit</button>
        </form>
    );
};

export default CrTask;
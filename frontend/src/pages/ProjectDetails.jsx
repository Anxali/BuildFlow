import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import TaskCard from "../components/TaskCard";
import "../pages/ProjectDetails.css"

function ProjectDetails() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [tasks, setTasks] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [title, setTitle] = useState("");
    const [description, setDecription] = useState("");
    const [projectName, setProjectName] = useState("");
    const [projectDescription, setProjectDescription] = useState("");
    const [isEditing, setIsEditing] = useState(false);
    const [project, setProject] = useState(null);

    async function fetchTasks() {
        const response = await fetch(`http://localhost:3000/api/task/get/project/${id}`, {credentials: "include"})
        const data = await response.json();

        if(!response.ok){
            console.log(data.message);
            return;
        }

        setTasks(data.tasks);
    }

    async function handleTaskCreation(){
        const response = await fetch(`http://localhost:3000/api/task/create`, {credentials: "include", method:"PUT", headers: {"Content-Type": "application/json"}, body: JSON.stringify({title:title, description:description, project:id})});
        const data = await response.json();

        console.log(data.tasks);
        if(!response.ok){
            console.log(data.message);
        }

        await fetchTasks();
        setShowForm(false);
        setTitle("");
        setDecription("");

        
    }

    async function fetchProjectDetails(){
        const response = await fetch(`http://localhost:3000/api/project/get/id/${id}`, {credentials:"include"})
        const data = await response.json();

        if(!response.ok){
            console.log(data.message);
            return;
        }

        setProject(data.project)

    }

    useEffect(()=>{fetchProjectDetails()},[id]);

    async function handleSaveEdit(){
        const response = await fetch(`http://localhost:3000/api/project/update/${id}`,{credentials:"include", method:"PATCH", body:JSON.stringify({name: projectName, description: projectDescription}), headers: {"Content-Type":"application/json"}})
        const data = await response.json()

        if(!response.ok){
            return console.log(data.message);
        }

        setProject(data.project)
        setIsEditing(false)
    }

    function startEditing(){
        setIsEditing(true);
        setProjectName(project.name);
        setProjectDescription(project.description);
    }

    useEffect(()=>{fetchTasks()},[id])

    return (

        <div className="project-details-outer-container">
        <div className="project-details-container">

            <button data-testid="button-back-project" onClick={()=>navigate(-1)}>back</button>
            <h1 data-testid="heading-project-details">Project Details</h1>

            {isEditing ? (<>
                <input data-testid="input-edit-project-name" type="text" value={projectName} onChange={(e)=>setProjectName(e.target.value)} />
                <textarea data-testid="textarea-edit-project-description" value={projectDescription} onChange={(e)=>setProjectDescription(e.target.value)}></textarea>
                <button data-testid="button-save-project" onClick={handleSaveEdit}>save</button><button data-testid="button-cancel-edit-project" onClick={()=>{setIsEditing(false)}}>cancel</button>
            </>) : (<div className="project-details"><h4>project name: {project?.name}</h4>
            <h4>project description: {project?.description}</h4></div>)}
            

            <h3>Tasks</h3>

            {tasks.length === 0 ? <p>No tasks.</p> : (
                <div className="task-card-container">
                    {tasks.map((task)=>{
                        return (<TaskCard key={task._id} task={task}/>)
                    })}
                </div>
            )}

            <button data-testid="button-create-task" onClick={()=>setShowForm(true)}>Create Task</button>

            {showForm && (
                <div data-testid="form-create-task">
                    <h3>Create task</h3>
                    <input data-testid="input-task-title" type="text" placeholder="title" value={title} onChange={(e)=>setTitle(e.target.value)}/>
                    <textarea data-testid="textarea-task-description" placeholder="description" value={description} onChange={(e)=>setDecription(e.target.value)}/>
                    <button data-testid="button-submit-task" onClick={handleTaskCreation}>Create</button>
                    <button data-testid="button-cancel-task" onClick={()=>setShowForm(false)}>Cancel</button>
                </div>
          
            )}
            <button data-testid="button-edit-project" onClick={startEditing}>Edit project</button><button data-testid="button-archive-project">Archive project</button>

        </div>
        </div>
    )

}

export default ProjectDetails;
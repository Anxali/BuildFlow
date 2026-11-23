import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";
import "../pages/WorkspaceDetails.css"

function WorkspaceDetails() {

    const navigate = useNavigate();
    const { id } = useParams();
    const [workspace, setWorkspace] = useState(null);
    const [projects, setProjects] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");
    const [isEditing, setIsEditing] = useState(false);
    const [workspaceName, setWorkspaceName] = useState("");
    const [workspaceDescription, setWorkspaceDescription] = useState("");

    async function fetchProjects() {
            const response = await fetch(`http://localhost:3000/api/project/get/workspace/${id}`, {credentials: "include"});
            const data = await response.json();

            if(!response.ok){
                console.log(data.message);
                return;
            }

            setProjects(data.projects);
    }

    async function handleProjectCreate() {
        const response = await fetch(`http://localhost:3000/api/project/create`, {credentials: "include", method: "PUT", headers: {"Content-Type": "application/json"}, body: JSON.stringify({name:name, description:description, workspace: id})});
        const data = await response.json();

        if(!response.ok){
            return console.log(data.message);
        }

        await fetchProjects();
        setName("");
        setDescription("");
        setShowForm(false);

    }

    function startEditing() {
        setWorkspaceName(workspace?.name)
        setWorkspaceDescription(workspace?.description)
        setIsEditing(true)
    }

    async function handleSaveEdit() {
        const response = await fetch(`http://localhost:3000/api/workspace/update/${id}`, {method:"PATCH", headers:{"Content-Type":"application/json"}, body:JSON.stringify({name: workspaceName, description: workspaceDescription}), credentials:"include"})
        const data = await response.json();

        if(!response.ok){
            return console.log(data.message);
        }

        setWorkspace(data.workspace)
        setIsEditing(false)

    }

    useEffect(()=>{
        async function fetchWorkspaceDetails() {
            const response = await fetch(`http://localhost:3000/api/workspace/get/${id}`, {credentials: "include"});

            const data = await response.json();

            if(!response.ok){
                console.log(data.message);
                return;
            }

            setWorkspace(data.workspace);
            
        }

        fetchWorkspaceDetails();
 
        fetchProjects();

    }, [id]);

    return (
        <div className="workspace-details-outer-container">
        <div className="workspace-details-container">
        <div>
            <button data-testid="button-back-workspace" onClick={()=>navigate(-1)}>back</button>
            <h1 data-testid="heading-workspace-details">Workspace Details</h1>

            {isEditing ? (<>
            <input data-testid="input-edit-workspace-name" type="text" value={workspaceName} onChange={(e)=>{setWorkspaceName(e.target.value)}} />
            <textarea data-testid="textarea-edit-workspace-description" value={workspaceDescription} onChange={(e)=>{setWorkspaceDescription(e.target.value)}}></textarea>
            <button data-testid="button-save-workspace" onClick={handleSaveEdit}>save</button><button data-testid="button-cancel-edit-workspace" onClick={()=>{setIsEditing(false)}}>cancel</button>
            </>) : (<div className="workspace-details"><p>Workspace name: <span data-testid="current-workspace-name">{workspace?.name}</span></p>
            <p>Workspace description: <span data-testid="current-workspace-description">{workspace?.description}</span></p></div>) }
            
            <div className="project-card-container">
            <h2> Projects </h2>
            { projects.length === 0 ? <p>No projects found!</p> :
            projects.map((project)=>{
                return (
                    <ProjectCard key={project._id} project={project} />
                )
            })
            }
            </div>

            <button data-testid="button-create-project" onClick={()=>{setShowForm(true)}}> +Create Project </button>

            {showForm && (
                <div data-testid="form-create-project">
                    <h3>Create Project</h3>
                    <input data-testid="input-project-name" type="text" placeholder="Project Name" value={name} onChange={(e)=>setName(e.target.value)} />
                    <textarea data-testid="textarea-project-description" placeholder="Project Description" value={description} onChange={(e)=>setDescription(e.target.value)} />
                    <button data-testid="button-submit-project" onClick={handleProjectCreate}>Create</button>
                    <button data-testid="button-cancel-project" onClick={()=>{setShowForm(false)}}>Cancel</button>
                </div>
            )}

            <div className="workspace-edit-buttons"><button data-testid="button-edit-workspace" onClick={startEditing}>Edit Workspace</button><button data-testid="button-archive-workspace">Archive workspace</button></div>
        </div>
        </div>
        </div>
    )
}

export default WorkspaceDetails;
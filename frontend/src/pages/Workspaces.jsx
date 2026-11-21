import WorkspaceCard from "../components/WorkspaceCard";
import { useState, useEffect } from "react";
import "../pages/Workspaces.css"

function Workspaces() {

    const [workspaces, setWorkspaces]=useState([])
    const [showForm, setShowForm] = useState(false);
    const [name, setName] = useState("");
    const [description, setDescription] = useState("");

    async function fetchWorkspaces() {
        const response = await fetch("http://localhost:3000/api/workspace/get",{credentials:"include"});
        const data = await response.json();
        if(!response.ok) {console.log(data.message); return;}
        console.log(data);
        setWorkspaces(data.workspaces);
    }

    useEffect(()=>{
        fetchWorkspaces();
    },[]);
    
    async function handleCreateWorkspace(){
        console.log("Workspace Name", name);
        console.log("Workspace Description", description);
        const response = await fetch("http://localhost:3000/api/workspace/create", {method:"PUT", headers: {"Content-Type": "application/json"}, credentials:"include", body: JSON.stringify({name:name, description:description})});
        console.log("Response", response);
        const data = await response.json();
        console.log(data);
        if(response.ok){await fetchWorkspaces(); setName(""); setDescription(""); setShowForm(false);}
    }

    return (
        <div className="outer-container">
            <div className="main-container">
                <h1 data-testid="heading-workspaces">My Workspaces</h1>

                <button data-testid="button-create-workspace" onClick={()=>{setShowForm(true);}}>+ Create New </button>

                {showForm && (
                    <div data-testid="form-create-workspace" className="create-form">
                        <h3 data-testid="heading-create-workspace">Create Workspace</h3>
                        <input data-testid="input-workspace-name" type="text" placeholder="Workspace Name" value={name} onChange={(e)=>{setName(e.target.value)}}  />
                        <textarea data-testid="textarea-workspace-description" placeholder="Workspace Description" value={description} onChange={(e)=>{setDescription(e.target.value)}} />
                        <button data-testid="button-submit-workspace" onClick={handleCreateWorkspace}>Create</button><button data-testid="button-cancel-workspace" onClick={()=>{setShowForm(false)}}>Cancel</button>
                    </div>
                )}
                <div data-testid="workspace-card-container" className="workspace-card-container">
                {workspaces.map((workspace)=>(
                    <WorkspaceCard key={workspace._id}
                    workspace={workspace} />
                ))}
                </div>
            </div>
        </div>
    );
}

export default Workspaces;
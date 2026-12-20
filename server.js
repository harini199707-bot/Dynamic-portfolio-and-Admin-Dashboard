const express = require("express");
const app = express();
app.use(express.json());
app.use(express.static("public"));
app.use("/admin",express.static("admin"));
let projects = [
    {
        id : 1,
        title: "My First Project",
        description: "My first portfolio project"
    
    }
];

//Get all projects
app.get("/api/projects",(req,res)=>
{
    res.json(projects);
});

//Add a project
app.post("/api/projects",(req,res)=>
{
    const newProject = {
        id: Date.now(),
        title: req.body.title,
        description: req.body.description
    };

    projects.push(newProject);
    res.json(newProject);
});

//Update a project
app.put("/api/projects/:id",(req,res)=>{
    const id = Number(req.params.id);

    const project = projects.find(p => p.id === id);

    if(!project) {
        return res.status(404).json({
            message: "Project not found"
        });
    }

    project.title = req.body.title;
    project.description = req.body.description;

    res.json(project);
});

//Delete a project
app.delete("/api/projects/:id",(req,res) => {
    const id = Number(req.params.id);

    projects = projects.filter(p => p.id!== id);

    res.json({
        message: "Project deleted successfully"
    });
});

//Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});




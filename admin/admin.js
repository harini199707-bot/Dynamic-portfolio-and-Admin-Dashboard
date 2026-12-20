const projectForm = document.getElementById("projectForm");
const adminProjects = document.getElementById("adminProjects");

//Display all projects
async function loadAdminProjects() {
    try {
        const response = await fetch("/api/projects");
        const projects = await response.json();

        adminProjects.innerHTML = "";

        projects.forEach(project => {
            const projectCard = document.createElement("div");
            const title = document.createElement("h3");
            title.textContent = project.title;

            const description = document.createElement("p");
            description.textContent = project.description;

            const editButton = document.createElement("button");
            editButton.textContent = "Edit";
            editButton.onclick = () => editProject(project);

            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.onclick = () => deleteProject(project.id);

            projectCard.appendChild(title);
            projectCard.appendChild(description);
            projectCard.appendChild(editButton);
            projectCard.appendChild(deleteButton);
            adminProjects.appendChild(projectCard);
        });
    } catch (error) {
        adminProjects.textContent = "Unable to load projects.";
        console.error(error);
    }
}

//Add a new project
projectForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const title = document.getElementById("title").value;
    const description = document.getElementById("description").value;

    await fetch("/api/projects", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ title, description })
    });

    projectForm.reset();
    loadAdminProjects();
});

//Edit an existing project
async function editProject(project) {
    const newTitle = prompt("Enter new project title:", project.title);
    const newDescription = prompt("Enter new description:", project.description);

    if(newTitle === null || newDescription === null) {
        return; 
    }

await fetch(`/api/projects/${project.id}`, {
    method: "PUT",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify({ title: newTitle, description: newDescription})
});

loadAdminProjects();
}

//Delete a project
async function deleteProject(id) {
    if (!confirm("Are you sure you want to delete this project?")) {
        return;
    }

    await fetch(`/api/projects/${id}`, {
        method: "DELETE"
    });

    loadAdminProjects();
}

//Load projects when the page opens
loadAdminProjects();
async function loadProjects() {
    const container = document.getElementById("project-list");

    try {
        const response = await fetch("/api/projects");

        if(!response.ok) {
            throw new Error("Failed to fetch projects");
        }

        const projects = await response.json();
        container.innerHTML = "";

        if(projects.length === 0) {
            container.textContent = "No projects added yet.";
            return;
        }

        projects.forEach(project => {
            const projectCard = document.createElement("div");

            const title = document.createElement("h3");
            title.textContent = project.title;

            const description = document.createElement("p");
            description.textContent = project.description;

            projectCard.appendChild(title);
            projectCard.appendChild(description);

            container.appendChild(projectCard);
        });

    } catch (error) {
        container.textContent = "Unable to load projects.";
        console.error(error);
    }
}
    
loadProjects();
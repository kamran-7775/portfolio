function createProjectCard(project) {
  const card = document.createElement("div");
  card.className = "card project_card";

  const img = document.createElement("img");
  img.className = "card-img-top";
  img.src = project.image;
  img.alt = project.alt;
  img.loading = "lazy";

  const body = document.createElement("div");
  body.className = "card-body";

  const title = document.createElement("h5");
  title.className = "card-title primary_heading font_standard";
  title.style.fontWeight = "500";
  title.textContent = project.title;

  const description = document.createElement("p");
  description.className = "card-text secondary_heading font_standard";
  description.textContent = project.description;

  const tagsContainer = document.createElement("div");
  tagsContainer.className = "d-flex flex-wrap";

  project.tags.forEach(tag => {
    const tagWrapper = document.createElement("div");
    tagWrapper.className = "project-tech-image-wrapper";

    const tagImg = document.createElement("img");
    tagImg.className = "image-fluid";
    tagImg.src = tag.src;
    tagImg.alt = tag.alt;
    tagImg.loading = "lazy";

    tagWrapper.appendChild(tagImg);
    tagsContainer.appendChild(tagWrapper);
  });

  body.appendChild(title);
  body.appendChild(description);
  body.appendChild(tagsContainer);

  card.appendChild(img);
  card.appendChild(body);
  return card;
}

function renderProjectGrid(containerId) {
  const container = document.getElementById(containerId);
  if (!container || !Array.isArray(projectsData)) return;

  projectsData.forEach(project => {
    container.appendChild(createProjectCard(project));
  });
}

window.addEventListener("DOMContentLoaded", () => renderProjectGrid("projects-grid"));

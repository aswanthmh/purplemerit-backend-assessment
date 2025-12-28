let projects = []; // in-memory DB for speed

export const createProject = (req, res) => {
  const { name, description } = req.body;

  if (!name) return res.status(400).json({ message: "Project name required" });

  const project = {
    id: projects.length + 1,
    name,
    description: description || "",
    collaborators: []
  };

  projects.push(project);
  return res.status(201).json({ message: "Project created", project });
};

export const getProjects = (req, res) => {
  return res.json({ projects });
};

export const getProject = (req, res) => {
  const project = projects.find(p => p.id === parseInt(req.params.id));
  if (!project) return res.status(404).json({ message: "Project not found" });
  return res.json({ project });
};

export const updateProject = (req, res) => {
  const project = projects.find(p => p.id === parseInt(req.params.id));
  if (!project) return res.status(404).json({ message: "Project not found" });

  const { name, description } = req.body;
  if (name) project.name = name;
  if (description) project.description = description;

  return res.json({ message: "Project updated", project });
};

export const deleteProject = (req, res) => {
  const index = projects.findIndex(p => p.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: "Project not found" });

  projects.splice(index, 1);
  return res.json({ message: "Project deleted" });
};

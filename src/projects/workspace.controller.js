let workspaces = []; // in-memory DB

export const createWorkspace = (req, res) => {
  const { projectId, name } = req.body;

  if (!projectId || !name) return res.status(400).json({ message: "Project ID and name required" });

  const workspace = {
    id: workspaces.length + 1,
    projectId,
    name,
    collaborators: []
  };

  workspaces.push(workspace);
  return res.status(201).json({ message: "Workspace created", workspace });
};

export const getWorkspaces = (req, res) => {
  return res.json({ workspaces });
};

export const getWorkspace = (req, res) => {
  const ws = workspaces.find(w => w.id === parseInt(req.params.id));
  if (!ws) return res.status(404).json({ message: "Workspace not found" });
  return res.json({ workspace: ws });
};

export const updateWorkspace = (req, res) => {
  const ws = workspaces.find(w => w.id === parseInt(req.params.id));
  if (!ws) return res.status(404).json({ message: "Workspace not found" });

  const { name } = req.body;
  if (name) ws.name = name;

  return res.json({ message: "Workspace updated", workspace: ws });
};

export const deleteWorkspace = (req, res) => {
  const index = workspaces.findIndex(w => w.id === parseInt(req.params.id));
  if (index === -1) return res.status(404).json({ message: "Workspace not found" });

  workspaces.splice(index, 1);
  return res.json({ message: "Workspace deleted" });
};

export const addCollaborator = (req, res) => {
  const ws = workspaces.find(w => w.id === parseInt(req.params.id));
  if (!ws) return res.status(404).json({ message: "Workspace not found" });

  const { email, role } = req.body;
  if (!email || !role) return res.status(400).json({ message: "Email and role required" });

  ws.collaborators.push({ email, role });
  return res.json({ message: "Collaborator added", workspace: ws });
};

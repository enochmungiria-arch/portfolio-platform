
import { useState } from "react";

export function useProjects(initialProjects = []) {
  const [projects, setProjects] = useState(initialProjects);

  const addProject = (project) => {
    setProjects((currentProjects) => [
      ...currentProjects,
      {
        ...project,
        id: crypto.randomUUID(),
      },
    ]);
  };

  return {
    projects,
    addProject,
  };
}
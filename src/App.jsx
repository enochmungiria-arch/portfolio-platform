import { useMemo, useState } from "react";
import { useProjects } from "./Hooks/useProjects";
import Header from "./components/Header";
import AddProject from "./components/AddProject";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";
import { initialProjects } from "./Data/projects";
import "./App.css";

function App() {
  const [projects, setProjects] = useState(initialProjects);
  const [searchTerm, setSearchTerm] = useState("");

  const addProject = (project) => {
    setProjects((currentProjects) => [
      ...currentProjects,
      {
        ...project,
        id: crypto.randomUUID(),
      },
    ]);
  };

  const filteredProjects = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();

    if (!query) return projects;

    return projects.filter(
      (project) =>
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query)
    );
  }, [projects, searchTerm]);

  return (
    <div className="app-shell">
      <Header />

      <main className="main-content">
        <AddProject onAddProject={addProject} />

        <section className="projects-panel">
          <SearchBar
            searchTerm={searchTerm}
            onSearch={setSearchTerm}
          />

          <ProjectList projects={filteredProjects} />
        </section>
      </main>
    </div>
  );
}

export default App;
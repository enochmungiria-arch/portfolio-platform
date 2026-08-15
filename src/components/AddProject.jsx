
import { useState } from "react";

function AddProject({ onAddProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const cleanTitle = title.trim();
    const cleanDescription = description.trim();

    if (!cleanTitle || !cleanDescription) return;

    onAddProject({
      title: cleanTitle,
      description: cleanDescription,
    });

    setTitle("");
    setDescription("");
  };

  return (
    <section className="add-project-panel">
      <h2>Add Project</h2>

      <form onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="project-title">
            Title
          </label>

          <input
            id="project-title"
            type="text"
            value={title}
            onChange={(event) =>
              setTitle(event.target.value)
            }
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="project-description">
            Description
          </label>

          <textarea
            id="project-description"
            value={description}
            onChange={(event) =>
              setDescription(event.target.value)
            }
            rows="3"
            required
          />
        </div>

        <button type="submit" className="add-button">
          Add
        </button>
      </form>
    </section>
  );
}

export default AddProject;
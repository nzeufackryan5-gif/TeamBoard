import { useState } from "react";

export default function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState(""); //titre de la tache
  const [error, setError] = useState(""); // erreur occassioner


  // envoyer le formulaire
  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title.trim()) {
      setError("le titre de la tache ne peut pas etre vide");
      return;
    }

    onAddTask(title);
    setTitle("");
    setError("");
  };

  const handleChange = (event) => {
    setTitle(event.target.value);
    if (error) {
      setError("");
    }
  };

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="task-form-row">
        <input
          type="text"
          className="task-input"
          placeholder="ajouter une tache..."
          value={title}
          onChange={handleChange}
          aria-label="titre de la tache"
        />

        <button className="task-submit-btn" type="submit">
            ajouter
        </button>
      </div>
      {
        error && 
        <p className="task-form-error">
            {error}
        </p>
      }
    </form>
  );
}

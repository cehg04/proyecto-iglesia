import { useState } from "react";
import { createSong } from "../services/api";

export default function SongForm({ onCreated, onCancel }) {
  const [nombre, setNombre] = useState("");
  const [letra, setLetra] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createSong({ nombre, letra });
    onCreated();
  };

  return (
    <div className="container my-4">
      <h2 className="text-success mb-3"> Nueva Canción</h2>
      <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
        <div className="mb-3">
          <label className="form-label">Nombre de la canción</label>
          <input
            type="text"
            className="form-control"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Letra</label>
          <textarea
            className="form-control"
            rows="6"
            value={letra}
            onChange={(e) => setLetra(e.target.value)}
            required
          />
        </div>

        <div className="d-flex justify-content-end">
          <button
            type="button"
            className="btn btn-secondary me-2"
            onClick={onCancel}
          >
            Cancelar
          </button>
          <button type="submit" className="btn btn-primary">
            Guardar
          </button>
        </div>
      </form>
    </div>
  );
}



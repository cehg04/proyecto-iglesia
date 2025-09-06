import { useState } from "react";
import { createSong } from "../services/api";

export default function SongForm({ onSuccess }) {
  const [nombre, setNombre] = useState("");
  const [letra, setLetra] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createSong({ nombre, letra });
    setNombre("");
    setLetra("");
    if (onSuccess) onSuccess();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-50 p-4 rounded-lg shadow mb-4"
    >
      <div className="mb-3">
        <label className="block text-gray-700">Nombre:</label>
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          className="w-full border rounded px-2 py-1 mt-1"
          required
        />
      </div>
      <div className="mb-3">
        <label className="block text-gray-700">Letra:</label>
        <textarea
          rows="5"
          value={letra}
          onChange={(e) => setLetra(e.target.value)}
          className="w-full border rounded px-2 py-1 mt-1"
          required
        />
      </div>
      <button
        type="submit"
        className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
      >
        Guardar
      </button>
    </form>
  );
}


import { useState } from "react";
import SongList from "./components/SongList";
import SongForm from "./components/SongForm";

export default function App() {
  const [selectedSong, setSelectedSong] = useState(null);
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-6xl mx-auto bg-white shadow-lg rounded-xl p-6 flex gap-6">
        {/* Panel izquierdo */}
        <div className="w-1/3 border-r pr-4">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-gray-800">Canciones</h2>
            <button
              onClick={() => setShowForm(!showForm)}
              className="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 transition"
            >
              {showForm ? "Cerrar" : "Crear Canción"}
            </button>
          </div>

          {showForm && (
            <SongForm
              onSuccess={() => {
                setShowForm(false);
                setSelectedSong(null);
              }}
            />
          )}

          <SongList onSelect={setSelectedSong} />
        </div>

        {/* Panel derecho */}
        <div className="w-2/3">
          <h2 className="text-xl font-bold text-gray-800 mb-2">Vista previa</h2>
          {selectedSong ? (
            <div className="bg-gray-50 p-4 rounded-lg shadow-inner">
              <h3 className="text-lg font-semibold text-blue-700 mb-2">
                {selectedSong.nombre}
              </h3>
              <pre className="whitespace-pre-wrap text-gray-700">
                {selectedSong.letra}
              </pre>
            </div>
          ) : (
            <p className="text-gray-500">
              Selecciona una canción para ver su letra 🎵
            </p>
          )}
        </div>
      </div>
    </div>
  );
}



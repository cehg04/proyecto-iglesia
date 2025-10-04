import React, { useState } from "react";
import SongList from "./SongList";
import SongForm from "./SongForm";
import SongPreview from "./SongPreview";

export default function CrudManager() {
  const [view, setView] = useState("list"); // list | form | preview
  const [selectedSong, setSelectedSong] = useState(null);

  // Cuando seleccionas una canción, abre el preview
  const handleSelectSong = (song) => {
    setSelectedSong(song);
    setView("preview");
  };

  // Cuando quieres crear una nueva canción
  const handleCreateSong = () => {
    setView("form");
  };

  // Cuando terminas de crear una canción
  const handleSongCreated = () => {
    setView("list");
  };

  return (
    <div>
      {view === "list" && (
        <SongList
          onSelect={handleSelectSong}  // 👈 click directo en la canción
          onCreate={handleCreateSong}
        />
      )}

      {view === "form" && (
        <SongForm
          onCreated={handleSongCreated}
          onCancel={() => setView("list")}
        />
      )}

      {view === "preview" && selectedSong && (
        <div className="container my-4">
          <button
            className="btn btn-secondary mb-3"
            onClick={() => setView("list")}
          >
            ⬅ Volver
          </button>
          <SongPreview song={selectedSong} />
        </div>
      )}
    </div>
  );
}




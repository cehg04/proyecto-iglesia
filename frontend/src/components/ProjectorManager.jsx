import React, { useEffect, useState } from "react";
import { getSongs } from "../services/api";
import SongPreview from "./SongPreview";
import Projector from "./Projector";
import { createRoot } from "react-dom/client";

export default function ProjectorManager() {
  const [songs, setSongs] = useState([]);
  const [selectedSong, setSelectedSong] = useState(null);

  const loadSongs = async () => {
    const data = await getSongs();
    setSongs(data);
  };

  useEffect(() => {
    loadSongs();
  }, []);

  const handleProject = () => {
    if (!selectedSong) return;

    // Crear nueva ventana para la proyección
    const projectorWindow = window.open(
      "",
      "Proyector",
      "toolbar=no,menubar=no,location=no,status=no,scrollbars=no,resizable=no,fullscreen=yes"
    );

    if (projectorWindow) {
      projectorWindow.document.body.innerHTML = '<div id="projector-root"></div>';
      const container = projectorWindow.document.getElementById("projector-root");
      const root = createRoot(container);
      root.render(<Projector song={selectedSong} />);

      // Forzar fullscreen
      const requestFullScreen = () => {
        const elem = projectorWindow.document.documentElement;
        if (elem.requestFullscreen) {
          elem.requestFullscreen();
        } else if (elem.webkitRequestFullscreen) {
          elem.webkitRequestFullscreen();
        } else if (elem.msRequestFullscreen) {
          elem.msRequestFullscreen();
        }
      };
      setTimeout(requestFullScreen, 500);
    }
  };

  return (
    <div className="row">
      {/* Lista de canciones */}
      <div className="col-md-6">
        <ul className="list-group shadow-sm">
          {songs.map((song) => (
            <li
              key={song.cod_cancion}
              className={`list-group-item d-flex justify-content-between align-items-center ${
                selectedSong?.cod_cancion === song.cod_cancion ? "active" : ""
              }`}
              onClick={() => setSelectedSong(song)}
              style={{ cursor: "pointer" }}
            >
              <span className="fw-bold">{song.nombre}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Vista previa + proyectar */}
      <div className="col-md-6">
        <SongPreview song={selectedSong} />
        {selectedSong && (
          <button className="btn btn-primary mt-3" onClick={handleProject}>
            📽 Proyectar
          </button>
        )}
      </div>
    </div>
  );
}


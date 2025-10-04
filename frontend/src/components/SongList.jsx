import React, { useEffect, useState } from "react";
import { getSongs, deleteSong } from "../services/api";
import SongPreview from "./SongPreview";
import Projector from "./Projector";
import { ErrorBoundary } from "./ErrorBoundary";
import { createRoot } from "react-dom/client";

export default function SongList({ onCreate }) {
  const [songs, setSongs] = useState([]);
  const [selectedSong, setSelectedSong] = useState(null);

  const loadSongs = async () => {
    const data = await getSongs();
    setSongs([...data]); // array nuevo para evitar mutaciones
  };

  const handleDelete = async (id) => {
    if (selectedSong?.cod_cancion === id) {
      setSelectedSong(null);
    }
    await deleteSong(id);
    loadSongs();
  };

  useEffect(() => {
    loadSongs();
  }, []);

  // 🔹 Función para abrir el proyector en ventana nueva y fullscreen
  const handleProject = () => {
    if (!selectedSong) return;

    const projectorWindow = window.open(
      "",
      "Proyector",
      "toolbar=no,menubar=no,location=no,status=no,scrollbars=no,resizable=no,fullscreen=yes"
    );

    if (projectorWindow) {
      projectorWindow.document.write("<div id='projector-root'></div>");
      projectorWindow.document.close();

      // Copiar los estilos principales a la nueva ventana
      const styles = document.querySelectorAll("link[rel=stylesheet], style");
      styles.forEach((style) => {
        projectorWindow.document.head.appendChild(style.cloneNode(true));
      });

      // Montar React en la nueva ventana
      const container = projectorWindow.document.getElementById("projector-root");
      const root = createRoot(container);
      root.render(
        <Projector song={selectedSong} onClose={() => projectorWindow.close()} />
      );

      // 🔹 Pedir fullscreen en la nueva ventana (para tapar todo)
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

      // pequeño delay para que monte el DOM y luego fullscreen
      setTimeout(requestFullScreen, 500);
    }
  };

  return (
    <ErrorBoundary>
      <div className="container my-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h2 className="text-primary">
            <i className="bi bi-music-note-beamed me-2"></i> Canciones
          </h2>
          <button className="btn btn-success" onClick={onCreate}>
            <i className="bi bi-plus-lg me-1"></i> Crear canción
          </button>
        </div>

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
                  onDoubleClick={(e) => {
                    e.preventDefault();
                    setSelectedSong(song);
                  }}
                  style={{ cursor: "pointer" }}
                >
                  <span className="fw-bold">{song.nombre}</span>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(song.cod_cancion);
                    }}
                  >
                    <i className="bi bi-trash"></i> Eliminar
                  </button>
                </li>
              ))}
            </ul>
            <small className="text-muted">
               Haz <strong>doble clic</strong> en una canción para verla
            </small>
          </div>

          {/* Vista previa + botón proyectar */}
          <div className="col-md-6">
            <SongPreview song={selectedSong} />

            {selectedSong && (
              <button className="btn btn-warning mt-3" onClick={handleProject}>
                <i className="bi bi-display"></i> Proyectar en pantalla completa
              </button>
            )}
          </div>
        </div>
      </div>
    </ErrorBoundary>
  );
}


















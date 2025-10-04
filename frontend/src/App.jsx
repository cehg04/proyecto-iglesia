import React, { useState } from "react";
import Home from "./components/Home";
import CrudManager from "./components/CrudManager";
import ProjectorManager from "./components/ProjectorManager";

function App() {
  const [view, setView] = useState("home"); // home | crud | projector

  return (
    <div>
      {/* Barra de navegación */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <a className="navbar-brand fw-bold" href="#">
            🎶 Mi Proyector
          </a>
          <div className="d-flex">
            <button
              className={`btn btn-sm mx-1 ${
                view === "home" ? "btn-primary" : "btn-outline-light"
              }`}
              onClick={() => setView("home")}
            >
              Inicio
            </button>
            <button
              className={`btn btn-sm mx-1 ${
                view === "crud" ? "btn-primary" : "btn-outline-light"
              }`}
              onClick={() => setView("crud")}
            >
              Crear Canción
            </button>
            <button
              className={`btn btn-sm mx-1 ${
                view === "projector" ? "btn-primary" : "btn-outline-light"
              }`}
              onClick={() => setView("projector")}
            >
              Proyectar
            </button>
          </div>
        </div>
      </nav>

    {/* Contenido dinámico */}
    {view === "home" ? (
      <Home /> // sin container
    ) : (
      <div className="container my-4">
        {view === "crud" && <CrudManager />}
        {view === "projector" && <ProjectorManager />}
      </div>
    )}

  
    </div>
  
);


}

export default App;






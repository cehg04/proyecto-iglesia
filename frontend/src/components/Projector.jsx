import React, { useState } from "react";

export default function Projector({ song, onClose }) {
  if (!song) return null;

  // Dividir letra en párrafos (saltos dobles de línea)
  const paragraphs = song.letra.split(/\n\n+/);

  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    if (currentIndex < paragraphs.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Si llega al final, cierra el proyector
      onClose();
    }
  };

  return (
    <div
      className="projector-screen"
      onClick={handleNext} // 👆 avanzar al hacer click/toque
    >
      <div className="projector-card">
        <pre
          style={{
            whiteSpace: "pre-wrap",
            textAlign: "center",       
            display: "flex",
            alignItems: "center",      // centrado vertical
            justifyContent: "center",
            height: "100vh",           // ocupar toda la pantalla
            fontSize: "3.0rem",        // letras grandes
            fontWeight: "bold",
            lineHeight: "1.4",         // espacio entre líneas
            margin: 0,
          }}
        >
          {paragraphs[currentIndex]}
        </pre>
      </div>
    </div>
  );
}




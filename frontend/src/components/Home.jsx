import React from "react";

export default function Home() {
  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        margin: 0,
        padding: 0,
        backgroundImage: "url('/inicio.jpg')", // coloca tu imagen en /public/inicio.jpg
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Desvanecido opcional */}
      <div
        style={{
          height: "100%",
          width: "100%",
          backgroundColor: "rgba(0, 0, 0, 0.3)", // si no querés overlay, borra este div
        }}
      ></div>
    </div>
  );
}






import React from "react";

const SongDetail = ({ song }) => {
  if (!song) {
    return <div className="song-detail">Selecciona una canción</div>;
  }

  return (
    <div className="song-detail">
      <h2>{song.nombre}</h2>
      <pre>{song.letra}</pre>
    </div>
  );
};

export default SongDetail;

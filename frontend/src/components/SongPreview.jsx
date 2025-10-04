export default function SongPreview({ song }) {
  if (!song) {
    return (
      <div className="card shadow-sm">
        <div className="card-body text-muted">
          <i className="bi bi-music-note"></i> Selecciona una canción para ver su letra 🎶
        </div>
      </div>
    );
  }

  return (
    <div className="card shadow-sm">
      <div className="card-body">
        <h4 className="card-title text-primary">
          <i className="bi bi-music-note-list me-2"></i>
          {song.nombre}
        </h4>
        <hr />
        <pre className="card-text fs-5" style={{ whiteSpace: "pre-wrap" }}>
          {song.letra}
        </pre>
      </div>
    </div>
  );
}



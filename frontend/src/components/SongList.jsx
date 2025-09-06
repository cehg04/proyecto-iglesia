import { useEffect, useState } from "react";
import { getSongs, deleteSong } from "../services/api";

export default function SongList({ onSelect }) {
  const [songs, setSongs] = useState([]);

  const loadSongs = async () => {
    const data = await getSongs();
    setSongs(data);
  };

  const handleDelete = async (id) => {
    await deleteSong(id);
    loadSongs();
  };

  useEffect(() => {
    loadSongs();
  }, []);

  return (
    <ul className="space-y-2">
      {songs.map((song) => (
        <li
          key={song.cod_cancion}
          className="flex justify-between items-center bg-gray-100 hover:bg-gray-200 p-2 rounded-lg transition"
        >
          <span className="font-medium">{song.nombre}</span>
          <div className="space-x-2">
            <button
              onClick={() => onSelect(song)}
              className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600"
            >
              Ver
            </button>
            <button
              onClick={() => handleDelete(song.cod_cancion)}
              className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
            >
              ❌
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}



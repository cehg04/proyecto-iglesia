from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from app.db.mysql import get_connection

router = APIRouter(prefix="/songs", tags=["songs"])

# Modelo de entrada/salida
class Song(BaseModel):
    nombre: str
    letra: str

# 🔹 Listar canciones
@router.get("/")
def get_songs():
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM canciones")
    songs = cursor.fetchall()
    conn.close()
    return songs

# 🔹 Obtener canción por id
@router.get("/{song_id}")
def get_song(song_id: int):
    conn = get_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM canciones WHERE cod_cancion = %s", (song_id,))
    song = cursor.fetchone()
    conn.close()
    if not song:
        raise HTTPException(status_code=404, detail="Canción no encontrada")
    return song

# 🔹 Crear canción
@router.post("/")
def create_song(song: Song):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(
        "INSERT INTO canciones (nombre, letra) VALUES (%s, %s)",
        (song.nombre, song.letra),
    )
    conn.commit()
    new_id = cursor.lastrowid
    conn.close()
    return {"id": new_id, "message": "Canción creada"}

# 🔹 Actualizar canción
@router.put("/{song_id}")
def update_song(song_id: int, song: Song):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute(
        "UPDATE canciones SET nombre=%s, letra=%s WHERE cod_cancion=%s",
        (song.nombre, song.letra, song_id),
    )
    conn.commit()
    conn.close()
    return {"message": "Canción actualizada"}

# 🔹 Eliminar canción
@router.delete("/{song_id}")
def delete_song(song_id: int):
    conn = get_connection()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM canciones WHERE cod_cancion=%s", (song_id,))
    conn.commit()
    conn.close()
    return {"message": "Canción eliminada"}

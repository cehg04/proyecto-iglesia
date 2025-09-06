from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.api import songs
from app.core.config import settings

app = FastAPI(title="Iglesia Lyrics API")

# 🔹 Configuración CORS (para conectar con React)
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS.split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# 🔹 Rutas
app.include_router(songs.router)

@app.get("/")
def root():
    return {"message": "API funcionando 🚀"}

import os
from dotenv import load_dotenv

load_dotenv()

class Settings:
    APP_ENV: str = os.getenv("APP_ENV", "local")
    APP_PORT: int = int(os.getenv("APP_PORT", 8000))
    CORS_ORIGINS: str = os.getenv("CORS_ORIGINS", "*")

settings = Settings()
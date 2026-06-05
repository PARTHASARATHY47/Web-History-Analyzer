from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.analyze import router as analyze_router

from app.database.connection import engine
from app.database.db import Base

from app.models.snapshot_model import Snapshot
from app.api.history import router as history_router
from app.api.compare import router as compare_router

Base.metadata.create_all(bind=engine)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(analyze_router)
app.include_router(history_router)
app.include_router(compare_router)


@app.get("/")
def home():
    return {
        "message": "Web History Analyzer Backend Running"
    }
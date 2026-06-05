from fastapi import APIRouter

from app.database.connection import SessionLocal
from app.models.snapshot_model import Snapshot

router = APIRouter()


@router.get("/history")
def get_history():

    db = SessionLocal()

    snapshots = db.query(Snapshot)\
        .order_by(Snapshot.created_at.desc())\
        .all()

    result = []

    for item in snapshots:

        result.append({
            "id": str(item.id),
            "url": item.url,
            "title": item.title,
            "metadata": item.metadata_json,
            "created_at": item.created_at,
        })

    db.close()

    return result


@router.get("/history/{snapshot_id}")
def get_snapshot(snapshot_id: str):

    db = SessionLocal()

    snapshot = db.query(Snapshot)\
        .filter(Snapshot.id == snapshot_id)\
        .first()

    db.close()

    if not snapshot:
        return {"error": "Snapshot not found"}

    return {
        "id": str(snapshot.id),
        "url": snapshot.url,
        "title": snapshot.title,
        "raw_html": snapshot.raw_html,
        "metadata": snapshot.metadata_json,
        "dom_tree": snapshot.dom_json,
        "created_at": snapshot.created_at
    }
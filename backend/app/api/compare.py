from fastapi import APIRouter

from app.database.connection import SessionLocal
from app.models.snapshot_model import Snapshot

router = APIRouter()


@router.get("/compare/{id1}/{id2}")
def compare_snapshots(id1: str, id2: str):

    db = SessionLocal()

    snapshot1 = db.query(Snapshot)\
        .filter(Snapshot.id == id1)\
        .first()

    snapshot2 = db.query(Snapshot)\
        .filter(Snapshot.id == id2)\
        .first()

    db.close()

    if not snapshot1 or not snapshot2:
        return {
            "error": "Snapshots not found"
        }

    meta1 = snapshot1.metadata_json
    meta2 = snapshot2.metadata_json

    comparison = {

        "buttons": {
            "old": meta1.get("buttons", 0),
            "new": meta2.get("buttons", 0),
            "difference":
                meta2.get("buttons", 0)
                - meta1.get("buttons", 0)
        },

        "links": {
            "old": meta1.get("links", 0),
            "new": meta2.get("links", 0),
            "difference":
                meta2.get("links", 0)
                - meta1.get("links", 0)
        },

        "forms": {
            "old": meta1.get("forms", 0),
            "new": meta2.get("forms", 0),
            "difference":
                meta2.get("forms", 0)
                - meta1.get("forms", 0)
        },

        "tables": {
            "old": meta1.get("tables", 0),
            "new": meta2.get("tables", 0),
            "difference":
                meta2.get("tables", 0)
                - meta1.get("tables", 0)
        },

        "sections": {
            "old": meta1.get("sections", 0),
            "new": meta2.get("sections", 0),
            "difference":
                meta2.get("sections", 0)
                - meta1.get("sections", 0)
        }

    }

    return comparison
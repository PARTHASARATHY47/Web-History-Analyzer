from sqlalchemy import Column, String, Text, DateTime
from sqlalchemy.dialects.postgresql import UUID, JSONB
from datetime import datetime
import uuid

from app.database.db import Base


class Snapshot(Base):

    __tablename__ = "snapshots"

    id = Column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4
    )

    url = Column(String, nullable=False)

    title = Column(String)

    raw_html = Column(Text)

    dom_json = Column(JSONB)

    metadata_json = Column(JSONB)

    screenshot_path = Column(String)

    created_at = Column(DateTime, default=datetime.utcnow)
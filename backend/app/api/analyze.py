from fastapi import APIRouter
from pydantic import BaseModel

from app.services.playwright_service import analyze_webpage

router = APIRouter()


class URLRequest(BaseModel):
    url: str


@router.post("/analyze")
async def analyze(request: URLRequest):
    result = await analyze_webpage(request.url)
    return result
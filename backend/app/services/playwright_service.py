from playwright.async_api import async_playwright
import time
import uuid

from app.services.metadata_service import extract_metadata
from app.services.parser_service import parse_html_tree

from app.database.connection import SessionLocal
from app.models.snapshot_model import Snapshot


async def analyze_webpage(url: str):

    start_time = time.time()

    async with async_playwright() as p:

        browser = await p.chromium.launch(
            headless=True
        )

        page = await browser.new_page()

        await page.goto(
            url,
            wait_until="networkidle",
            timeout=60000
        )

        html = await page.content()

        title = await page.title()

        screenshot_path = (
            f"app/screenshots/{uuid.uuid4()}.png"
        )

        await page.screenshot(
            path=screenshot_path,
            full_page=True
        )

        metadata = extract_metadata(html)

        dom_tree = parse_html_tree(html)

        db = SessionLocal()

        try:

            snapshot = Snapshot(
                url=url,
                title=title,
                raw_html=html,
                dom_json=dom_tree,
                metadata_json=metadata,
                screenshot_path=screenshot_path
            )

            db.add(snapshot)

            db.commit()

            db.refresh(snapshot)

            result = {
                "id": str(snapshot.id),
                "url": url,
                "title": title,
                "metadata": metadata,
                "dom_tree": dom_tree,
                "screenshot": screenshot_path,
                "execution_time": round(
                    time.time() - start_time,
                    2
                ),
            }

        finally:

            db.close()

        await browser.close()

        return result
from bs4 import BeautifulSoup


def extract_metadata(html: str):

    soup = BeautifulSoup(html, "html.parser")

    # BUTTONS

    real_buttons = soup.find_all("button")

    role_buttons = soup.find_all(
        attrs={"role": "button"}
    )

    input_buttons = soup.find_all(
        "input",
        {
            "type": [
                "button",
                "submit",
                "reset"
            ]
        }
    )

    total_buttons = (
        len(real_buttons)
        + len(role_buttons)
        + len(input_buttons)
    )

    # LINKS

    links = soup.find_all("a")

    # FORMS

    forms = soup.find_all("form")

    # TABLES

    tables = soup.find_all("table")

    # SECTIONS

    sections = soup.find_all(
        ["section", "article", "main"]
    )

    return {

        "buttons": total_buttons,

        "links": len(links),

        "forms": len(forms),

        "tables": len(tables),

        "sections": len(sections)

    }
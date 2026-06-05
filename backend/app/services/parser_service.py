from bs4 import BeautifulSoup, NavigableString


def parse_element(element):

    if isinstance(element, NavigableString):

        text = str(element).strip()

        if text:
            return {
                "type": "text",
                "content": text
            }

        return None

    if not hasattr(element, "name") or element.name is None:
        return None

    node = {
        "type": "element",
        "tag": element.name,
        "attributes": dict(element.attrs),
        "children": []
    }

    for child in element.children:

        child_node = parse_element(child)

        if child_node:
            node["children"].append(child_node)

    return node


def parse_html_tree(html: str):

    soup = BeautifulSoup(html, "html.parser")

    body = soup.body

    if not body:
        return {}

    return parse_element(body)
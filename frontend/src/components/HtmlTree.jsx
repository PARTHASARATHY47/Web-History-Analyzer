import { useState } from "react";


function TreeNode({ node, level = 0 }) {

  const [expanded, setExpanded] = useState(true);

  if (!node) return null;

  if (node.type === "text") {

    return (

      <div
        style={{
          marginLeft: `${level * 15}px`,
          color: "green",
          fontSize: "13px",
          fontFamily: "monospace"
        }}
      >

        {node.content}

      </div>

    );
  }

  const hasChildren =
    node.children &&
    node.children.length > 0;

  const attributes = node.attributes || {};

  const className = attributes.class
    ? Array.isArray(attributes.class)
      ? "." + attributes.class.join(".")
      : "." + String(attributes.class)
          .split(" ")
          .join(".")
    : "";

  const idName = attributes.id
    ? "#" + attributes.id
    : "";

  const href = attributes.href
    ? ` href="${attributes.href}"`
    : "";

  return (

    <div
      style={{
        marginLeft: `${level * 15}px`,
        fontFamily: "monospace",
        fontSize: "14px"
      }}
    >

      <div
        onClick={() => setExpanded(!expanded)}
        style={{
          cursor: "pointer",
          color: "#2563eb",
          marginBottom: "4px"
        }}
      >

        {
          hasChildren
            ? expanded ? "▼" : "▶"
            : "•"
        }

        {" <"}
        {node.tag}
        {idName}
        {className}
        {href}
        {">"}

      </div>

      {
        expanded &&
        hasChildren &&
        node.children.map((child, index) => (

          <TreeNode
            key={index}
            node={child}
            level={level + 1}
          />

        ))
      }

    </div>

  );
}


function HtmlTree({ domTree }) {

  if (!domTree) {
    return <div>No HTML Tree</div>;
  }

  return (

    <div>

      <h2>HTML Tree</h2>

      <TreeNode node={domTree} />

    </div>

  );
}

export default HtmlTree;
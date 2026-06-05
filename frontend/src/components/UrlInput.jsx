import { useState } from "react";

function UrlInput({ onAnalyze }) {

  const [url, setUrl] = useState("");

  return (
    <div style={{ display: "flex", gap: "10px" }}>

      <input
        type="text"
        placeholder="Enter URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        style={{
          width: "400px",
          padding: "10px"
        }}
      />

      <button onClick={() => onAnalyze(url)}>
        Analyze
      </button>

    </div>
  );
}

export default UrlInput;
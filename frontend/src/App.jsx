import { useState } from "react";

import Home from "./pages/Home";
import History from "./pages/History";

function App() {

  const [page, setPage] = useState("home");

  return (

    <div>

      {/* NAVBAR */}

      <div
        style={{
          backgroundColor: "#111827",
          padding: "15px 20px",
          borderBottom: "1px solid #334155",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}
      >

        <h2
          style={{
            margin: 0,
            color: "#60a5fa"
          }}
        >
          Web History Analyzer
        </h2>

        <div
          style={{
            display: "flex",
            gap: "10px"
          }}
        >

          <button onClick={() => setPage("home")}>
            Home
          </button>

          <button onClick={() => setPage("history")}>
            History
          </button>

        </div>

      </div>

      {/* PAGE */}

      {
        page === "home"
          ? <Home />
          : <History />
      }

    </div>

  );
}

export default App;
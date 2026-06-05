import { useState } from "react";

import API from "../api/axios";

import UrlInput from "../components/UrlInput";
import SummaryPanel from "../components/SummaryPanel";
import WebView from "../components/WebView";
import HtmlTree from "../components/HtmlTree";

function Home() {

  const [metadata, setMetadata] = useState(null);

  const [url, setUrl] = useState("");

  const [domTree, setDomTree] = useState(null);

  const analyzeWebsite = async (websiteUrl) => {

    try {

      setUrl(websiteUrl);

      const response = await API.post("/analyze", {
        url: websiteUrl
      });

      setMetadata(response.data.metadata);

      setDomTree(response.data.dom_tree);

    } catch (error) {

      console.log(error);

    }
  };

  return (

    <div style={{ padding: "20px" }}>

      <h1>Web History Analyzer</h1>

      <UrlInput onAnalyze={analyzeWebsite} />

      {/* MAIN LAYOUT */}

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginTop: "20px"
        }}
      >

        {/* LEFT PANEL */}

        <div
          style={{
            width: "30%",
            display: "flex",
            flexDirection: "column",
            gap: "20px"
          }}
        >

          {/* HTML TREE */}

          <div
            style={{
              border: "1px solid gray",
              padding: "10px",
              height: "300px",
              overflow: "auto"
            }}
          >

            <HtmlTree domTree={domTree} />

          </div>

          {/* SUMMARY PANEL */}

          <div
            style={{
              border: "1px solid gray",
              padding: "10px"
            }}
          >

            <SummaryPanel metadata={metadata} />

          </div>

        </div>

        {/* RIGHT PANEL */}

        <div
          style={{
            width: "70%",
            border: "1px solid gray",
            padding: "10px"
          }}
        >

          <WebView url={url} />

        </div>

      </div>

    </div>

  );
}

export default Home;
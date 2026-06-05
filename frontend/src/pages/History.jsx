import { useEffect, useState } from "react";

import API from "../api/axios";

import HtmlTree from "../components/HtmlTree";
import SummaryPanel from "../components/SummaryPanel";


const tableHeaderStyle = {
  border: "1px solid #334155",
  padding: "10px",
  color: "#60a5fa"
};

const tableCellStyle = {
  border: "1px solid #334155",
  padding: "10px",
  textAlign: "center"
};


function History() {

  const [history, setHistory] = useState([]);

  const [selectedSnapshot, setSelectedSnapshot]
    = useState(null);

  const [compare1, setCompare1]
    = useState("");

  const [compare2, setCompare2]
    = useState("");

  const [comparisonResult, setComparisonResult]
    = useState(null);

  useEffect(() => {

    fetchHistory();

  }, []);

  const fetchHistory = async () => {

    try {

      const response = await API.get("/history");

      setHistory(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  const loadSnapshot = async (snapshotId) => {

    try {

      const response = await API.get(
        `/history/${snapshotId}`
      );

      setSelectedSnapshot(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  const compareSnapshots = async () => {

    try {

      const response = await API.get(
        `/compare/${compare1}/${compare2}`
      );

      setComparisonResult(response.data);

    } catch (error) {

      console.log(error);

    }
  };

  return (

    <div
      style={{
        display: "flex",
        gap: "20px",
        padding: "20px"
      }}
    >

      {/* LEFT HISTORY PANEL */}

      <div
        className="card sidebar"
        style={{
          width: "30%",
          height: "90vh",
          overflow: "auto"
        }}
      >

        <h2 className="panel-title">
          History
        </h2>

        {
          history.map((item) => (

            <div
              key={item.id}
              onClick={() => loadSnapshot(item.id)}
              className="history-item"
            >

              <p>
                <strong>{item.title}</strong>
              </p>

              <p>{item.url}</p>

              <p>
                {new Date(item.created_at)
                  .toLocaleString()}
              </p>

            </div>

          ))
        }

      </div>

      {/* RIGHT PANEL */}

      <div
        style={{
          width: "70%",
          display: "flex",
          flexDirection: "column",
          gap: "20px"
        }}
      >

        {
          selectedSnapshot && (

            <>

              {/* HTML TREE */}

              <div
                className="card"
                style={{
                  height: "400px",
                  overflow: "auto"
                }}
              >

                <HtmlTree
                  domTree={selectedSnapshot.dom_tree}
                />

              </div>

              {/* SUMMARY */}

              <div className="card">

                <SummaryPanel
                  metadata={selectedSnapshot.metadata}
                />

              </div>

            </>

          )
        }

        {/* COMPARISON SECTION */}

        <div className="card">

          <h2 className="panel-title">
            Compare Versions
          </h2>

          {/* VERSION 1 */}

          <select
            value={compare1}
            onChange={(e) =>
              setCompare1(e.target.value)
            }
          >

            <option value="">
              Select Version 1
            </option>

            {
              history.map((item) => (

                <option
                  key={item.id}
                  value={item.id}
                >

                  {item.title}

                </option>

              ))
            }

          </select>

          {/* VERSION 2 */}

          <select
            value={compare2}
            onChange={(e) =>
              setCompare2(e.target.value)
            }
            style={{ marginLeft: "10px" }}
          >

            <option value="">
              Select Version 2
            </option>

            {
              history.map((item) => (

                <option
                  key={item.id}
                  value={item.id}
                >

                  {item.title}

                </option>

              ))
            }

          </select>

          {/* BUTTON */}

          <button
            onClick={compareSnapshots}
            style={{ marginLeft: "10px" }}
          >

            Compare

          </button>

          {/* RESULT TABLE */}

          {
            comparisonResult && (

              <div style={{ marginTop: "20px" }}>

                <table
                  style={{
                    width: "100%",
                    borderCollapse: "collapse"
                  }}
                >

                  <thead>

                    <tr
                      style={{
                        backgroundColor: "#1e293b"
                      }}
                    >

                      <th style={tableHeaderStyle}>
                        Metric
                      </th>

                      <th style={tableHeaderStyle}>
                        Old
                      </th>

                      <th style={tableHeaderStyle}>
                        New
                      </th>

                      <th style={tableHeaderStyle}>
                        Difference
                      </th>

                    </tr>

                  </thead>

                  <tbody>

                    <tr>
                      <td style={tableCellStyle}>
                        Buttons
                      </td>

                      <td style={tableCellStyle}>
                        {comparisonResult.buttons.old}
                      </td>

                      <td style={tableCellStyle}>
                        {comparisonResult.buttons.new}
                      </td>

                      <td style={tableCellStyle}>
                        {comparisonResult.buttons.difference}
                      </td>
                    </tr>

                    <tr>
                      <td style={tableCellStyle}>
                        Links
                      </td>

                      <td style={tableCellStyle}>
                        {comparisonResult.links.old}
                      </td>

                      <td style={tableCellStyle}>
                        {comparisonResult.links.new}
                      </td>

                      <td style={tableCellStyle}>
                        {comparisonResult.links.difference}
                      </td>
                    </tr>

                    <tr>
                      <td style={tableCellStyle}>
                        Forms
                      </td>

                      <td style={tableCellStyle}>
                        {comparisonResult.forms.old}
                      </td>

                      <td style={tableCellStyle}>
                        {comparisonResult.forms.new}
                      </td>

                      <td style={tableCellStyle}>
                        {comparisonResult.forms.difference}
                      </td>
                    </tr>

                    <tr>
                      <td style={tableCellStyle}>
                        Tables
                      </td>

                      <td style={tableCellStyle}>
                        {comparisonResult.tables.old}
                      </td>

                      <td style={tableCellStyle}>
                        {comparisonResult.tables.new}
                      </td>

                      <td style={tableCellStyle}>
                        {comparisonResult.tables.difference}
                      </td>
                    </tr>

                    <tr>
                      <td style={tableCellStyle}>
                        Sections
                      </td>

                      <td style={tableCellStyle}>
                        {comparisonResult.sections.old}
                      </td>

                      <td style={tableCellStyle}>
                        {comparisonResult.sections.new}
                      </td>

                      <td style={tableCellStyle}>
                        {comparisonResult.sections.difference}
                      </td>
                    </tr>

                  </tbody>

                </table>

              </div>

            )
          }

        </div>

      </div>

    </div>

  );
}

export default History;
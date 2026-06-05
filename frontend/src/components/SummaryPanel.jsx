function SummaryPanel({ metadata }) {

  if (!metadata) {
    return <div>No Summary Available</div>;
  }

  return (
    <div>

      <h2>Summary</h2>

      <p>Buttons: {metadata.buttons}</p>
      <p>Forms: {metadata.forms}</p>
      <p>Links: {metadata.links}</p>
      <p>Tables: {metadata.tables}</p>
      <p>Sections: {metadata.sections}</p>

    </div>
  );
}

export default SummaryPanel;
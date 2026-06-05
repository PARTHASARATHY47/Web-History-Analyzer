function WebView({ url }) {

  if (!url) {
    return <div>No Website Loaded</div>;
  }

  return (
    <iframe
      src={url}
      title="Website"
      width="100%"
      height="600px"
    />
  );
}

export default WebView;
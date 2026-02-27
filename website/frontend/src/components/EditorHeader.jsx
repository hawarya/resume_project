function EditorHeader({ language, setLanguage, runCode, submitCode }) {
  return (
    <div style={styles.header}>
      <select
        value={language}
        onChange={(e) => setLanguage(Number(e.target.value))}
      >
        <option value={71}>Python</option>
        <option value={63}>JavaScript</option>
        <option value={62}>Java</option>
      </select>

      <div>
        <button onClick={runCode} style={styles.button}>Run</button>
        <button onClick={submitCode} style={styles.button}>Submit</button>
      </div>
    </div>
  );
}

const styles = {
  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "10px"
  },
  button: {
    marginLeft: "10px",
    padding: "5px 10px",
    cursor: "pointer"
  }
};

export default EditorHeader;
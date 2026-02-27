import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2>CodeCollab</h2>

      <div>
        <Link to="/" style={styles.link}>Problems</Link>
        <Link to="/dashboard" style={styles.link}>Dashboard</Link>
        <Link to="/submissions" style={styles.link}>Submissions</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    padding: "10px 20px",
    backgroundColor: "#1e1e1e",
    color: "white"
  },
  link: {
    marginLeft: "15px",
    color: "white",
    textDecoration: "none"
  }
};

export default Navbar;
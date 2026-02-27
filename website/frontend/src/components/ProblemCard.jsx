import { Link } from "react-router-dom";

function ProblemCard({ problem }) {
  return (
    <div style={styles.card}>
      <h3>{problem.title}</h3>
      <p>Difficulty: {problem.difficulty}</p>

      <Link to={`/problem/${problem._id}`}>
        <button style={styles.button}>Solve</button>
      </Link>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ccc",
    padding: "15px",
    marginBottom: "10px",
    borderRadius: "8px"
  },
  button: {
    padding: "5px 10px",
    cursor: "pointer"
  }
};

export default ProblemCard;
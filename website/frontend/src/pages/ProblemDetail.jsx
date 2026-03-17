import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Compiler from "../components/Compiler";
import API from "../services/api";

function ProblemDetail() {
  const { id } = useParams();
  const [problem, setProblem] = useState(null);

  useEffect(() => {
    const fetchProblem = async () => {
      try {
        const res = await API.get(`/problems/${id}`);
        setProblem(res.data);
      } catch (error) {
        console.error("Error fetching problem:", error);
      }
    };

    fetchProblem();
  }, [id]);

  if (!problem) return <p>Loading...</p>;

  return (
    <>
      <Navbar />

      <div style={{ display: "flex", height: "90vh" }}>

        <div style={{ width: "50%", padding: "20px", overflowY: "auto" }}>
          <h2>{problem.title}</h2>

          <p><strong>Difficulty:</strong> {problem.difficulty}</p>

          <p>{problem.description}</p>

          <p><strong>Acceptance Rate:</strong> {problem.acceptanceRate}%</p>

          <p><strong>Likes:</strong> {problem.likes}</p>

          <h4>Companies:</h4>
          <ul>
            {problem.companies?.map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>

          <h4>Topics:</h4>
          <ul>
            {problem.relatedTopics?.map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>

        </div>

        <div style={{ width: "50%", padding: "20px" }}>
          <Compiler />
        </div>

      </div>
    </>
  );
}

export default ProblemDetail;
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
          <p>{problem.description}</p>

          <h4>Constraints:</h4>
          <p>{problem.constraints}</p>

          <h4>Examples:</h4>
          {problem.examples?.map((ex, index) => (
            <div key={index} style={{ background: "#f4f4f4", padding: "10px", marginBottom: "10px" }}>
              <p><strong>Input:</strong> {ex.input}</p>
              <p><strong>Output:</strong> {ex.output}</p>
            </div>
          ))}
        </div>

        <div style={{ width: "50%", padding: "20px" }}>
          <Compiler />
        </div>
      </div>
    </>
  );
}

export default ProblemDetail;
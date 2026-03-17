import { useEffect, useState } from "react";
import ProblemCard from "../components/ProblemCard";
import Navbar from "../components/Navbar";
import API from "../services/api";

function Problems() {
  const [problems, setProblems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProblems = async () => {
      try {
        const res = await API.get("/problems?page=1&limit=20");

        setProblems(res.data); // FIXED
      } catch (error) {
        console.error("Error fetching problems:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProblems();
  }, []);

  return (
    <>
      <Navbar />

      <div style={{ padding: "20px", maxWidth: "800px", margin: "auto" }}>
        <h2>Problem List</h2>

        {loading ? (
          <p>Loading...</p>
        ) : (
          problems.map((problem) => (
            <ProblemCard key={problem.problemId} problem={problem} />
          ))
        )}
      </div>
    </>
  );
}

export default Problems;
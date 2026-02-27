import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";

function Dashboard() {
  const [userStats, setUserStats] = useState(null);

  useEffect(() => {
    // TODO: Replace with backend API call
    const fetchDashboardData = async () => {
      try {
        // Example future API:
        // const res = await API.get("/users/dashboard");
        // setUserStats(res.data);

        setUserStats({
          username: "coder123",
          totalSolved: 12,
          easy: 7,
          medium: 4,
          hard: 1,
          recentSubmissions: [
            {
              problem: "Two Sum",
              status: "Accepted",
              date: "2026-02-25"
            },
            {
              problem: "Binary Search",
              status: "Wrong Answer",
              date: "2026-02-24"
            }
          ]
        });
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      }
    };

    fetchDashboardData();
  }, []);

  if (!userStats) return <p>Loading dashboard...</p>;

  return (
    <>
      <Navbar />

      <div style={styles.container}>
        <h2>Dashboard</h2>

        {/* User Info */}
        <div style={styles.card}>
          <h3>Welcome, {userStats.username}</h3>
          <p>Total Problems Solved: {userStats.totalSolved}</p>
        </div>

        {/* Statistics */}
        <div style={styles.statsContainer}>
          <div style={{ ...styles.statCard, backgroundColor: "#d4edda" }}>
            <h4>Easy</h4>
            <p>{userStats.easy}</p>
          </div>

          <div style={{ ...styles.statCard, backgroundColor: "#fff3cd" }}>
            <h4>Medium</h4>
            <p>{userStats.medium}</p>
          </div>

          <div style={{ ...styles.statCard, backgroundColor: "#f8d7da" }}>
            <h4>Hard</h4>
            <p>{userStats.hard}</p>
          </div>
        </div>

        {/* Recent Submissions */}
        <div style={styles.card}>
          <h3>Recent Submissions</h3>

          {userStats.recentSubmissions.map((submission, index) => (
            <div key={index} style={styles.submissionRow}>
              <span>{submission.problem}</span>
              <span>{submission.status}</span>
              <span>{submission.date}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

const styles = {
  container: {
    padding: "20px",
    maxWidth: "900px",
    margin: "auto"
  },
  card: {
    border: "1px solid #ccc",
    padding: "15px",
    borderRadius: "8px",
    marginBottom: "20px"
  },
  statsContainer: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "20px"
  },
  statCard: {
    width: "30%",
    padding: "20px",
    borderRadius: "8px",
    textAlign: "center",
    fontSize: "18px"
  },
  submissionRow: {
    display: "flex",
    justifyContent: "space-between",
    padding: "8px 0",
    borderBottom: "1px solid #eee"
  }
};

export default Dashboard;
import CommitChart from "../components/CommitChart";
import DashboardCard from "../components/DashboardCard";
import RepoList from "../components/RepoList";
import { Container, Row, Col } from "react-bootstrap";
import { commitData, repositories, stats } from "../data/mockData";
export function Dashboard() {
  return (
    <>
      <Container className="pb-5">
        <h3 className="fw-bold mb-4">📊 Repository Dashboard</h3>

        {/* Stats Cards */}
        <Row className="g-3 mb-4">
          <Col md={3}>
            <DashboardCard
              title="Total Projects"
              value={stats.totalProjects}
              subtitle="Active repositories"
            />
          </Col>
          <Col md={3}>
            <DashboardCard
              title="Daily Commits"
              value={stats.dailyCommits}
              subtitle="Across all repositories"
            />
          </Col>
          <Col md={3}>
            <DashboardCard
              title="Weekly Commits"
              value={stats.weeklyCommits}
              subtitle="Last 7 days"
            />
          </Col>
          <Col md={3}>
            <DashboardCard
              title="Monthly Commits"
              value={stats.monthlyCommits}
              subtitle="Last 30 days"
            />
          </Col>
        </Row>

        {/* Commit Chart */}
        <CommitChart data={commitData} />

        {/* Repo List */}
        <RepoList repositories={repositories} />
      </Container>
    </>
  );
}

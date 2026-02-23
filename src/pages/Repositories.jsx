import React from "react";
import { Card, Row, Col, Badge, Container } from "react-bootstrap";

// 🔹 Data utama repository
const repositories = [
  {
    name: "FRONTEND-APP",
    team: "Frontend Team",
    description: "Main React application",
    daily: 12,
    weekly: 87,
    monthly: 342,
    status: "active",
    contributors: ["Ical", "Agus", "Cecep"],
    lastCommit: "2 hours ago",
  },
  {
    name: "BACKEND-API",
    team: "Backend Team",
    description: "Node.js REST API",
    daily: 8,
    weekly: 56,
    monthly: 218,
    status: "active",
    contributors: ["Angga", "Eve"],
    lastCommit: "4 hours ago",
  },
  {
    name: "MOBILE-APP",
    team: "Mobile Team",
    description: "React Native mobile app",
    daily: 5,
    weekly: 34,
    monthly: 156,
    status: "active",
    contributors: ["Frank", "Grace", "Henry"],
    lastCommit: "1 day ago",
  },
  {
    name: "devops-infra",
    team: "DevOps Team",
    description: "Infrastructure and deployment",
    daily: 3,
    weekly: 18,
    monthly: 92,
    status: "maintenance",
    contributors: ["Iris","Jojon"],
    lastCommit: "3 days ago",
  },
  {
    name: "data-pipeline",
    team: "Data Team",
    description: "ETL and analytics pipeline",
    daily: 15,
    weekly: 102,
    monthly: 456,
    status: "active",
    contributors: ["Jack", "Karen", "Leo"],
    lastCommit: "30 minutes ago",
  },
  {
    name: "design-system",
    team: "Design Team",
    description: "Shared UI components library",
    daily: 2,
    weekly: 12,
    monthly: 48,
    status: "stable",
    contributors: ["Mia","Jojon"],
    lastCommit: "1 week ago",
  },
];

// 🔹 Menghitung jumlah proyek per anggota tim
const teamActivity = repositories.reduce((acc, repo) => {
  repo.contributors.forEach((name) => {
    if (!acc[name]) {
      acc[name] = { name, projects: 0, commits: 0 };
    }
    acc[name].projects += 1;
    acc[name].commits += repo.daily + repo.weekly + repo.monthly; // total aktivitas
  });
  return acc;
}, {});

// Ubah hasil jadi array agar bisa di-map
const teamMembers = Object.values(teamActivity);

function Repositories() {
  return (
    <Container className="pb-5">
      {/* 📦 Bagian Repository */}
      <h3 className="fw-bold mb-4">📂 Repositories</h3>

      <Row className="g-4 mb-5">
        {repositories.map((repo, index) => (
          <Col md={6} key={index}>
            <Card className="shadow-sm border-0">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-2">
                  <h5 className="mb-0">
                    <i className="bi bi-git"></i> {repo.name}
                  </h5>
                  <Badge
                    bg={
                      repo.status === "active"
                        ? "success"
                        : repo.status === "maintenance"
                        ? "warning"
                        : "info"
                    }
                  >
                    {repo.status}
                  </Badge>
                </div>

                <p className="text-muted mb-2">{repo.team}</p>
                <p className="small">{repo.description}</p>

                <Row className="text-center mb-3">
                  <Col>
                    <strong>{repo.daily}</strong>
                    <p className="text-muted small mb-0">Daily</p>
                  </Col>
                  <Col>
                    <strong>{repo.weekly}</strong>
                    <p className="text-muted small mb-0">Weekly</p>
                  </Col>
                  <Col>
                    <strong>{repo.monthly}</strong>
                    <p className="text-muted small mb-0">Monthly</p>
                  </Col>
                </Row>

                <div className="small text-muted mb-2">
                  <i className="bi bi-clock"></i> Last commit: {repo.lastCommit}
                </div>

                <div>
                  {repo.contributors.map((name, i) => (
                    <Badge key={i} bg="secondary" className="me-1">
                      {name}
                    </Badge>
                  ))}
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>

      {/* 👥 Bagian Team Member Activity */}
      <h4 className="fw-bold mb-3">
        <i className="bi bi-people text-primary me-2"></i> Team Member Activity
      </h4>

      <Row className="g-3">
        {teamMembers.map((member, index) => (
          <Col md={4} key={index}>
            <Card className="border-0 shadow-sm">
              <Card.Body>
                <h6 className="fw-bold mb-2">
                  <i className="bi bi-person text-primary me-2"></i>
                  {member.name}
                </h6>
                <Badge bg="light" text="dark" className="me-2">
                  <i className="bi bi-folder2-open me-1"></i>{" "}
                  {member.projects} project
                </Badge>
                <Badge bg="info" text="dark">
                  <i className="bi bi-bar-chart me-1"></i>{" "}
                  {member.commits} commits
                </Badge>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Repositories;

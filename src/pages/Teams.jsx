import React, { useEffect, useState } from "react";
import { Card, Row, Col, Container, ProgressBar } from "react-bootstrap";

function TeamMemberActivity() {
  const [teamMembers, setTeamMembers] = useState([]);

  useEffect(() => {
    // Ambil data dari file JSON
    fetch("/team.json")
      .then((res) => res.json())
      .then((data) => setTeamMembers(data))
      .catch((err) => console.error("Error loading JSON:", err));
  }, []);

  return (
    <Container className="pb-5">
      <h3 className="fw-bold mb-4">
        <i className="bi bi-people me-2"></i>Team Member Activity
      </h3>

      <Row className="g-4">
        {teamMembers.map((member, index) => (
          <Col md={4} key={index}>
            <Card className="shadow-sm border-0 h-100">
              <Card.Body>
                {/* USER */}
                <h5 className="fw-semibold">
                  <i className="bi bi-person me-2"></i>
                  {member.User}
                </h5>

                {/* PROJECT KEY & NAME */}
                <p className="text-muted small mb-2">
                  <i className="bi bi-folder2-open me-1"></i>
                  {member.Project_key} — {member.Project_name}
                </p>

                {/* DETAILS */}
                <div className="mb-3">
                  <p className="mb-1">
                    <i className="bi bi-git me-2"></i>
                    Branch: <strong>{member.Branch}</strong>
                  </p>

                  <p className="mb-1">
                    <i className="bi bi-calendar-event me-2"></i>
                    Date: <strong>{member.Date}</strong>
                  </p>

                  <p className="mb-2">
                    <i className="bi bi-calendar3 me-2"></i>
                    Only date: <strong>{member.Only_date}</strong>
                  </p>
                </div>

                {/* STATIC PROGRESS BAR */}
                <div>
                  <p className="text-muted small mb-1">Activity Level</p>
                  <ProgressBar
                    now={70}
                    variant="primary"
                    style={{ height: "6px" }}
                  />
                </div>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default TeamMemberActivity;

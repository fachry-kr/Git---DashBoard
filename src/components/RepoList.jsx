import React, { useState } from "react";
import { Table, Form, Row, Col, Card } from "react-bootstrap";

function RepoList({ repositories }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedBranch, setSelectedBranch] = useState("All");

  const filteredRepos = repositories.filter((repo) => {
    const matchName = repo.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchBranch = selectedBranch === "All" || repo.branch === selectedBranch;
    return matchName && matchBranch;
  });

  return (
    <Card className="mt-5 shadow-sm border-0">
      <Card.Body>
        <Card.Title className="mb-4 fw-semibold fs-5">
          📁 Repository List
        </Card.Title>

        <Row className="mb-3 g-2">
          <Col md={6}>
            <Form.Control
              type="text"
              placeholder="🔍 Cari repository..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </Col>

          <Col md={3}>
            <Form.Select
              value={selectedBranch}
              onChange={(e) => setSelectedBranch(e.target.value)}
            >
              <option value="All">Semua Merek</option>
              <option value="Jepang">Jepang</option>
              <option value="Jerman">Jerman</option>
              <option value="Cina">Cina</option>
              <option value="Korea">Korea</option>
              <option value="Indo">Indo</option>
            </Form.Select>
          </Col>
        </Row>

        <Table striped bordered hover responsive className="align-middle">
          <thead className="table-dark text-center">
            <tr>
              <th>#</th>
              <th>Nama Repository</th>
              <th>Branch</th>
              <th>Daily</th>
              <th>Weekly</th>
              <th>Monthly</th>
            </tr>
          </thead>

          <tbody>
            {filteredRepos.length > 0 ? (
              filteredRepos.map((repo, index) => (
                <tr key={index}>
                  <td className="text-center fw-medium">{index + 1}</td>
                  <td>{repo.name}</td>
                  <td className="text-center">
                    <span className="badge bg-primary">{repo.branch}</span>
                  </td>
                  <td className="text-center">
                    {repo.commitActivity?.daily ?? 0}
                  </td>
                  <td className="text-center">
                    {repo.commitActivity?.weekly ?? 0}
                  </td>
                  <td className="text-center">
                    {repo.commitActivity?.monthly ?? 0}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center text-muted py-3">
                  Tidak ada repository ditemukan.
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      </Card.Body>
    </Card>
  );
}

export default RepoList;

import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, ProgressBar } from 'react-bootstrap';
import Modal2 from '../components/Modal2';


const Timeline = () => {
  const [sprints, setSprints] = useState([
    {
      id: 1,
      name: 'Sprint 1 - Foundation',
      status: 'Completed',
      description: 'Setup core infrastructure and authentication',
      sprintGoal: 'Establish project foundation and user authentication',
      duration: '1/1/2025 - 1/4/2025',
      daysRemaining: 'Ended',
      progress: 100,
      tasks: 2,
      points: 8,
      statusBadge: 'success',
      isActive: false
    },
    {
      id: 2,
      name: 'Sprint 2 - API Optimization',
      status: 'Active',
      statusLabel: 'Current',
      description: 'Optimize API performance and database queries',
      sprintGoal: 'Reduce API response time by 40%',
      duration: '1/15/2025 - 1/28/2025',
      daysRemaining: 'Ended',
      progress: 0,
      tasks: 3,
      points: 26,
      statusBadge: 'primary',
      isActive: true
    },
    {
      id: 3,
      name: 'Sprint 3 - Mobile Redesign',
      status: 'Planning',
      description: 'Complete mobile app UI/UX redesign',
      sprintGoal: 'Launch new mobile app design',
      duration: '1/29/2025 - 2/11/2025',
      daysRemaining: 'Ended',
      progress: 0,
      tasks: 2,
      points: 13,
      statusBadge: 'warning',
      isActive: false
    }
  ]);

  const [sprintBoard, setSprintBoard] = useState({
    toDo: [
      {
        id: 1,
        title: 'Implement caching layer',
        description: 'Add Redis caching for frequently accessed data',
        points: 5,
        assignee: 'John Doe',
        tag: 'Move It',
        priority: 'High'
      }
    ],
    inProgress: [
      {
        id: 2,
        title: 'Database query optimization',
        description: 'Optimize slow queries and add indexes',
        points: 8,
        assignee: 'Jane Smith',
        tag: 'Move It',
        priority: 'Critical'
      },
      {
        id: 3,
        title: 'Mobile UI components',
        description: 'Create reusable UI component library',
        points: 13,
        assignee: 'John Doe',
        tag: 'Move It',
        priority: 'High'
      }
    ],
    inReview: [],
    done: []
  });

  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState('task');

  const handleAddTask = (newTask) => {
    // Determine which column to add the task to based on status
    const statusMap = {
      'To Do': 'toDo',
      'In Progress': 'inProgress',
      'In Review': 'inReview',
      'Done': 'done'
    };

    const columnKey = statusMap[newTask.status];

    setSprintBoard(prev => ({
      ...prev,
      [columnKey]: [...prev[columnKey], newTask]
    }));

    setShowModal(false);
  };

  const handleAddSprint = (newSprint) => {
    // If new sprint is Active, deactivate all other sprints
    if (newSprint.isActive) {
      setSprints(prev => prev.map(sprint => ({
        ...sprint,
        isActive: false,
        statusLabel: null
      })));
    }

    setSprints(prev => [...prev, newSprint]);
    setShowModal(false);
  };

  const handleModalSubmit = (data, type) => {
    if (type === 'task') {
      handleAddTask(data);
    } else if (type === 'sprint') {
      handleAddSprint(data);
    }
  };

  const openModal = (mode) => {
    setModalMode(mode);
    setShowModal(true);
  };

  const getColumnCount = (column) => {
    return column.length;
  };

  const getTotalPoints = (column) => {
    return column.reduce((sum, task) => sum + task.points, 0);
  };

  return (
    <Container fluid className="py-4">
      {/* Header */}
      <Row className="mb-4 align-items-center">
        <Col>
          <h2 className="fw-bold mb-1">Agile Scrum Timeline</h2>
          <p className="text-muted mb-0">Manage sprints and track team progress</p>
        </Col>
        <Col xs="auto">
          <Button variant="dark" size="sm" onClick={() => openModal('sprint')}>
            + New Sprint
          </Button>
        </Col>
      </Row>

      <Row>
        {/* Sprint Timeline - Left Side */}
        <Col lg={5} className="mb-4">
          <Card className="shadow-sm h-100">
            <Card.Body>
              <h5 className="fw-bold mb-1">Sprint Timeline</h5>
              <p className="text-muted small mb-4">All sprints and their status</p>

              {sprints.map((sprint) => (
                <Card 
                  key={sprint.id} 
                  className={`mb-3 ${sprint.isActive ? 'border-primary border-2' : 'border'}`}
                  style={{ cursor: 'pointer' }}
                >
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <div className="flex-grow-1">
                        <h6 className="fw-bold mb-2">
                          {sprint.name}
                        </h6>
                        <div className="mb-2">
                          <Badge bg={sprint.statusBadge} className="me-2">
                            {sprint.status}
                          </Badge>
                          {sprint.statusLabel && (
                            <Badge bg="info">
                              {sprint.statusLabel}
                            </Badge>
                          )}
                        </div>
                      </div>
                      <span className="text-muted">›</span>
                    </div>

                    <p className="text-muted small mb-3">{sprint.description}</p>

                    <div className="mb-3">
                      <p className="mb-1">
                        <strong className="small">Sprint Goal</strong>
                      </p>
                      <p className="small mb-0">{sprint.sprintGoal}</p>
                    </div>

                    <div className="mb-3">
                      <Row className="mb-2">
                        <Col>
                          <small className="text-muted d-block text-uppercase" style={{ fontSize: '0.7rem' }}>
                            Duration
                          </small>
                          <small className="fw-medium">{sprint.duration}</small>
                        </Col>
                        <Col className="text-end">
                          <small className="text-muted d-block text-uppercase" style={{ fontSize: '0.7rem' }}>
                            Days Remaining
                          </small>
                          <small className="text-danger fw-medium">{sprint.daysRemaining}</small>
                        </Col>
                      </Row>

                      <div className="mb-2">
                        <div className="d-flex justify-content-between mb-1">
                          <small className="text-muted text-uppercase" style={{ fontSize: '0.7rem' }}>
                            Progress
                          </small>
                          <small className="fw-bold">{sprint.progress}%</small>
                        </div>
                        <ProgressBar 
                          now={sprint.progress} 
                          variant="primary"
                          style={{ height: '4px' }}
                        />
                      </div>
                    </div>

                    <div className="d-flex gap-3 text-muted small">
                      <span>
                        <strong>{sprint.tasks}</strong> Tasks
                      </span>
                      <span>
                        <strong>{sprint.points}</strong> Points
                      </span>
                    </div>
                  </Card.Body>
                </Card>
              ))}
            </Card.Body>
          </Card>
        </Col>

        {/* Sprint Board - Right Side */}
        <Col lg={7}>
          <Card className="shadow-sm">
            <Card.Body>
              <div className="d-flex justify-content-between align-items-center mb-3">
                <div>
                  <h5 className="fw-bold mb-1">Sprint Board</h5>
                  <p className="text-muted small mb-0">
                    Drag tasks between columns to update status
                  </p>
                </div>
                <Button variant="dark" size="sm" onClick={() => openModal('task')}>
                  + Add Task
                </Button>
              </div>

              <div className="mb-3">
                <h6 className="fw-bold">Sprint 2 - API Optimization</h6>
                <p className="text-muted small mb-0">Optimize API performance and database queries</p>
              </div>

              <Row className="g-3">
                {/* To Do Column */}
                <Col md={3}>
                  <div className="border rounded p-2 bg-light" style={{ minHeight: '400px' }}>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h6 className="mb-0 fw-bold">To Do</h6>
                      <small className="text-muted">
                        {getColumnCount(sprintBoard.toDo)} • {getTotalPoints(sprintBoard.toDo)}pt
                      </small>
                    </div>

                    {sprintBoard.toDo.map((task) => (
                      <Card key={task.id} className="mb-2 shadow-sm">
                        <Card.Body className="p-3">
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <h6 className="small mb-0 fw-bold">{task.title}</h6>
                            <span className="text-muted" style={{ cursor: 'pointer' }}>⋮</span>
                          </div>
                          <p className="small text-muted mb-2">{task.description}</p>
                          <div className="d-flex justify-content-between align-items-center mb-2">
                            <Badge 
                              bg="warning" 
                              text="dark"
                              className="px-2 py-1"
                              style={{ fontSize: '0.75rem' }}
                            >
                              {task.points} pts
                            </Badge>
                            <small className="text-muted">{task.assignee}</small>
                          </div>
                          <Badge 
                            bg="primary" 
                            className="w-100 text-center py-1"
                            style={{ fontSize: '0.75rem' }}
                          >
                            {task.tag}
                          </Badge>
                        </Card.Body>
                      </Card>
                    ))}
                  </div>
                </Col>

                {/* In Progress Column */}
                <Col md={3}>
                  <div className="border rounded p-2" style={{ minHeight: '400px', backgroundColor: '#E3F2FD' }}>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h6 className="mb-0 fw-bold">In Progress</h6>
                      <small className="text-muted">
                        {getColumnCount(sprintBoard.inProgress)} • {getTotalPoints(sprintBoard.inProgress)}pt
                      </small>
                    </div>

                    {sprintBoard.inProgress.map((task) => (
                      <Card key={task.id} className="mb-2 shadow-sm">
                        <Card.Body className="p-3">
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <h6 className="small mb-0 fw-bold">{task.title}</h6>
                            <span className="text-muted" style={{ cursor: 'pointer' }}>⋮</span>
                          </div>
                          <p className="small text-muted mb-2">{task.description}</p>
                          <div className="d-flex justify-content-between align-items-center mb-2">
                            <Badge 
                              bg="warning" 
                              text="dark"
                              className="px-2 py-1"
                              style={{ fontSize: '0.75rem' }}
                            >
                              {task.points} pts
                            </Badge>
                            <small className="text-muted">{task.assignee}</small>
                          </div>
                          <Badge 
                            bg="primary" 
                            className="w-100 text-center py-1"
                            style={{ fontSize: '0.75rem' }}
                          >
                            {task.tag}
                          </Badge>
                        </Card.Body>
                      </Card>
                    ))}
                  </div>
                </Col>

                {/* In Review Column */}
                <Col md={3}>
                  <div className="border rounded p-2" style={{ minHeight: '400px', backgroundColor: '#F3E5F5' }}>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h6 className="mb-0 fw-bold">In Review</h6>
                      <small className="text-muted">
                        {getColumnCount(sprintBoard.inReview)} • {getTotalPoints(sprintBoard.inReview)}pt
                      </small>
                    </div>

                    {sprintBoard.inReview.length === 0 && (
                      <p className="small text-muted text-center mt-4">No tasks in review</p>
                    )}

                    {sprintBoard.inReview.map((task) => (
                      <Card key={task.id} className="mb-2 shadow-sm">
                        <Card.Body className="p-3">
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <h6 className="small mb-0 fw-bold">{task.title}</h6>
                            <span className="text-muted" style={{ cursor: 'pointer' }}>⋮</span>
                          </div>
                          <p className="small text-muted mb-2">{task.description}</p>
                          <div className="d-flex justify-content-between align-items-center mb-2">
                            <Badge 
                              bg="warning" 
                              text="dark"
                              className="px-2 py-1"
                              style={{ fontSize: '0.75rem' }}
                            >
                              {task.points} pts
                            </Badge>
                            <small className="text-muted">{task.assignee}</small>
                          </div>
                          <Badge 
                            bg="primary" 
                            className="w-100 text-center py-1"
                            style={{ fontSize: '0.75rem' }}
                          >
                            {task.tag}
                          </Badge>
                        </Card.Body>
                      </Card>
                    ))}
                  </div>
                </Col>

                {/* Done Column */}
                <Col md={3}>
                  <div className="border rounded p-2" style={{ minHeight: '400px', backgroundColor: '#E8F5E9' }}>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h6 className="mb-0 fw-bold">Done</h6>
                      <small className="text-muted">
                        {getColumnCount(sprintBoard.done)} • {getTotalPoints(sprintBoard.done)}pt
                      </small>
                    </div>

                    {sprintBoard.done.length === 0 && (
                      <p className="small text-muted text-center mt-4">No completed tasks</p>
                    )}

                    {sprintBoard.done.map((task) => (
                      <Card key={task.id} className="mb-2 shadow-sm">
                        <Card.Body className="p-3">
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <h6 className="small mb-0 fw-bold">{task.title}</h6>
                            <span className="text-muted" style={{ cursor: 'pointer' }}>⋮</span>
                          </div>
                          <p className="small text-muted mb-2">{task.description}</p>
                          <div className="d-flex justify-content-between align-items-center mb-2">
                            <Badge 
                              bg="warning" 
                              text="dark"
                              className="px-2 py-1"
                              style={{ fontSize: '0.75rem' }}
                            >
                              {task.points} pts
                            </Badge>
                            <small className="text-muted">{task.assignee}</small>
                          </div>
                          <Badge 
                            bg="primary" 
                            className="w-100 text-center py-1"
                            style={{ fontSize: '0.75rem' }}
                          >
                            {task.tag}
                          </Badge>
                        </Card.Body>
                      </Card>
                    ))}
                  </div>
                </Col>
              </Row>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      {/* Modal */}
      <Modal2 
        show={showModal}
        onHide={() => setShowModal(false)}
        onSubmit={handleModalSubmit}
        mode={modalMode}
      />
    </Container>
  );
};

export default Timeline;
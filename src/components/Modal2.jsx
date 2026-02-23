import React, { useState } from 'react';
import { Modal, Button, Form, Badge, Nav } from 'react-bootstrap';

const Modal2 = ({ show, onHide, onSubmit, mode = 'task' }) => {
  const [activeTab, setActiveTab] = useState(mode);
  
  const [taskFormData, setTaskFormData] = useState({
    title: '',
    description: '',
    points: 1,
    assignee: '',
    status: 'To Do',
    tag: 'Move It',
    priority: 'Medium',
    dueDate: ''
  });

  const [sprintFormData, setSprintFormData] = useState({
    name: '',
    description: '',
    sprintGoal: '',
    startDate: '',
    endDate: '',
    status: 'Planning',
    tasks: 0,
    points: 0
  });

  const handleTaskChange = (e) => {
    const { name, value } = e.target;
    setTaskFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSprintChange = (e) => {
    const { name, value } = e.target;
    setSprintFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleTaskSubmit = (e) => {
    e.preventDefault();
    
    const newTask = {
      id: Date.now(),
      title: taskFormData.title,
      description: taskFormData.description,
      points: parseInt(taskFormData.points),
      assignee: taskFormData.assignee,
      status: taskFormData.status,
      tag: taskFormData.tag,
      priority: taskFormData.priority,
      dueDate: taskFormData.dueDate
    };

    onSubmit(newTask, 'task');
    resetTaskForm();
  };

  const handleSprintSubmit = (e) => {
    e.preventDefault();
    
    // Calculate duration
    const start = new Date(sprintFormData.startDate);
    const end = new Date(sprintFormData.endDate);
    const duration = `${start.toLocaleDateString('en-US', { month: '1-digit', day: '1-digit', year: 'numeric' })} - ${end.toLocaleDateString('en-US', { month: '1-digit', day: '1-digit', year: 'numeric' })}`;
    
    // Calculate days remaining
    const today = new Date();
    const daysRemaining = Math.ceil((end - today) / (1000 * 60 * 60 * 24));
    
    const newSprint = {
      id: Date.now(),
      name: sprintFormData.name,
      status: sprintFormData.status,
      description: sprintFormData.description,
      sprintGoal: sprintFormData.sprintGoal,
      duration: duration,
      daysRemaining: daysRemaining > 0 ? `${daysRemaining} days` : 'Ended',
      progress: 0,
      tasks: parseInt(sprintFormData.tasks) || 0,
      points: parseInt(sprintFormData.points) || 0,
      statusBadge: sprintFormData.status === 'Active' ? 'primary' : 
                   sprintFormData.status === 'Completed' ? 'success' : 'warning',
      isActive: sprintFormData.status === 'Active',
      statusLabel: sprintFormData.status === 'Active' ? 'Current' : null
    };

    onSubmit(newSprint, 'sprint');
    resetSprintForm();
  };

  const resetTaskForm = () => {
    setTaskFormData({
      title: '',
      description: '',
      points: 1,
      assignee: '',
      status: 'To Do',
      tag: 'Move It',
      priority: 'Medium',
      dueDate: ''
    });
  };

  const resetSprintForm = () => {
    setSprintFormData({
      name: '',
      description: '',
      sprintGoal: '',
      startDate: '',
      endDate: '',
      status: 'Planning',
      tasks: 0,
      points: 0
    });
  };

  const handleClose = () => {
    resetTaskForm();
    resetSprintForm();
    setActiveTab(mode);
    onHide();
  };

  return (
    <Modal show={show} onHide={handleClose} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>
          <h5 className="fw-bold mb-0">
            {activeTab === 'task' ? 'Add New Task' : 'Create New Sprint'}
          </h5>
        </Modal.Title>
      </Modal.Header>

      {/* Tab Navigation */}
      <Nav variant="tabs" className="px-3 pt-2" activeKey={activeTab} onSelect={setActiveTab}>
        <Nav.Item>
          <Nav.Link eventKey="task" className="text-dark">
            <strong>Add Task</strong>
          </Nav.Link>
        </Nav.Item>
        <Nav.Item>
          <Nav.Link eventKey="sprint" className="text-dark">
            <strong>New Sprint</strong>
          </Nav.Link>
        </Nav.Item>
      </Nav>

      {/* Task Form */}
      {activeTab === 'task' && (
        <Form onSubmit={handleTaskSubmit}>
          <Modal.Body>
            <p className="text-muted small mb-4">
              Create a new task for the active sprint
            </p>

            {/* Task Title */}
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">
                Task Title <span className="text-danger">*</span>
              </Form.Label>
              <Form.Control
                type="text"
                name="title"
                value={taskFormData.title}
                onChange={handleTaskChange}
                placeholder="Enter task title"
                required
              />
            </Form.Group>

            {/* Description */}
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">
                Description <span className="text-danger">*</span>
              </Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={taskFormData.description}
                onChange={handleTaskChange}
                placeholder="Describe the task in detail"
                required
              />
              <Form.Text className="text-muted">
                Provide clear acceptance criteria and requirements
              </Form.Text>
            </Form.Group>

            {/* Story Points and Priority */}
            <div className="row mb-3">
              <div className="col-md-6">
                <Form.Group>
                  <Form.Label className="fw-semibold">
                    Story Points <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    type="number"
                    name="points"
                    value={taskFormData.points}
                    onChange={handleTaskChange}
                    min="1"
                    max="21"
                    required
                  />
                  <Form.Text className="text-muted">
                    Fibonacci scale: 1, 2, 3, 5, 8, 13, 21
                  </Form.Text>
                </Form.Group>
              </div>

              <div className="col-md-6">
                <Form.Group>
                  <Form.Label className="fw-semibold">
                    Priority <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Select
                    name="priority"
                    value={taskFormData.priority}
                    onChange={handleTaskChange}
                    required
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </Form.Select>
                </Form.Group>
              </div>
            </div>

            {/* Assignee and Due Date */}
            <div className="row mb-3">
              <div className="col-md-6">
                <Form.Group>
                  <Form.Label className="fw-semibold">
                    Assignee <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Select
                    name="assignee"
                    value={taskFormData.assignee}
                    onChange={handleTaskChange}
                    required
                  >
                    <option value="">Select assignee</option>
                    <option value="John Doe">John Doe</option>
                    <option value="Jane Smith">Jane Smith</option>
                    <option value="Bob Johnson">Bob Johnson</option>
                    <option value="Alice Williams">Alice Williams</option>
                    <option value="Charlie Brown">Charlie Brown</option>
                  </Form.Select>
                </Form.Group>
              </div>

              <div className="col-md-6">
                <Form.Group>
                  <Form.Label className="fw-semibold">
                    Due Date
                  </Form.Label>
                  <Form.Control
                    type="date"
                    name="dueDate"
                    value={taskFormData.dueDate}
                    onChange={handleTaskChange}
                  />
                </Form.Group>
              </div>
            </div>

            {/* Status and Tag */}
            <div className="row mb-3">
              <div className="col-md-6">
                <Form.Group>
                  <Form.Label className="fw-semibold">
                    Initial Status <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Select
                    name="status"
                    value={taskFormData.status}
                    onChange={handleTaskChange}
                    required
                  >
                    <option value="To Do">To Do</option>
                    <option value="In Progress">In Progress</option>
                    <option value="In Review">In Review</option>
                    <option value="Done">Done</option>
                  </Form.Select>
                </Form.Group>
              </div>

              <div className="col-md-6">
                <Form.Group>
                  <Form.Label className="fw-semibold">
                    Tag <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Select
                    name="tag"
                    value={taskFormData.tag}
                    onChange={handleTaskChange}
                    required
                  >
                    <option value="Move It">Move It</option>
                    <option value="Bug Fix">Bug Fix</option>
                    <option value="Feature">Feature</option>
                    <option value="Enhancement">Enhancement</option>
                    <option value="Research">Research</option>
                    <option value="Technical Debt">Technical Debt</option>
                  </Form.Select>
                </Form.Group>
              </div>
            </div>

            {/* Preview Section */}
            <div className="border rounded p-3 bg-light">
              <h6 className="fw-bold mb-3">Task Preview</h6>
              
              <div className="mb-2">
                <strong className="small">Title:</strong>
                <p className="mb-0 text-muted small">
                  {taskFormData.title || 'No title yet'}
                </p>
              </div>

              <div className="mb-2">
                <strong className="small">Description:</strong>
                <p className="mb-0 text-muted small">
                  {taskFormData.description || 'No description yet'}
                </p>
              </div>

              <div className="d-flex gap-2 flex-wrap">
                <Badge bg="warning" text="dark" className="px-2 py-1">
                  {taskFormData.points} {taskFormData.points === 1 ? 'point' : 'points'}
                </Badge>
                <Badge bg="primary" className="px-2 py-1">
                  {taskFormData.tag}
                </Badge>
                {taskFormData.assignee && (
                  <Badge bg="secondary" className="px-2 py-1">
                    {taskFormData.assignee}
                  </Badge>
                )}
                <Badge 
                  bg={
                    taskFormData.priority === 'Critical' ? 'danger' :
                    taskFormData.priority === 'High' ? 'warning' :
                    taskFormData.priority === 'Medium' ? 'info' : 'secondary'
                  }
                  className="px-2 py-1"
                >
                  {taskFormData.priority}
                </Badge>
              </div>
            </div>
          </Modal.Body>

          <Modal.Footer>
            <Button variant="outline-secondary" onClick={handleClose}>
              Cancel
            </Button>
            <Button variant="dark" type="submit">
              Create Task
            </Button>
          </Modal.Footer>
        </Form>
      )}

      {/* Sprint Form */}
      {activeTab === 'sprint' && (
        <Form onSubmit={handleSprintSubmit}>
          <Modal.Body>
            <p className="text-muted small mb-4">
              Create a new sprint with goals and timeline
            </p>

            {/* Sprint Name */}
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">
                Sprint Name <span className="text-danger">*</span>
              </Form.Label>
              <Form.Control
                type="text"
                name="name"
                value={sprintFormData.name}
                onChange={handleSprintChange}
                placeholder="e.g., Sprint 4 - User Dashboard"
                required
              />
              <Form.Text className="text-muted">
                Give your sprint a descriptive name
              </Form.Text>
            </Form.Group>

            {/* Sprint Goal */}
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">
                Sprint Goal <span className="text-danger">*</span>
              </Form.Label>
              <Form.Control
                as="textarea"
                rows={2}
                name="sprintGoal"
                value={sprintFormData.sprintGoal}
                onChange={handleSprintChange}
                placeholder="What is the main objective of this sprint?"
                required
              />
              <Form.Text className="text-muted">
                Define the primary goal or outcome
              </Form.Text>
            </Form.Group>

            {/* Description */}
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">
                Description <span className="text-danger">*</span>
              </Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                name="description"
                value={sprintFormData.description}
                onChange={handleSprintChange}
                placeholder="Describe the scope and deliverables"
                required
              />
            </Form.Group>

            {/* Start Date and End Date */}
            <div className="row mb-3">
              <div className="col-md-6">
                <Form.Group>
                  <Form.Label className="fw-semibold">
                    Start Date <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    type="date"
                    name="startDate"
                    value={sprintFormData.startDate}
                    onChange={handleSprintChange}
                    required
                  />
                </Form.Group>
              </div>

              <div className="col-md-6">
                <Form.Group>
                  <Form.Label className="fw-semibold">
                    End Date <span className="text-danger">*</span>
                  </Form.Label>
                  <Form.Control
                    type="date"
                    name="endDate"
                    value={sprintFormData.endDate}
                    onChange={handleSprintChange}
                    min={sprintFormData.startDate}
                    required
                  />
                </Form.Group>
              </div>
            </div>

            {/* Sprint Status */}
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">
                Sprint Status <span className="text-danger">*</span>
              </Form.Label>
              <Form.Select
                name="status"
                value={sprintFormData.status}
                onChange={handleSprintChange}
                required
              >
                <option value="Planning">Planning</option>
                <option value="Active">Active</option>
                <option value="Completed">Completed</option>
              </Form.Select>
              <Form.Text className="text-muted">
                Set to "Active" to make this the current sprint
              </Form.Text>
            </Form.Group>

            {/* Initial Tasks and Points */}
            <div className="row mb-3">
              <div className="col-md-6">
                <Form.Group>
                  <Form.Label className="fw-semibold">
                    Initial Tasks Count
                  </Form.Label>
                  <Form.Control
                    type="number"
                    name="tasks"
                    value={sprintFormData.tasks}
                    onChange={handleSprintChange}
                    min="0"
                    placeholder="0"
                  />
                  <Form.Text className="text-muted">
                    Optional: Planned number of tasks
                  </Form.Text>
                </Form.Group>
              </div>

              <div className="col-md-6">
                <Form.Group>
                  <Form.Label className="fw-semibold">
                    Initial Story Points
                  </Form.Label>
                  <Form.Control
                    type="number"
                    name="points"
                    value={sprintFormData.points}
                    onChange={handleSprintChange}
                    min="0"
                    placeholder="0"
                  />
                  <Form.Text className="text-muted">
                    Optional: Planned story points
                  </Form.Text>
                </Form.Group>
              </div>
            </div>

            {/* Preview Section */}
            <div className="border rounded p-3 bg-light">
              <h6 className="fw-bold mb-3">Sprint Preview</h6>
              
              <div className="mb-2">
                <strong className="small">Name:</strong>
                <p className="mb-0 text-muted small">
                  {sprintFormData.name || 'No name yet'}
                </p>
              </div>

              <div className="mb-2">
                <strong className="small">Goal:</strong>
                <p className="mb-0 text-muted small">
                  {sprintFormData.sprintGoal || 'No goal defined'}
                </p>
              </div>

              <div className="mb-2">
                <strong className="small">Duration:</strong>
                <p className="mb-0 text-muted small">
                  {sprintFormData.startDate && sprintFormData.endDate 
                    ? `${new Date(sprintFormData.startDate).toLocaleDateString()} - ${new Date(sprintFormData.endDate).toLocaleDateString()}`
                    : 'No dates selected'}
                </p>
              </div>

              <div className="d-flex gap-2 flex-wrap">
                <Badge 
                  bg={
                    sprintFormData.status === 'Active' ? 'primary' :
                    sprintFormData.status === 'Completed' ? 'success' : 'warning'
                  }
                  className="px-2 py-1"
                >
                  {sprintFormData.status}
                </Badge>
                {sprintFormData.status === 'Active' && (
                  <Badge bg="info" className="px-2 py-1">
                    Current
                  </Badge>
                )}
                <Badge bg="secondary" className="px-2 py-1">
                  {sprintFormData.tasks || 0} Tasks
                </Badge>
                <Badge bg="secondary" className="px-2 py-1">
                  {sprintFormData.points || 0} Points
                </Badge>
              </div>
            </div>
          </Modal.Body>

          <Modal.Footer>
            <Button variant="outline-secondary" onClick={handleClose}>
              Cancel
            </Button>
            <Button variant="dark" type="submit">
              Create Sprint
            </Button>
          </Modal.Footer>
        </Form>
      )}
    </Modal>
  );
};

export default Modal2;
import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

const EditProject = () => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    projectName: 'User Authentication System',
    description: 'Implement OAuth 2.0 authentication',
    brdNumber: 'BRD-2025-003',
    summary: 'Add OAuth 2.0 support for third-party integrations',
    priority: 'High',
    status: 'Planning',
    category: '',
    group: 'Development',
    tags: ['Urgent', 'Bug Fix', 'Feature', 'Documentation'],
    assignee: 'Mike Johnson',
    dueDate: '2025-04-01',
    progress: 50,
  });

  const [newTag, setNewTag] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddTag = () => {
    if (newTag && !formData.tags.includes(newTag)) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, newTag]
      }));
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Simpan data atau kirim ke API
    alert('Project updated successfully!');
    navigate('/dashboard');
  };

  const handleCancel = () => {
    navigate('/dashboard');
  };

  return (
    <Container className="py-4">
      <Row className="mb-4">
        <Col>
          <h2 className="fw-bold">Edit Project</h2>
          <p className="text-muted">Update project details</p>
        </Col>
      </Row>

      <Card className="shadow-sm">
        <Card.Body className="p-4">
          <Form onSubmit={handleSubmit}>
            {/* Project Name */}
            <Form.Group className="mb-3">
              <Form.Label>Project Name <span className="text-danger">*</span></Form.Label>
              <Form.Control
                type="text"
                name="projectName"
                value={formData.projectName}
                onChange={handleInputChange}
                required
              />
            </Form.Group>

            {/* Description */}
            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                as="textarea"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={3}
              />
            </Form.Group>

            {/* BRD Number */}
            <Form.Group className="mb-3">
              <Form.Label>BRD Number <span className="text-danger">*</span></Form.Label>
              <Form.Control
                type="text"
                name="brdNumber"
                value={formData.brdNumber}
                onChange={handleInputChange}
                required
              />
            </Form.Group>

            {/* Summary */}
            <Form.Group className="mb-3">
              <Form.Label>Summary <span className="text-danger">*</span></Form.Label>
              <Form.Control
                as="textarea"
                name="summary"
                value={formData.summary}
                onChange={handleInputChange}
                rows={2}
                required
              />
            </Form.Group>

            {/* Priority, Status, Category Row */}
            <Row className="mb-3">
              <Col md={4}>
                <Form.Group>
                  <Form.Label>Priority</Form.Label>
                  <Form.Select
                    name="priority"
                    value={formData.priority}
                    onChange={handleInputChange}
                  >
                    <option value="Low">Low</option>
                    <option value="Medium">Medium</option>
                    <option value="High">High</option>
                    <option value="Critical">Critical</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={4}>
                <Form.Group>
                  <Form.Label>Status</Form.Label>
                  <Form.Select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                  >
                    <option value="Planning">Planning</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Review">Review</option>
                    <option value="Completed">Completed</option>
                    <option value="On Hold">On Hold</option>
                  </Form.Select>
                </Form.Group>
              </Col>

              <Col md={4}>
                <Form.Group>
                  <Form.Label>Category</Form.Label>
                  <Form.Select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                  >
                    <option value="">-</option>
                    <option value="Backend">Backend</option>
                    <option value="Frontend">Frontend</option>
                    <option value="Mobile">Mobile</option>
                    <option value="Infrastructure">Infrastructure</option>
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            {/* Group */}
            <Form.Group className="mb-3">
              <Form.Label>Group</Form.Label>
              <Form.Select
                name="group"
                value={formData.group}
                onChange={handleInputChange}
              >
                <option value="Development">Development</option>
                <option value="Design">Design</option>
                <option value="QA">QA</option>
                <option value="DevOps">DevOps</option>
                <option value="Product">Product</option>
              </Form.Select>
            </Form.Group>

            {/* Tags */}
            <Form.Group className="mb-3">
              <Form.Label>Tags</Form.Label>
              <div className="mb-2">
                {formData.tags.map((tag, index) => (
                  <Badge 
                    key={index} 
                    bg="primary" 
                    className="me-2 mb-2"
                    style={{ 
                      fontSize: '0.9rem', 
                      padding: '0.5rem 0.75rem',
                      cursor: 'pointer'
                    }}
                  >
                    {tag}
                    <span
                      onClick={() => handleRemoveTag(tag)}
                      className="ms-2"
                      style={{ 
                        cursor: 'pointer',
                        fontWeight: 'bold'
                      }}
                      title="Remove tag"
                    >
                      ×
                    </span>
                  </Badge>
                ))}
              </div>
              <div className="d-flex gap-2">
                <Form.Control
                  type="text"
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddTag();
                    }
                  }}
                  placeholder="Add a tag..."
                />
                <Button 
                  variant="outline-secondary" 
                  onClick={handleAddTag}
                  type="button"
                >
                  Add
                </Button>
              </div>
            </Form.Group>

            {/* Assignee */}
            <Form.Group className="mb-3">
              <Form.Label>Assignee</Form.Label>
              <Form.Control
                type="text"
                name="assignee"
                value={formData.assignee}
                onChange={handleInputChange}
              />
            </Form.Group>

            {/* Due Date */}
            <Form.Group className="mb-3">
              <Form.Label>Due Date</Form.Label>
              <Form.Control
                type="date"
                name="dueDate"
                value={formData.dueDate}
                onChange={handleInputChange}
              />
            </Form.Group>

            {/* Progress */}
            <Form.Group className="mb-4">
              <Form.Label>Progress (%)</Form.Label>
              <Form.Control
                type="number"
                name="progress"
                value={formData.progress}
                onChange={handleInputChange}
                min="0"
                max="100"
              />
              <div className="progress mt-3" style={{ height: '8px' }}>
                <div
                  className="progress-bar"
                  role="progressbar"
                  style={{ width: `${formData.progress}%` }}
                  aria-valuenow={formData.progress}
                  aria-valuemin="0"
                  aria-valuemax="100"
                />
              </div>
            </Form.Group>

            {/* Action Buttons */}
            <div className="d-flex gap-2">
              <Button variant="dark" type="submit" className="flex-grow-1">
                Save Changes
              </Button>
              <Button variant="outline-secondary" type="button" onClick={handleCancel}>
                Cancel
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
};

export default EditProject;
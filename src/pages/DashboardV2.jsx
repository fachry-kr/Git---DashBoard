import Modal from "../components/Modal";
import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';


const DashboardV2 = () => {
  const [projects, setProjects] = useState([
    {
      id: 'BRD-2025-002',
      title: 'API Performance Optimization',
      description: 'Optimize API response times and reduce database queries',
      priority: 'Critical',
      status: 'In Progress',
      progress: 45,
      dueDate: '2/28/2025',
      tags: ['Bug Fix']
    },
    {
      id: 'BRD-2025-001',
      title: 'Mobile App Redesign',
      description: 'Complete redesign of the mobile application UI/UX',
      priority: 'High',
      status: 'In Progress',
      progress: 65,
      dueDate: '3/15/2025',
      tags: ['Urgent', 'Feature']
    },
    {
      id: 'BRD-2025-003',
      title: 'User Authentication System',
      description: 'Implement OAuth 2.0 authentication',
      priority: 'High',
      status: 'Planning',
      progress: 10,
      dueDate: '4/1/2025',
      tags: ['Feature']
    }
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleNewProject = (newProject) => {
    setProjects(prev => [...prev, newProject]);
    setIsModalOpen(false);
  };

  const stats = {
    total: projects.length,
    inProgress: projects.filter(p => p.status === 'In Progress').length,
    completed: projects.filter(p => p.status === 'Completed').length,
    critical: projects.filter(p => p.priority === 'Critical').length
  };

  const priorityCounts = {
    Low: 0.5,
    Medium: 1.5,
    High: projects.filter(p => p.priority === 'High').length,
    Critical: projects.filter(p => p.priority === 'Critical').length
  };

  // Convert priority data to Recharts format
  const priorityChartData = [
    { name: 'Low', value: priorityCounts.Low },
    { name: 'Medium', value: priorityCounts.Medium },
    { name: 'High', value: priorityCounts.High },
    { name: 'Critical', value: priorityCounts.Critical }
  ];

  const statusCounts = {
    Planning: projects.filter(p => p.status === 'Planning').length,
    'In Progress': projects.filter(p => p.status === 'In Progress').length,
    Completed: projects.filter(p => p.status === 'Completed').length
  };

  const getPriorityStyle = (priority) => {
    const styles = {
      Critical: { backgroundColor: '#fee2e2', color: '#b91c1c' },
      High: { backgroundColor: '#fef3c7', color: '#92400e' },
      Medium: { backgroundColor: '#dbeafe', color: '#1e40af' },
      Low: { backgroundColor: '#f3f4f6', color: '#374151' }
    };
    return styles[priority] || styles.Low;
  };

  const getStatusStyle = (status) => {
    const styles = {
      Planning: { backgroundColor: '#dbeafe', color: '#1e40af' },
      'In Progress': { backgroundColor: '#e9d5ff', color: '#7e22ce' },
      Completed: { backgroundColor: '#dcfce7', color: '#15803d' }
    };
    return styles[status] || styles.Planning;
  };

  const getTagStyle = (tag) => {
    const styles = {
      'Bug Fix': { backgroundColor: '#f97316', color: '#ffffff' },
      Urgent: { backgroundColor: '#ef4444', color: '#ffffff' },
      Feature: { backgroundColor: '#3b82f6', color: '#ffffff' }
    };
    return styles[tag] || { backgroundColor: '#6b7280', color: '#ffffff' };
  };

  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#f9fafb',
      padding: '2rem',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
    },
    header: {
      marginBottom: '2rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    title: {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      color: '#111827',
      margin: 0
    },
    subtitle: {
      marginTop: '0.25rem',
      color: '#6b7280',
      fontSize: '1rem'
    },
    button: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      borderRadius: '0.5rem',
      backgroundColor: '#000000',
      padding: '0.5rem 1rem',
      color: '#ffffff',
      border: 'none',
      cursor: 'pointer',
      fontSize: '0.875rem',
      fontWeight: '500'
    },
    statsGrid: {
      marginBottom: '2rem',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
      gap: '1.5rem'
    },
    statCard: {
      borderRadius: '0.75rem',
      backgroundColor: '#ffffff',
      padding: '1.5rem',
      boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
      border: '1px solid #f3f4f6'
    },
    statLabel: {
      fontSize: '0.875rem',
      color: '#6b7280',
      marginBottom: '0.5rem'
    },
    statValue: {
      fontSize: '2.5rem',
      fontWeight: 'bold',
      margin: '0.5rem 0'
    },
    statDescription: {
      fontSize: '0.875rem',
      color: '#9ca3af',
      marginTop: '0.25rem'
    },
    chartsGrid: {
      marginBottom: '2rem',
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))',
      gap: '1.5rem'
    },
    chartCard: {
      borderRadius: '0.75rem',
      backgroundColor: '#ffffff',
      padding: '1.5rem',
      boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
      border: '1px solid #f3f4f6'
    },
    chartTitle: {
      fontSize: '1.125rem',
      fontWeight: '600',
      color: '#111827',
      marginBottom: '1.5rem'
    },
    pieChartContainer: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      height: '16rem',
      position: 'relative'
    },
    pieChart: {
      width: '16rem',
      height: '16rem'
    },
    legend: {
      position: 'absolute',
      right: '0',
      top: '50%',
      transform: 'translateY(-50%)',
      display: 'flex',
      flexDirection: 'column',
      gap: '0.5rem'
    },
    legendItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      fontSize: '0.875rem',
      color: '#6b7280'
    },
    legendDot: {
      width: '0.75rem',
      height: '0.75rem',
      borderRadius: '50%'
    },
    projectsSection: {
      borderRadius: '0.75rem',
      backgroundColor: '#ffffff',
      padding: '1.5rem',
      boxShadow: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
      border: '1px solid #f3f4f6'
    },
    projectsGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
      gap: '1.5rem'
    },
    projectCard: {
      borderRadius: '0.5rem',
      border: '1px solid #e5e7eb',
      padding: '1.5rem',
      transition: 'box-shadow 0.3s'
    },
    projectHeader: {
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      marginBottom: '0.75rem'
    },
    projectTitle: {
      fontSize: '1.125rem',
      fontWeight: '600',
      color: '#111827',
      margin: 0,
      flex: 1
    },
    badge: {
      padding: '0.25rem 0.5rem',
      borderRadius: '0.25rem',
      fontSize: '0.75rem',
      fontWeight: '500',
      whiteSpace: 'nowrap'
    },
    projectId: {
      fontSize: '0.875rem',
      color: '#6b7280',
      marginBottom: '0.25rem'
    },
    projectDescription: {
      fontSize: '0.875rem',
      color: '#6b7280',
      marginBottom: '1rem'
    },
    progressSection: {
      marginBottom: '1rem'
    },
    progressHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      fontSize: '0.875rem',
      color: '#6b7280',
      marginBottom: '0.5rem'
    },
    progressBar: {
      width: '100%',
      backgroundColor: '#e5e7eb',
      borderRadius: '9999px',
      height: '0.5rem',
      overflow: 'hidden'
    },
    progressFill: {
      backgroundColor: '#111827',
      height: '100%',
      borderRadius: '9999px',
      transition: 'width 0.3s'
    },
    projectFooter: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '0.75rem'
    },
    dueDate: {
      fontSize: '0.75rem',
      color: '#9ca3af'
    },
    tagsContainer: {
      display: 'flex',
      gap: '0.5rem',
      flexWrap: 'wrap'
    }
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.title}>Dashboard</h1>
          <p style={styles.subtitle}>Welcome to your project management hub</p>
        </div>
        <button style={styles.button} onClick={() => setIsModalOpen(true)}>
          <span>+</span>
          New Project
        </button>
      </div>

      {/* Stats Cards */}
      <div style={styles.statsGrid}>
        <div style={styles.statCard}>
          <p style={styles.statLabel}>Total Projects</p>
          <p style={{...styles.statValue, color: '#111827'}}>{stats.total}</p>
          <p style={styles.statDescription}>All projects</p>
        </div>
        <div style={styles.statCard}>
          <p style={styles.statLabel}>In Progress</p>
          <p style={{...styles.statValue, color: '#2563eb'}}>{stats.inProgress}</p>
          <p style={styles.statDescription}>Active projects</p>
        </div>
        <div style={styles.statCard}>
          <p style={styles.statLabel}>Completed</p>
          <p style={{...styles.statValue, color: '#16a34a'}}>{stats.completed}</p>
          <p style={styles.statDescription}>Finished projects</p>
        </div>
        <div style={styles.statCard}>
          <p style={styles.statLabel}>Critical</p>
          <p style={{...styles.statValue, color: '#dc2626'}}>{stats.critical}</p>
          <p style={styles.statDescription}>High priority</p>
        </div>
      </div>

      {/* Charts */}
      <div style={styles.chartsGrid}>
        {/* Projects by Priority */}
        <div style={styles.chartCard}>
          <h2 style={styles.chartTitle}>Projects by Priority</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={priorityChartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#000000" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Projects by Status */}
        <div style={styles.chartCard}>
          <h2 style={styles.chartTitle}>Projects by Status</h2>
          <div style={styles.pieChartContainer}>
            <svg viewBox="0 0 200 200" style={styles.pieChart}>
              <g transform="rotate(-90 100 100)">
                {/* Planning */}
                <circle
                  cx="100"
                  cy="100"
                  r="80"
                  fill="none"
                  stroke="#a5b4fc"
                  strokeWidth="40"
                  strokeDasharray={`${(statusCounts.Planning / stats.total) * 502} 502`}
                  strokeDashoffset="0"
                />
                {/* In Progress */}
                <circle
                  cx="100"
                  cy="100"
                  r="80"
                  fill="none"
                  stroke="#9b8dfc"
                  strokeWidth="40"
                  strokeDasharray={`${(statusCounts['In Progress'] / stats.total) * 502} 502`}
                  strokeDashoffset={`-${(statusCounts.Planning / stats.total) * 502}`}
                />
                {/* Completed */}
                <circle
                  cx="100"
                  cy="100"
                  r="80"
                  fill="none"
                  stroke="#c7d2fe"
                  strokeWidth="40"
                  strokeDasharray={`${(statusCounts.Completed / stats.total) * 502} 502`}
                  strokeDashoffset={`-${((statusCounts.Planning + statusCounts['In Progress']) / stats.total) * 502}`}
                />
              </g>
            </svg>
            <div style={styles.legend}>
              <div style={styles.legendItem}>
                <div style={{...styles.legendDot, backgroundColor: '#a5b4fc'}}></div>
                <span>Planning: {statusCounts.Planning}</span>
              </div>
              <div style={styles.legendItem}>
                <div style={{...styles.legendDot, backgroundColor: '#9b8dfc'}}></div>
                <span>In Progress: {statusCounts['In Progress']}</span>
              </div>
              <div style={styles.legendItem}>
                <div style={{...styles.legendDot, backgroundColor: '#c7d2fe'}}></div>
                <span>Completed: {statusCounts.Completed}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Projects */}
      <div style={styles.projectsSection}>
        <h2 style={styles.chartTitle}>Recent Projects</h2>
        <div style={styles.projectsGrid}>
          {projects.map((project) => (
            <div 
              key={project.id} 
              style={styles.projectCard}
              onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}
              onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
            >
              <div style={styles.projectHeader}>
                <h3 style={styles.projectTitle}>{project.title}</h3>
                <span style={{...styles.badge, ...getPriorityStyle(project.priority)}}>
                  {project.priority}
                </span>
              </div>
              <p style={styles.projectId}>{project.id}</p>
              <p style={styles.projectDescription}>{project.description}</p>
              
              <div style={styles.progressSection}>
                <div style={styles.progressHeader}>
                  <span>Progress</span>
                  <span style={{fontWeight: '500'}}>{project.progress}%</span>
                </div>
                <div style={styles.progressBar}>
                  <div
                    style={{
                      ...styles.progressFill,
                      width: `${project.progress}%`
                    }}
                  />
                </div>
              </div>

              <div style={styles.projectFooter}>
                <span style={{...styles.badge, ...getStatusStyle(project.status)}}>
                  {project.status}
                </span>
                <span style={styles.dueDate}>Due: {project.dueDate}</span>
              </div>

              <div style={styles.tagsContainer}>
                {project.tags.map((tag, idx) => (
                  <span key={idx} style={{...styles.badge, ...getTagStyle(tag)}}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      <Modal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleNewProject}
      />
    </div>
  );
};

export default DashboardV2;
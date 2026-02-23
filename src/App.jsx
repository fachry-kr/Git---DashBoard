import { Container, Navbar, Nav } from "react-bootstrap";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Repositories from "./pages/Repositories"; 
import { Dashboard } from "./pages/Dashboard";
import TeamMemberActivity from "./pages/Teams";
import EditProject from "./pages/EditProject"; 
import Timeline from "./pages/Timeline"; 
import DashboardV2 from "./pages/DashboardV2"; 

function App() {
  const pathname = window.location.pathname;
  if (pathname === "/") {
    window.location.href = "/dashboard";
  }   

  
  return (
    <Router>
     
      <Navbar bg="dark" variant="dark" expand="lg" className="mb-4 shadow-sm">
        <Container>
          <Navbar.Brand as={Link} to="/dashboard">Project Baru</Navbar.Brand>
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/dashboard">Dashboard</Nav.Link>
            <Nav.Link as={Link} to="/dashboardV2">DashboardV2</Nav.Link>
            <Nav.Link as={Link} to="/repositories">Repositories</Nav.Link>
            <Nav.Link as={Link} to="/edit-project">Edit Project</Nav.Link>
            <Nav.Link as={Link} to="/timeline">Timeline</Nav.Link>
            <Nav.Link as={Link} to="/teams">Teams</Nav.Link>
          </Nav>
        </Container>
      </Navbar>

   
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/dashboardV2" element={<DashboardV2 />} />
        <Route path="/repositories" element={<Repositories />} />
        <Route path="/edit-project" element={<EditProject />} />
        <Route path="/edit-project/:id" element={<EditProject />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/teams" element={<TeamMemberActivity />} />
      </Routes>

      {/* FOOTER */}
      <footer className="bg-dark text-light text-center py-3 mt-5">
        <small>Git Repo Dashboard | Senin 27 Oktober 2025</small>
      </footer>
    </Router>
  );
}

export default App;
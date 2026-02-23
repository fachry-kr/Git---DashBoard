import { Card } from "react-bootstrap";

const DashboardCard = ({ title, value, subtitle }) => {
  return (
    <Card className="text-center border-0 shadow-sm h-100">
      <Card.Body>
        <h6 className="fw-bold text-secondary">{title}</h6>
        <h2 className="fw-semibold text-dark">{value}</h2>
        <small className="text-muted">{subtitle}</small>
      </Card.Body>
    </Card>
  );
};

export default DashboardCard;

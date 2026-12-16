import { Link } from "react-router-dom";

export default function NavItem({ to, label }) {
  return (
    <li>
      <Link to={to}>{label}</Link>
    </li>
  );
}

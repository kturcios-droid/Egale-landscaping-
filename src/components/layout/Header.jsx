import { Link } from "react-router-dom";
import Nav from "./Nav";

export default function Header() {
  return (
    <header className="site-header">
      <Link to="/" className="brand" title="Eagle Landscaping home">
        <img
          src="public/images/angrybird.jpg"
          alt="Eagle Landscaping logo"
          width="48"
          height="48"
        />
        <span>Eagle Landscaping Company</span>
      </Link>
      <Nav />
    </header>
  );
}

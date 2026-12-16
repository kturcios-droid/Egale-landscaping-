import NavItem from "../ui/NavItem";

const links = [
  { to: "/", label: "Home" },
  { to: "/services", label: "Services" },
  { to: "/gallery", label: "Gallery" },
  { to: "/about", label: "About & Contact" }
];

export default function Nav() {
  return (
    <nav aria-label="Main">
      <ul>
        {links.map((l) => (
          <NavItem key={l.to} to={l.to} label={l.label} />
        ))}
      </ul>
    </nav>
  );
}

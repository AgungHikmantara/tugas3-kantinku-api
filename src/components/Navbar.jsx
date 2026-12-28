export default function Navbar({ title = "Kantinku API", totalItems = 0 }) {
  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <a href="#top" className="brand">
          {title}
        </a>
        <span style={{ fontSize: "0.9rem", color: "var(--muted)" }}>
          {totalItems} menu tersedia
        </span>
      </div>
    </header>
  );
}

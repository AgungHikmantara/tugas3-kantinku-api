export default function MenuCard({ item }) {
  const {
    name = "Menu Kantin",
    price = 0,
    category = "Umum",
    description = "",
    image = "",
    available = true,
  } = item || {};

  const formattedPrice = new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(Number(price) || 0);

  return (
    <article className="menu-card">
      {image && <img src={image} alt={name} loading="lazy" />}
      <div className="menu-card-body">
        <small style={{ color: "var(--muted)" }}>{category}</small>
        <h3 style={{ margin: 0, fontSize: "1.05rem" }}>{name}</h3>
        {description && (
          <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--muted)" }}>
            {description}
          </p>
        )}
        <div
          style={{
            marginTop: "auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span className="menu-price">{formattedPrice}</span>
          <span style={{ fontSize: "0.8rem", color: available ? "#15803d" : "#b91c1c" }}>
            {available ? "Tersedia" : "Habis"}
          </span>
        </div>
      </div>
    </article>
  );
}

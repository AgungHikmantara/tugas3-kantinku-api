import { useState } from "react";

function OrderForm({ onCreateMenu }) {
  const [name, setName] = useState("");
  const [cuisine, setCuisine] = useState("Indonesian");
  const [prepTimeMinutes, setPrepTimeMinutes] = useState("15");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: "", text: "" });

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmedName = name.trim();

    if (trimmedName.length < 3) {
      setFeedback({ type: "error", text: "Nama menu minimal 3 karakter." });
      return;
    }

    setSubmitting(true);
    setFeedback({ type: "", text: "" });

    try {
      const created = await onCreateMenu({
        name: trimmedName,
        cuisine: cuisine.trim() || "Indonesian",
        prepTimeMinutes: Number(prepTimeMinutes) || 15,
        rating: 5.0,
      });

      setName("");
      setPrepTimeMinutes("15");
      setFeedback({
        type: "success",
        text: `Berhasil dikirim (POST)! "${created.name}" ditambahkan ke katalog dengan ID #${created.id}.`,
      });
    } catch (error) {
      setFeedback({
        type: "error",
        text: error.message || "Gagal mengirim usulan menu ke API.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section id="tambah-menu" className="section form-section" aria-labelledby="form-heading">
      <div className="container form-layout">
        <div>
          <h2 id="form-heading">Usulkan Menu Baru (POST API)</h2>
          <p className="section-subtitle">
            Formulir ini mengirim permintaan <code>POST</code> ke endpoint DummyJSON Recipes lalu langsung menambahkan hasilnya ke katalog di atas.
          </p>
        </div>

        <form className="order-form" onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="menu-name" className="form-label">Nama Menu</label>
            <input
              id="menu-name"
              type="text"
              className="form-input"
              placeholder="Contoh: Nasi Goreng Kampung"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="menu-cuisine" className="form-label">Kategori / Masakan</label>
              <input
                id="menu-cuisine"
                type="text"
                className="form-input"
                placeholder="Indonesian"
                value={cuisine}
                onChange={(event) => setCuisine(event.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="menu-prep" className="form-label">Waktu Saji (menit)</label>
              <input
                id="menu-prep"
                type="number"
                min="1"
                max="180"
                className="form-input"
                value={prepTimeMinutes}
                onChange={(event) => setPrepTimeMinutes(event.target.value)}
              />
            </div>
          </div>

          <button type="submit" className="btn btn-primary btn-block" disabled={submitting}>
            {submitting ? "Mengirim ke API..." : "Kirim Usulan Menu"}
          </button>

          {feedback.text && (
            <p
              className={`form-feedback ${feedback.type === "error" ? "is-error" : "is-success"}`}
              role={feedback.type === "error" ? "alert" : "status"}
            >
              {feedback.text}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default OrderForm;

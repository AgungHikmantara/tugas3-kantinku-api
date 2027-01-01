import { useState } from "react";

function OrderForm({ onCreateMenu }) {
  const [name, setName] = useState("");
  const [cuisine, setCuisine] = useState("Indonesian");
  const [prepTimeMinutes, setPrepTimeMinutes] = useState("15");
  const [submitting, setSubmitting] = useState(false);
  const [errorText, setErrorText] = useState("");
  const [successText, setSuccessText] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const trimmedName = name.trim();

    if (trimmedName.length < 3) {
      setSuccessText("");
      setErrorText("Nama menu minimal 3 karakter.");
      return;
    }

    setSubmitting(true);
    setErrorText("");
    setSuccessText("");

    try {
      const created = await onCreateMenu({
        name: trimmedName,
        cuisine: cuisine.trim() || "Indonesian",
        prepTimeMinutes: Number(prepTimeMinutes) || 15,
        rating: 5.0,
      });

      setName("");
      setPrepTimeMinutes("15");
      setSuccessText(
        `Berhasil dikirim (POST)! "${created.name}" ditambahkan ke katalog dengan ID #${created.id}.`
      );
    } catch (error) {
      setErrorText(error.message || "Gagal mengirim usulan menu ke API.");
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

          {errorText && (
            <p className="form-feedback is-error" role="alert">
              {errorText}
            </p>
          )}

          {successText && (
            <p className="form-feedback is-success" role="status">
              {successText}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default OrderForm;

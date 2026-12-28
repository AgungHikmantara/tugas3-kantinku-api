export default function StateFeedback({
  loading = false,
  error = "",
  isEmpty = false,
  onRetry,
}) {
  if (loading) {
    return (
      <div className="feedback-box">
        <p>Memuat daftar menu dari API...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="feedback-box feedback-error">
        <p>Gagal memuat data: {error}</p>
        {onRetry && (
          <button type="button" onClick={onRetry}>
            Coba Lagi
          </button>
        )}
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="feedback-box">
        <p>Menu tidak ditemukan. Coba kata kunci atau kategori lain.</p>
      </div>
    );
  }

  return null;
}

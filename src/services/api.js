const BASE_URL = "https://dummyjson.com/recipes";

/**
 * Mengambil daftar menu makanan dari API publik (GET).
 */
export async function fetchMenus(limit = 12) {
  const res = await fetch(`${BASE_URL}?limit=${limit}`);
  if (!res.ok) {
    throw new Error(`Gagal memuat menu (HTTP ${res.status}).`);
  }
  const data = await res.json();
  return Array.isArray(data.recipes) ? data.recipes : [];
}

/**
 * Mengirim usulan menu baru ke API (POST).
 */
export async function createMenu(payload) {
  const res = await fetch(`${BASE_URL}/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(`Gagal mengirim menu baru (HTTP ${res.status}).`);
  }
  return res.json();
}

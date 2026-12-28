const BASE_URL = "https://dummyjson.com/recipes";

/**
 * Mengambil daftar menu makanan dari API publik (GET).
 */
export async function fetchMenus(limit = 12) {
  const response = await fetch(`${BASE_URL}?limit=${limit}`);
  if (!response.ok) {
    throw new Error(`Gagal memuat menu (HTTP ${response.status}).`);
  }
  const data = await response.json();
  return Array.isArray(data.recipes) ? data.recipes : [];
}

/**
 * Mengirim usulan menu baru ke API (POST).
 */
export async function createMenu(payload) {
  const response = await fetch(`${BASE_URL}/add`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!response.ok) {
    throw new Error(`Gagal mengirim menu baru (HTTP ${response.status}).`);
  }
  return response.json();
}

import { useEffect, useMemo, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import SearchFilter from "./components/SearchFilter.jsx";
import StateFeedback from "./components/StateFeedback.jsx";
import MenuCard from "./components/MenuCard.jsx";
import OrderForm from "./components/OrderForm.jsx";
import Footer from "./components/Footer.jsx";
import { createMenu, fetchMenus } from "./services/api.js";

function App() {
  const [menus, setMenus] = useState([]);
  const [status, setStatus] = useState("loading"); // loading | success | empty | error
  const [errorMessage, setErrorMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [cartCount, setCartCount] = useState(0);
  const [notice, setNotice] = useState("");

  async function loadMenus() {
    setStatus("loading");
    setErrorMessage("");
    try {
      const data = await fetchMenus(12);
      setMenus(data);
      setStatus(data.length === 0 ? "empty" : "success");
    } catch (error) {
      setErrorMessage(error.message);
      setStatus("error");
    }
  }

  useEffect(() => {
    loadMenus();
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(menus.map((item) => item.cuisine).filter(Boolean))
    );
    return ["Semua", ...unique.slice(0, 6)];
  }, [menus]);

  const filteredMenus = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase();
    return menus.filter((item) => {
      const matchesCategory =
        selectedCategory === "Semua" || item.cuisine === selectedCategory;
      const matchesKeyword = item.name.toLowerCase().includes(keyword);
      return matchesCategory && matchesKeyword;
    });
  }, [menus, searchQuery, selectedCategory]);

  const viewStatus = useMemo(() => {
    if (status === "loading" || status === "error") return status;
    return filteredMenus.length === 0 ? "empty" : "success";
  }, [status, filteredMenus]);

  function handleAddToCart(item) {
    setCartCount((prev) => prev + 1);
    setNotice(`${item.name} ditambahkan ke keranjang.`);
  }

  function handleResetCart() {
    setCartCount(0);
    setNotice("Keranjang berhasil dikosongkan.");
  }

  function handleResetFilter() {
    setSearchQuery("");
    setSelectedCategory("Semua");
  }

  async function handleCreateMenu(payload) {
    const created = await createMenu(payload);
    const newItem = {
      ...payload,
      ...created,
      id: created.id ?? Date.now(),
    };
    setMenus((prev) => [newItem, ...prev]);
    setStatus("success");
    setSelectedCategory("Semua");
    setSearchQuery("");
    return newItem;
  }

  return (
    <div id="top" className="app-shell">
      <Navbar cartCount={cartCount} onResetCart={handleResetCart} />

      <main>
        <section id="katalog" className="section">
          <div className="container">
            <div className="hero-header">
              <p className="eyebrow">Integrasi API Publik · GET &amp; POST</p>
              <h1>Katalog Menu KantinKu</h1>
              <p className="section-subtitle">
                Menampilkan menu langsung dari API dengan penanganan lengkap keadaan memuat, berhasil, kosong, dan galat.
              </p>
            </div>

            {notice && (
              <p className="status-banner" role="status" aria-live="polite">
                {notice}
              </p>
            )}

            <SearchFilter
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              onReload={loadMenus}
            />

            {viewStatus === "success" ? (
              <div className="menu-grid">
                {filteredMenus.map((item) => (
                  <MenuCard
                    key={item.id}
                    item={item}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            ) : (
              <StateFeedback
                status={viewStatus}
                errorMessage={errorMessage}
                onRetry={loadMenus}
                onResetFilter={handleResetFilter}
              />
            )}
          </div>
        </section>

        <OrderForm onCreateMenu={handleCreateMenu} />
      </main>

      <Footer />
    </div>
  );
}

export default App;

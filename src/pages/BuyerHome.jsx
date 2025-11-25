import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useProductStore } from "../store/useProductStore";

export default function BuyerHome() {
  const navigate = useNavigate();

  const products = useProductStore((state) => state.products);
  const addToCart = useProductStore((state) => state.addToCart);
  const cart = useProductStore((state) => state.cart);

  const [search, setSearch] = useState("");

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-black via-zinc-900 to-black text-white">
      
      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-10 py-4 border-b border-red-500/30 sticky top-0 bg-black/60 backdrop-blur-md z-50">
        <h1 className="text-3xl font-bold text-red-500">OG Marketplace</h1>

        {/* Search */}
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="px-4 py-2 w-80 rounded-lg bg-zinc-800 border border-red-500/40 focus:outline-none"
        />

        <div className="flex items-center gap-6">
          {/* Cart */}
          <div
            className="relative cursor-pointer"
            onClick={() => navigate("/cart")}
          >
            <span className="text-3xl">🛒</span>
            <span className="absolute -top-2 -right-2 bg-red-500 text-black text-xs px-2 rounded-full">
              {cartCount}
            </span>
          </div>

          {/* Profile */}
          <button
            className="text-2xl hover:text-red-400 transition"
            onClick={() => navigate("/profile")}
          >
            👤
          </button>
        </div>
      </nav>

      {/* CATEGORY TABS */}
      <div className="flex justify-center gap-6 py-5 text-lg font-semibold">
        {["All", "Anime", "Electronics", "Painting", "Courses", "Manga"].map((t) => (
          <button key={t} className="hover:text-red-400 transition">{t}</button>
        ))}
      </div>

      {/* ORDER HISTORY BUTTON */}
      <div className="flex justify-center mb-4">
        <button
          className="px-5 py-2 rounded-lg bg-zinc-800 hover:bg-red-500 hover:text-black transition border border-red-500/40 font-semibold"
          onClick={() => navigate("/orders")}
        >
          📦 View Order History
        </button>
      </div>

      <div className="flex">
        {/* FILTER PANEL */}
        <aside className="w-64 border-r border-red-500/30 p-5">
          <h2 className="text-xl font-bold mb-3 text-red-400">Filters</h2>

          <label>Price Range</label>
          <input type="range" className="w-full mb-4" />

          <div className="flex items-center gap-3">
            <input type="checkbox" />
            <label>Guaranteed Products</label>
          </div>

          <label className="mt-4 block">Rating</label>
          <select className="w-full bg-zinc-800 p-2 rounded-lg">
            <option>⭐ 5 Star</option>
            <option>⭐ 4 Star</option>
            <option>⭐ 3 Star</option>
          </select>
        </aside>

        {/* PRODUCT GRID */}
        <main className="grid grid-cols-3 gap-6 p-8 w-full">
          {filteredProducts.length === 0 ? (
            <p className="text-red-400 text-xl">No Products Found</p>
          ) : (
            filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-zinc-800 p-5 rounded-xl cursor-pointer 
                           hover:shadow-[0_0_20px_rgba(255,0,0,0.5)] transition flex flex-col"
              >
                <div className="h-48 bg-zinc-700 rounded-lg flex items-center justify-center overflow-hidden">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  ) : (
                    <span className="text-gray-500">No Image</span>
                  )}
                </div>

                <h3 className="mt-4 text-xl font-bold">{product.name}</h3>
                <p className="text-red-400 font-semibold">${product.price}</p>

                {product.guarantee && (
                  <p className="text-yellow-400 font-bold text-sm mt-1">
                    ⭐ Guaranteed
                  </p>
                )}

                <button
                  className="mt-4 bg-red-500 text-black py-2 rounded-lg font-semibold hover:bg-red-400 transition"
                  onClick={() => addToCart(product)}
                >
                  Add to Cart
                </button>
              </div>
            ))
          )}
        </main>
      </div>
    </div>
  );
}

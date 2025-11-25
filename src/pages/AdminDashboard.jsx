import { useNavigate } from "react-router-dom";
import { useOrderStore } from "../store/useOrderStore";
import { useProductStore } from "../store/useProductStore";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const products = useProductStore((state) => state.products);
  const orders = useOrderStore((state) => state.orders);

  // Calculations
  const totalProducts = products.length;
  const totalOrders = orders.length;

  // Revenue based on sold items
  const totalRevenue = products.reduce(
    (sum, p) => sum + (p.sold || 0) * Number(p.price),
    0
  );

  const totalSoldUnits = products.reduce((sum, p) => sum + (p.sold || 0), 0);

  // Fake users until real user store
  const totalUsers = 10;

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <div className="flex justify-between items-center">
        <h1 className="text-4xl font-bold text-red-500 flex items-center gap-2">
          Admin Dashboard ⚙
        </h1>

        <button
          onClick={() => navigate("/seller")}
          className="bg-red-500 text-black px-4 py-2 rounded-lg hover:bg-red-400 transition font-bold"
        >
          Back to Seller Panel
        </button>
      </div>

      {/* Statistic Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-10">
        <Card title="📦 Products" value={totalProducts} color="text-red-400" />
        <Card title="🛒 Orders" value={totalOrders} color="text-red-400" />
        <Card title="💰 Revenue" value={`₹ ${totalRevenue}`} color="text-green-400" />
        <Card title="👥 Customers" value={totalUsers} color="text-red-300" />
      </div>

      {/* Extra Stats */}
      <div className="grid grid-cols-2 md:grid-cols-2 gap-6 mt-8">
        <Card title="📦 Units Sold" value={totalSoldUnits} color="text-purple-400" />
        <Card
          title="⚠ Low Stock Items"
          value={products.filter((p) => p.stock < 5).length}
          color="text-yellow-400"
        />
      </div>

      {/* Product List Table */}
      <div className="mt-12 bg-zinc-900 p-6 rounded-2xl border border-red-500/20">
        <h2 className="text-2xl font-bold mb-5">📋 Product Inventory</h2>

        <table className="w-full text-left">
          <thead>
            <tr className="text-red-500 border-b border-zinc-700">
              <th className="p-3">Product</th>
              <th className="p-3">Price</th>
              <th className="p-3">Stock</th>
              <th className="p-3">Sold</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b border-zinc-800 hover:bg-zinc-800/40">
                <td className="p-3">{p.name}</td>
                <td className="p-3">₹ {p.price}</td>
                <td className="p-3">{p.stock}</td>
                <td className="p-3">{p.sold}</td>
                <td className="p-3">
                  {p.stock < 5 ? (
                    <span className="text-yellow-400 font-bold">Low</span>
                  ) : (
                    <span className="text-green-400 font-bold">OK</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {products.length === 0 && (
          <p className="text-center text-gray-400 mt-6">No products available yet.</p>
        )}
      </div>
    </div>
  );
}

// Reusable Card Component
function Card({ title, value, color }) {
  return (
    <div className="bg-zinc-900 p-6 rounded-2xl border border-red-500/30 text-center shadow-lg">
      <h2 className="text-xl font-bold">{title}</h2>
      <p className={`text-3xl font-bold mt-2 ${color}`}>{value}</p>
    </div>
  );
}

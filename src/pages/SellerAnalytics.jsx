import { useOrderStore } from "../store/useOrderStore";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";
import { useNavigate } from "react-router-dom";

export default function SellerAnalytics() {
  const navigate = useNavigate();
  const orders = useOrderStore((state) => state.orders);

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const totalOrders = orders.length;
  const totalUnits = orders.reduce(
    (sum, o) => sum + o.items.reduce((s, i) => s + i.quantity, 0),
    0
  );


  useEffect(() => {
    setToast({ show: true, message: "Analytics Loaded 📊", type: "info" });
    setTimeout(() => setToast({ show: false }), 2000);
  }, []);
  

  // Top Selling Product Chart
  const productMap = {};
  orders.forEach((order) => {
    order.items.forEach((p) => {
      if (!productMap[p.name]) productMap[p.name] = 0;
      productMap[p.name] += p.quantity;
    });
  });

  const chartData = Object.keys(productMap).map((name) => ({
    name,
    sales: productMap[name],
  }));

  // Monthly Sales Chart
  const monthlyMap = {};
  orders.forEach((order) => {
    const month = new Date(order.date).toLocaleString("en-US", { month: "short" });
    if (!monthlyMap[month]) monthlyMap[month] = 0;
    monthlyMap[month] += order.total;
  });

  const monthlyData = Object.keys(monthlyMap).map((m) => ({
    month: m,
    revenue: monthlyMap[m],
  }));

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white p-10">
      <button
        onClick={() => navigate("/seller")}
        className="mb-5 text-red-400 underline hover:text-red-300"
      >
        ⬅ Back to Dashboard
      </button>

      <h1 className="text-4xl font-bold text-red-500 mb-6">
        Seller Analytics 📊
      </h1>

      {/* TOTAL CARDS */}
      <div className="grid grid-cols-3 gap-6 mb-10">
        <div className="bg-zinc-800 p-6 rounded-xl text-center border border-red-500/30">
          <p className="text-gray-300">Total Revenue</p>
          <h2 className="text-3xl font-bold text-green-400 mt-1">₹{totalRevenue}</h2>
        </div>

        <div className="bg-zinc-800 p-6 rounded-xl text-center border border-red-500/30">
          <p className="text-gray-300">Total Orders</p>
          <h2 className="text-3xl font-bold text-red-400 mt-1">{totalOrders}</h2>
        </div>

        <div className="bg-zinc-800 p-6 rounded-xl text-center border border-red-500/30">
          <p className="text-gray-300">Units Sold</p>
          <h2 className="text-3xl font-bold text-purple-400 mt-1">{totalUnits}</h2>
        </div>
      </div>

      {/* BAR CHART */}
      <div className="bg-zinc-900 p-6 rounded-xl border border-red-500/30 shadow-lg">
        <h2 className="text-xl font-bold mb-4">Top Selling Products</h2>

        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={chartData}>
            <XAxis dataKey="name" stroke="#fff" />
            <YAxis stroke="#fff" />
            <Tooltip />
            <Legend />
            <Bar dataKey="sales" fill="#ef4444" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* MONTHLY LINE CHART */}
      <div className="bg-zinc-900 p-6 rounded-xl border border-red-500/30 shadow-lg mt-10">
        <h2 className="text-xl font-bold mb-4">Monthly Revenue Trend</h2>

        <ResponsiveContainer width="100%" height={350}>
          <LineChart data={monthlyData}>
            <XAxis dataKey="month" stroke="#fff" />
            <YAxis stroke="#fff" />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#ef4444"
              strokeWidth={4}
              dot={{ stroke: "#fff", strokeWidth: 3 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
                    
  );
}

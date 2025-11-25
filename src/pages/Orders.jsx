import { useOrderStore } from "../store/useOrderStore";
import { useNavigate } from "react-router-dom";

export default function Orders() {
  const navigate = useNavigate();
  const orders = useOrderStore((state) => state.orders);

  return (
    <div className="min-h-screen bg-black text-white p-10">
      <h1 className="text-3xl font-bold text-red-500 mb-6">Order History</h1>

      {orders.length === 0 ? (
        <p className="text-gray-400">No past orders yet.</p>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="bg-zinc-900 p-5 rounded-xl border border-red-500/30"
            >
              <p className="text-red-400 font-bold mb-2">{order.date}</p>
              <p className="mb-1">Payment Method: {order.method}</p>
              <p className="font-bold mb-3">Total: ₹{order.total}/-</p>

              {/* --- TRACK ORDER BUTTON --- */}
              <button
                onClick={() => navigate(`/tracking/${order.id}`)}
                className="bg-red-500 px-4 py-2 rounded-lg font-bold hover:bg-red-400 transition"
              >
                Track Order 📍
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

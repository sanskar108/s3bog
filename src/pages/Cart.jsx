import { useState } from "react";
import PaymentModal from "../components/PaymentModal";
import Toast from "../components/Toast";
import { useNavigate } from "react-router-dom";
import { useProductStore } from "../store/useProductStore";
import { useOrderStore } from "../store/useOrderStore";

export default function Cart() {
  const navigate = useNavigate();

  // Zustand Store hooks
  const cart = useProductStore((state) => state.cart);
  const updateQty = useProductStore((state) => state.updateCartQuantity);
  const removeFromCart = useProductStore((state) => state.removeFromCart);
  const clearCart = useProductStore((state) => state.clearCart);
  const reduceStock = useProductStore((state) => state.reduceStock);
  const addOrder = useOrderStore((state) => state.addOrder);

  const [showModal, setShowModal] = useState(false);
  const [selectedMethod, setSelectedMethod] = useState(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [toast, setToast] = useState({ show: false, message: "", type: "" });

  const totalPrice = cart.reduce((s, item) => s + item.price * item.quantity, 0);

  // Check if any item has no stock
  const outOfStockFound = cart.some((item) => (item.stock || 0) <= 0);

  // ORDER CONFIRM
  const handlePaymentConfirm = (data) => {
    if (data?.error) {
      setToast({ show: true, message: data.error, type: "error" });
      setTimeout(() => setToast({ show: false }), 2000);
      return;
    }

    reduceStock(cart);

    addOrder({
      id: Date.now(),
      items: cart,
      total: totalPrice,
      method: selectedMethod,
      details: data,
      date: new Date().toLocaleString(),
      status: "Order Placed",
    });

      setShowModal(false);
      setShowSuccess(true);
      clearCart();

      setTimeout(() => {
        setShowSuccess(false);
        navigate("/buyer");
      }, 2000);
    };

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-black via-zinc-900 to-black text-white p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-red-500">Your Cart</h1>
        <button
          className="text-sm text-gray-300 hover:text-red-400 underline"
          onClick={() => navigate("/buyer")}
        >
          ⬅ Back to Marketplace
        </button>
      </div>

      {cart.length === 0 ? (
        <p className="text-gray-400 text-lg">No items in cart.</p>
      ) : (
        <div className="grid grid-cols-[2fr,1fr] gap-8">

          {/* CART ITEMS */}
          <div className="space-y-4">
            {cart.map((item) => (
              <div key={item.id} className="flex gap-4 bg-zinc-800 p-4 rounded-xl items-center">
                <div className="w-24 h-24 bg-zinc-700 rounded-lg overflow-hidden flex items-center justify-center">
                  {item.image ? (
                    <img src={item.image} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-xs text-gray-500">No Image</span>
                  )}
                </div>

                <div className="flex-1">
                  <h2 className="text-lg font-semibold">{item.name}</h2>
                  <p className="text-red-400 font-bold">₹{item.price}</p>
                  <p className="text-sm text-gray-300">Stock: {item.stock ?? "?"}</p>
                  {item.guarantee && <p className="text-yellow-400 text-xs font-bold">⭐ Guaranteed</p>}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    className="w-8 h-8 rounded-full bg-zinc-700 hover:bg-zinc-600"
                    onClick={() => updateQty(item.id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span className="w-8 text-center">{item.quantity}</span>
                  <button
                    className="w-8 h-8 rounded-full bg-zinc-700 hover:bg-zinc-600"
                    onClick={() => updateQty(item.id, item.quantity + 1)}
                    disabled={(item.stock || 0) <= item.quantity}
                  >
                    +
                  </button>
                </div>

                <button
                  className="text-xs text-red-400 hover:text-red-300 underline ml-4"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          {/* SUMMARY */}
          <div className="bg-zinc-800 p-6 rounded-2xl">
            <h2 className="text-xl font-bold mb-4">Summary</h2>
            <div className="flex justify-between mb-2">
              <span>Total Items</span>
              <span>{cart.reduce((s, item) => s + item.quantity, 0)}</span>
            </div>
            <div className="flex justify-between mb-4">
              <span>Total Price</span>
              <span className="text-red-400 font-bold">₹{totalPrice}</span>
            </div>

            <button
              disabled={outOfStockFound}
              className={`w-full py-3 rounded-lg font-bold transition ${
                outOfStockFound
                  ? "bg-zinc-600 cursor-not-allowed"
                  : "bg-red-500 text-black hover:bg-red-400"
              }`}
              onClick={() => setShowModal(true)}
            >
              {outOfStockFound ? "Out of Stock" : "Buy"}
            </button>
          </div>
        </div>
      )}

      {showModal && (
        <PaymentModal
          selectedMethod={selectedMethod}
          setSelectedMethod={setSelectedMethod}
          onClose={() => setShowModal(false)}
          onConfirm={handlePaymentConfirm}
        />
      )}

      {/* Success popup */}
      {showSuccess && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-md z-50">
          <div className="text-center animate-scaleIn">
            <div className="w-24 h-24 mx-auto mb-4 bg-green-500 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(34,197,94,0.8)]">
              <span className="text-5xl text-black">✔</span>
            </div>
            <h2 className="text-3xl font-bold text-green-400 mb-2">Order Confirmed</h2>
            <p className="text-gray-300 text-lg">Your package is on the way 📦🚀</p>
          </div>
        </div>
      )}

      <Toast show={toast.show} message={toast.message} type={toast.type} />
    </div>
  );
}

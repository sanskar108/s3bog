import { useState, useEffect } from "react";
import { useUserStore } from "../store/useUserStore";

export default function PaymentModal({
  selectedMethod,
  setSelectedMethod,
  onClose,
  onConfirm,
}) {
  const profile = useUserStore((state) => state.profile);
  const defaultAddress = profile?.address || {};

  const [upiId, setUpiId] = useState("");
  const [cardNum, setCardNum] = useState("");
  const [expDate, setExpDate] = useState("");
  const [cvv, setCvv] = useState("");

  const [address, setAddress] = useState({
    state: "",
    city: "",
    zip: "",
    landmark: "",
    country: "",
  });

  const [addressSaved, setAddressSaved] = useState(false);

  // 🟣 AUTO SYNC ADDRESS FROM PROFILE IF EXISTS
  useEffect(() => {
    if (selectedMethod === "COD" && defaultAddress?.city) {
      setAddress(defaultAddress);
      setAddressSaved(true);
    }
  }, [selectedMethod, defaultAddress]);

  const validateAndConfirm = () => {
    if (!selectedMethod) return;

    if (selectedMethod === "UPI" && (!upiId || !upiId.includes("@"))) {
      return onConfirm({ error: "Enter valid UPI ID (must include @)" });
    }

    if (selectedMethod === "CARD") {
      if (!cardNum || !expDate || !cvv)
        return onConfirm({ error: "Complete card details required" });

      if (cardNum.length < 12)
        return onConfirm({ error: "Invalid card number" });

      if (cvv.length < 3)
        return onConfirm({ error: "Invalid CVV" });
    }

    if (selectedMethod === "COD" && !addressSaved) {
      return onConfirm({ error: "Please Save Delivery Address" });
    }

    onConfirm({ upiId, cardNum, expDate, cvv, address });
  };

  const renderMethodFields = () => {
    switch (selectedMethod) {
      case "UPI":
        return (
          <input
            type="text"
            placeholder="Enter UPI ID (e.g. xyz@upi)"
            value={upiId}
            onChange={(e) => setUpiId(e.target.value)}
            className="w-full p-3 rounded-lg bg-zinc-800 border border-red-500/40 mt-4"
          />
        );

      case "CARD":
        return (
          <div className="flex flex-col gap-3 mt-4">
            <input
              placeholder="Card Number"
              value={cardNum}
              onChange={(e) => setCardNum(e.target.value)}
              className="p-3 rounded-lg bg-zinc-800 border border-red-500/40"
            />
            <input
              placeholder="MM/YY"
              value={expDate}
              onChange={(e) => setExpDate(e.target.value)}
              className="p-3 rounded-lg bg-zinc-800 border border-red-500/40"
            />
            <input
              placeholder="CVV"
              value={cvv}
              type="password"
              onChange={(e) => setCvv(e.target.value)}
              className="p-3 rounded-lg bg-zinc-800 border border-red-500/40"
            />
          </div>
        );

      case "COD":
        return (
          <div className="flex flex-col gap-3 mt-5">
            {["state", "city", "zip", "landmark", "country"].map((field) => (
              <input
                key={field}
                placeholder={field.toUpperCase()}
                value={address[field]}
                onChange={(e) =>
                  setAddress({ ...address, [field]: e.target.value })
                }
                className="p-3 rounded-lg bg-zinc-800 border border-red-500/40"
              />
            ))}

            <button
              className="bg-green-500 text-black font-bold py-2 rounded-lg mt-2 hover:bg-green-400"
              onClick={() => setAddressSaved(true)}
            >
              Save Address
            </button>

            {addressSaved && (
              <p className="text-green-400 text-sm mt-1 font-semibold">
                ✔ Address Saved Successfully
              </p>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 backdrop-blur-md">
      <div className="bg-zinc-900 p-8 rounded-2xl border border-red-500/40 w-[450px] text-center shadow-lg shadow-red-600/20">
        <h2 className="text-2xl font-bold text-red-500 mb-6">Select Payment Method</h2>

        <div className="flex flex-col gap-3">
          {["UPI", "CARD", "COD"].map((method) => (
            <button
              key={method}
              onClick={() => setSelectedMethod(method)}
              className={`py-3 rounded-lg transition-all ${
                selectedMethod === method
                  ? "bg-red-500 text-black font-bold shadow-[0_0_15px_rgba(255,0,0,0.7)]"
                  : "bg-zinc-800 text-white hover:bg-zinc-700"
              }`}
            >
              {method}
            </button>
          ))}
        </div>

        {renderMethodFields()}

        <button
          disabled={
            !selectedMethod ||
            (selectedMethod === "UPI" && !upiId.includes("@")) ||
            (selectedMethod === "CARD" && (!cardNum || !expDate || !cvv)) ||
            (selectedMethod === "COD" && !addressSaved)
          }
          className={`w-full font-bold py-3 rounded-lg mt-6 transition ${
            !selectedMethod ||
            (selectedMethod === "UPI" && !upiId.includes("@")) ||
            (selectedMethod === "CARD" && (!cardNum || !expDate || !cvv)) ||
            (selectedMethod === "COD" && !addressSaved)
              ? "bg-zinc-600 cursor-not-allowed"
              : "bg-red-500 text-black hover:bg-red-400"
          }`}
          onClick={validateAndConfirm}
        >
          Confirm Order
        </button>

        <button className="mt-3 text-gray-400 hover:text-red-400" onClick={onClose}>
          Cancel
        </button>
      </div>
    </div>
  );
}

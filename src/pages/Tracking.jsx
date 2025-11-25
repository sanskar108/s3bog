// src/pages/Tracking.jsx

import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useOrderStore } from "../store/useOrderStore";
import { motion } from "framer-motion";
import Confetti from "react-confetti";
import toast from "react-hot-toast";

const steps = ["Order Placed", "Packed", "Shipped", "Out For Delivery", "Delivered"];

// per-step delay (seconds) before moving to the NEXT step
const stepDurationsSec = [3, 4, 5, 6]; // total = 18s approx

export default function Tracking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const orders = useOrderStore((state) => state.orders);

  const order = orders.find((o) => String(o.id) === String(id));

  const [currentStep, setCurrentStep] = useState(0);
  const [done, setDone] = useState(false);
  const [etaSeconds, setEtaSeconds] = useState(
    stepDurationsSec.reduce((a, b) => a + b, 0)
  );

  // ---- drive the steps forward over time ----
  useEffect(() => {
    if (!order) return;

    setCurrentStep(0);
    setDone(false);
    setEtaSeconds(stepDurationsSec.reduce((a, b) => a + b, 0));

    let stepIndex = 0;
    let timeoutId;

    const notifyForStep = (index) => {
      const label = steps[index];

      switch (label) {
        case "Packed":
          toast.success("Your items are packed 📦");
          break;
        case "Shipped":
          toast.success("Shipped from warehouse 🚚");
          break;
        case "Out For Delivery":
          toast.success("Out for delivery, stay close to your phone 📱");
          break;
        case "Delivered":
          toast.success("Delivered successfully 🎉");
          break;
        default:
          break;
      }
    };

    const advance = () => {
      if (stepIndex >= steps.length - 1) return;

      stepIndex += 1;
      setCurrentStep(stepIndex);
      notifyForStep(stepIndex);

      if (stepIndex === steps.length - 1) {
        setDone(true);
        return; // stop – last step reached
      }

      const delayMs = stepDurationsSec[stepIndex - 1] * 1000;
      timeoutId = setTimeout(advance, delayMs);
    };

    // start after first delay
    timeoutId = setTimeout(advance, stepDurationsSec[0] * 1000);

    return () => clearTimeout(timeoutId);
  }, [order]);

  // ---- ETA countdown timer ----
  useEffect(() => {
    if (!order) return;
    if (done) {
      setEtaSeconds(0);
      return;
    }

    const interval = setInterval(() => {
      setEtaSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(interval);
  }, [order, done]);

  if (!order) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <p className="text-gray-400 text-xl">Order not found.</p>
      </div>
    );
  }

  const progressPercent = (currentStep / (steps.length - 1)) * 100;
  const etaMin = String(Math.floor(etaSeconds / 60)).padStart(2, "0");
  const etaSec = String(etaSeconds % 60).padStart(2, "0");

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white p-10">
      {done && <Confetti />}

      <button
        className="text-blue-400 underline mb-6 hover:text-blue-300"
        onClick={() => navigate("/orders")}
      >
        ← Back
      </button>

      <h1 className="text-3xl md:text-4xl font-bold text-red-500 mb-8">
        Tracking Order #{order.id}
      </h1>

      {/* TIMELINE + TRUCK */}
      <div className="bg-zinc-900 p-6 md:p-8 rounded-2xl border border-red-500/30 mb-10">
        {/* progress bar with truck */}
        <div className="relative mb-8">
          <div className="h-2 w-full rounded-full bg-zinc-800 overflow-hidden">
            <div
              className="h-2 bg-red-500 transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Truck */}
          <motion.div
            className="absolute -top-6"
            animate={{ left: `${progressPercent}%` }}
            initial={{ left: "0%" }}
            transition={{ type: "spring", stiffness: 80, damping: 14 }}
            style={{ transform: "translateX(-50%)" }}
          >
            <div className="w-10 h-10 rounded-full bg-zinc-900 border border-red-400 flex items-center justify-center shadow-[0_0_18px_rgba(248,113,113,0.7)]">
              {/* Minimal SVG truck */}
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                className="text-red-400"
              >
                <path
                  d="M3 7h10v7H3V7z"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M13 9h5l3 3v5h-2.2"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <circle
                  cx="7"
                  cy="18"
                  r="2"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <circle
                  cx="17"
                  cy="18"
                  r="2"
                  stroke="currentColor"
                  strokeWidth="1.6"
                />
                <path
                  d="M5 18H3"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </motion.div>
        </div>

        {/* Steps */}
        <div className="flex justify-between items-center gap-2">
          {steps.map((label, idx) => {
            const isActive = currentStep >= idx;
            const isCurrent = currentStep === idx;

            return (
              <div
                key={idx}
                className="flex flex-col items-center text-center flex-1"
              >
                <div
                  className={`w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full text-sm md:text-base font-bold transition-all duration-500
                  ${
                    isActive
                      ? "bg-green-500 text-black shadow-[0_0_16px_rgba(34,197,94,0.7)] scale-105"
                      : "bg-zinc-700 text-gray-300"
                  }`}
                >
                  {idx + 1}
                </div>
                <p
                  className={`mt-2 text-xs md:text-sm ${
                    isCurrent ? "text-red-300 font-semibold" : "text-gray-300"
                  }`}
                >
                  {label}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* CURRENT STATUS + ETA */}
      <div className="text-center space-y-3">
        <h2 className="text-xl md:text-2xl">
          Current Status:{" "}
          <span className="text-red-400 font-bold">
            {steps[currentStep]}
          </span>
        </h2>

        {!done && etaSeconds > 0 && (
          <p className="text-gray-300">
            Estimated Arrival in:{" "}
            <span className="font-mono text-lg text-blue-400">
              {etaMin}m : {etaSec}s
            </span>
          </p>
        )}

        {done && (
          <p className="text-green-400 text-2xl font-bold mt-4 animate-pulse">
            🎉 Delivered Successfully!
          </p>
        )}
      </div>
    </div>
  );
}

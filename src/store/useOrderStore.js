import { create } from "zustand";

export const useOrderStore = create((set) => ({
  orders: JSON.parse(localStorage.getItem("orders")) || [],

  addOrder: (order) =>
    set((state) => {
      const updated = [...state.orders, order];
      localStorage.setItem("orders", JSON.stringify(updated));
      return { orders: updated };
    }),
}));

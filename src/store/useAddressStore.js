import { create } from "zustand";

export const useAddressStore = create((set) => ({
  address: {
    state: "",
    city: "",
    zip: "",
    landmark: "",
    country: "",
  },
  saveAddress: (data) => set({ address: data }),
}));

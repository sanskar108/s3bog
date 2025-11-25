import { create } from "zustand";

export const useUserStore = create((set) => ({
  profile: {
      name: "",
      phone: "",
      email: "",
      profilePic: "",
      address: {
        state: "",
        city: "",
        zip: "",
        landmark: "",
        country: "",
      },
  },

  updateProfile: (data) =>
    set((state) => ({
      profile: { ...state.profile, ...data }
    })),

  updateAddress: (address) =>
    set((state) => ({
      profile: { ...state.profile, address }
    })),
}));

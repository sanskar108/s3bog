import { create } from "zustand";

export const useProductStore = create((set) => ({
  // ❤️ ALL PRODUCTS CREATED BY SELLER
  products: [],

  // 🛒 CART
  cart: [],

  // ➕ ADD PRODUCT
  addProduct: (product) =>
    set((state) => ({
      products: [
        {
          ...product,
          stock: product.stock || 10, // default 10 units
          sold: product.sold || 0,
        },
        ...state.products,
      ],
    })),

  // ✏ EDIT PRODUCT
  editProduct: (id, updatedValues) =>
    set((state) => ({
      products: state.products.map((p) =>
        p.id === id ? { ...p, ...updatedValues } : p
      ),
    })),

  // ❌ DELETE PRODUCT
  deleteProduct: (id) =>
    set((state) => ({
      products: state.products.filter((p) => p.id !== id),
    })),

  // 📦 REDUCE STOCK AFTER ORDER CONFIRMED
  reduceStock: (cartItems) =>
    set((state) => ({
      products: state.products.map((p) => {
        const found = cartItems.find((c) => c.id === p.id);
        if (!found) return p;

        return {
          ...p,
          stock: Math.max((p.stock || 10) - found.quantity, 0), // never go negative
          sold: (p.sold || 0) + found.quantity,
        };
      }),
    })),

  // ---- CART LOGIC ----

  addToCart: (product) =>
    set((state) => {
      const existing = state.cart.find((item) => item.id === product.id);

      if (existing) {
        return {
          cart: state.cart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        };
      }

      return {
        cart: [
          ...state.cart,
          {
            id: product.id,
            name: product.name,
            price: Number(product.price) || 0,
            image: product.image || null,
            guarantee: product.guarantee || false,
            quantity: 1,
          },
        ],
      };
    }),

  removeFromCart: (id) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.id !== id),
    })),

  updateCartQuantity: (id, newQty) =>
    set((state) => ({
      cart: state.cart
        .map((item) =>
          item.id === id ? { ...item, quantity: Math.max(newQty, 1) } : item
        )
        .filter((item) => item.quantity > 0),
    })),

  clearCart: () => set({ cart: [] }),
}));

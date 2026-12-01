import { create } from 'zustand';

export const useCartStore = create((set) => ({
  cart: [],
  addItem: (newItem) => set((state) => {
    const itemExists = state.cart.some(item => item.id === newItem.id);

    if (itemExists) { // add existing item quantity by 1
      return {
        cart: state.cart.map((item) => {
          return item.id === newItem.id
            ? {...item, quantity: item.quantity + 1}
            : item
        })
      }
    }
    
    // add item to cart along with quantity of 1
    return { cart: [...state.cart, { ...newItem, quantity: 1 }] }
  }),
  subtractItem: '',
  removeItem: '',
  emptyCart: () => set({ cart: [] })
}));
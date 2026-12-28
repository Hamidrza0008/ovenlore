import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface CartAddon {
  id: string;
  name: string;
  price: number;
}

export interface CartItem {
  cartKey: string; // productId + weight + isEggless + cakeMessage
  productId: number;
  slug: string;
  name: string;
  image: string;
  weight: string;
  price: number;
  isEggless: boolean;
  cakeMessage: string;
  addons: CartAddon[];
  quantity: number;
}

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

export function buildCartKey(
  productId: number,
  weight: string,
  isEggless: boolean,
  cakeMessage: string
): string {
  return `${productId}__${weight}__${isEggless ? "eggless" : "egg"}__${cakeMessage.trim().toLowerCase()}`;
}

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Omit<CartItem, "cartKey">>) => {
      const payload = action.payload;
      const cartKey = buildCartKey(
        payload.productId,
        payload.weight,
        payload.isEggless,
        payload.cakeMessage
      );
      const existing = state.items.find((i) => i.cartKey === cartKey);
      if (existing) {
        existing.quantity += payload.quantity;
        if (payload.addons.length > 0) {
          existing.addons = payload.addons;
        }
      } else {
        state.items.push({ ...payload, cartKey });
      }
    },
    updateQuantity: (
      state,
      action: PayloadAction<{ cartKey: string; delta: number }>
    ) => {
      const item = state.items.find((i) => i.cartKey === action.payload.cartKey);
      if (!item) return;
      item.quantity += action.payload.delta;
      if (item.quantity <= 0) {
        state.items = state.items.filter((i) => i.cartKey !== action.payload.cartKey);
      }
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((i) => i.cartKey !== action.payload);
    },
    setCartItems: (state, action: PayloadAction<CartItem[]>) => {
      state.items = action.payload;
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const {
  addToCart,
  updateQuantity,
  removeFromCart,
  setCartItems,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;

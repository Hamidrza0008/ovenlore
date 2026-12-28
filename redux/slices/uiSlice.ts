import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import type { Product } from "@/lib/mock-data";

interface UiState {
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isMoreSheetOpen: boolean;
  quickViewProduct: Product | null;
}

const initialState: UiState = {
  isCartOpen: false,
  isSearchOpen: false,
  isMoreSheetOpen: false,
  quickViewProduct: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    openCart: (state) => {
      state.isCartOpen = true;
    },
    closeCart: (state) => {
      state.isCartOpen = false;
    },
    openSearch: (state) => {
      state.isSearchOpen = true;
    },
    closeSearch: (state) => {
      state.isSearchOpen = false;
    },
    openMoreSheet: (state) => {
      state.isMoreSheetOpen = true;
    },
    closeMoreSheet: (state) => {
      state.isMoreSheetOpen = false;
    },
    openQuickView: (state, action: PayloadAction<Product>) => {
      state.quickViewProduct = action.payload;
    },
    closeQuickView: (state) => {
      state.quickViewProduct = null;
    },
  },
});

export const {
  openCart,
  closeCart,
  openSearch,
  closeSearch,
  openMoreSheet,
  closeMoreSheet,
  openQuickView,
  closeQuickView,
} = uiSlice.actions;

export default uiSlice.reducer;

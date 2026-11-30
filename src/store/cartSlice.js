import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    items: [],
};

export const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const product = action.payload;
            const existingItem = state.items.find(item => item.product.id === product.id);
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                state.items.push({ product, quantity: 1, size: 42 });
            }
        },
        incrementQuantity: (state, action) => {
            const item = state.items.find(item => item.product.id === action.payload);
            if (item) item.quantity += 1;
        },
        decrementQuantity: (state, action) => {
            const item = state.items.find(item => item.product.id === action.payload);
            if (item && item.quantity > 1) item.quantity -= 1;
        },
        removeFromCart: (state, action) => {
            state.items = state.items.filter(item => item.product.id !== action.payload);
        },
    }
});

export default cartSlice.reducer;
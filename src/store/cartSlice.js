import { createSlice } from '@reduxjs/toolkit'

export const cartKey = 'garden-cart-' + import.meta.env.MODE

function readCart() {
  try {
    const items = JSON.parse(localStorage.getItem(cartKey))
    return Array.isArray(items) ? items : []
  } catch {
    return []
  }
}

const cartSlice = createSlice({
  name: 'cart',
  initialState: readCart(),
  reducers: {
    addItem(state, action) {
      const { id, quantity } = action.payload
      const item = state.find(item => item.id === id)
      if (item) item.quantity += quantity
      else state.push({ id, quantity })
    },
    updateQuantity(state, action) {
      const item = state.find(item => item.id === action.payload.id)
      item.quantity = action.payload.quantity
    },
    removeItem(state, action) {
      return state.filter(item => item.id !== action.payload)
    },
    clearCart() {
      return []
    }
  }
})

export const { addItem, updateQuantity, removeItem, clearCart } = cartSlice.actions
export default cartSlice.reducer

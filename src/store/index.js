import { configureStore } from '@reduxjs/toolkit'
import catalog from './catalogSlice'
import cart, { cartKey } from './cartSlice'

const store = configureStore({ reducer: { catalog, cart } })

store.subscribe(() => {
  try {
    localStorage.setItem(cartKey, JSON.stringify(store.getState().cart))
  } catch {
    console.warn('Cart is only available in this tab.')
  }
})

export default store

import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

async function getData(url) {
  const response = await fetch(url)
  if (!response.ok) throw new Error('Catalog unavailable')
  return response.json()
}

export const loadCatalog = createAsyncThunk('catalog/load', async () => {
  const [categories, products] = await Promise.all([
    getData('/api/categories/all'),
    getData('/api/products/all')
  ])
  return { categories, products }
})

const catalogSlice = createSlice({
  name: 'catalog',
  initialState: { products: [], categories: [], status: 'loading' },
  reducers: {},
  extraReducers: builder => {
    builder.addCase(loadCatalog.pending, state => {
      state.status = 'loading'
    })
    builder.addCase(loadCatalog.fulfilled, (state, action) => {
      state.products = action.payload.products
      state.categories = action.payload.categories
      state.status = 'ready'
    })
    builder.addCase(loadCatalog.rejected, state => {
      state.status = 'error'
    })
  }
})

export default catalogSlice.reducer

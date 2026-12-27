import { defineConfig } from 'vite'

export default defineConfig({
  esbuild: { jsx: 'automatic' },
  server: {
    proxy: {
      '^/api/(categories/all|products/all|category_img/|product_img/|order/send|sale/send)': {
        target: 'http://127.0.0.1:3333',
        rewrite: path => path.slice(4)
      }
    }
  }
})

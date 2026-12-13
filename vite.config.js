import { defineConfig } from 'vite'
import { resolve } from 'node:path'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        home: resolve(process.cwd(), 'index.html'),
        men: resolve(process.cwd(), 'mens.html'),
        women: resolve(process.cwd(), 'womens.html'),
        kids: resolve(process.cwd(), 'kids.html'),
        accessories: resolve(process.cwd(), 'accessories.html'),
        lifestyle: resolve(process.cwd(), 'lifestyle.html'),
        about: resolve(process.cwd(), 'about.html'),
        contact: resolve(process.cwd(), 'contact.html'),
        cart: resolve(process.cwd(), 'cart.html'),
        wishlist: resolve(process.cwd(), 'wishlist.html')
      }
    }
  }
})
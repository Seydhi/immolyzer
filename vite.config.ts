import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Zahl und Einheit bleiben in den Artikeln zusammen: „200 €“ bricht nicht mehr vor dem Euro-Zeichen um.
const zahlMitEinheit = {
  name: 'zahl-mit-einheit',
  enforce: 'pre' as const,
  transform(code: string, id: string) {
    if (!/[\\/]blog[\\/]posts[\\/][^\\/]+\.tsx$/.test(id)) return
    return { code: code.replace(/(\d) (?=(?:€|%|m²)(?!\w))/g, '$1\u00a0'), map: null }
  },
}

export default defineConfig({
  plugins: [zahlMitEinheit, react(), tailwindcss()],
})

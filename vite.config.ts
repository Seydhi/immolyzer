import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Zahl und Einheit bleiben in allen Seitentexten zusammen: „200 €“ bricht nicht mehr vor dem Euro-Zeichen um, „§ 24“ nicht nach dem §.
const zahlMitEinheit = {
  name: 'zahl-mit-einheit',
  enforce: 'pre' as const,
  transform(code: string, id: string) {
    if (!/[\\/]src[\\/]components[\\/].+\.tsx$/.test(id)) return
    return { code: code.replace(/(\d) (?=(?:€|%|m²)(?!\w))/g, '$1\u00a0').replace(/(§) (?=\d)/g, '$1\u00a0'), map: null }
  },
}

export default defineConfig({
  plugins: [zahlMitEinheit, react(), tailwindcss()],
})

import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    {
      name: 'site-updated-date',
      transformIndexHtml(html) {
        const now = new Date()
        const year = now.getFullYear()
        const month = now.getMonth() + 1
        const day = now.getDate()
        const buildDate = new Date(year, month - 1, day)
        const isoDate = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
        const displayDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'long' }).format(buildDate)

        return html
          .replaceAll('%SITE_UPDATED_ISO%', isoDate)
          .replaceAll('%SITE_UPDATED_DISPLAY%', displayDate)
      },
    },
  ],
})

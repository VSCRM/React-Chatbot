import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
	base: '/React-Chatbot/',
	plugins: [react()],
	server: {
		open: true
	}
})

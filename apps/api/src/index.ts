import { Hono } from 'hono'
import { GoogleGenAI } from '@google/genai'
import { cors } from 'hono/cors'

export type Bindings = {
	SUPABASE_URL: string
  	SUPABASE_KEY: string
	API_KEY: string
}

const app = new Hono<{ Bindings: Bindings }>()

import api from './routes/api'
app.route('/api', api)

app.use('/*', cors({
  origin: ['http://localhost:4321', 'https://domia.pages.dev'],
  credentials: true,
}))

app.get('/', (c) => {
	return c.json({ status: "domia app live" })
})

export default app
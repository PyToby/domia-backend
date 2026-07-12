import { Hono } from 'hono'
import { cors } from 'hono/cors'

export type Bindings = {
	SUPABASE_URL: string
  	SUPABASE_KEY: string
	API_KEY: string
}

const app = new Hono<{ Bindings: Bindings }>()

app.use('/*', cors({
  origin: ['http://localhost:4321', 'https://domia.pages.dev', 'http://127.0.0.1:5500'],
  credentials: true,
  allowMethods: ['POST', 'OPTIONS'],
  allowHeaders: ['Content-Type'],
}))

import api from './routes/api'
app.route('/api', api)

app.get('/', (c) => {
	return c.json({ status: "domia app live" })
})

export default app
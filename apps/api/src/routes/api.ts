import { Hono } from "hono"
import { cors } from "hono/cors"
import { Bindings } from "../index"
import { GoogleGenAI } from "@google/genai"

const api = new Hono<{ Bindings: Bindings }>()

api.get('/', (c) => {
    return c.json({ status: "Up and running!"})
})

api.post('/', async (c) => {
    const body = await c.req.json()
    const message = body.message as string
    const ai = new GoogleGenAI({ apiKey: c.env.API_KEY })
    const prompt = 'Return nothing else than this string: "Hello world"'
    const interaction = await ai.interactions.create({
        model: "gemini-3.5-flash",
        input: prompt,
    });

    return c.json({ reply: interaction.output_text as string })
})

export default api
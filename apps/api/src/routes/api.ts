import { Hono } from "hono"
import { Bindings } from "../index"
import { GoogleGenAI } from "@google/genai"

const api = new Hono<{ Bindings: Bindings }>()


api.get('/chat', async (c) => {
    const ai = new GoogleGenAI({ apiKey: c.env.API_KEY })
    const prompt = 'Return nothing else than this string: "Hello world"'
    const interaction = await ai.interactions.create({
        model: "gemini-3.5-flash",
        input: prompt,
    });

    return c.json({ reply: interaction.output_text as string })
})

export default api
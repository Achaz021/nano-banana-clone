import { NextResponse } from "next/server"

const OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"

type OpenRouterContent =
  | { type: "text"; text: string }
  | { type: "image_url"; image_url: { url: string } }
  | { type: "output_image"; image_url?: { url?: string }; url?: string }
  | { type: "image"; image_url?: { url?: string }; url?: string }

function extractImageUrl(data: any) {
  const message = data?.choices?.[0]?.message
  const content = message?.content

  if (Array.isArray(content)) {
    const imageItem = content.find(
      (item: OpenRouterContent) =>
        item?.type === "image_url" || item?.type === "output_image" || item?.type === "image"
    ) as OpenRouterContent | undefined
    const url = imageItem?.image_url?.url || imageItem?.url
    if (url) return url
  }

  if (typeof content === "string") {
    const dataUrlMatch = content.match(/data:image\/[a-zA-Z0-9.+-]+;base64,[A-Za-z0-9+/=]+/)
    if (dataUrlMatch?.[0]) return dataUrlMatch[0]
    const markdownMatch = content.match(/!\[[^\]]*]\((data:image\/[^)]+)\)/)
    if (markdownMatch?.[1]) return markdownMatch[1]
  }

  const imageList = message?.images
  if (Array.isArray(imageList)) {
    const url = imageList[0]?.image_url?.url || imageList[0]?.url
    if (url) return url
  }

  return null
}

export async function POST(request: Request) {
  const { image, prompt } = await request.json()

  if (!image || !prompt) {
    return NextResponse.json({ error: "Image and prompt are required." }, { status: 400 })
  }

  const apiKey = process.env.OPENROUTER_API_KEY
  if (!apiKey) {
    return NextResponse.json({ error: "Missing OPENROUTER_API_KEY." }, { status: 500 })
  }

  const referer = process.env.OPENROUTER_REFERER || request.headers.get("origin") || "http://localhost:3000"
  const title = process.env.OPENROUTER_TITLE || "Nano Banana Clone"

  const response = await fetch(OPENROUTER_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
      "HTTP-Referer": referer,
      "X-Title": title,
    },
    body: JSON.stringify({
      model: "google/gemini-2.5-flash-image",
      messages: [
        {
          role: "user",
          content: [
            { type: "text", text: prompt },
            { type: "image_url", image_url: { url: image } },
          ],
        },
      ],
    }),
  })

  const data = await response.json()
  if (!response.ok) {
    const message = data?.error?.message || "OpenRouter request failed."
    return NextResponse.json({ error: message }, { status: response.status })
  }

  const imageUrl = extractImageUrl(data)

  if (!imageUrl) {
    console.error("OpenRouter image missing", { message: data?.choices?.[0]?.message })
    const fallbackText =
      typeof data?.choices?.[0]?.message?.content === "string"
        ? data.choices[0].message.content
        : null
    return NextResponse.json(
      { error: "No image returned from model.", detail: fallbackText },
      { status: 502 }
    )
  }

  return NextResponse.json({ imageUrl })
}

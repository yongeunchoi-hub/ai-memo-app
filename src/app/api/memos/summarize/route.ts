import { GoogleGenAI } from '@google/genai'
import { NextResponse } from 'next/server'

const GEMINI_MODEL = 'gemini-2.5-flash-lite'

interface SummarizeRequestBody {
  title?: string
  content?: string
  category?: string
  tags?: string[]
}

const buildPrompt = ({
  title,
  content,
  category,
  tags,
}: Required<SummarizeRequestBody>) => {
  const tagText = tags.length > 0 ? tags.join(', ') : 'none'

  return `
You are a Korean memo summarization assistant.
Summarize the following memo in Korean.

Requirements:
- Keep the summary concise and useful.
- Return 3 bullet points maximum.
- Focus on the key purpose, important details, and next actions if present.
- Do not repeat the original text verbatim.

Memo metadata:
- Title: ${title}
- Category: ${category}
- Tags: ${tagText}

Memo content:
${content}
`.trim()
}

export async function POST(request: Request) {
  if (!process.env.GEMINI_API_KEY) {
    return NextResponse.json(
      { error: 'GEMINI_API_KEY 환경 변수가 설정되지 않았습니다.' },
      { status: 500 }
    )
  }

  let body: SummarizeRequestBody

  try {
    body = (await request.json()) as SummarizeRequestBody
  } catch {
    return NextResponse.json(
      { error: '요약 요청 본문을 읽을 수 없습니다.' },
      { status: 400 }
    )
  }

  const title = body.title?.trim() ?? ''
  const content = body.content?.trim() ?? ''
  const category = body.category?.trim() ?? 'other'
  const tags = Array.isArray(body.tags)
    ? body.tags.filter((tag): tag is string => typeof tag === 'string')
    : []

  if (!content) {
    return NextResponse.json(
      { error: '요약할 메모 본문이 비어 있습니다.' },
      { status: 400 }
    )
  }

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY })
    const response = await ai.models.generateContent({
      model: GEMINI_MODEL,
      contents: buildPrompt({
        title: title || 'Untitled memo',
        content,
        category,
        tags,
      }),
    })

    const summary = response.text?.trim()

    if (!summary) {
      return NextResponse.json(
        { error: '요약 결과를 생성하지 못했습니다.' },
        { status: 502 }
      )
    }

    return NextResponse.json({ summary })
  } catch (error) {
    console.error('Failed to summarize memo:', error)

    return NextResponse.json(
      { error: '메모 요약 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.' },
      { status: 500 }
    )
  }
}

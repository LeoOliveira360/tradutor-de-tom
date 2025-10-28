import Groq from 'groq-sdk'

export const runtime = 'edge'

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY || '',
})

export async function POST(req: Request) {
  try {
    const { prompt, tone, description } = await req.json()

    if (!prompt || !tone) {
      return new Response('Prompt e tone são obrigatórios', { status: 400 })
    }

    const toneInstructions = {
      professional: 'Reescreva de forma extremamente profissional, formal e corporativa.',
      friendly: 'Reescreva de forma calorosa, amigável e acessível.',
      urgent: 'Reescreva de forma direta, firme e urgente.',
      persuasive: 'Reescreva de forma persuasiva e convincente.'
    }

    const systemPrompt = `Você é especialista em comunicação profissional.

Tom: ${tone.toUpperCase()}
Instrução: ${toneInstructions[tone as keyof typeof toneInstructions]}

Reescreva APENAS o texto abaixo, sem explicações:

${prompt}`

    // Fazer requisição COMPLETA (sem streaming por enquanto)
    const completion = await groq.chat.completions.create({
      model: 'llama-3.3-70b-versatile',
      messages: [{ role: 'user', content: systemPrompt }],
      temperature: 0.7,
      max_tokens: 1000,
    })

    const result = completion.choices[0]?.message?.content || 'Erro ao gerar resposta'

    return new Response(result, {
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
      },
    })

  } catch (error: any) {
    console.error('Erro:', error)
    return new Response(
      JSON.stringify({ error: error.message }), 
      { 
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      }
    )
  }
}
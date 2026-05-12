import { NextRequest, NextResponse } from 'next/server'

// Singleton ZAI instance for reuse
let zaiInstance: any = null

async function getZAI() {
  if (!zaiInstance) {
    const ZAI = (await import('z-ai-web-dev-sdk')).default
    zaiInstance = await ZAI.create()
  }
  return zaiInstance
}

// Split text into chunks respecting sentence boundaries, max ~950 chars (buffer from 1024 limit)
function splitTextIntoChunks(text: string, maxLength = 950): string[] {
  const chunks: string[] = []
  // Try to split on sentence boundaries first
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text]

  let currentChunk = ''
  for (const sentence of sentences) {
    if ((currentChunk + sentence).length <= maxLength) {
      currentChunk += sentence
    } else {
      if (currentChunk) chunks.push(currentChunk.trim())
      // If a single sentence is too long, split it further
      if (sentence.length > maxLength) {
        const words = sentence.split(' ')
        let wordChunk = ''
        for (const word of words) {
          if ((wordChunk + ' ' + word).length <= maxLength) {
            wordChunk = wordChunk ? wordChunk + ' ' + word : word
          } else {
            if (wordChunk) chunks.push(wordChunk.trim())
            wordChunk = word
          }
        }
        currentChunk = wordChunk
      } else {
        currentChunk = sentence
      }
    }
  }
  if (currentChunk) chunks.push(currentChunk.trim())

  return chunks.filter(c => c.length > 0)
}

export async function POST(req: NextRequest) {
  try {
    const { text, voice = 'jam', speed = 1.0 } = await req.json()

    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return NextResponse.json({ error: 'Text is required' }, { status: 400 })
    }

    // Validate speed
    const validSpeed = Math.max(0.5, Math.min(2.0, Number(speed) || 1.0))

    const zai = await getZAI()

    // Split long text into chunks
    const chunks = splitTextIntoChunks(text.trim())

    if (chunks.length === 0) {
      return NextResponse.json({ error: 'No valid text to speak' }, { status: 400 })
    }

    // If only one chunk, return audio directly
    if (chunks.length === 1) {
      const response = await zai.audio.tts.create({
        input: chunks[0],
        voice,
        speed: validSpeed,
        response_format: 'mp3',
        stream: false,
      })

      const arrayBuffer = await response.arrayBuffer()
      const buffer = Buffer.from(new Uint8Array(arrayBuffer))

      return new NextResponse(buffer, {
        status: 200,
        headers: {
          'Content-Type': 'audio/mpeg',
          'Content-Length': buffer.length.toString(),
          'Cache-Control': 'no-cache',
        },
      })
    }

    // For multiple chunks, generate audio for each and combine
    // Since we can't easily combine MP3 files on the server without extra deps,
    // we'll return the first chunk and let the client request subsequent chunks
    // Actually, let's use WAV format which is easier to concatenate
    const audioBuffers: Buffer[] = []

    for (const chunk of chunks) {
      const response = await zai.audio.tts.create({
        input: chunk,
        voice,
        speed: validSpeed,
        response_format: 'mp3',
        stream: false,
      })

      const arrayBuffer = await response.arrayBuffer()
      audioBuffers.push(Buffer.from(new Uint8Array(arrayBuffer)))
    }

    // Simple concatenation of MP3 data (works for playback in most browsers)
    const combinedBuffer = Buffer.concat(audioBuffers)

    return new NextResponse(combinedBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'audio/mpeg',
        'Content-Length': combinedBuffer.length.toString(),
        'Cache-Control': 'no-cache',
      },
    })
  } catch (error) {
    console.error('TTS API Error:', error)

    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'TTS generation failed',
      },
      { status: 500 }
    )
  }
}

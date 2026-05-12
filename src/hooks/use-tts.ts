'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import { useAppStore } from '@/store/app-store'

interface TTSState {
  isPlaying: boolean
  isLoading: boolean
  currentText: string | null
  error: string | null
}

/**
 * Hook for Text-to-Speech functionality.
 * Uses the z-ai-web-dev-sdk TTS API route on the backend.
 * Only works when TTS is enabled in settings.
 */
export function useTTS() {
  const { settings } = useAppStore()
  const ttsEnabled = settings.textToSpeech
  const ttsSpeed = settings.ttsSpeed ?? 1.0
  const ttsVoice = settings.ttsVoice ?? 'jam'

  const [state, setState] = useState<TTSState>({
    isPlaying: false,
    isLoading: false,
    currentText: null,
    error: null,
  })

  const audioRef = useRef<HTMLAudioElement | null>(null)
  const abortRef = useRef<AbortController | null>(null)

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
      if (abortRef.current) {
        abortRef.current.abort()
      }
    }
  }, [])

  const speak = useCallback(async (text: string) => {
    if (!ttsEnabled) return

    // Stop any currently playing audio
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
    if (abortRef.current) {
      abortRef.current.abort()
    }

    // Clean text for TTS - remove emojis, special chars
    const cleanText = text
      .replace(/[\u{1F600}-\u{1F64F}]/gu, '') // emoticons
      .replace(/[\u{1F300}-\u{1F5FF}]/gu, '') // misc symbols
      .replace(/[\u{1F680}-\u{1F6FF}]/gu, '') // transport & map
      .replace(/[\u{1F1E0}-\u{1F1FF}]/gu, '') // flags
      .replace(/[\u{2600}-\u{26FF}]/gu, '')   // misc symbols
      .replace(/[\u{2700}-\u{27BF}]/gu, '')   // dingbats
      .replace(/[•→←↑↓✓✗★☆]/g, '')
      .replace(/\s+/g, ' ')
      .trim()

    if (!cleanText) return

    const controller = new AbortController()
    abortRef.current = controller

    setState({ isPlaying: false, isLoading: true, currentText: text, error: null })

    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: cleanText,
          voice: ttsVoice,
          speed: ttsSpeed,
        }),
        signal: controller.signal,
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: 'TTS request failed' }))
        throw new Error(errorData.error || 'TTS request failed')
      }

      const audioBlob = await response.blob()
      const audioUrl = URL.createObjectURL(audioBlob)

      const audio = new Audio(audioUrl)
      audioRef.current = audio

      audio.onended = () => {
        setState(prev => ({ ...prev, isPlaying: false, currentText: null }))
        URL.revokeObjectURL(audioUrl)
        audioRef.current = null
      }

      audio.onerror = () => {
        setState(prev => ({ ...prev, isPlaying: false, isLoading: false, error: 'Audio playback failed' }))
        URL.revokeObjectURL(audioUrl)
        audioRef.current = null
      }

      await audio.play()
      setState({ isPlaying: true, isLoading: false, currentText: text, error: null })
    } catch (err: any) {
      if (err.name === 'AbortError') return // cancelled, ignore
      console.error('TTS Error:', err)
      setState({ isPlaying: false, isLoading: false, currentText: null, error: err.message || 'TTS failed' })
    }
  }, [ttsEnabled, ttsVoice, ttsSpeed])

  const stop = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current = null
    }
    if (abortRef.current) {
      abortRef.current.abort()
    }
    setState({ isPlaying: false, isLoading: false, currentText: null, error: null })
  }, [])

  const toggle = useCallback((text: string) => {
    if (state.isPlaying && state.currentText === text) {
      stop()
    } else {
      speak(text)
    }
  }, [state.isPlaying, state.currentText, speak, stop])

  return {
    ...state,
    speak,
    stop,
    toggle,
    ttsEnabled,
  }
}

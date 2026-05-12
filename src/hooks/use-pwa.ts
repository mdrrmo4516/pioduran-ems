'use client'

import { useState, useEffect, useCallback, useRef, useSyncExternalStore } from 'react'

interface PWAState {
  isInstallable: boolean
  isInstalled: boolean
}

/**
 * Hook for Progressive Web App functionality.
 * Handles install prompt detection, online/offline status, and service worker registration.
 */
export function usePWA() {
  const [state, setState] = useState<PWAState>({
    isInstallable: false,
    isInstalled: false,
  })

  const deferredPromptRef = useRef<any>(null)

  // Online status via useSyncExternalStore (avoids setState in effect)
  const isOnline = useSyncExternalStore(
    (callback) => {
      window.addEventListener('online', callback)
      window.addEventListener('offline', callback)
      return () => {
        window.removeEventListener('online', callback)
        window.removeEventListener('offline', callback)
      }
    },
    () => (typeof window !== 'undefined' ? navigator.onLine : true),
    () => true // server snapshot
  )

  // Install function
  const handleInstall = useCallback(async () => {
    const prompt = deferredPromptRef.current
    if (!prompt) return

    try {
      await prompt.prompt()
      const { outcome } = await prompt.userChoice

      if (outcome === 'accepted') {
        console.log('[PWA] User accepted the install prompt')
      }

      deferredPromptRef.current = null
      setState((prev) => ({
        ...prev,
        isInstallable: false,
      }))
    } catch (error) {
      console.warn('[PWA] Install prompt failed:', error)
    }
  }, [])

  // Register service worker
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!('serviceWorker' in navigator)) return

    const registerSW = async () => {
      try {
        const registration = await navigator.serviceWorker.register('/sw.js', {
          scope: '/',
        })

        // Check for updates periodically
        setInterval(() => {
          registration.update().catch(() => {})
        }, 60 * 60 * 1000)

        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing
          if (newWorker) {
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                console.log('[PWA] New version available')
              }
            })
          }
        })

        console.log('[PWA] Service Worker registered')
      } catch (error) {
        console.warn('[PWA] Service Worker registration failed:', error)
      }
    }

    registerSW()
  }, [])

  // Check if already installed (standalone mode) — computed once during initial render
  const [isInstalledInitial] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(display-mode: standalone)').matches ||
      (window.navigator as any).standalone === true
  })

  // Handle install prompt
  useEffect(() => {
    if (typeof window === 'undefined') return

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault()
      deferredPromptRef.current = e
      setState((prev) => ({
        ...prev,
        isInstallable: true,
      }))
    }

    const handleAppInstalled = () => {
      deferredPromptRef.current = null
      setState((prev) => ({
        ...prev,
        isInstallable: false,
        isInstalled: true,
      }))
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    window.addEventListener('appinstalled', handleAppInstalled)

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
      window.removeEventListener('appinstalled', handleAppInstalled)
    }
  }, [])

  return {
    ...state,
    isInstalled: state.isInstalled || isInstalledInitial,
    isOnline,
    installPrompt: state.isInstallable ? handleInstall : null,
  }
}

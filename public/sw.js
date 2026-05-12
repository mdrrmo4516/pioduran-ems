/// <reference lib="webworker" />

const CACHE_NAME = 'ems-ncii-v2'
const STATIC_CACHE = 'ems-ncii-static-v2'
const DYNAMIC_CACHE = 'ems-ncii-dynamic-v2'

// Core static assets to cache on install
const STATIC_ASSETS = [
  '/',
  '/manifest.json',
  '/pio-duran-ems-logo.png',
  '/offline.html',
  // PWA icons
  '/icons/icon-72x72.png',
  '/icons/icon-96x96.png',
  '/icons/icon-128x128.png',
  '/icons/icon-144x144.png',
  '/icons/icon-152x152.png',
  '/icons/icon-192x192.png',
  '/icons/icon-384x384.png',
  '/icons/icon-512x512.png',
]

// Routes that should be served from cache when offline
const CACHE_FIRST_ROUTES = [
  '/equipment/',
  '/icons/',
]

// Install event - cache static assets
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(STATIC_CACHE).then((cache) => {
      console.log('[SW] Caching static assets')
      return cache.addAll(STATIC_ASSETS).catch((err) => {
        console.warn('[SW] Some static assets failed to cache:', err)
        // Cache what we can
        return Promise.allSettled(
          STATIC_ASSETS.map((url) => cache.add(url).catch(() => null))
        )
      })
    })
  )
  // Activate immediately without waiting
  self.skipWaiting()
})

// Activate event - clean up old caches
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== STATIC_CACHE && name !== DYNAMIC_CACHE)
          .map((name) => {
            console.log('[SW] Deleting old cache:', name)
            return caches.delete(name)
          })
      )
    })
  )
  // Take control of all clients immediately
  self.clients.claim()
})

// Fetch event - serve from cache, fallback to network
self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)

  // Skip non-GET requests
  if (request.method !== 'GET') return

  // Skip chrome-extension and other non-http requests
  if (!url.protocol.startsWith('http')) return

  // Skip API calls (they need fresh data)
  if (url.pathname.startsWith('/api/')) {
    // For API calls, try network first, fall back to cache
    event.respondWith(
      fetch(request)
        .then((response) => {
          // Cache successful API responses for offline use
          if (response.ok) {
            const cloned = response.clone()
            caches.open(DYNAMIC_CACHE).then((cache) => {
              cache.put(request, cloned)
            })
          }
          return response
        })
        .catch(() => {
          return caches.match(request)
        })
    )
    return
  }

  // For navigation requests (HTML pages), use network-first strategy
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          // Cache the response
          const cloned = response.clone()
          caches.open(DYNAMIC_CACHE).then((cache) => {
            cache.put(request, cloned)
          })
          return response
        })
        .catch(() => {
          // Network failed, try cache
          return caches.match(request).then((cached) => {
            if (cached) return cached
            // If no cache, show offline page
            return caches.match('/offline.html')
          })
        })
    )
    return
  }

  // For static assets (images, CSS, JS, fonts), use cache-first strategy
  if (
    url.pathname.match(/\.(js|css|png|jpg|jpeg|gif|svg|ico|woff2?|ttf|eot)$/) ||
    CACHE_FIRST_ROUTES.some((route) => url.pathname.startsWith(route))
  ) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) {
          // Return cached, but also update cache in background
          fetch(request).then((response) => {
            if (response.ok) {
              caches.open(STATIC_CACHE).then((cache) => {
                cache.put(request, response)
              })
            }
          }).catch(() => {})
          return cached
        }
        // Not in cache, fetch from network
        return fetch(request).then((response) => {
          if (response.ok) {
            const cloned = response.clone()
            caches.open(STATIC_CACHE).then((cache) => {
              cache.put(request, cloned)
            })
          }
          return response
        }).catch(() => {
          // For images that fail, return a transparent 1x1 pixel
          if (url.pathname.match(/\.(png|jpg|jpeg|gif|svg)$/)) {
            return new Response(
              '<svg xmlns="http://www.w3.org/2000/svg" width="1" height="1"/>',
              { headers: { 'Content-Type': 'image/svg+xml' } }
            )
          }
          return new Response('', { status: 408, statusText: 'Offline' })
        })
      })
    )
    return
  }

  // Default: network first, cache fallback
  event.respondWith(
    fetch(request)
      .then((response) => {
        if (response.ok) {
          const cloned = response.clone()
          caches.open(DYNAMIC_CACHE).then((cache) => {
            cache.put(request, cloned)
          })
        }
        return response
      })
      .catch(() => {
        return caches.match(request).then((cached) => {
          return cached || new Response('', { status: 408, statusText: 'Offline' })
        })
      })
  )
})

// Listen for messages from the app
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting()
  }
  if (event.data && event.data.type === 'CACHE_URLS') {
    const urls = event.data.urls
    caches.open(DYNAMIC_CACHE).then((cache) => {
      cache.addAll(urls).catch(() => {})
    })
  }
})

import { useState, useCallback, useRef } from 'react'

export function useCamera() {
  const [photo, setPhoto] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isCapturing, setIsCapturing] = useState(false)
  const streamRef = useRef<MediaStream | null>(null)
  const videoRef = useRef<HTMLVideoElement | null>(null)

  const startCamera = useCallback(async () => {
    try {
      setError(null)
      setIsCapturing(true)
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'user', width: 640, height: 480 },
      })
      streamRef.current = stream
      return stream
    } catch {
      setError('Camera not available')
      setIsCapturing(false)
      return null
    }
  }, [])

  const capture = useCallback((video: HTMLVideoElement) => {
    const canvas = document.createElement('canvas')
    canvas.width = video.videoWidth || 640
    canvas.height = video.videoHeight || 480
    const ctx = canvas.getContext('2d')
    if (!ctx) return null

    // Mirror the selfie
    ctx.translate(canvas.width, 0)
    ctx.scale(-1, 1)
    ctx.drawImage(video, 0, 0)

    const dataUrl = canvas.toDataURL('image/png')
    setPhoto(dataUrl)
    setIsCapturing(false)

    // Stop the stream
    streamRef.current?.getTracks().forEach((t) => t.stop())
    streamRef.current = null

    return dataUrl
  }, [])

  const stopCamera = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop())
    streamRef.current = null
    setIsCapturing(false)
  }, [])

  return { photo, error, isCapturing, startCamera, capture, stopCamera, videoRef }
}

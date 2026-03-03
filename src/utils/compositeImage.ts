export function compositeSelfieBadge(
  selfieDataUrl: string,
  width = 800,
  height = 800
): Promise<string> {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = height
    const ctx = canvas.getContext('2d')!

    // Desert gradient background
    const grad = ctx.createLinearGradient(0, 0, 0, height)
    grad.addColorStop(0, '#87CEEB')
    grad.addColorStop(0.4, '#E8D5B7')
    grad.addColorStop(1, '#C4A265')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, width, height)

    // Desert dunes
    ctx.fillStyle = '#D4A960'
    ctx.beginPath()
    ctx.moveTo(0, height * 0.6)
    ctx.quadraticCurveTo(width * 0.25, height * 0.5, width * 0.5, height * 0.6)
    ctx.quadraticCurveTo(width * 0.75, height * 0.7, width, height * 0.55)
    ctx.lineTo(width, height)
    ctx.lineTo(0, height)
    ctx.fill()

    // Ancient pillars silhouette
    ctx.fillStyle = '#B8860B40'
    ctx.fillRect(width * 0.08, height * 0.25, 30, height * 0.35)
    ctx.fillRect(width * 0.85, height * 0.3, 30, height * 0.3)

    // Sun
    ctx.beginPath()
    ctx.arc(width * 0.8, height * 0.15, 50, 0, Math.PI * 2)
    ctx.fillStyle = '#FFD70080'
    ctx.fill()

    // Load selfie
    const img = new Image()
    img.onload = () => {
      // Circular mask for selfie
      const selfieSize = 280
      const sx = (width - selfieSize) / 2
      const sy = height * 0.25

      ctx.save()
      ctx.beginPath()
      ctx.arc(sx + selfieSize / 2, sy + selfieSize / 2, selfieSize / 2, 0, Math.PI * 2)
      ctx.clip()
      ctx.drawImage(img, sx, sy, selfieSize, selfieSize)
      ctx.restore()

      // Ring around selfie
      ctx.beginPath()
      ctx.arc(sx + selfieSize / 2, sy + selfieSize / 2, selfieSize / 2 + 4, 0, Math.PI * 2)
      ctx.strokeStyle = '#FFD700'
      ctx.lineWidth = 6
      ctx.stroke()

      // Badge text
      ctx.fillStyle = '#FFFFFF'
      ctx.font = 'bold 36px Fredoka, sans-serif'
      ctx.textAlign = 'center'
      ctx.fillText('⭐ Time Explorer ⭐', width / 2, height * 0.75)

      ctx.font = '24px Nunito, sans-serif'
      ctx.fillStyle = '#FFF8F0'
      ctx.fillText('Al Ain Museum', width / 2, height * 0.82)

      ctx.font = '18px Nunito, sans-serif'
      ctx.fillStyle = '#FFD700'
      ctx.fillText('#AlAinMuseum #TimeExplorer', width / 2, height * 0.9)

      resolve(canvas.toDataURL('image/png'))
    }
    img.onerror = () => {
      resolve(canvas.toDataURL('image/png'))
    }
    img.src = selfieDataUrl
  })
}

import { useEffect, useRef } from 'react'
import { useTheme } from '../context/ThemeContext'
import { useSeason } from '../context/SeasonContext'

interface Particle {
  x: number
  y: number
  size: number
  vx: number
  vy: number
  angle: number
  spin: number
  swayPhase: number
  swaySpeed: number
  swayAmp: number
  alpha: number
  color: string
}

const SPRING_COLORS = ['#f2b5c0', '#e89ba9', '#f7cfd6', '#e6a8b5']
const AUTUMN_COLORS = ['#c95c4e', '#d4843e', '#c79d42', '#b86342']

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function rand(min: number, max: number): number {
  return min + Math.random() * (max - min)
}

export function SeasonalEffect() {
  const { theme } = useTheme()
  const { season, enabled } = useSeason()
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!enabled) return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let rafId = 0
    let lastTime = performance.now()

    const resize = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const createParticle = (initial = false): Particle => {
      if (season === 'winter') {
        return {
          x: rand(0, width),
          y: initial ? rand(0, height) : rand(-24, -4),
          size: rand(1.8, 4.4),
          vx: rand(-8, 12),
          vy: rand(18, 42),
          angle: rand(0, Math.PI * 2),
          spin: rand(-0.6, 0.6),
          swayPhase: rand(0, Math.PI * 2),
          swaySpeed: rand(0.6, 1.4),
          swayAmp: rand(8, 22),
          alpha: theme === 'dark' ? rand(0.32, 0.72) : rand(0.35, 0.62),
          color: theme === 'dark' ? '#f3efe9' : '#94a8bd',
        }
      }

      if (season === 'spring') {
        return {
          x: rand(0, width),
          y: initial ? rand(0, height) : rand(-30, -6),
          size: rand(4.5, 8.5),
          vx: rand(10, 26),
          vy: rand(22, 46),
          angle: rand(0, Math.PI * 2),
          spin: rand(-1.4, 1.4),
          swayPhase: rand(0, Math.PI * 2),
          swaySpeed: rand(1.0, 2.0),
          swayAmp: rand(16, 36),
          alpha: theme === 'dark' ? rand(0.45, 0.75) : rand(0.5, 0.8),
          color: pick(SPRING_COLORS),
        }
      }

      if (season === 'autumn') {
        return {
          x: rand(0, width),
          y: initial ? rand(0, height) : rand(-32, -8),
          size: rand(5.5, 10),
          vx: rand(8, 24),
          vy: rand(24, 48),
          angle: rand(0, Math.PI * 2),
          spin: rand(-1.6, 1.6),
          swayPhase: rand(0, Math.PI * 2),
          swaySpeed: rand(0.9, 1.8),
          swayAmp: rand(20, 42),
          alpha: theme === 'dark' ? rand(0.48, 0.78) : rand(0.48, 0.76),
          color: pick(AUTUMN_COLORS),
        }
      }

      // summer: fireflies / gentle sun motes
      return {
        x: rand(0, width),
        y: initial ? rand(0, height) : height + rand(6, 24),
        size: rand(2.2, 4.2),
        vx: rand(-10, 10),
        vy: rand(-22, -10),
        angle: rand(0, Math.PI * 2),
        spin: 0,
        swayPhase: rand(0, Math.PI * 2),
        swaySpeed: rand(1.0, 2.2),
        swayAmp: rand(12, 26),
        alpha: rand(0.25, 0.65),
        color: theme === 'dark' ? '#d9df7a' : '#c99b3b',
      }
    }

    resize()
    const count = Math.max(16, Math.min(34, Math.floor(width / 46)))
    const particles: Particle[] = Array.from({ length: count }, () => createParticle(true))

    const drawParticle = (p: Particle) => {
      ctx.save()
      ctx.translate(p.x, p.y)

      if (season === 'winter') {
        ctx.globalAlpha = p.alpha
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.arc(0, 0, p.size, 0, Math.PI * 2)
        ctx.fill()
      } else if (season === 'spring') {
        ctx.rotate(p.angle)
        ctx.globalAlpha = p.alpha
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.moveTo(0, -p.size * 0.6)
        ctx.bezierCurveTo(p.size * 0.7, -p.size * 0.6, p.size * 0.7, p.size * 0.6, 0, p.size * 0.7)
        ctx.bezierCurveTo(-p.size * 0.7, p.size * 0.6, -p.size * 0.7, -p.size * 0.6, 0, -p.size * 0.6)
        ctx.fill()
      } else if (season === 'autumn') {
        ctx.rotate(p.angle)
        ctx.globalAlpha = p.alpha
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.moveTo(0, -p.size * 0.75)
        ctx.quadraticCurveTo(p.size * 0.65, 0, 0, p.size * 0.75)
        ctx.quadraticCurveTo(-p.size * 0.65, 0, 0, -p.size * 0.75)
        ctx.fill()
      } else {
        // summer glowing firefly
        const pulse = 0.45 + 0.55 * Math.sin(p.swayPhase * 1.4)
        ctx.globalAlpha = p.alpha * pulse
        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size * 2.8)
        grad.addColorStop(0, p.color)
        grad.addColorStop(1, 'transparent')
        ctx.fillStyle = grad
        ctx.beginPath()
        ctx.arc(0, 0, p.size * 2.8, 0, Math.PI * 2)
        ctx.fill()
      }

      ctx.restore()
    }

    const tick = (now: number) => {
      rafId = window.requestAnimationFrame(tick)
      if (document.hidden) {
        lastTime = now
        return
      }
      const dt = Math.min((now - lastTime) / 1000, 0.05)
      lastTime = now

      ctx.clearRect(0, 0, width, height)

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.swayPhase += p.swaySpeed * dt
        p.x += (p.vx + Math.sin(p.swayPhase) * p.swayAmp) * dt
        p.y += p.vy * dt
        p.angle += p.spin * dt

        drawParticle(p)

        const outBottom = season !== 'summer' && p.y > height + 30
        const outTop = season === 'summer' && p.y < -30
        if (outBottom || outTop) {
          particles[i] = createParticle(false)
        } else if (p.x > width + 30) {
          p.x = -24
        } else if (p.x < -30) {
          p.x = width + 24
        }
      }
    }

    rafId = window.requestAnimationFrame(tick)
    window.addEventListener('resize', resize)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [season, enabled, theme])

  if (!enabled) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30"
    />
  )
}

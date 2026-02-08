"use client"

import { useEffect, useState } from "react"

interface Particle {
  id: number
  x: number
  y: number
  size: number
  emoji: string
  duration: number
  delay: number
}

export function Celebration() {
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    const emojis = ["♥", "💕", "💍", "✨", "💖", "💗", "💘", "🥰"]
    const generated: Particle[] = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 24 + 16,
      emoji: emojis[Math.floor(Math.random() * emojis.length)],
      duration: Math.random() * 2 + 1,
      delay: Math.random() * 1.5,
    }))
    setParticles(generated)
  }, [])

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute animate-burst select-none"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            fontSize: `${p.size}px`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        >
          {p.emoji}
        </span>
      ))}

      <style jsx>{`
        @keyframes burst {
          0% {
            transform: scale(0) rotate(0deg);
            opacity: 0;
          }
          50% {
            transform: scale(1.3) rotate(180deg);
            opacity: 1;
          }
          100% {
            transform: scale(1) rotate(360deg);
            opacity: 0.8;
          }
        }
        .animate-burst {
          animation: burst ease-out forwards;
        }
      `}</style>
    </div>
  )
}

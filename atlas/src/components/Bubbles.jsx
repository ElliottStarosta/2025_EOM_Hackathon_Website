import React, { useMemo } from 'react'

export default function Bubbles() {
  const bubbles = useMemo(() => (
    Array.from({ length: 18 }, (_, i) => ({
      id:    i,
      size:  Math.random() * 18 + 6,
      left:  Math.random() * 100,
      dur:   Math.random() * 10 + 10,
      delay: Math.random() * 15,
      top:   Math.random() * 100,
    }))
  ), [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {bubbles.map(b => (
        <div
          key={b.id}
          className="absolute rounded-full bubble-float"
          style={{
            width:  b.size,
            height: b.size,
            left:   `${b.left}%`,
            top:    `${b.top}%`,
            '--dur':   `${b.dur}s`,
            '--delay': `${b.delay}s`,
            background: 'radial-gradient(circle at 35% 30%, rgba(255,255,255,0.6), transparent 60%)',
            border: '1px solid rgba(125,211,252,0.35)',
          }}
        />
      ))}
    </div>
  )
}
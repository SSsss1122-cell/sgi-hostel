'use client'

import { useRef } from 'react'

export default function LiquidGlass({ children, className = '', radius = '28px', ...rest }) {
  const ref = useRef(null)

  const handleMove = (e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    el.style.setProperty('--mx', `${x}%`)
    el.style.setProperty('--my', `${y}%`)
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      className={`liquid-glass ${className}`}
      style={{ '--glass-radius': radius, ...rest.style }}
      {...rest}
    >
      <span className="liquid-glass__bevel" aria-hidden="true" />
      <span className="liquid-glass__shine" aria-hidden="true" />
      <div className="relative z-10">{children}</div>
    </div>
  )
}
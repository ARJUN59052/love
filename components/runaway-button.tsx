"use client"

import React from "react"

import { useCallback, useRef, useState } from "react"

export function RunawayButton() {
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [position, setPosition] = useState<{ x: number; y: number } | null>(null)

  const moveButton = useCallback(() => {
    if (!buttonRef.current) return

    const button = buttonRef.current
    const buttonRect = button.getBoundingClientRect()

    // Use visualViewport for accurate dimensions on mobile (accounts for browser chrome, keyboard, etc.)
    const vw = window.visualViewport?.width ?? window.innerWidth
    const vh = window.visualViewport?.height ?? window.innerHeight
    const offsetLeft = window.visualViewport?.offsetLeft ?? 0
    const offsetTop = window.visualViewport?.offsetTop ?? 0

    // Safe margin so button never touches edges or hides behind notches/rounded corners
    const safeMargin = 24

    const minX = offsetLeft + safeMargin
    const minY = offsetTop + safeMargin
    const maxX = offsetLeft + vw - buttonRect.width - safeMargin
    const maxY = offsetTop + vh - buttonRect.height - safeMargin

    // Clamp so button is always fully visible
    const newX = Math.min(Math.max(Math.random() * maxX, minX), maxX)
    const newY = Math.min(Math.max(Math.random() * maxY, minY), maxY)

    setPosition({ x: newX, y: newY })
  }, [])

  const handleTouch = useCallback(
    (e: React.TouchEvent) => {
      e.preventDefault() // Prevent ghost clicks on mobile
      moveButton()
    },
    [moveButton],
  )

  return (
    <button
      ref={buttonRef}
      onMouseEnter={moveButton}
      onTouchStart={handleTouch}
      onClick={moveButton}
      className="select-none rounded-full bg-secondary px-6 py-3 text-base font-semibold text-secondary-foreground shadow-lg transition-all duration-300 ease-out will-change-transform hover:scale-105 sm:px-8 sm:py-4 sm:text-lg"
      style={
        position
          ? {
              position: "fixed",
              left: `${position.x}px`,
              top: `${position.y}px`,
              zIndex: 50,
              transition: "left 0.3s ease-out, top 0.3s ease-out",
            }
          : {}
      }
    >
      {"No"}
    </button>
  )
}

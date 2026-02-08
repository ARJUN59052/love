"use client"

import { useState } from "react"
import { FloatingHearts } from "@/components/floating-hearts"
import { RunawayButton } from "@/components/runaway-button"
import { Celebration } from "@/components/celebration"

export function Proposal() {
  const [accepted, setAccepted] = useState(false)

  return (
    <main className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-4 py-8 sm:py-12">
      {/* Romantic gradient background */}
      <div
        className="fixed inset-0 -z-10"
        style={{
          background:
            "linear-gradient(135deg, hsl(340, 60%, 96%) 0%, hsl(330, 70%, 92%) 30%, hsl(270, 40%, 92%) 60%, hsl(346, 60%, 94%) 100%)",
        }}
      />

      {/* Floating hearts in the background */}
      <FloatingHearts />

      {/* Celebration burst when accepted */}
      {accepted && <Celebration />}

      {/* Main content card */}
      <div className="relative z-10 mx-auto flex w-full max-w-md flex-col items-center gap-4 rounded-3xl bg-card/80 px-5 py-8 text-center shadow-2xl backdrop-blur-sm sm:max-w-lg sm:gap-6 sm:px-8 sm:py-12 md:px-12 md:py-16">
        {!accepted ? (
          <>
            {/* Heart icon */}
            <div className="text-5xl leading-none sm:text-6xl" aria-hidden="true">
              {"💕"}
            </div>

            {/* Main heading */}
            <h1
              className="text-balance text-3xl font-bold tracking-tight text-primary sm:text-4xl md:text-5xl"
              style={{ fontFamily: "var(--font-cursive), cursive" }}
            >
              {"Will you be mine forever?"}
            </h1>

            {/* Subtitle */}
            <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
              {"Every moment with you feels like a beautiful dream. I can't imagine my life without you by my side."}
            </p>

            {/* Buttons */}
            <div className="mt-2 flex flex-wrap items-center justify-center gap-4 sm:mt-4">
              <button
                onClick={() => setAccepted(true)}
                className="rounded-full bg-primary px-6 py-3 text-base font-semibold text-primary-foreground shadow-lg transition-all duration-200 hover:scale-110 hover:shadow-xl active:scale-105 sm:px-8 sm:py-4 sm:text-lg"
              >
                {"Yes"}
              </button>

              <RunawayButton />
            </div>
          </>
        ) : (
          <>
            {/* Success state */}
            <div className="text-6xl leading-none sm:text-7xl" aria-hidden="true">
              {"💍"}
            </div>

            <h1
              className="text-balance text-3xl font-bold tracking-tight text-primary sm:text-4xl md:text-5xl"
              style={{ fontFamily: "var(--font-cursive), cursive" }}
            >
              {"Yay! I knew it!"}
            </h1>

            <p className="text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg md:text-xl">
              {"You just made me the happiest person in the entire universe! Together, forever and always."}
            </p>

            <div className="mt-2 flex gap-2 text-4xl" aria-hidden="true">
              <span className="animate-bounce">{"💖"}</span>
              <span className="animate-bounce" style={{ animationDelay: "0.1s" }}>
                {"💗"}
              </span>
              <span className="animate-bounce" style={{ animationDelay: "0.2s" }}>
                {"💘"}
              </span>
            </div>
          </>
        )}
      </div>
    </main>
  )
}

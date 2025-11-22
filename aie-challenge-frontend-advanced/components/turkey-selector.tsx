"use client"

import type React from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface TurkeySelectorProps {
  onSelect: (mood: string) => void
}

const TURKEY_MOODS = [
  "annoyed",
  "calm",
  "call for help",
  "confused",
  "over it",
  "patient",
  "surprised",
  "upset",
  "very annoyed",
] as const

export function TurkeySelector({ onSelect }: TurkeySelectorProps) {
  const getImagePath = (mood: string) => {
    return `/${mood}.png`
  }

  const formatMoodName = (mood: string) => {
    return mood
      .split(" ")
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(" ")
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ backgroundColor: "#fbffb9" }}>
      <Card className="w-full max-w-5xl border-4" style={{ borderColor: "#ec7357" }}>
        <CardHeader className="text-center space-y-4">
          <CardTitle className="text-4xl font-bold text-balance" style={{ color: "#754f44" }}>
            {"🦃 Which turkey do you feel like today? 🦃"}
          </CardTitle>
          <CardDescription className="text-lg text-pretty" style={{ color: "#754f44" }}>
            {"Click on the turkey that best represents your vibe!"}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4 md:gap-6">
            {TURKEY_MOODS.map((mood) => (
              <button
                key={mood}
                onClick={() => onSelect(mood)}
                className="group relative flex flex-col items-center overflow-hidden rounded-lg border-4 transition-all hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-offset-2"
                style={{
                  borderColor: "#ec7357",
                }}
              >
                <div className="relative w-full aspect-square overflow-hidden">
                  <img
                    src={getImagePath(mood)}
                    alt={`${formatMoodName(mood)} turkey`}
                    className="w-full h-full object-contain transition-transform group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors" />
                </div>
                <div
                  className="w-full py-2 px-3 text-center font-semibold text-lg"
                  style={{ color: "#754f44", backgroundColor: "#fbffb9" }}
                >
                  {formatMoodName(mood)}
                </div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}


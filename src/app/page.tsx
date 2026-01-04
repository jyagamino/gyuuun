"use client"

import { useState } from "react"
import { SetupPhase } from "@/components/game/SetupPhase"
import { GamePhase } from "@/components/game/GamePhase"
import { RevealPhase } from "@/components/game/RevealPhase"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { QuizData, GamePhase as GamePhaseType } from "@/types"
import { Search } from "lucide-react"

export default function Home() {
  const [phase, setPhase] = useState<GamePhaseType>("home")
  const [quizData, setQuizData] = useState<QuizData | null>(null)

  const handleGameStart = (osData: QuizData) => {
    setQuizData(osData)
    setPhase("game")
  }

  const handleNextGame = () => {
    setQuizData(null)
    setPhase("home") // Loop back to home
  }

  // Home Screen Component
  if (phase === "home") {
    return (
      <main className="flex min-h-screen items-center justify-center p-4 bg-gradient-to-br from-primary/20 via-background to-secondary/20">
        <Card className="w-full max-w-md border-0 shadow-xl bg-background/80 backdrop-blur-sm">
          <CardContent className="flex flex-col items-center justify-center p-12 space-y-8 text-center">
            <div className="bg-primary/10 p-6 rounded-full ring-8 ring-primary/5 animate-pulse">
              <Search className="w-16 h-16 text-primary" />
            </div>
            
            <div className="space-y-2">
              <h1 className="text-4xl font-black tracking-tighter bg-gradient-to-r from-primary to-emerald-600 bg-clip-text text-transparent">
                Macro Zoom
              </h1>
              <p className="text-muted-foreground text-lg font-medium">これ何でしょう？</p>
            </div>

            <Button 
              size="lg" 
              className="w-full text-lg h-14 font-bold rounded-xl shadow-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95"
              onClick={() => setPhase("setup")}
            >
              ゲームを始める
            </Button>
          </CardContent>
        </Card>
      </main>
    )
  }

  // Setup Phase
  if (phase === "setup") {
    return (
      <main className="h-[100dvh] bg-background">
        <SetupPhase 
          onStart={handleGameStart} 
          onBack={() => setPhase("home")} 
        />
      </main>
    )
  }

  // Game Phase
  if (phase === "game" && quizData) {
    return (
      <main className="h-[100dvh] bg-black">
        <GamePhase 
          data={quizData} 
          onReveal={() => setPhase("reveal")} 
        />
      </main>
    )
  }

  // Reveal Phase
  if (phase === "reveal" && quizData) {
    return (
      <main className="h-[100dvh] bg-black">
        <RevealPhase 
          data={quizData} 
          onNext={handleNextGame} 
        />
      </main>
    )
  }

  return null
}

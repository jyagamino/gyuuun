import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { QuizData } from '@/types'
import { RotateCw, CheckCircle2 } from 'lucide-react'
import { Card } from '@/components/ui/card'

interface RevealPhaseProps {
  data: QuizData
  onNext: () => void
}

export function RevealPhase({ data, onNext }: RevealPhaseProps) {
  const [showResult, setShowResult] = useState(false)

  // Start showing result after animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowResult(true)
    }, 2500) // Slightly before duration ends or matches duration
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="flex flex-col h-full bg-black relative overflow-hidden">
      {/* 
        Container for the image animation. 
        We use a relative container that matches the aspect ratio or fills screen.
        We attempt to replicate react-easy-crop's positioning.
        Cropper usually centers the image.
      */}
      <div className="flex-1 relative flex items-center justify-center overflow-hidden">
        <motion.div
          className="relative flex items-center justify-center"
          initial={{ 
            x: data.crop.x, 
            y: data.crop.y, 
            scale: data.zoom 
          }}
          animate={{ 
            x: 0, 
            y: 0, 
            scale: 1 
          }}
          transition={{ 
            duration: 3, 
            ease: [0.22, 1, 0.36, 1] // Custom cubic-bezier for smooth slow reveal
          }}
          style={{
            // Ensure the div size doesn't constrain the image oddly during zoom, 
            // but effectively we want the image to be the size of the container?
            // react-easy-crop typically renders the image with object-contain within the container.
            // We'll mimic that.
            width: '100%',
            height: '100%',
          }}
        >
          {/* 
            Image should be contained. 
            Note: react-easy-crop uses a specific structure. 
            If exact match fails, we might see a jump.
            For a party game, a slight jump is acceptable if it's "close enough".
            But x/y in pixels should match perfectly if container size is identical.
          */}
          <img 
            src={data.imageSrc} 
            alt="Reveal" 
            className="max-w-full max-h-full object-contain pointer-events-none select-none"
            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          />
        </motion.div>
      </div>

      {/* Result Overlay */}
      {showResult && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute inset-x-0 bottom-0 p-6 pb-12 bg-gradient-to-t from-black/90 to-transparent flex flex-col items-center justify-end z-20 space-y-6"
        >
          <div className="text-center space-y-2">
             <span className="text-primary font-bold tracking-widest text-sm uppercase">Correct Answer</span>
             <h2 className="text-4xl font-extrabold text-white drop-shadow-md">{data.title}</h2>
          </div>

          <Button 
            onClick={onNext} 
            size="lg" 
            className="w-full max-w-xs h-14 text-lg font-bold bg-white text-black hover:bg-white/90"
          >
            <RotateCw className="w-5 h-5 mr-2" />
            次の問題を作る
          </Button>
        </motion.div>
      )}
    </div>
  )
}

import React from 'react'
import Cropper from 'react-easy-crop'
import { Button } from '@/components/ui/button'
import { QuizData } from '@/types'
import { Eye } from 'lucide-react'

interface GamePhaseProps {
  data: QuizData
  onReveal: () => void
}

export function GamePhase({ data, onReveal }: GamePhaseProps) {
  return (
    <div className="flex flex-col h-full relative">
      <div className="flex-1 relative bg-black overflow-hidden">
        {/* locked Cropper to show the zoomed state */}
        <Cropper
          image={data.imageSrc}
          crop={data.crop}
          zoom={data.zoom}
          aspect={9 / 16}
          onCropChange={() => {}} 
          onZoomChange={() => {}}
          // Disable all interactions
          showGrid={false}
          restrictPosition={true}
          style={{
             containerStyle: { pointerEvents: 'none' },
             cropAreaStyle: { border: 'none' } // Hide crop guide
          }}
        />
      </div>

      <div className="absolute bottom-12 left-0 right-0 px-8 flex justify-center z-10">
        <Button 
          onClick={onReveal}
          size="lg"
          className="w-full max-w-xs h-16 text-xl font-bold shadow-2xl animate-in slide-in-from-bottom-4 duration-500"
        >
          <Eye className="w-6 h-6 mr-2" />
          正解を見る
        </Button>
      </div>
    </div>
  )
}

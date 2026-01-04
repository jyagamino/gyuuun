import React, { useState, useCallback } from 'react'
import Cropper from 'react-easy-crop'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent } from '@/components/ui/card'
import { QuizData } from '@/types'
import { Upload, Image as ImageIcon, Play, RotateCcw } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SetupPhaseProps {
  onStart: (data: QuizData) => void
  onBack: () => void
}

export function SetupPhase({ onStart, onBack }: SetupPhaseProps) {
  const [imageSrc, setImageSrc] = useState<string | null>(null)
  const [title, setTitle] = useState('')
  const [crop, setCrop] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)

  const onFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0]
      const imageDataUrl = await readFile(file)
      setImageSrc(imageDataUrl)
    }
  }

  const readFile = (file: File): Promise<string> => {
    return new Promise((resolve) => {
      const reader = new FileReader()
      reader.addEventListener('load', () => resolve(reader.result as string))
      reader.readAsDataURL(file)
    })
  }

  const handleStart = () => {
    if (!imageSrc || !title) return
    onStart({
      id: crypto.randomUUID(),
      imageSrc,
      title,
      crop,
      zoom,
    })
  }

  return (
    <div className="flex flex-col h-full max-w-md mx-auto w-full space-y-4 p-4">
      <div className="flex items-center justify-between">
        <Button variant="ghost" size="icon" onClick={onBack}>
          <RotateCcw className="w-5 h-5" />
        </Button>
        <h2 className="text-xl font-bold">問題作成</h2>
        <div className="w-9" /> {/* Spacer */}
      </div>

      <Card className="flex-1 flex flex-col overflow-hidden">
        <CardContent className="p-0 flex-1 flex flex-col relative bg-muted/20">
          {!imageSrc ? (
            <label className="flex-1 flex flex-col items-center justify-center cursor-pointer hover:bg-muted/50 transition-colors m-4 border-2 border-dashed border-muted-foreground/25 rounded-xl">
              <div className="bg-primary/10 p-4 rounded-full mb-4">
                <Upload className="w-8 h-8 text-primary" />
              </div>
              <span className="text-muted-foreground font-medium">画像をアップロード</span>
              <input
                type="file"
                accept="image/*"
                onChange={onFileChange}
                className="hidden"
              />
            </label>
          ) : (
            <div className="relative flex-1 min-h-[300px] bg-black w-full overflow-hidden">
             {/* Container for Cropper must have relative position and fixed dimensions or flex-1 */}
              <Cropper
                image={imageSrc}
                crop={crop}
                zoom={zoom}
                aspect={9 / 16} // Or matches screen aspect, but party game usually portrait. Let's make it free or window aspect?
                // Per requirement: "Super zoom focus". Usually better if aspect matches screen or is free.
                // However, react-easy-crop works best with fixed aspect or restricted.
                // Let's stick to 9/16 (vertical phone) or just fill container.
                // If we want "What is this?", maybe a square or portrait crop is fine.
                // But wait, the user says "Setup screen... user 'pinches in' to fill screen".
                // I will use unrestricted aspect or just window size.
                // Actually, if we want the game screen to be fullscreen, we should crop to device aspect ratio if possible,
                // BUT we don't know the device aspect ratio exactly.
                // Best bet: Use dynamic aspect ratio or just cover. "object-fit: cover" behavior.
                // react-easy-crop has `objectFit="contain"` by default inside the crop area?
                // Let's set aspect={undefined} to allow free crop? No, we likely want to Lock the VIEWPORT to the screen size.
                // It's safer to use aspect={9/16} for mobile first design.
                onCropChange={setCrop}
                onZoomChange={setZoom}
                minZoom={1}
                maxZoom={15} // Allow super zoom!
              />
              
              <div className="absolute top-4 right-4 z-10 bg-black/50 text-white text-xs px-2 py-1 rounded backdrop-blur-sm pointer-events-none">
                ピンチ・ドラッグで<br/>超拡大だ！
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="space-y-4 pt-2">
        <div className="space-y-2">
          <label className="text-sm font-medium pl-1">正解を入力（例：タワシ）</label>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="正解を入力..."
            className="text-lg bg-background"
          />
        </div>

        <Button 
          className="w-full h-14 text-lg font-bold shadow-lg" 
          size="lg" 
          onClick={handleStart}
          disabled={!imageSrc || !title}
        >
          <Play className="w-5 h-5 mr-2 fill-current" />
          出題する
        </Button>
      </div>
    </div>
  )
}

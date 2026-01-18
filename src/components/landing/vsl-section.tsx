import Image from 'next/image'
import { PlaceHolderImages } from '@/lib/placeholder-images'
import { PlayCircle } from 'lucide-react'

export function VslSection() {
  const vslPlaceholder = PlaceHolderImages.find(p => p.id === 'vsl-placeholder');

  if (!vslPlaceholder) {
    return null;
  }

  return (
    <section id="vsl" className="py-12 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl shadow-primary/10 border border-border cursor-pointer group">
            <Image
              src={vslPlaceholder.imageUrl}
              alt={vslPlaceholder.description}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              data-ai-hint={vslPlaceholder.imageHint}
            />
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center transition-all duration-300 group-hover:bg-black/30">
              <PlayCircle className="w-20 h-20 text-primary/80 group-hover:text-primary transition-all duration-300 group-hover:scale-110" />
            </div>
          </div>
          <p className="mt-6 text-center text-muted-foreground">
            Assista ao vídeo para entender como 'O Despertar' pode transformar sua vida.
          </p>
        </div>
      </div>
    </section>
  )
}

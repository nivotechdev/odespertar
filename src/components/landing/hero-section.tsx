"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ShieldCheck, Zap, Gem, PlayCircle } from 'lucide-react'
import Image from 'next/image'

export function HeroSection() {
  const [showButton, setShowButton] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Convert Canva watch URL to a proper embed URL that can be autoplayed.
  const watchUrl = "https://www.canva.com/design/DAG_q5s9a88/rWTmL0G4NApCHzhkVi0VSA/watch";
  const embedUrl = watchUrl.replace("/watch", "/view") + "?embed";

  // Using the hero background as a placeholder thumbnail since we can't get one from Canva.
  const thumbnailUrl = "https://whfdrrdozhyavyflgaxo.supabase.co/storage/v1/object/public/img2/Whisk_165221341c2c226a2a24fc6498a404f5dr.jpeg";


  useEffect(() => {
    const timer = setTimeout(() => {
      setShowButton(true);
    }, 180000); // 3 minutes

    return () => clearTimeout(timer);
  }, []);

  const heroBgUrl = "https://whfdrrdozhyavyflgaxo.supabase.co/storage/v1/object/public/img2/Whisk_165221341c2c226a2a24fc6498a404f5dr.jpeg";

  return (
    <section className="relative pt-28 pb-24 md:pt-40 md:pb-32 text-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src={heroBgUrl}
          alt="Homem de costas olhando para o horizonte montanhoso"
          fill
          className="object-cover"
          data-ai-hint="man horizon mountains"
          priority
        />
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute inset-0 bg-hero-glow bg-no-repeat bg-top" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col items-center">
        <Badge variant="secondary" className="mb-4 bg-transparent text-foreground backdrop-blur-sm text-sm">
          O que acontece quando você acorda para sua vida?
        </Badge>
        <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground">
          como sair do automatico em 10 dias
          <span className="block text-primary text-2xl md:text-4xl lg:text-5xl mt-2">mesmo que você não tenha controle da sua vida</span>
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
          Veja a maneira para construir uma vida com mais disciplina, propósito e autoconfiança.
        </p>

        <div className="mt-8 max-w-4xl mx-auto w-full">
          <div className="relative aspect-video rounded-xl overflow-hidden shadow-2xl shadow-primary/10 border border-border group">
            {isPlaying ? (
              <iframe
                src={`${embedUrl}&autoplay=1`}
                title="Vídeo de Apresentação"
                className="absolute top-0 left-0 w-full h-full"
                allow="autoplay; fullscreen; picture-in-picture"
                allowFullScreen
              ></iframe>
            ) : (
              <button className="relative w-full h-full cursor-pointer" onClick={() => setIsPlaying(true)}>
                <Image
                  src={thumbnailUrl}
                  alt="Thumbnail do vídeo"
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                  <PlayCircle className="w-20 h-20 text-primary/80 group-hover:text-primary transition-all duration-300 group-hover:scale-110" />
                </div>
              </button>
            )}
          </div>
          <p className="mt-4 text-center text-sm text-muted-foreground">
            Assista ao vídeo para entender como 'O Despertar' pode transformar sua vida.
          </p>
        </div>

        {showButton && (
          <div className="mt-8">
            <div className="mb-6 text-2xl md:text-3xl font-bold">
              <span className="text-muted-foreground">de </span>
              <span className="text-red-500 line-through">R$147,90</span>
              <span className="text-muted-foreground"> por apenas </span>
              <span className="text-primary">R$19,90</span>
            </div>
            <div className="flex justify-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-8 py-6 rounded-full shadow-lg shadow-primary/20 transition-transform transform hover:scale-105" asChild>
                <a href="https://pay.kiwify.com.br/hPxzinR">GARANTIR MEU ACESSO AGORA</a>
              </Button>
            </div>
          </div>
        )}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 text-muted-foreground">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium">Compra segura</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium">Acesso imediato</span>
          </div>
          <div className="flex items-center gap-2">
            <Gem className="w-5 h-5 text-primary" />
            <span className="text-sm font-medium">Conteúdo exclusivo</span>
          </div>
        </div>
      </div>
    </section>
  )
}

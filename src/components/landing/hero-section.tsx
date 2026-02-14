"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ShieldCheck, Zap, Gem } from 'lucide-react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

export function HeroSection() {
  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowButton(true)
    }, 60000) // 1 minute

    return () => clearTimeout(timer)
  }, [])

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

        <div className="my-8">
          <Image
            src="https://fcukvizlaiabepwsjfjo.supabase.co/storage/v1/object/public/odespertar/Imagem/Design%20sem%20nome%20(11).png"
            alt="Mockup do produto O Despertar"
            width={500}
            height={500}
            className="max-w-full h-auto"
            data-ai-hint="product mockup"
          />
        </div>

        <div className={cn('transition-opacity duration-1000', showButton ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden')}>
          <div className="mt-8">
              <div className="flex justify-center">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-8 py-6 rounded-full shadow-lg shadow-primary/20 transition-transform transform hover:scale-105" asChild>
                  <a href="#cta">GARANTIR MEU ACESSO AGORA</a>
                </Button>
              </div>
          </div>
        </div>
        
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

"use client"

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { ShieldCheck, Zap, Gem } from 'lucide-react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

export function HeroSection() {
  const [showButton, setShowButton] = useState(true)

  const heroBgUrl = "https://fcukvizlaiabepwsjfjo.supabase.co/storage/v1/object/public/odespertar/Imagem/Design%20sem%20nome%20(13).png";

  return (
    <section className="relative flex flex-col justify-center pt-24 pb-20 md:pt-32 md:pb-20 text-center overflow-hidden" style={{minHeight: '90vh'}}>
      <div className="absolute inset-0 z-0">
        <Image
          src={heroBgUrl}
          alt="Capa do produto O Despertar"
          fill
          className="object-cover"
          data-ai-hint="book cover"
          priority
        />
        <div className="absolute inset-0 bg-background/70" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col items-center flex-grow">
        <div className="flex-shrink-0">
          <h1 className="font-headline text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-foreground pt-0">
            como sair do automatico em 10 dias
            <span className="block text-primary text-2xl md:text-3xl lg:text-4xl mt-2">mesmo que você não tenha controle da sua vida</span>
          </h1>
        </div>

        <div className="flex-shrink-0 mt-auto">
            <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground mb-8">
              Veja a maneira para construir uma vida com mais disciplina, propósito e autoconfiança.
            </p>
            <div className={cn('transition-opacity duration-1000', showButton ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden')}>
              <div className="flex justify-center">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-8 py-6 rounded-full shadow-lg shadow-primary/20 transition-transform transform hover:scale-105" asChild>
                  <a href="#cta">GARANTIR MEU ACESSO AGORA</a>
                </Button>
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
      </div>
    </section>
  )
}

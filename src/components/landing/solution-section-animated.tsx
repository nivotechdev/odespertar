"use client"

import { useState, useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'
import { CheckCircle2 } from 'lucide-react'

const benefits = [
  'Recupere a disciplina e o foco.',
  'Encontre clareza e um propósito de vida.',
  'Construa um corpo e mente resilientes.',
  'Assuma o controle total da sua realidade.',
]

export function SolutionSectionAnimated() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      {
        threshold: 0.1,
      }
    )

    const currentRef = sectionRef.current
    if (currentRef) {
      observer.observe(currentRef)
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef)
      }
    }
  }, [])

  return (
    <section
      id="solution"
      ref={sectionRef}
      className={cn(
        'py-12 md:py-24 bg-card/50 transition-all duration-700 ease-out',
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
      )}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">
            A Solução é um <span className="text-primary">Método Estruturado</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            O Despertar não é mais um curso motivacional. É um guia prático, passo a passo, para você reprogramar sua mente, corpo e espírito para a alta performance.
          </p>
        </div>
        <div className="mt-12 max-w-2xl mx-auto">
          <ul className="space-y-4">
            {benefits.map((benefit, index) => (
              <li key={index} className="flex items-start">
                <CheckCircle2 className="h-6 w-6 text-primary mr-3 mt-1 shrink-0" />
                <span className="text-lg text-foreground">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

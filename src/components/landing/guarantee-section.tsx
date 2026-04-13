import Image from 'next/image'
import { AnimatedSection } from '@/components/landing/animated-section'

export function GuaranteeSection() {
  return (
    <AnimatedSection id="guarantee" className="py-12 md:py-24 bg-card/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
          <div className="flex-shrink-0">
            <div className="relative w-32 h-32 md:w-40 md:h-40">
              <Image
                src="https://whfdrrdozhyavyflgaxo.supabase.co/storage/v1/object/sign/Despertar/Selo7DiasGarantia.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9jOWY1OGE2Ni03MDFhLTRhNDQtOWJhZC0zOGRkNmVkYTNhODAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJEZXNwZXJ0YXIvU2VsbzdEaWFzR2FyYW50aWEucG5nIiwiaWF0IjoxNzc2MTIwMDk1LCJleHAiOjMzMzEyMTIwMDk1fQ.Btkc0cMuTXTcYgp-GMU4neCgVqi4Xorc1Zfdh7qXl18"
                alt="Selo de garantia de 7 dias"
                fill
                className="object-contain"
              />
            </div>
          </div>
          <div>
            <h2 className="font-headline text-3xl md:text-4xl font-bold">
              Garantia <span className="text-primary">Incondicional</span>
            </h2>
            <p className="mt-4 max-w-xl text-lg text-muted-foreground">
              Você tem 7 dias para mergulhar no conteúdo. Se por qualquer motivo não ficar satisfeito, devolvemos 100% do seu dinheiro. Sem perguntas, sem burocracia. O risco é totalmente nosso.
            </p>
          </div>
        </div>
      </div>
    </AnimatedSection>
  )
}

import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import Image from 'next/image'
import { AnimatedSection } from '@/components/landing/animated-section'

export function CtaSection() {
  const ctaBgUrl = "https://whfdrrdozhyavyflgaxo.supabase.co/storage/v1/object/public/img2/Whisk_165221341c2c226a2a24fc6498a404f5dr.jpeg";

  return (
    <AnimatedSection id="cta" className="relative py-20 md:py-32 overflow-hidden">
       <div className="absolute inset-0 z-0">
        <Image
          src="https://whfdrrdozhyavyflgaxo.supabase.co/storage/v1/object/sign/Despertar/FundoFinal.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9jOWY1OGE2Ni03MDFhLTRhNDQtOWJhZC0zOGRkNmVkYTNhODAiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJEZXNwZXJ0YXIvRnVuZG9GaW5hbC5wbmciLCJpYXQiOjE3NzYxMjA1NDIsImV4cCI6MzMzMTIxMjA1NDJ9.PoY3YjdmJC0eCDdqgc9AW0OEwekD-TXbtF_S-DxkK-g"
          alt="Homem de costas olhando para o horizonte montanhoso"
          fill
          className="object-cover"
          data-ai-hint="man horizon mountains"
        />
        <div className="absolute inset-0 bg-background/80" />
      </div>

      <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
        <h2 className="font-headline text-3xl md:text-5xl font-bold tracking-tight text-foreground">
          Sua jornada de transformação <span className="text-primary">começa agora</span>.
        </h2>
        <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
          Não adie mais a vida que você merece. Aproveite a oferta especial e dê o primeiro passo para despertar seu verdadeiro potencial.
        </p>

        <div className="mt-8 mb-6">
          <div className="text-2xl md:text-3xl font-bold">
            <span className="text-muted-foreground">de </span>
            <span className="text-red-500 line-through">R$147,90</span>
            <span className="text-muted-foreground"> por apenas </span>
            <span className="text-primary">R$19,90</span>
          </div>
          <p className="mt-1 text-lg text-muted-foreground">ou 4x de 5,42</p>
        </div>
        
        <div className="flex justify-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-8 py-6 rounded-full shadow-lg shadow-primary/20 transition-transform transform hover:scale-105" asChild>
            <a href="https://pay.kiwify.com.br/hPxzinR">DESPERTAR AGORA</a>
          </Button>
        </div>
        <div className="mt-4">
          <Badge variant="secondary" className="bg-transparent text-muted-foreground">Vagas limitadas nesta condição especial</Badge>
        </div>
      </div>
    </AnimatedSection>
  )
}

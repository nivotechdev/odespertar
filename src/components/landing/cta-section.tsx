import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export function CtaSection() {
  return (
    <section id="cta" className="py-20 md:py-32 bg-gradient-to-t from-primary/10 to-background">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="font-headline text-3xl md:text-5xl font-bold tracking-tight text-foreground">
          Sua jornada de transformação <span className="text-primary">começa agora</span>.
        </h2>
        <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
          Não adie mais a vida que você merece. Aproveite a oferta especial e dê o primeiro passo para despertar seu verdadeiro potencial.
        </p>
        <div className="mt-8 flex justify-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-8 py-6 rounded-full shadow-lg shadow-primary/20 transition-transform transform hover:scale-105" asChild>
            <a href="https://pay.kiwify.com.br/hPxzinR">DESPERTAR AGORA</a>
          </Button>
        </div>
        <div className="mt-4">
          <Badge variant="secondary" className="bg-transparent text-muted-foreground">Vagas limitadas nesta condição especial</Badge>
        </div>
      </div>
    </section>
  )
}

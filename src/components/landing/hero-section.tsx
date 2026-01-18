import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { ShieldCheck, Zap, Gem } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative pt-48 pb-32 md:pt-64 md:pb-48 text-center bg-background overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background"></div>
      <div className="absolute -top-1/4 left-1/2 -translate-x-1/2 w-[200%] h-[150%] rounded-[100%] bg-primary/5 blur-[80px]"></div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 flex flex-col items-center">
        <Badge variant="secondary" className="mb-4 bg-transparent text-muted-foreground backdrop-blur-sm">
          O que acontece quando você acorda para sua vida?
        </Badge>
        <h1 className="font-headline text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground">
          Saia do automático e assuma <span className="text-primary">o controle da sua evolução</span>
        </h1>
        <p className="mt-6 max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground">
          Descubra o método passo a passo para construir uma vida com mais disciplina, propósito e autoconfiança inabalável.
        </p>
        <div className="mt-8 flex justify-center">
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg px-8 py-6 rounded-full shadow-lg shadow-primary/20 transition-transform transform hover:scale-105" asChild>
            <a href="#">GARANTIR MEU ACESSO AGORA</a>
          </Button>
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

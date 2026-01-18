import { ShieldCheck } from 'lucide-react'

export function GuaranteeSection() {
  return (
    <section id="guarantee" className="py-12 md:py-24 bg-card/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 rounded-xl bg-card border-border p-8 md:p-12 shadow-lg text-center md:text-left">
          <div className="flex-shrink-0">
            <div className="relative w-32 h-32 md:w-40 md:h-40">
                <ShieldCheck className="w-full h-full text-primary" strokeWidth={1}/>
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-0">
                    <span className="text-5xl md:text-6xl font-headline font-bold text-primary-foreground -mb-2">7</span>
                    <span className="text-sm font-bold tracking-widest text-primary-foreground">DIAS</span>
                </div>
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
    </section>
  )
}

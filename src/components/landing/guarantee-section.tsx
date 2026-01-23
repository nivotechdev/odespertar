export function GuaranteeSection() {
  return (
    <section id="guarantee" className="py-12 md:py-24 bg-card/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 text-center md:text-left">
          <div className="flex-shrink-0">
            <div className="w-32 h-32 md:w-40 md:h-40 flex items-center justify-center">
              <div
                className="relative w-full h-full flex flex-col items-center justify-center rounded-full border-4 border-primary bg-primary/10 p-2"
                aria-label="Selo de garantia de 7 dias"
              >
                <span className="font-headline font-bold text-6xl md:text-7xl text-primary -mb-2">7</span>
                <span className="text-[10px] md:text-xs text-center font-bold uppercase tracking-wider leading-tight text-foreground">
                  Selo de<br />Garantia
                </span>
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

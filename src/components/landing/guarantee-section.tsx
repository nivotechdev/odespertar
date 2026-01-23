import Image from 'next/image'

export function GuaranteeSection() {
  return (
    <section id="guarantee" className="py-12 md:py-24 bg-card/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center gap-8 rounded-xl bg-card border-border p-8 md:p-12 shadow-lg text-center md:text-left">
          <div className="flex-shrink-0">
            <div className="relative w-32 h-32 md:w-40 md:h-40">
              <Image
                src="https://i.pinimg.com/736x/eb/be/12/ebbe12cd4108d924df206a2f519d48b7.jpg"
                alt="Selo de garantia de 7 dias"
                fill
                className="object-contain"
                data-ai-hint="guarantee seal"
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
    </section>
  )
}

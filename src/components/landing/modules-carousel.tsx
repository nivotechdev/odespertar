"use client"

const modules = [
  'Rotina de Sucesso',
  'Sair do Automático',
  'Shape Lendário',
  'Autocontrole',
  'Confiança',
  'Mente Blindada',
  'Lei da Atração',
  'Instagram Atrativo',
]

const extendedModules = [...modules, ...modules]

export function ModulesCarousel() {
  return (
    <section id="modules" className="py-12 md:py-24 bg-card/50">
      <div className="container mx-auto text-center">
        <h2 className="font-headline text-3xl md:text-4xl font-bold">
          Cresça nas <span className="text-primary">principais esferas</span> da vida
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Uma jornada completa através de módulos transformadores.
        </p>
      </div>
      <div
        className="relative mt-12 w-full overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 20%, black 80%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 20%, black 80%, transparent)',
        }}
      >
        <div className="flex w-max animate-scroll hover:[animation-play-state:paused]">
          {extendedModules.map((module, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-64 mx-4"
            >
              <div className="bg-card border border-border rounded-xl p-6 h-40 text-center flex items-center justify-center">
                <h3 className="text-xl font-bold font-headline text-primary">{module}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

"use client"
import Image from 'next/image';
import * as React from 'react';

const modules = [
  { title: 'Rotina de Sucesso', src: 'https://i.pinimg.com/736x/ce/a2/72/cea2722cea42fa6da63811506c0a6aa5.jpg', hint: 'spiritual growth' },
  { title: 'Shape Lendário', src: 'https://i.pinimg.com/736x/cd/d5/52/cdd55271f0868edb1467fef8c45480d9.jpg', hint: 'legendary body' },
  { title: 'Autocontrole', src: 'https://i.pinimg.com/736x/c4/db/df/c4dbdf623441a37277d208924d1f5e6e.jpg', hint: 'self control' },
  { title: 'Confiança', src: 'https://i.pinimg.com/736x/7f/bd/6d/7fbd6de4933b4d7860c644ba1c42bec5.jpg', hint: 'wolf confidence' },
  { title: 'Mente Blindada', src: 'https://i.pinimg.com/736x/23/40/85/2340852e462f0e0caca41c54965689d4.jpg', hint: 'strong mind' },
  { title: 'Crescimento Espiritual', src: 'https://i.pinimg.com/736x/b9/15/1b/b9151bcf68cc0723a561d417696e1754.jpg', hint: 'success routine' },
  { title: 'Crescimento Financeiro', src: 'https://i.pinimg.com/736x/34/0d/c2/340dc2238b6b5101dd6726bb29590e20.jpg', hint: 'money growth' },
  { title: 'Foco Absoluto', src: 'https://i.pinimg.com/736x/ac/d7/36/acd736b58dd82d1565d63d677b02bc97.jpg', hint: 'absolute focus' },
  { title: 'Legado', src: 'https://i.pinimg.com/736x/80/8b/f4/808bf44525c3eac676ccdb6541e25c6f.jpg', hint: 'knight legacy' },
  { title: 'Paz Interior', src: 'https://i.pinimg.com/736x/1d/14/09/1d1409b7f1d792e424bd32ae2ce65129.jpg', hint: 'inner peace' },
  { title: 'Relacionamentos', src: 'https://i.pinimg.com/736x/d4/87/50/d4875097bcbeec4f4447418dfd1b7f75.jpg', hint: 'couple relationship' },
];

export function ModulesCarousel() {
  const duplicatedModules = [...modules, ...modules, ...modules, ...modules];

  return (
    <section id="modules" className="py-12 md:py-24 bg-background bg-carousel-glow bg-no-repeat bg-center">
      <div className="container mx-auto text-center">
        <h2 className="font-headline text-3xl md:text-4xl font-bold">
          Cresça nas <span className="text-primary">principais esferas</span> da vida
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Uma jornada completa através de módulos transformadores.
        </p>
      </div>
      <div
        className="w-full inline-flex flex-nowrap overflow-hidden mt-12 [mask-image:_linear-gradient(to_right,transparent_0,_black_250px,_black_calc(100%-250px),transparent_100%)]"
      >
        <ul className="flex items-center justify-center md:justify-start [&_li]:mx-8 animate-infinite-scroll">
          {duplicatedModules.map((module, index) => (
            <li key={`${module.title}-${index}`}>
              <div className="w-[450px]">
                  <Image
                    src={module.src}
                    alt={module.title}
                    width={450}
                    height={700}
                    className="rounded-xl object-cover"
                    data-ai-hint={module.hint}
                  />
                </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

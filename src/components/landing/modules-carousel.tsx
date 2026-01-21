"use client"
import Image from 'next/image';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

const modules = [
  { title: 'Rotina de Sucesso', src: 'https://i.pinimg.com/736x/b9/15/1b/b9151bcf68cc0723a561d417696e1754.jpg', hint: 'success routine' },
  { title: 'Fora do Automático', src: 'https://i.pinimg.com/736x/4e/d9/86/4ed9863e5d2f17fbaab1a7a1bc68d64b.jpg', hint: 'man path' },
  { title: 'Shape Lendário', src: 'https://i.pinimg.com/736x/cd/d5/52/cdd55271f0868edb1467fef8c45480d9.jpg', hint: 'legendary body' },
  { title: 'Autocontrole', src: 'https://i.pinimg.com/736x/20/cb/c5/20cbc5b336f2db029de3322a00b3f1ad.jpg', hint: 'self control' },
  { title: 'Confiança', src: 'https://i.pinimg.com/736x/7f/bd/6d/7fbd6de4933b4d7860c644ba1c42bec5.jpg', hint: 'wolf confidence' },
  { title: 'Mente Blindada', src: 'https://i.pinimg.com/736x/23/40/85/2340852e462f0e0caca41c54965689d4.jpg', hint: 'strong mind' },
  { title: 'Lei da Atração', src: 'https://i.pinimg.com/736x/34/0d/c2/340dc2238b6b5101dd6726bb29590e20.jpg', hint: 'galaxy space' },
  { title: 'Crescimento Espiritual', src: 'https://i.pinimg.com/736x/ce/a2/72/cea2722cea42fa6da63811506c0a6aa5.jpg', hint: 'spiritual growth' },
];

export function ModulesCarousel() {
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
      <div className="container mx-auto px-16 mt-12">
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {modules.map((module, index) => (
              <CarouselItem key={index} className="flex justify-center basis-full sm:basis-1/2 md:basis-1/3 lg:basis-1/4">
                <div className="w-[256px]">
                  <Image
                    src={module.src}
                    alt={module.title}
                    width={256}
                    height={449}
                    className="rounded-xl object-cover"
                    data-ai-hint={module.hint}
                  />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </section>
  )
}

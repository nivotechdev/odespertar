import Image from 'next/image';
import { AnimatedSection } from '@/components/landing/animated-section';

const bonusItems = [
  { title: 'Foco Absoluto', src: 'https://i.pinimg.com/736x/ac/d7/36/acd736b58dd82d1565d63d677b02bc97.jpg', hint: 'absolute focus' },
  { title: 'Legado', src: 'https://i.pinimg.com/736x/80/8b/f4/808bf44525c3eac676ccdb6541e25c6f.jpg', hint: 'knight legacy' },
  { title: 'Paz Interior', src: 'https://i.pinimg.com/736x/1d/14/09/1d1409b7f1d792e424bd32ae2ce65129.jpg', hint: 'inner peace' },
  { title: 'Relacionamentos', src: 'https://i.pinimg.com/736x/d4/87/50/d4875097bcbeec4f4447418dfd1b7f75.jpg', hint: 'couple relationship' },
];

export function BonusSection() {
  const duplicatedBonusItems = [...bonusItems, ...bonusItems, ...bonusItems, ...bonusItems];
  
  return (
    <AnimatedSection id="bonus" className="py-12 md:py-24 bg-card/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">
            Leve mais <span className="text-primary">4 bônus</span> junto
          </h2>
        </div>
      </div>

      <div
        className="w-full inline-flex flex-nowrap overflow-hidden [mask-image:_linear-gradient(to_right,transparent_0,_black_150px,_black_calc(100%-150px),transparent_100%)]"
      >
        <ul className="flex items-center justify-center md:justify-start gap-8 animate-infinite-scroll-reverse">
          {duplicatedBonusItems.map((item, index) => (
            <li key={`${item.title}-${index}`} className="flex-shrink-0 w-[250px]">
              <div className="text-center">
                <div className="relative w-full aspect-[9/14] rounded-xl overflow-hidden shadow-lg transform transition-transform duration-300 hover:scale-105">
                  <Image
                    src={item.src}
                    alt={item.title}
                    fill
                    className="object-cover"
                    data-ai-hint={item.hint}
                  />
                </div>
                <h3 className="font-headline text-xl font-bold mt-4 text-foreground">{item.title}</h3>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </AnimatedSection>
  );
}

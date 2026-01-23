import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';

const bonusItems = [
  { title: 'Foco Absoluto', src: 'https://i.pinimg.com/736x/ac/d7/36/acd736b58dd82d1565d63d677b02bc97.jpg', hint: 'absolute focus' },
  { title: 'Legado', src: 'https://i.pinimg.com/736x/80/8b/f4/808bf44525c3eac676ccdb6541e25c6f.jpg', hint: 'knight legacy' },
  { title: 'Paz Interior', src: 'https://i.pinimg.com/736x/1d/14/09/1d1409b7f1d792e424bd32ae2ce65129.jpg', hint: 'inner peace' },
  { title: 'Relacionamentos', src: 'https://i.pinimg.com/736x/d4/87/50/d4875097bcbeec4f4447418dfd1b7f75.jpg', hint: 'couple relationship' },
];

export function BonusSection() {
  return (
    <section id="bonus" className="py-12 md:py-24 bg-card/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">
            Leve mais <span className="text-primary">4 bônus</span> junto
          </h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {bonusItems.map((item) => (
            <Card key={item.title} className="bg-transparent border-none shadow-none text-center">
              <CardContent className="p-0">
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
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

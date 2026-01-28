import { populateTestimonials } from '@/ai/flows/populate-testimonials'
import type { Testimonial } from '@/ai/flows/populate-testimonials'
import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Star } from 'lucide-react'
import { AnimatedSection } from '@/components/landing/animated-section'

export async function SocialProofSection() {
  let testimonials: Testimonial[] = [
    { name: 'Lucas M.', text: '"O Despertar me deu a disciplina que eu sempre busquei. Finalmente sinto que estou no controle da minha vida."', avatarUrl: 'https://i.pinimg.com/736x/fe/b0/ae/feb0aed3a20e5ccaf8c42ef37e45ae7e.jpg' },
    { name: 'Juliana P.', text: '"Eu vivia no automático, sem saber para onde ir. Este método me deu clareza e um novo propósito. Transformador!"', avatarUrl: 'https://i.pinimg.com/736x/e0/cd/97/e0cd97311f67cf5b5a1cea5caeda1e84.jpg' },
    { name: 'Fernando R.', text: '"Recuperei minha confiança e hoje me sinto capaz de qualquer coisa. Recomendo para todos que se sentem estagnados."', avatarUrl: 'https://i.pinimg.com/1200x/c8/b6/24/c8b6243ebaa2add145c125c6b8d34366.jpg' },
    { name: 'Camila S.', text: '"A mudança na minha mentalidade foi incrível. Me sinto mais positiva, focada e resiliente. Gratidão!"', avatarUrl: 'https://i.pinimg.com/1200x/fb/88/a3/fb88a30ac32aae2d13248f791c96bdcf.jpg' },
  ]

  try {
    const result = await populateTestimonials()
    if (result && result.length > 0) {
      testimonials = result
    }
  } catch (error) {
    // Fallback data is already set
  }

  return (
    <AnimatedSection id="social-proof" className="py-12 md:py-24 bg-card/50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">
            O que eles estão dizendo sobre <span className="text-primary">O Despertar</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Resultados reais de pessoas que decidiram transformar suas vidas.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {testimonials.slice(0, 4).map((testimonial, index) => (
            <Card key={index} className="bg-card border-border p-6">
              <CardContent className="p-0">
                <div className="flex items-center mb-4">
                  <Avatar className="h-12 w-12 mr-4 border-2 border-primary/50">
                    <AvatarImage src={testimonial.avatarUrl} alt={testimonial.name} className="object-cover" />
                    <AvatarFallback className="bg-primary/20 text-primary font-bold">{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-bold text-lg text-foreground">{testimonial.name}</p>
                    <div className="flex text-primary">
                      {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
                    </div>
                  </div>
                </div>
                <p className="text-muted-foreground italic">"{testimonial.text}"</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AnimatedSection>
  )
}

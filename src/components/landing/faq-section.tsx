import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { AnimatedSection } from '@/components/landing/animated-section'

const faqItems = [
  {
    question: 'Para quem é o produto?',
    answer: 'Se você se sente estagnado, sem disciplina, propósito ou controle sobre sua vida, e deseja uma transformação real e estruturada, então "O Despertar" é para você.',
  },
  {
    question: 'Como funciona o acesso?',
    answer: 'O acesso é 100% online e imediato após a confirmação da sua inscrição. Você receberá os dados de login no seu e-mail e poderá começar quando quiser.',
  },
  {
    question: 'Em quanto tempo vejo resultados?',
    answer: 'Os resultados variam, mas com dedicação, você pode começar a sentir mudanças de mentalidade e disciplina nas primeiras semanas. A transformação completa é uma jornada contínua.',
  },
  {
    question: 'Funciona para quem está perdido?',
    answer: 'Sim. O método foi desenhado para trazer clareza e direção, sendo ideal para quem se sente perdido e busca um novo rumo na vida.',
  },
  {
    question: 'Como recebo o acesso?',
    answer: 'O acesso é imediato após a confirmação do pagamento. Você receberá um e-mail com todas as instruções e seu link de acesso à nossa plataforma exclusiva.',
  },
]

export function FaqSection() {
  return (
    <AnimatedSection id="faq" className="py-12 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">
            Perguntas <span className="text-primary">Frequentes</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Ainda tem dúvidas? Nós respondemos as principais aqui.
          </p>
        </div>
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="w-full">
            {faqItems.map((item, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-border">
                <AccordionTrigger className="text-lg text-left font-bold hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </AnimatedSection>
  )
}

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'

const faqItems = [
  {
    question: 'Como terei acesso ao produto?',
    answer: 'O acesso é imediato após a confirmação do pagamento. Você receberá um e-mail com todas as instruções e seu link de acesso à nossa plataforma exclusiva.',
  },
  {
    question: 'Este produto é para mim?',
    answer: 'Se você se sente estagnado, sem disciplina, propósito ou controle sobre sua vida, e deseja uma transformação real e estruturada, então "O Despertar" é para você.',
  },
  {
    question: 'Qual a garantia?',
    answer: 'Oferecemos uma garantia incondicional de 7 dias. Se por qualquer motivo você não estiver satisfeito, basta solicitar o reembolso e devolveremos 100% do seu dinheiro.',
  },
  {
    question: 'Posso acessar em qualquer dispositivo?',
    answer: 'Sim! Nossa plataforma é totalmente responsiva e pode ser acessada de qualquer dispositivo com acesso à internet, como celular, tablet, computador ou smart TV.',
  },
  {
    question: 'Que tipo de conteúdo vou encontrar?',
    answer: 'Você encontrará videoaulas práticas e diretas, materiais de apoio em PDF, exercícios e uma comunidade para troca de experiências. É um método completo para sua evolução.',
  },
]

export function FaqSection() {
  return (
    <section id="faq" className="py-12 md:py-24 bg-background">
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
    </section>
  )
}

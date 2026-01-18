import { generateProblemSection } from '@/ai/flows/generate-problem-section'

export async function ProblemSection() {
  let problemText = "Você se sente preso em uma rotina que não te satisfaz? A falta de disciplina te impede de alcançar seus objetivos, enquanto a vida passa no automático. Seu corpo e mente parecem estar fora de controle, e a sensação de falta de propósito só aumenta a cada dia. Você não está sozinho nessa jornada de frustração."

  try {
    const result = await generateProblemSection({ productName: 'O Despertar' })
    if (result?.problemText) {
      problemText = result.problemText
    }
  } catch (error) {
    console.error("Failed to generate problem section:", error)
    // Fallback text is already set
  }

  return (
    <section id="problem" className="py-12 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">
            Você se identifica com isso?
          </h2>
          <p className="mt-6 text-lg md:text-xl text-muted-foreground leading-relaxed">
            {problemText}
          </p>
        </div>
      </div>
    </section>
  )
}

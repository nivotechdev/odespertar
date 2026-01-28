import { generateProblemSection } from '@/ai/flows/generate-problem-section'
import { AnimatedSection } from '@/components/landing/animated-section'

export async function ProblemSection() {
  let problemText = "Cansado da rotina, da falta de disciplina e de uma vida sem propósito? Você não está só. Muitas pessoas se sentem presas no automático, adiando a vida que realmente desejam."

  try {
    const result = await generateProblemSection({ productName: 'O Despertar' })
    if (result?.problemText) {
      problemText = result.problemText
    }
  } catch (error) {
    // Fallback text is already set
  }

  return (
    <AnimatedSection id="problem" className="py-12 md:py-24 bg-background">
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
    </AnimatedSection>
  )
}

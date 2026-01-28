import { generateProblemSection } from '@/ai/flows/generate-problem-section'
import { ProblemSectionAnimated } from '@/components/landing/problem-section-animated'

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
    <ProblemSectionAnimated problemText={problemText} />
  )
}

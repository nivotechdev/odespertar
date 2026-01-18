import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Zap, ShieldCheck, Target, TrendingUp, Gem, BrainCircuit } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

type Benefit = {
  icon: LucideIcon
  title: string
  description: string
}

const benefits: Benefit[] = [
  {
    icon: Zap,
    title: 'Energia Renovada',
    description: 'Aprenda a gerenciar sua energia para ter mais disposição e produtividade no dia a dia.',
  },
  {
    icon: Target,
    title: 'Clareza de Propósito',
    description: 'Defina seus objetivos de vida e crie um plano de ação para alcançá-los com foco total.',
  },
  {
    icon: ShieldCheck,
    title: 'Autocontrole Inabalável',
    description: 'Desenvolva o domínio sobre suas emoções e impulsos para tomar decisões mais conscientes.',
  },
  {
    icon: TrendingUp,
    title: 'Crescimento Contínuo',
    description: 'Entre em um ciclo de evolução constante, superando seus limites e conquistando novas habilidades.',
  },
  {
    icon: Gem,
    title: 'Confiança Elevada',
    description: 'Construa uma autoimagem positiva e a confiança necessária para enfrentar qualquer desafio.',
  },
  {
    icon: BrainCircuit,
    title: 'Mente Blindada',
    description: 'Fortaleça sua mentalidade contra a negatividade e a procrastinação, tornando-se mais resiliente.',
  },
]

export function BenefitsSection() {
  return (
    <section id="benefits" className="py-12 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-12">
          <h2 className="font-headline text-3xl md:text-4xl font-bold">
            Benefícios que <span className="text-primary">Transformam</span>
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Veja o que você vai conquistar ao aplicar o método "O Despertar".
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit) => (
            <Card key={benefit.title} className="bg-card border-border hover:border-primary/50 transition-colors duration-300">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <benefit.icon className="w-10 h-10 text-primary" />
                  <CardTitle className="text-xl font-bold font-headline">{benefit.title}</CardTitle>
                </div>
                <CardDescription className="pt-4 text-base text-muted-foreground">{benefit.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

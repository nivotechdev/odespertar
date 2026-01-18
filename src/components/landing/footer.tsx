import { Logo } from '@/components/landing/logo'

export function Footer() {
  const currentYear = new Date().getFullYear()
  return (
    <footer className="py-8 px-4 md:px-6 border-t border-border">
      <div className="container mx-auto flex flex-col items-center gap-6">
        <div className="w-full flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
          <Logo />
          <p className="text-sm text-muted-foreground">
            © {currentYear} O Despertar. Todos os direitos reservados.
          </p>
        </div>
        <div className="text-xs text-muted-foreground/70 text-center max-w-4xl space-y-2">
          <h3 className="font-bold text-sm text-muted-foreground">Diretrizes de Segurança e Avisos Legais</h3>
          <p>
            O conteúdo apresentado em "O Despertar" destina-se exclusivamente a fins informativos e educacionais. As técnicas e conselhos compartilhados são baseados em experiências e estudos sobre desenvolvimento pessoal, mas não constituem aconselhamento profissional, médico, psicológico ou financeiro.
          </p>
          <p>
            Cada indivíduo é único e os resultados podem variar. É sua responsabilidade avaliar as informações e decidir como aplicá-las em sua vida. Recomendamos que você procure o auxílio de profissionais qualificados para questões específicas de saúde, finanças ou bem-estar emocional. Ao utilizar este material, você concorda que não somos responsáveis por quaisquer decisões ou resultados decorrentes de sua aplicação.
          </p>
        </div>
      </div>
    </footer>
  )
}

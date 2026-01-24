import { Logo } from '@/components/landing/logo'
import { ShieldCheck, Lock, Award, Mail, Instagram } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()
  return (
    <footer className="py-12 px-4 md:px-6 bg-card/50 border-t border-border text-sm text-muted-foreground">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          
          {/* Institutional Info */}
          <div className="space-y-4">
            <Logo />
            <div className="space-y-2 text-xs">
              <h3 className="font-bold text-foreground text-sm mb-2">Contato e Redes Sociais</h3>
              <ul className="space-y-2">
                <li>
                  <a href="mailto:contato@odespertar.com" className="flex items-center gap-2 hover:text-primary transition-colors">
                    <Mail className="w-4 h-4"/> <span>contato@odespertar.com</span>
                  </a>
                </li>
                <li>
                  <a href="#" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-primary transition-colors">
                    <Instagram className="w-4 h-4"/> <span>@o.despertar</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Legal Links */}
          <div className="space-y-4">
            <h3 className="font-bold text-foreground">Links Úteis</h3>
            <ul className="space-y-2 text-xs">
              <li><a href="#" className="hover:text-primary transition-colors">Termos de Uso</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Política de Privacidade</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Aviso Legal</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contato e Suporte</a></li>
            </ul>
          </div>

          {/* Trust Seals & Support */}
          <div className="space-y-4">
            <h3 className="font-bold text-foreground">Sua Compra Segura</h3>
            <div className="flex items-start gap-6">
              <div className="flex flex-col items-center gap-1 text-xs text-center">
                <Lock className="w-7 h-7 text-primary" />
                <span>Ambiente<br/>Seguro</span>
              </div>
              <div className="flex flex-col items-center gap-1 text-xs text-center">
                <ShieldCheck className="w-7 h-7 text-primary" />
                <span>Privacidade<br/>Protegida</span>
              </div>
               <div className="flex flex-col items-center gap-1 text-xs text-center">
                <Award className="w-7 h-7 text-primary" />
                <span>Garantia de<br/>7 Dias</span>
              </div>
            </div>
             <div className="mt-6 pt-4 border-t border-border/50">
                <p className="text-xs flex items-start gap-2">
                    <Mail className="w-4 h-4 mt-0.5 shrink-0"/>
                    <span className="font-semibold">Ficou com alguma dúvida?</span>
                </p>
                 <p className="text-xs ml-6">Fale conosco através do e-mail de suporte.</p>
             </div>
          </div>
        </div>
        
        {/* Disclaimers */}
        <div className="text-xs text-muted-foreground/80 text-center max-w-5xl mx-auto space-y-3 py-8 border-y border-border">
          <h3 className="font-bold text-sm text-muted-foreground">Avisos Legais e Isenção de Responsabilidade</h3>
           <p>
            Este site não é afiliado ao Facebook, Instagram, Google ou a qualquer uma de suas entidades. O conteúdo e os produtos aqui apresentados são de inteira responsabilidade de "O Despertar".
          </p>
          <p>
            Os resultados e depoimentos apresentados são individuais e podem variar de pessoa para pessoa. Não garantimos resultados específicos, pois eles dependem do comprometimento, esforço e aplicação do método por parte de cada um.
          </p>
          <p>
            O conteúdo de "O Despertar" tem fins educacionais e não substitui aconselhamento profissional, médico, psicológico ou financeiro. Procure sempre um profissional qualificado para tratar de questões de saúde ou finanças.
          </p>
        </div>

        {/* Copyright */}
        <div className="mt-8 text-center text-xs">
          <p>© {currentYear} O Despertar. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

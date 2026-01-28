import { Logo } from '@/components/landing/logo'
import { ShieldCheck, Lock, Award, Mail, Instagram } from 'lucide-react'
import { AnimatedSection } from '@/components/landing/animated-section'

export function Footer() {
  const currentYear = new Date().getFullYear()
  return (
    <AnimatedSection as="footer" className="py-12 px-4 md:px-6 bg-card/50 border-t border-border text-sm text-muted-foreground">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-center md:text-left">
          
          {/* Institutional Info */}
          <div className="space-y-4">
            <Logo />
            <div className="space-y-2 text-xs">
              <h3 className="font-bold text-foreground text-sm mb-2">Contato e Redes Sociais</h3>
              <ul className="space-y-2">
                <li>
                  <a href="https://mail.google.com/mail/?view=cm&fs=1&to=contato@base_mental.com" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center md:justify-start gap-2 hover:text-primary transition-colors">
                    <Mail className="w-4 h-4"/> <span>contato@base_mental.com</span>
                  </a>
                </li>
                <li>
                  <a href="https://instagram.com/base_mental_?igsh=ajN6MmNwZzB5NTJl&utm_source=qr" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center md:justify-start gap-2 hover:text-primary transition-colors">
                    <Instagram className="w-4 h-4"/> <span>@base_mental_</span>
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
            <div className="flex items-start justify-center md:justify-start gap-6">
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
                <p className="text-xs flex items-start justify-center md:justify-start gap-2">
                    <Mail className="w-4 h-4 mt-0.5 shrink-0"/>
                    <span className="font-semibold">Ficou com alguma dúvida?</span>
                </p>
                 <p className="text-xs md:ml-6">Fale conosco através do e-mail de suporte.</p>
             </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-border text-center text-xs">
          <p>© {currentYear} O Despertar. Todos os direitos reservados.</p>
        </div>
      </div>
    </AnimatedSection>
  )
}

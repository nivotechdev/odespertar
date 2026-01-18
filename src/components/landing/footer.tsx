import { Logo } from '@/components/landing/logo'

export function Footer() {
  const currentYear = new Date().getFullYear()
  return (
    <footer className="py-8 px-4 md:px-6 border-t border-border">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center text-center md:text-left gap-4">
        <Logo />
        <p className="text-sm text-muted-foreground">
          © {currentYear} O Despertar. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  )
}

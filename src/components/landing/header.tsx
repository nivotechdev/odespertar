import { Logo } from '@/components/landing/logo'
import { Badge } from '@/components/ui/badge'

export function Header() {
  return (
    <header className="absolute top-16 left-0 right-0 py-6 px-4 md:px-6 bg-transparent z-10">
      <div className="container mx-auto flex flex-col items-center gap-4">
        <Logo />
        <Badge variant="secondary" className="bg-transparent text-foreground backdrop-blur-sm text-sm">
          O que acontece quando você acorda para sua vida?
        </Badge>
      </div>
    </header>
  )
}

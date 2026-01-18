export function TopBar() {
  const message = "🔥 Último dia para garantir seu acesso";
  return (
    <div className="fixed top-0 left-0 right-0 z-50 h-12 overflow-hidden bg-primary text-primary-foreground">
      <div className="flex w-max h-full items-center animate-scroll-fast">
        <p className="px-6 text-center font-bold whitespace-nowrap">{message}</p>
        <p className="px-6 text-center font-bold whitespace-nowrap">{message}</p>
        <p className="px-6 text-center font-bold whitespace-nowrap">{message}</p>
        <p className="px-6 text-center font-bold whitespace-nowrap">{message}</p>
      </div>
    </div>
  )
}

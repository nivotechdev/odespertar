"use client"

export function TopBar() {
  const message = "🔥 Último dia para garantir seu acesso";

  return (
    <div
      className="fixed top-0 left-0 right-0 z-50 h-12 overflow-hidden bg-primary text-primary-foreground"
      style={{
        maskImage: 'linear-gradient(to right, transparent, black 20%, black 80%, transparent)',
        WebkitMaskImage: 'linear-gradient(to right, transparent, black 20%, black 80%, transparent)',
      }}
    >
      <div className="flex w-max h-full items-center animate-scroll-fast">
        <p className="px-6 text-center font-bold whitespace-nowrap">{message}</p>
        <p className="px-6 text-center font-bold whitespace-nowrap">{message}</p>
        <p className="px-6 text-center font-bold whitespace-nowrap">{message}</p>
        <p className="px-6 text-center font-bold whitespace-nowrap">{message}</p>
        <p className="px-6 text-center font-bold whitespace-nowrap">{message}</p>
        <p className="px-6 text-center font-bold whitespace-nowrap">{message}</p>
        <p className="px-6 text-center font-bold whitespace-nowrap">{message}</p>
        <p className="px-6 text-center font-bold whitespace-nowrap">{message}</p>
      </div>
    </div>
  )
}

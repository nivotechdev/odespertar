"use client"

import { useState, useEffect } from 'react'

export function TopBar() {
  const [timeLeft, setTimeLeft] = useState(180); // 3 minutes in seconds
  const [showCarousel, setShowCarousel] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prevTime => {
        if (prevTime <= 1) {
          clearInterval(timer);
          setShowCarousel(true);
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const message = "🔥 Último dia para garantir seu acesso";

  if (!showCarousel) {
    return null;
  }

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

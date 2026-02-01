import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from "@/components/ui/toaster";


export const metadata: Metadata = {
  title: 'O Despertar - Assuma o controle da sua evolução',
  description: 'Descubra o método passo a passo para construir uma vida com mais disciplina, propósito e autoconfiança.',
  icons: {
    icon: 'https://fcukvizlaiabepwsjfjo.supabase.co/storage/v1/object/public/odespertar/Imagem/Design%20sem%20nome%20(9).png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=PT+Sans:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        {children}
        <Toaster />
      </body>
    </html>
  );
}

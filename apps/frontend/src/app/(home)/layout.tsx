import { ReactNode } from 'react';

// Public home page: plain HTML, no session and no app providers
export default function HomeLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head>
        <title>POSTEALO · Programa y publica en todas tus redes</title>
        <meta
          name="description"
          content="POSTEALO es un planificador para programar y publicar tu propio contenido en X, LinkedIn, Instagram, Facebook, Google Business, YouTube y TikTok desde un solo calendario."
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body
        style={{
          margin: 0,
          background: '#0e0e10',
          color: '#e8e6e3',
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
          lineHeight: 1.6,
        }}
      >
        {children}
      </body>
    </html>
  );
}

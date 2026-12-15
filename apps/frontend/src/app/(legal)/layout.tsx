import { ReactNode } from 'react';

// Public legal pages: plain HTML, no session and no app providers
export default function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head>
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
          lineHeight: 1.65,
        }}
      >
        <header
          style={{
            borderBottom: '1px solid #2a2a2e',
            padding: '20px 24px',
          }}
        >
          <div
            style={{
              maxWidth: 760,
              margin: '0 auto',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
              flexWrap: 'wrap',
            }}
          >
            <a href="/auth/login" style={{ display: 'flex', alignItems: 'center' }}>
              <img src="/postealo-logo.png" alt="POSTEALO" style={{ height: 36 }} />
            </a>
            <nav style={{ display: 'flex', gap: 20, fontSize: 15 }}>
              <a href="/privacidad" style={{ color: '#e8e6e3' }}>Aviso de privacidad</a>
              <a href="/terminos" style={{ color: '#e8e6e3' }}>Términos de uso</a>
            </nav>
          </div>
        </header>
        <main style={{ maxWidth: 760, margin: '0 auto', padding: '32px 24px 64px' }}>
          {children}
        </main>
        <footer
          style={{
            borderTop: '1px solid #2a2a2e',
            padding: '20px 24px',
            fontSize: 13,
            color: '#9a9893',
            textAlign: 'center',
          }}
        >
          POSTEALO · Vive al Cien · Libertad, liderazgo, locura y legado
        </footer>
      </body>
    </html>
  );
}

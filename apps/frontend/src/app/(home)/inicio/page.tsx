import { legal } from '../../(legal)/legal.data';

export const dynamic = 'force-static';

const gold = '#D4AF37';
const muted = '#9a9893';
const line = '1px solid #2a2a2e';
const wrap = { maxWidth: 1080, margin: '0 auto', padding: '0 24px' };
const section = { ...wrap, padding: '64px 24px' };
const h2 = { fontSize: 30, margin: '0 0 8px', color: '#fff' };
const en = { color: muted, fontSize: 15, margin: '0 0 32px' };
const card = {
  background: '#17171a',
  border: line,
  borderRadius: 14,
  padding: 24,
};
const button = {
  display: 'inline-block',
  background: gold,
  color: '#0e0e10',
  fontWeight: 700,
  padding: '12px 26px',
  borderRadius: 10,
  textDecoration: 'none',
};

const networks = [
  'X',
  'LinkedIn',
  'Instagram',
  'Facebook',
  'Google Business',
  'YouTube',
  'TikTok',
];

const features = [
  {
    es: 'Calendario único',
    en: 'One calendar',
    text: 'Ve en una sola vista todo lo que vas a publicar en cada red, por día, semana o mes.',
  },
  {
    es: 'Programación',
    en: 'Scheduling',
    text: 'Escribe una vez, adapta el texto a cada red y elige la fecha y hora de publicación.',
  },
  {
    es: 'Publicación directa en TikTok',
    en: 'Direct posting to TikTok',
    text: 'Publica tus videos con tu nombre de creador a la vista, eligiendo quién puede verlos, si se permiten comentarios, dúos y stitch, y si es contenido comercial.',
  },
  {
    es: 'Estadísticas',
    en: 'Analytics',
    text: 'Consulta seguidores, vistas y resultados de tus publicaciones en cada cuenta conectada.',
  },
  {
    es: 'Biblioteca de medios',
    en: 'Media library',
    text: 'Guarda tus imágenes y videos para reutilizarlos en nuevas publicaciones.',
  },
  {
    es: 'Equipo',
    en: 'Team',
    text: 'Trabaja con tu equipo por invitación, con las cuentas de tu marca en un solo lugar.',
  },
];

const steps = [
  {
    es: 'Conecta tus cuentas',
    en: 'Connect your accounts',
    text: 'Autorizas cada red con su propio inicio de sesión oficial (OAuth). POSTEALO nunca recibe tus contraseñas.',
  },
  {
    es: 'Crea y programa',
    en: 'Create and schedule',
    text: 'Subes tu contenido, revisas la vista previa y eliges cuándo publicarlo.',
  },
  {
    es: 'Publicamos por ti',
    en: 'We post on your behalf',
    text: 'A la hora elegida, POSTEALO publica en tu nombre solo lo que tú programaste.',
  },
  {
    es: 'Tú tienes el control',
    en: 'You stay in control',
    text: 'Desconecta una cuenta cuando quieras desde POSTEALO o desde la propia red, y pide que borremos tus datos.',
  },
];

export default function HomePage() {
  return (
    <>
      <header style={{ borderBottom: line }}>
        <div
          style={{
            ...wrap,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            padding: '16px 24px',
            flexWrap: 'wrap',
          }}
        >
          <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 12, textDecoration: 'none' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/postealo-logo.png" alt="POSTEALO" style={{ height: 40 }} />
            <span style={{ color: gold, fontWeight: 700, fontSize: 20 }}>POSTEALO</span>
          </a>
          <nav style={{ display: 'flex', alignItems: 'center', gap: 22, fontSize: 15, flexWrap: 'wrap' }}>
            <a href="#funciones" style={{ color: '#e8e6e3' }}>Funciones</a>
            <a href="#como-funciona" style={{ color: '#e8e6e3' }}>Cómo funciona</a>
            <a href="#contacto" style={{ color: '#e8e6e3' }}>Contacto</a>
            <a href="/auth/login" style={{ ...button, padding: '8px 18px' }}>Iniciar sesión</a>
          </nav>
        </div>
      </header>

      <main>
        <section style={{ ...section, display: 'flex', gap: 48, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 420px' }}>
            <h1 style={{ fontSize: 46, lineHeight: 1.15, margin: '0 0 12px', color: '#fff' }}>
              Programa y publica en todas tus redes desde un solo lugar
            </h1>
            <p style={{ color: muted, fontSize: 17, margin: '0 0 20px' }}>
              Schedule and publish your own content to all your social networks from one place.
            </p>
            <p style={{ fontSize: 18, margin: '0 0 28px' }}>
              POSTEALO es un planificador de redes sociales para creadores y pequeñas empresas.
              Preparas tu contenido una vez, lo programas en un calendario y POSTEALO lo publica
              en tus cuentas a la hora que elijas.
            </p>
            <a href="/auth/login" style={button}>Iniciar sesión</a>
            <p style={{ color: muted, fontSize: 14, marginTop: 14 }}>
              El acceso es por invitación. Escríbenos a{' '}
              <a href={`mailto:${legal.email}`} style={{ color: gold }}>{legal.email}</a> para solicitarlo.
            </p>
          </div>
          <div style={{ flex: '0 1 340px', textAlign: 'center' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/postealo-logo.png" alt="" style={{ width: '100%', maxWidth: 340 }} />
          </div>
        </section>

        <section style={{ borderTop: line, borderBottom: line, background: '#121214' }}>
          <div style={{ ...wrap, padding: '36px 24px', textAlign: 'center' }}>
            <p style={{ margin: '0 0 16px', color: muted }}>Redes que puedes conectar · Supported networks</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 12 }}>
              {networks.map((n) => (
                <span key={n} style={{ border: line, borderRadius: 999, padding: '8px 18px', fontWeight: 600 }}>
                  {n}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="funciones" style={section}>
          <h2 style={h2}>Funciones</h2>
          <p style={en}>Features</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            {features.map((f) => (
              <div key={f.es} style={card}>
                <h3 style={{ margin: '0 0 2px', color: gold, fontSize: 19 }}>{f.es}</h3>
                <p style={{ margin: '0 0 10px', color: muted, fontSize: 13 }}>{f.en}</p>
                <p style={{ margin: 0 }}>{f.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="como-funciona" style={{ ...section, borderTop: line }}>
          <h2 style={h2}>Cómo funciona</h2>
          <p style={en}>How it works</p>
          <ol style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 16 }}>
            {steps.map((s, i) => (
              <li key={s.es} style={{ ...card, display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                <span style={{ color: gold, fontSize: 28, fontWeight: 700, minWidth: 32 }}>{i + 1}</span>
                <div>
                  <h3 style={{ margin: '0 0 2px', fontSize: 19, color: '#fff' }}>{s.es}</h3>
                  <p style={{ margin: '0 0 8px', color: muted, fontSize: 13 }}>{s.en}</p>
                  <p style={{ margin: 0 }}>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section style={{ ...section, borderTop: line }}>
          <h2 style={h2}>Tus datos</h2>
          <p style={en}>Your data</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            <div style={card}>
              <p style={{ margin: 0 }}>
                Solo usamos el acceso que nos das para publicar lo que tú programas y mostrarte tus
                estadísticas. No vendemos tus datos ni publicamos nada sin tu indicación.
              </p>
            </div>
            <div style={card}>
              <p style={{ margin: 0 }}>
                Los permisos de tus redes se guardan cifrados. Puedes desconectar una cuenta en
                cualquier momento y pedir la eliminación de tus datos, como explica nuestro{' '}
                <a href="/privacidad" style={{ color: gold }}>aviso de privacidad</a>.
              </p>
            </div>
          </div>
        </section>

        <section id="contacto" style={{ ...section, borderTop: line }}>
          <h2 style={h2}>Quién está detrás</h2>
          <p style={en}>Who runs POSTEALO</p>
          <div style={card}>
            <p style={{ margin: '0 0 8px' }}>
              POSTEALO es un proyecto de <strong>Libre y Loco</strong>, responsable:{' '}
              <strong>{legal.responsible}</strong>.
            </p>
            <p style={{ margin: '0 0 8px' }}>{legal.address}</p>
            <p style={{ margin: 0 }}>
              Contacto: <a href={`mailto:${legal.email}`} style={{ color: gold }}>{legal.email}</a>
            </p>
          </div>
        </section>
      </main>

      <footer style={{ borderTop: line }}>
        <div
          style={{
            ...wrap,
            padding: '24px',
            display: 'flex',
            justifyContent: 'space-between',
            gap: 16,
            flexWrap: 'wrap',
            fontSize: 14,
            color: muted,
          }}
        >
          <span>POSTEALO · Vive al Cien · Libertad, liderazgo, locura y legado</span>
          <nav style={{ display: 'flex', gap: 20, flexWrap: 'wrap' }}>
            <a href="/privacidad" style={{ color: muted }}>Aviso de privacidad</a>
            <a href="/terminos" style={{ color: muted }}>Términos de uso</a>
            <a href="/auth/login" style={{ color: muted }}>Iniciar sesión</a>
          </nav>
        </div>
      </footer>
    </>
  );
}

import { legal } from '../legal.data';

export const metadata = { title: 'Términos de uso · POSTEALO' };

const a = { color: '#f5c84c' } as const;
const li = { marginBottom: 12 } as const;

export default function Terminos() {
  return (
    <article>
      <h1 style={{ fontSize: 32, marginBottom: 4 }}>Términos de uso</h1>
      <p style={{ color: '#9a9893' }}>Última actualización: {legal.updated}</p>
      <ol>
        <li style={li}><strong>Servicio.</strong> POSTEALO ({legal.site}) permite programar y publicar contenido en redes sociales. Lo ofrece {legal.responsible}, con domicilio en {legal.address}. Al usarlo aceptas estos términos.</li>
        <li style={li}><strong>Acceso.</strong> El registro es solo con invitación. Eres responsable de tu contraseña y de lo que se haga desde tu cuenta.</li>
        <li style={li}><strong>Tu contenido.</strong> Sigue siendo tuyo. Nos autorizas a guardarlo y enviarlo a las redes que elijas, solo para prestar el servicio. Debes tener derecho a publicarlo.</li>
        <li style={li}><strong>Uso permitido.</strong> No puedes usar POSTEALO para spam, suplantación de identidad, contenido ilegal o para incumplir las reglas de las redes.</li>
        <li style={li}><strong>Redes de terceros.</strong> Cada red aplica sus propias condiciones, incluidas las <a style={a} href="https://www.youtube.com/t/terms">Condiciones del Servicio de YouTube</a>. Una red puede rechazar, limitar o eliminar una publicación.</li>
        <li style={li}><strong>Privacidad.</strong> El tratamiento de tus datos se rige por el <a style={a} href="/privacidad">Aviso de privacidad</a>.</li>
        <li style={li}><strong>Disponibilidad.</strong> El servicio se ofrece tal como está. Puede haber interrupciones, y no garantizamos que toda publicación salga a la hora programada.</li>
        <li style={li}><strong>Suspensión y baja.</strong> Podemos suspender cuentas que incumplan estos términos. Puedes dejar de usar el servicio y pedir la <a style={a} href="/privacidad#eliminacion">eliminación de tus datos</a> cuando quieras.</li>
        <li style={li}><strong>Responsabilidad.</strong> En la medida que permita la ley, no respondemos por daños indirectos derivados del uso del servicio.</li>
        <li style={li}><strong>Código abierto.</strong> POSTEALO se basa en Postiz y se distribuye con licencia AGPL-3.0. Código: <a style={a} href="https://github.com/LIBREYLOCO/postealo">github.com/LIBREYLOCO/postealo</a></li>
        <li style={li}><strong>Ley aplicable.</strong> Estos términos se rigen por las leyes de los Estados Unidos Mexicanos. Cualquier controversia se someterá a los tribunales competentes de Querétaro, Querétaro.</li>
        <li style={li}><strong>Contacto.</strong> <a style={a} href={`mailto:${legal.email}`}>{legal.email}</a></li>
      </ol>
    </article>
  );
}

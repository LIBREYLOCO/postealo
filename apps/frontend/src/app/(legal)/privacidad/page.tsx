import { legal } from '../legal.data';

export const metadata = { title: 'Aviso de privacidad · POSTEALO' };

const h2 = { fontSize: 22, marginTop: 36, marginBottom: 8 } as const;
const a = { color: '#f5c84c' } as const;

export default function Privacidad() {
  const mail = <a style={a} href={`mailto:${legal.email}`}>{legal.email}</a>;
  return (
    <article>
      <h1 style={{ fontSize: 32, marginBottom: 4 }}>Aviso de privacidad</h1>
      <p style={{ color: '#9a9893' }}>Última actualización: {legal.updated}</p>

      <h2 style={h2}>Responsable</h2>
      <p>
        <strong>{legal.responsible}</strong>, con domicilio en {legal.address}, es el
        responsable del tratamiento de los datos personales que se recaban a través de
        POSTEALO ({legal.site}), una herramienta para programar y publicar contenido en
        redes sociales. Contacto: {mail}.
      </p>
      <p>
        Este aviso se emite conforme a la Ley Federal de Protección de Datos Personales en
        Posesión de los Particulares y demás normativa mexicana aplicable.
      </p>

      <h2 style={h2}>Datos que tratamos</h2>
      <ul>
        <li><strong>Cuenta:</strong> nombre, correo electrónico, contraseña cifrada y, si entras con Google, el identificador de tu cuenta de Google.</li>
        <li><strong>Datos técnicos:</strong> dirección IP, navegador y fecha de la última conexión.</li>
        <li><strong>Canales conectados:</strong> nombre, imagen e identificador de tu perfil o página, y los permisos de acceso que concedes a cada red.</li>
        <li><strong>Contenido:</strong> textos, imágenes, videos, fechas de publicación y, cuando la red lo permite, estadísticas y comentarios de tus publicaciones.</li>
      </ul>
      <p>No tratamos datos personales sensibles. Nunca recibimos la contraseña de tus redes sociales.</p>

      <h2 style={h2}>Finalidades</h2>
      <p>Usamos tus datos para estas finalidades, necesarias para prestar el servicio:</p>
      <ul>
        <li>Darte acceso a tu cuenta y protegerla.</li>
        <li>Conectar los canales que elijas, y programar y publicar el contenido que nos indiques.</li>
        <li>Mostrarte el estado, las estadísticas y los comentarios de tus publicaciones.</li>
      </ul>
      <p>No usamos tus datos para finalidades secundarias, no los vendemos y no los usamos para publicidad.</p>

      <h2 style={h2} id="redes">Datos de las redes sociales</h2>
      <p>
        Al conectar un canal, la red te pide autorizar a POSTEALO. Solo accedemos a lo que
        autorices y lo usamos únicamente para actuar en tu nombre: publicar el contenido que
        programes y mostrarte sus resultados. No compartimos esa información con terceros
        ni la usamos para entrenar modelos de inteligencia artificial.
      </p>
      <ul>
        <li><strong>TikTok:</strong> información básica de tu perfil (nombre, imagen, usuario), publicación de videos y fotos que programes, y estadísticas de tus publicaciones. Retira el acceso en TikTok: Configuración y privacidad → Seguridad → Apps y servicios.</li>
        <li><strong>Instagram y Facebook (Meta):</strong> las páginas y cuentas profesionales de Instagram que elijas, publicación de contenido, estadísticas y comentarios. Retira el acceso en Facebook: Configuración → Integraciones comerciales, o en el Centro de cuentas de Meta.</li>
        <li><strong>YouTube y Google Business Profile:</strong> tu canal o ficha de empresa, subida de videos y publicaciones, y estadísticas. Retira el acceso en <a style={a} href="https://myaccount.google.com/permissions">myaccount.google.com/permissions</a>.</li>
        <li><strong>LinkedIn:</strong> tu perfil básico y publicación en tu nombre. Retira el acceso en LinkedIn: Configuración → Privacidad de datos → Servicios permitidos.</li>
        <li><strong>X:</strong> tu perfil básico y publicación en tu nombre. Retira el acceso en X: Configuración → Seguridad y acceso a la cuenta → Aplicaciones y sesiones.</li>
      </ul>
      <p>
        POSTEALO utiliza los servicios de API de YouTube. Al conectar YouTube también
        aplican las <a style={a} href="https://www.youtube.com/t/terms">Condiciones del Servicio de YouTube</a> y
        la <a style={a} href="https://policies.google.com/privacy">Política de Privacidad de Google</a>. El
        uso de la información recibida de las API de Google cumple la{' '}
        <a style={a} href="https://developers.google.com/terms/api-services-user-data-policy">
          Política de Datos del Usuario de los Servicios de API de Google
        </a>, incluidos los requisitos de uso limitado.
      </p>

      <h2 style={h2}>Transferencias</h2>
      <p>Tus datos se comparten solo con:</p>
      <ul>
        <li><strong>Las redes que conectes,</strong> que reciben el contenido que decides publicar.</li>
        <li><strong>Hostinger,</strong> proveedor del servidor donde se aloja POSTEALO, como encargado del tratamiento.</li>
        <li><strong>Tu equipo:</strong> las personas que invites a tu espacio pueden ver sus canales y publicaciones.</li>
        <li><strong>Autoridades competentes,</strong> cuando la ley lo exija.</li>
      </ul>

      <h2 style={h2}>Cookies</h2>
      <p>Usamos únicamente las cookies necesarias para mantener tu sesión y recordar tus preferencias. No usamos cookies de publicidad.</p>

      <h2 style={h2}>Seguridad</h2>
      <p>
        La conexión con POSTEALO está cifrada, y los permisos de acceso a tus redes se
        guardan cifrados en la base de datos. Ningún sistema es totalmente infalible.
      </p>

      <h2 style={h2}>Derechos ARCO y revocación del consentimiento</h2>
      <p>
        Puedes ejercer tus derechos de acceso, rectificación, cancelación y oposición, revocar
        tu consentimiento o limitar el uso de tus datos escribiendo a {mail} desde el correo
        de tu cuenta. Indica tu nombre, el derecho que deseas ejercer y, en su caso, los datos
        a corregir. Te responderemos en un máximo de 20 días hábiles y, si procede, lo haremos
        efectivo dentro de los 15 días hábiles siguientes.
      </p>

      <h2 style={h2} id="eliminacion">Eliminación de tus datos</h2>
      <p>Para eliminar tu cuenta, tus canales conectados y tu contenido:</p>
      <ol>
        <li>Escribe a {mail} desde el correo de tu cuenta con el asunto «Eliminar mis datos».</li>
        <li>Los eliminaremos en un máximo de 30 días y te confirmaremos por correo, salvo lo que la ley obligue a conservar.</li>
        <li>Las copias de seguridad pueden guardar datos hasta que se eliminen en su rotación.</li>
      </ol>
      <p>
        Quitar un canal en POSTEALO detiene su uso de inmediato, pero no retira el permiso en
        la red social: retíralo también en su configuración, como se indica arriba. Si
        retiras el permiso desde la red, POSTEALO deja de poder usarlo.
      </p>

      <h2 style={h2}>Cambios</h2>
      <p>Publicaremos en esta página cualquier cambio a este aviso, con su fecha.</p>
    </article>
  );
}

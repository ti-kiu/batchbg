import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "App de Escritorio para Quitar Fondos de Imágenes — Guía 2026 | BatchBG",
  description:
    "Guía en español sobre apps de escritorio para quitar el fondo de imágenes: GIMP, remove.bg desktop, PhotoRoom y alternativas — y cómo el procesamiento local en el navegador (WebAssembly) logra resultados similares sin instalar nada.",
  keywords:
    "app para quitar fondo de imágenes, quitar fondo fotos escritorio, eliminar fondo imágenes gratis sin instalar, software quitar fondo pc, fondo transparente español",
  alternates: { canonical: "https://batchbg.com/es/app-escritorio-quitar-fondos-imagenes/" },
  openGraph: {
    title: "App de Escritorio para Quitar Fondos de Imágenes — Guía Completa",
    description:
      "Comparativa honesta de apps de escritorio para eliminar fondos, y la alternativa que corre en tu navegador sin instalar nada ni subir tus fotos.",
    url: "https://batchbg.com/es/app-escritorio-quitar-fondos-imagenes/",
    siteName: "BatchBG",
    type: "article",
  },
};

export default function EsAppEscritorioQuitarFondos() {
  return (
    <>
      <BreadcrumbSchema items={[{ name: "App de Escritorio para Quitar Fondos", url: "https://batchbg.com/es/app-escritorio-quitar-fondos-imagenes/" }]} />
      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="font-heading font-bold text-3xl text-ink mb-6">
          App de Escritorio para Quitar Fondos de Imágenes: Guía Completa 2026
        </h1>

        <p className="text-sub leading-relaxed mb-4">
          Buscas una aplicación de escritorio para quitar el fondo de tus fotos de producto, y cada resultado te pide lo mismo: instalar un programa, crear una cuenta, o aceptar una marca de agua a cambio del resultado &quot;gratis&quot;. Esta guía en español compara las opciones de escritorio más conocidas — qué hacen bien, qué cobran y qué hacen con tus fotos — y presenta la alternativa que cada vez más vendedores online usan: un eliminador de fondos que corre directamente en tu navegador con el modelo descargado a tu propio equipo, sin instalar nada, sin cuenta y sin subir tus imágenes a ningún servidor.
        </p>

        <h2 className="font-heading text-2xl font-bold text-ink mt-10 mb-4">Las Apps de Escritorio Más Conocidas, Sin Marketing</h2>

        <h3 className="font-heading text-xl font-semibold text-ink mt-6 mb-3">GIMP (gratis, código abierto)</h3>
        <p className="text-sub leading-relaxed mb-4">
          El editor libre por excelencia. Incluye la herramienta &quot;Select by Color&quot; y el frontend de rembg (con el plugin AI de terceros) para recortes automáticos, pero el flujo manual — seleccionar, refinar máscara, exportar PNG con canal alfa — exige curva de aprendizaje real. Para un catálogo de 100 fotos, GIMP se convierte en trabajo artesanal: cada imagen es un proyecto aparte. Es gratuito de verdad, pero el precio lo pagas en horas.
        </p>

        <h3 className="font-heading text-xl font-semibold text-ink mt-6 mb-3">remove.bg (aplicación web y de escritorio)</h3>
        <p className="text-sub leading-relaxed mb-4">
          La más conocida del mercado, con app para Windows, macOS y Linux. Calidad de recorte muy buena en fotos de producto estándar. El modelo de negocio es el de siempre: la descarga gratuita sale a 0,25 megapíxeles (inutilizable para un listado de marketplace), y la resolución completa cobra por crédito — aproximadamente entre 0,20 y 1,50 USD por imagen según el plan. Además, tus fotos se suben a sus servidores para procesarse. Para uso ocasional está bien; para 400 SKUs, la factura y la cola de subida se notan.
        </p>

        <h3 className="font-heading text-xl font-semibold text-ink mt-6 mb-3">PhotoRoom (móvil y web)</h3>
        <p className="text-sub leading-relaxed mb-4">
          Muy popular entre vendedores de Poshmark, Depop y marketplaces móviles. Su versión gratuita añade marca de agua y limita resolución; el plan Pro desbloquea todo por suscripción anual. El recorte por lotes existe pero está detrás del muro de pago.
        </p>

        <h3 className="font-heading text-xl font-semibold text-ink mt-6 mb-3">Photoshop (suscripción)</h3>
        <p className="text-sub leading-relaxed mb-4">
          El estándar profesional: &quot;Seleccionar sujeto&quot; y &quot;Quitar fondo&quot; con un clic, control total de la máscara y exportación por lotes con scripts. También el más caro (suscripción mensual) y el más pesado: 4 GB de instalación y una GPU que trabaja. Tiene sentido si ya vives en Photoshop; no si solo necesitas quitar fondos en lote.
        </p>

        <h2 className="font-heading text-2xl font-bold text-ink mt-10 mb-4">La Alternativa: Procesamiento Local en el Navegador</h2>
        <p className="text-sub leading-relaxed mb-4">
          Existe una tercera vía que no es ni instalación de escritorio ni subida a la nube: el modelo de segmentación se ejecuta <em>en tu navegador</em> mediante WebAssembly. Al abrir la herramienta, un modelo de unos 42 MB se descarga una sola vez a tu equipo (en cuatro fragmentos paralelos, con barra de progreso) y queda en caché para siempre. A partir de ahí, cada imagen se procesa con tu propio procesador: la foto jamás sale de tu dispositivo, no hay cuenta, no hay marca de agua, no hay límite diario de imágenes.
        </p>
        <p className="text-sub leading-relaxed mb-6">
          La calidad del recorte proviene de una red neuronal de la familia U²-Net (configuración silueta), competitiva con los servicios de pago en fotos de producto estándar: unos 1,5 segundos por imagen en un portátil normal, y procesamiento por lotes en bloques de 8 a 15 imágenes con descarga ZIP. Si quieres ver el mecanismo completo — carga del modelo, caché, límites verificados del modelo — está documentado en <a href="/how-we-test/" className="text-accent hover:underline">cómo probamos BatchBG</a> (en inglés) y en la <a href="/troubleshooting/" className="text-accent hover:underline">guía de solución de problemas</a>.
        </p>

        <h2 className="font-heading text-2xl font-bold text-ink mt-10 mb-4">Comparativa: Escritorio vs. Navegador Local</h2>
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-sm border border-line">
            <thead>
              <tr className="bg-[#F4EFE7] text-left">
                <th className="p-3 border-b border-line"></th>
                <th className="p-3 border-b border-line">App de escritorio típica</th>
                <th className="p-3 border-b border-line">Navegador local (BatchBG)</th>
              </tr>
            </thead>
            <tbody className="text-sub">
              <tr><td className="p-3 border-b border-line font-semibold text-ink">Instalación</td><td className="p-3 border-b border-line">200 MB – 4 GB</td><td className="p-3 border-b border-line">Ninguna (modelo de 42 MB en caché del navegador)</td></tr>
              <tr><td className="p-3 border-b border-line font-semibold text-ink">Cuenta</td><td className="p-3 border-b border-line">A veces (licencia, activación)</td><td className="p-3 border-b border-line">Nunca</td></tr>
              <tr><td className="p-3 border-b border-line font-semibold text-ink">Privacidad</td><td className="p-3 border-b border-line">Local si es offline; en la nube si sube fotos</td><td className="p-3 border-b border-line">Las imágenes nunca salen de tu equipo</td></tr>
              <tr><td className="p-3 border-b border-line font-semibold text-ink">Coste</td><td className="p-3 border-b border-line">Gratis (GIMP) a suscripción mensual (Photoshop) o por imagen (remove.bg)</td><td className="p-3 border-b border-line">Gratis, sin límites ni créditos</td></tr>
              <tr><td className="p-3 border-b border-line font-semibold text-ink">Marca de agua / resolución limitada</td><td className="p-3 border-b border-line">Según el servicio</td><td className="p-3 border-b border-line">Nunca — resolución completa siempre</td></tr>
              <tr><td className="p-3 border-b border-line font-semibold text-ink">Lotes (100 fotos)</td><td className="p-3 border-b border-line">Photoshop: sí, con scripts; GIMP: manual</td><td className="p-3 border-b border-line">Sí, en bloques de 8–15 con ZIP</td></tr>
              <tr><td className="p-3 border-b border-line font-semibold text-ink">Funciona sin internet</td><td className="p-3 border-b border-line">Sí (si es local de verdad)</td><td className="p-3 border-b border-line">Sí, tras la primera descarga del modelo (con la pestaña ya abierta)</td></tr>
            </tbody>
          </table>
        </div>

        <h2 className="font-heading text-2xl font-bold text-ink mt-10 mb-4">Cuándo Tiene Sentido Cada Opción</h2>
        <ul className="list-disc pl-6 space-y-3 text-sub leading-relaxed mb-6">
          <li><strong>Photoshop:</strong> ya tienes suscripción y necesitas control de máscara píxel a píxel en fotos de estudio.</li>
          <li><strong>GIMP:</strong> presupuesto cero absoluto y no te importa el trabajo manual imagen por imagen.</li>
          <li><strong>remove.bg / PhotoRoom:</strong> necesitas integración por API para un flujo automatizado de empresa, y el coste por imagen está presupuestado.</li>
          <li><strong>Procesamiento local en el navegador:</strong> catálogos de decenas o cientos de fotos, presupuesto cero real, y quieres que tus fotos no salgan de tu equipo. Es el caso de la mayoría de vendedores de Amazon, Etsy, Shopify y eBay.</li>
        </ul>

        <h2 className="font-heading text-2xl font-bold text-ink mt-10 mb-4">Cómo Empezar en 30 Segundos</h2>
        <ol className="list-decimal pl-6 space-y-2 text-sub leading-relaxed mb-6">
          <li>Abre la <a href="/" className="text-accent hover:underline">herramienta principal de BatchBG</a> en tu navegador (Chrome, Edge, Firefox o Safari actualizados).</li>
          <li>Espera la descarga única del modelo (42 MB, cuatro fragmentos en paralelo con barra de progreso; la segunda visita carga de la caché en un par de segundos).</li>
          <li>Arrastra tu carpeta de fotos (bloques de 8–15 imágenes), revisa los recortes y descarga el ZIP.</li>
          <li>¿Necesitas además recortar a formato marketplace (1:1, 4:5)? Sigue la <a href="/batch-crop-and-remove-background/" className="text-accent hover:underline">guía de recorte y eliminación de fondo por lotes</a>.</li>
        </ol>

        <h2 className="font-heading text-2xl font-bold text-ink mt-10 mb-4">Preguntas Frecuentes</h2>
        <div className="space-y-4">
          {[
            {
              q: "¿De verdad no se suben mis fotos a ningún servidor?",
              a: "Correcto. El modelo de segmentación se descarga a tu navegador y la inferencia se ejecuta en tu propio procesador mediante WebAssembly. No existe una ruta de subida de imágenes en la herramienta: una imagen fallida falla localmente y nunca abandona tu dispositivo. Lo único que viaja por la red es la descarga inicial del modelo y analíticas anónimas de uso de la página.",
            },
            {
              q: "¿La calidad es comparable a la de una app de escritorio de pago?",
              a: "En fotos de producto estándar, sí: usamos una red de la familia U²-Net (configuración silueta) cuya calidad de bordes compite con servicios de pago. Los puntos débiles verificados son los mismos de todos los modelos: cabello complejo, objetos de vidrio o transparentes, y sujetos del mismo color que el fondo. No publicamos porcentajes de precisión que no podamos reproducir; los límites están documentados honestamente.",
            },
            {
              q: "¿Por qué la primera imagen tarda más?",
              a: "En la primera visita se descarga el modelo (42 MB, una sola vez, queda en caché del navegador) y se compila el módulo WebAssembly (unos segundos). A partir de la segunda imagen, el tiempo es constante: unos 1,5 segundos por foto en un portátil típico, incluido el procesamiento de la máscara.",
            },
            {
              q: "¿Hay límite de imágenes al día?",
              a: "No hay cuota diaria porque no hay nada que medir: el coste por imagen es cero porque la computación ocurre en tu equipo. El límite práctico es la memoria de la pestaña del navegador, por eso se recomienda procesar en bloques de 8–15 imágenes, descargar cada ZIP y vaciar la cola.",
            },
            {
              q: "¿Funciona en Windows, macOS y Linux?",
              a: "Sí: cualquier sistema con un navegador moderno (Chrome, Edge, Firefox, Safari) funciona igual, porque la aplicación no se instala en el sistema operativo sino en el navegador. Es la misma experiencia en los tres sistemas, sin versiones ni instaladores distintos.",
            },
            {
              q: "¿Puedo usar los resultados comercialmente?",
              a: "Sí. Los recortes se derivan de tus propias fotos procesadas en tu propia máquina; BatchBG no reclama derechos sobre tus imágenes ni impone licencias sobre el resultado. Verifica como siempre los derechos de la fotografía original.",
            },
          ].map((faq, i) => (
            <details key={i} className="bg-white rounded-xl border border-line p-5 group">
              <summary className="font-heading font-semibold text-ink cursor-pointer list-none flex items-center justify-between">
                {faq.q}{" "}
                <span className="text-sub group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <p className="text-sub text-sm mt-3 leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>

        <p className="text-sub leading-relaxed mt-10">
          En inglés: <a href="/free-photo-background-removal-no-credits/" className="text-accent hover:underline">eliminación de fondos gratuita sin suscripción ni créditos</a> · <a href="/blog/remove-backgrounds-100-images-at-once-free/" className="text-accent hover:underline">100 imágenes de una vez</a> · <a href="/troubleshooting/" className="text-accent hover:underline">solución de problemas</a>.
        </p>
      </article>
    </>
  );
}

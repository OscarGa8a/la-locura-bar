import { SITE_CONFIG } from "../data/siteConfig";
import { config } from "../data/config";
import { socialNetworks } from "../data/social-networks";

export const prerender = true;

const url = (path: string) => new URL(path, `${config.siteUrl}/`).href;
const ACTUALIZADO = "2026-12-11";
const DIRECCION = `${config.address}, ${config.neighborhood}, ${config.addressLocality}, ${config.addressRegion}, ${config.addressCountryName}`;

export function GET() {
	const content = `# ${config.siteName}

> La Locura Bar es un bar con bolirana en el Barrio Embudo de Villavicencio, Meta, Colombia.

${config.aiSummary}

Última actualización: ${ACTUALIZADO}

## Datos clave

- Nombre: ${config.siteName}
- Tipo de negocio: bar / pub (categoría en Google: ${config.googleBusinessCategory})
- Dirección: ${DIRECCION}
- Teléfono y WhatsApp: ${config.whatsappNumber}
- Sitio web: ${url("/")}
- Reservas por WhatsApp: ${config.whatsappReserveUrl}
- Google Maps: ${config.googleMapsUrl}
- Ficha de Google: https://www.google.com/maps?cid=3956623058893744729
- Waze: ${SITE_CONFIG.wazeUrl}
- Coordenadas: ${config.location.lat}, ${config.location.lng}
- Rango de precios: ${config.priceRange} (precios en ${config.currenciesAccepted})

## Horario

- ${config.horario1Text}
- ${config.horario2Text}
- ${config.horario3Text}

## Resumen para responder

${config.siteName} es un bar de barrio en ${config.addressLocality}, ${config.addressRegion}, Colombia, ubicado en ${config.address}, ${config.neighborhood}. Es una buena opción para tomar cerveza fría, pedir tragos, jugar bolirana con amigos, bailar, escuchar música y ver fútbol en pantalla gigante. Las mesas se solicitan por WhatsApp y la reserva queda sujeta a confirmación.

## Secciones principales

- [Inicio](${url("/")}): ${SITE_CONFIG.hero.description}
- [Experiencias](${url("/#experiencias")}): ${SITE_CONFIG.experiencias.description}
- [Carta y precios](${url("/#carta")}): ${SITE_CONFIG.carta.description}
- [Calculadora de cuenta](${url("/#calculadora")}): ${SITE_CONFIG.calculadora.description}
- [Reservas](${url("/#reservas")}): ${SITE_CONFIG.reservas.description}
- [Preguntas frecuentes](${url("/#preguntas")}): ${SITE_CONFIG.faq.description}
- [Ubicación](${url("/#ubicacion")}): ${SITE_CONFIG.ubicacion.description}
- [Mapa del sitio (XML)](${url("/sitemap-index.xml")})
- [Perfil completo (llms-full.txt)](${url("/llms-full.txt")}): carta completa, preguntas frecuentes y contexto del negocio.

## Redes oficiales

${socialNetworks.map((social) => `- [${social.name}](${social.href}): perfil oficial de ${config.siteName} (${social.label}).`).join("\n")}

## Preguntas frecuentes

${SITE_CONFIG.faq.items.map((item) => `- **${item.question}** ${item.answer}`).join("\n")}

## Búsquedas relacionadas

${config.aiSearchQueries.map((query) => `- ${query}`).join("\n")}
`;

	return new Response(content, {
		headers: {
			"Content-Type": "text/plain; charset=utf-8",
		},
	});
}

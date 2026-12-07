import { BUSINESS_CONFIG } from "../data/catalog.ts";

interface WhatsAppHandoffOptions {
  serviceName?: string;
  source?: "direct" | "style_advisor" | "service_inquiry";
  referenceId?: string;
  notes?: string;
}

/**
 * Construye el enlace de WhatsApp con formato canónico para Cronix.
 * El mensaje siempre incluye el identificador de negocio (#rsstudio)
 * para que Cronix identifique a R.S Studio de forma unívoca y consulte
 * su catálogo interno para horarios y confirmación de la cita.
 */
export function buildWhatsAppBookingUrl(options?: WhatsAppHandoffOptions): string {
  const phone = BUSINESS_CONFIG.whatsappNumber;
  const slug = BUSINESS_CONFIG.slug; // #rsstudio

  let message = "";

  if (options?.source === "style_advisor" && options.serviceName) {
    message = `¡Hola ${BUSINESS_CONFIG.name}! ${slug} Usé el Asesor de Estilo en su web y me encantó la recomendación para: *${options.serviceName}*`;
    if (options.referenceId) {
      message += ` (Ref: #${options.referenceId})`;
    }
    message += `. ¿Qué disponibilidad de horarios tienen esta semana?`;
  } else if (options?.source === "service_inquiry" && options.serviceName) {
    message = `¡Hola ${BUSINESS_CONFIG.name}! ${slug} Quisiera consultar el precio y duración de *${options.serviceName}*.`;
  } else if (options?.serviceName) {
    message = `¡Hola ${BUSINESS_CONFIG.name}! ${slug} Me gustaría agendar una cita para: *${options.serviceName}*. ¿Qué fechas tienen disponibles?`;
  } else {
    message = `¡Hola ${BUSINESS_CONFIG.name}! ${slug} Me gustaría consultar disponibilidad de citas y horarios para esta semana.`;
  }

  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phone}?text=${encodedMessage}`;
}

/**
 * Abre el chat de WhatsApp en una pestaña nueva o directamente en la app móvil.
 */
export function openWhatsAppBooking(options?: WhatsAppHandoffOptions): void {
  const url = buildWhatsAppBookingUrl(options);
  window.open(url, "_blank", "noopener,noreferrer");
}

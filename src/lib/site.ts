export const SITE = {
  name: "ALUCENTER S.R.L.",
  tagline: "Perfiles de aluminio y accesorios",
  city: "Cochabamba",
  country: "Bolivia",
  hours: "Lun–Vie 8:00–18:30 · Sáb 8:00–14:00",
  whatsapp: {
    // Número en formato internacional SIN el "+" (ej: Bolivia = 591)
    number: "59177994086",
    displayNumber: "+591 77994086",
    // Mensaje por defecto para consultas
    defaultText:
      "Hola, vengo de la web de ALUCENTER. Quiero una cotización de perfiles/accesorios.",
  },
};

export const MAIN_NAVIGATION = [
  { href: "/", label: "Inicio" },
  { href: "/productos", label: "Productos" },
  { href: "/aplicaciones", label: "Aplicaciones" },
  { href: "/nosotros", label: "Nosotros" },
  { href: "/contacto", label: "Contacto" },
];

// Helper: arma el link de WhatsApp con mensaje prellenado
export function getWhatsAppLink(text?: string) {
  const msg = encodeURIComponent(text ?? SITE.whatsapp.defaultText);
  return `https://wa.me/${SITE.whatsapp.number}?text=${msg}`;
}

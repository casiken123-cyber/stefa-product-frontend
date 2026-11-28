// Shared helpers used by the card, details page and form.

// The Laravel shop shows prices in dollars, so the catalog does too.
export const formatPrice = (price) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(Number(price));

// Lug widths, leather types and colours offered as shortcuts in the product form.
// The admin can still type anything else.
export const LUG_PRESETS = ["16", "18", "19", "20", "21", "22", "24"];
export const LEATHER_PRESETS = ["Full-grain calfskin", "Calfskin", "Suede", "Saffiano", "Crocodile-embossed", "Vegan leather"];
export const COLOR_PRESETS = ["Black", "Brown", "Tan", "Cognac", "Navy", "Grey"];
export const LENGTH_PRESETS = ["Standard", "Short", "Long", "Extra long"];

// Inline SVG so the placeholder works offline and never breaks.
export const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450">
      <rect width="600" height="450" fill="#F6EAD0"/>
      <path d="M170 320l95-115 75 85 60-70 100 100H170z" fill="#D9C193"/>
      <circle cx="235" cy="165" r="32" fill="#D9C193"/>
    </svg>`
  );

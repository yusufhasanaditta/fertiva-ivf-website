/**
 * Central site configuration.
 * TODO(owner): replace the placeholder contact details below with the real ones.
 */
export const site = {
  name: "Fertiva IVF",
  legalName: "Fertiva IVF Centre",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://fertivaivf.com",
  // Placeholders — update before launch.
  phone: "+880 1XXX-XXXXXX",
  phoneHref: "tel:+8801000000000",
  whatsappNumber: "8801000000000",
  email: "info@fertivaivf.com",
  social: {
    facebook: "",
    instagram: "",
    youtube: "",
  },
  address: {
    street: "House-2, Green Galleria, 12th Floor, Road-12, Mirpur Rd",
    locality: "Dhaka",
    postalCode: "1216",
    country: "BD",
  },
  geo: { lat: 23.8069, lng: 90.3687 },
  mapEmbed:
    "https://www.google.com/maps?q=Green+Galleria,+Mirpur+Road,+Dhaka+1216&output=embed",
  mapLink: "https://www.google.com/maps/search/?api=1&query=Green+Galleria+Mirpur+Road+Dhaka+1216",
  openingYear: "2027",
  /** Index (0-based) of the current stage in the opening timeline. */
  currentStage: 2,
} as const;

export const whatsappLink = (text?: string) =>
  `https://wa.me/${site.whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

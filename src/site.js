// Everything you may want to change later is here: name and contact.
// The page title and description for Google are in index.html.
export const SITE = {
  name: "Skoloo",
  company: "HMKTech",
  city: "Pune",
  email: "info@hmktech.in",
  whatsapp: "917720078652", // with country code and no plus
  legalDate: "29 December 2026", // shown on the privacy and terms pages: change it when they change
  loginUrl: "", // the address of the school login. Empty hides the link.
};

/** The number as people read it: +91 77200 78652 */
export const PHONE = SITE.whatsapp.replace(/^(\d{2})(\d{5})(\d{5})$/, "+$1 $2 $3");

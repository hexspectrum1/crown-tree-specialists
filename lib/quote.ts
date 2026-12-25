/** Shared by the form and the API so both sides enforce the same rules. */
export const propertyTypes = ["House", "Flat or managed building", "School or public site", "Business premises", "Land or woodland", "Development site"];
export const treeCounts = ["1", "2 to 3", "4 to 10", "More than 10", "Hedge only"];
export const treeHeights = ["Under 5 metres", "5 to 12 metres", "Over 12 metres", "Not sure"];
export const contactMethods = ["Phone", "Email", "Text message"];
export const MAX_PHOTOS = 5;
export const MAX_PHOTO_BYTES = 8 * 1024 * 1024;
export const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif"];

export const fields = ["name", "email", "phone", "postcode", "property", "service", "trees", "height", "description", "contact"] as const;
export type Field = (typeof fields)[number];
/** The questions asked on each step of the form. Photographs and the review have none that are required. */
export const steps: { title: string; short: string; fields: readonly Field[] }[] = [
  { title: "What do you need?", short: "Service", fields: ["service"] },
  { title: "The tree and the property", short: "Details", fields: ["postcode", "property", "trees", "height", "description"] },
  { title: "How do we reach you?", short: "Contact", fields: ["name", "email", "phone", "contact"] },
  { title: "Add photographs", short: "Photos", fields: [] },
  { title: "Check and send", short: "Review", fields: [] },
];
export const labels: Record<Field, string> = {
  name: "Full name", email: "Email", phone: "Phone", postcode: "Postcode", property: "Property type", service: "Service",
  trees: "Number of trees", height: "Approximate tree height", description: "Description of the work", contact: "Preferred contact method",
};
/** Offered as large choices. Every other service sits in the list below them. */
export const mainServices = ["Tree Removal", "Tree Surgery", "Crown Reduction", "Stump Grinding", "Hedge Cutting", "Emergency Tree Work"];

export type Errors = Partial<Record<Field | "photos", string>>;

const POSTCODE = /^([A-Z]{1,2}\d[A-Z\d]?) ?\d[A-Z]{2}$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validate(v: Record<Field, string>): Errors {
  const e: Errors = {};
  const digits = v.phone.replace(/\D/g, "");
  if (v.name.trim().length < 2) e.name = "Enter your full name.";
  if (!EMAIL.test(v.email.trim())) e.email = "Enter an email address like name@example.co.uk.";
  if (digits.length < 10 || digits.length > 15) e.phone = "Enter a phone number with its area code.";
  if (!POSTCODE.test(v.postcode.trim())) e.postcode = "Enter a full UK postcode, such as BS8 1AA.";
  if (!v.property) e.property = "Choose a property type.";
  if (!v.service) e.service = "Choose a service. Pick “Not sure” if you would like advice.";
  if (!v.trees) e.trees = "Choose how many trees.";
  if (!v.height) e.height = "Choose an approximate height.";
  if (v.description.trim().length < 10) e.description = "Tell us a little about the work, in a sentence or two.";
  if (v.description.length > 3000) e.description = "Keep the description under 3,000 characters.";
  if (!v.contact) e.contact = "Choose how you would like us to reply.";
  return e;
}

export function validatePhotos(files: { type: string; size: number; name: string }[]) {
  if (files.length > MAX_PHOTOS) return `Add up to ${MAX_PHOTOS} photos.`;
  for (const f of files) {
    if (!PHOTO_TYPES.includes(f.type)) return `${f.name} is not a supported photo. Use JPG, PNG, WebP or HEIC.`;
    if (f.size > MAX_PHOTO_BYTES) return `${f.name} is larger than 8MB. Choose a smaller version.`;
  }
  return undefined;
}

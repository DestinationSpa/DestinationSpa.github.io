// Fiche contact (vCard) : le bouton « Ajouter aux contacts » des maquettes /v1, /v2, /v3
// télécharge ce fichier, que le téléphone propose d'enregistrer dans le carnet d'adresses.
import { contact, content, hours } from "../lib/site";

export function GET() {
  const note = hours.map((h) => `${h.label} : ${h.text}`).join("\\n");
  const vcard = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${content.home.title}`,
    `ORG:${content.home.title}`,
    `TEL;TYPE=WORK,VOICE:${contact.tel.replace("tel:", "")}`,
    `EMAIL;TYPE=WORK:${contact.email}`,
    `ADR;TYPE=WORK:;;${contact.street};${contact.city};;${contact.postcode};France`,
    `GEO:${contact.lat};${contact.lon}`,
    "URL:https://spadestination.fr",
    ...Object.values(contact.socials).map((url) => `URL:${url}`),
    `NOTE:Horaires\\n${note}`,
    "END:VCARD",
  ].join("\r\n");
  return new Response(vcard, { headers: { "Content-Type": "text/vcard; charset=utf-8" } });
}

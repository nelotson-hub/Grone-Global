// Contact details come from src/content/site.json (edited at /admin). Do not hard-code them elsewhere.
import site from '../content/site.json';
import { phoneTel } from '../content/schema';

// Frontend-only submission endpoint (no backend server required).
// Web3Forms key registered to gronegloballtd@gmail.com (public by design: it can only send submissions to that inbox)
export const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
export const WEB3FORMS_ACCESS_KEY = 'dadb50d9-5a49-41b4-9e8c-eb53bbf4959d';

// The Business short link is for plain chats; the number is for pre-filled messages
// (wa.me/message/ links cannot carry pre-filled text).
export const WHATSAPP_NUMBER = site.contact.whatsappNumber;
export const WHATSAPP_BUSINESS_LINK = site.contact.whatsappLink;

export const COMPANY_ADDRESS = `${site.contact.streetAddress}, ${site.contact.city}, ${site.contact.state} State, Nigeria`;
export const COMPANY_PHONE_DISPLAY = site.contact.phoneDisplay;
export const COMPANY_PHONE_TEL = phoneTel(site.contact.phoneDisplay);
export const COMPANY_EMAIL = site.contact.email;

// Empty links are left out, so icons only appear once the company has that account.
export const SOCIAL_LINKS = (
  [
    ['Instagram', site.social.instagram],
    ['Facebook', site.social.facebook],
    ['TikTok', site.social.tiktok],
  ] as const
)
  .filter(([, url]) => url)
  .map(([label, url]) => ({ label, url: url as string }));

export function buildWhatsAppUrl(message?: string): string {
  if (!message) return WHATSAPP_BUSINESS_LINK;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

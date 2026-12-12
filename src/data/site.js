// Business details. Update here and the whole site follows.
// Links are from https://nambiarbuilders.com/hospitality/ (re-checked 12 Dec 2026).

// Reservations — the ONLY phone number and email shown anywhere on the site.
// Every phone CTA uses phoneHref and every email CTA uses emailHref.
export const RESERVATIONS = {
  phone: '+91 89042 14441',
  phoneHref: 'tel:+918904214441',
  email: 'id-reservation@nambiarhospitality.com',
  emailHref: 'mailto:id-reservation@nambiarhospitality.com',
};

const enquiry = (subject) =>
  `${RESERVATIONS.emailHref}?subject=${encodeURIComponent(subject)}`;

export const LINKS = {
  // Official booking engine, linked from the "Book Now" buttons on the hospitality page.
  booking: 'https://bookingengine.maximojo.com/?hid=IN-228cf4c7-18f0-4455-a918-43b70edf46df',
  // Also linked from the hospitality page.
  bookingAlt: 'https://booking.nambiarbuilders.com/',
  enquire: enquiry('Enquiry – Nambiar Club Bellezea'),
  enquireStay: enquiry('Room enquiry – Nambiar Club Bellezea'),
  enquireDining: enquiry('Table reservation – Café Macaron'),
  enquireEvent: enquiry('Event enquiry – Nambiar Club Bellezea'),
  enquireWellness: enquiry('Spa & Salon enquiry – Nambiar Club Bellezea'),
  contact: 'https://nambiarbuilders.com/contact-us',
  hospitality: 'https://nambiarbuilders.com/hospitality/',
  bellezea: 'https://nambiarbuilders.com/bellezea/',
  nambiar: 'https://nambiarbuilders.com',
  privacy: 'https://nambiarbuilders.com/privacy-policy',
  cookies: 'https://nambiarbuilders.com/cookie-policy',
  disclaimer: 'https://nambiarbuilders.com/disclaimer',
  gallery: 'https://nambiarbuilders.com/gallery',
};

// Address as shown on the club's official booking engine.
export const ADDRESS = {
  lines: ['Narayanaghatta Village, Chandapura Dommasandra Road Circle', 'near Muthanallur, Bengaluru, Karnataka'],
  map: 'https://www.google.com/maps/search/?api=1&query=Nambiar+Club+Bellezea+Narayanaghatta+Village+Bengaluru',
};

export const SOCIAL = [
  { name: 'Facebook', href: 'https://www.facebook.com/nambiarbuilders' },
  { name: 'Instagram', href: 'https://www.instagram.com/nambiarbuilders' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/company/1199211' },
  { name: 'YouTube', href: 'https://www.youtube.com/channel/UClVcpoI0GORpjgoUMEiLnpw/videos' },
];

export const NAV = [
  { label: 'Rooms', href: '#rooms' },
  { label: 'Dining', href: '#dining' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Events', href: '#events' },
  { label: 'Wellness', href: '#wellness' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#reservations' },
];

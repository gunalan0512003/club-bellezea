// All copy and facility lists, based on https://nambiarbuilders.com/hospitality/.
// Photos come only from IMG (see images.js for the verified mapping).
import {
  AirVent, Wifi, Tv, Wine, Coffee, BedDouble, Sun, Sofa, Sparkles,
  Plane, Shirt, Car, TrainFront, Stethoscope, Banknote, Baby, BrushCleaning,
  UtensilsCrossed, Accessibility,
} from 'lucide-react';
import { IMG } from './images';
import { LINKS } from './site';

export const INTRO = {
  title: 'Welcome to the world of glorious indulgence',
  text:
    'Plan a sweet escape from your everyday life, celebrate a big victory with your office mates, throw your spouse’s birthday party or host an alumni get-together over a game of Badminton or Tennis; Nambiar Club Bellezea is the place for every big little thing you need to live an incredible life.',
};

export const ROOMS_INTRO =
  'Be it a staycation or a business trip, your comfort is guaranteed at Nambiar Club Bellezea. Our well-appointed luxurious rooms are nested in a serene and cosy setting, away from the din of city life. The spacious and air-conditioned hotel rooms offer a flat-screen TV, minibar, tea/coffee-making facilities, indulgent bedding and ample balcony space to enjoy the serenity.';

export const ROOMS = [
  {
    id: 'premium',
    index: '01',
    tag: 'Signature stay',
    name: 'Premium Room',
    image: IMG.premiumRoom, // official Premium Room photo
    images: [IMG.premiumRoom, IMG.premiumRoomDetail],
    description:
      'These large rooms are perfect for a blissful staycation. Our air-conditioned, WiFi-enabled well-appointed rooms are guaranteed to leave you spellbound.',
    features: [
      { icon: AirVent, label: 'Air conditioning' },
      { icon: Wifi, label: 'Wi-Fi' },
      { icon: Tv, label: 'Flat-screen television' },
      { icon: Wine, label: 'Minibar' },
      { icon: Coffee, label: 'Tea and coffee facilities' },
      { icon: BedDouble, label: 'Indulgent bedding' },
      { icon: Sun, label: 'Balcony space' },
    ],
  },
  {
    id: 'standard',
    index: '02',
    tag: 'Effortless comfort',
    name: 'Standard Room',
    image: IMG.standardRoom, // official Standard Room photo
    images: [IMG.standardRoom],
    description:
      'Designed for effortless comfort, our standard rooms offer a relaxing environment for business travellers and guests looking for a comfortable getaway.',
    features: [
      { icon: AirVent, label: 'Air conditioning' },
      { icon: Wifi, label: 'Wi-Fi' },
      { icon: Tv, label: 'Flat-screen television' },
      { icon: Sofa, label: 'Comfortable interiors' },
      { icon: Sparkles, label: 'Modern conveniences' },
    ],
  },
];

export const CAFE_MACARON = {
  text:
    'Host breakfast meets, luncheons, surprises, soirées and anniversary parties at Café Macaron, our epicurean multi-cuisine café. Cocooned next to the swimming pool and juxtaposed with the vibrant courtyard, Café Macaron will elevate your dining experience with a well-rounded sensorial experience as you dig into your delicious meal.',
  occasions: ['Breakfast meets', 'Luncheons', 'Surprises', 'Soirées', 'Anniversary parties'],
};

export const VENUES = [
  {
    name: 'Café Macaron',
    kicker: 'Beside the pool',
    text: 'An epicurean multi-cuisine café, cocooned next to the swimming pool and the vibrant courtyard.',
    image: IMG.cafeInterior,
    href: '#cafe-macaron',
  },
  {
    name: 'Multi-cuisine Restaurant & Bar',
    kicker: 'All-day dining',
    text: 'Flavours from near and far, served in a warm, welcoming setting.',
    image: IMG.restaurantBar,
    href: LINKS.enquireDining,
  },
  {
    name: 'Café, Bistro & Lounge',
    kicker: 'Unhurried moments',
    text: 'Easy plates, good coffee and conversation that lingers.',
    image: IMG.bistroLounge,
    href: '#accommodation',
  },
];

// The official amenities list ("Spaces That Serve, Soothe & Spark Energy").
export const AMENITIES = [
  { title: 'Table Tennis', group: 'Play', image: IMG.tableTennis },
  { title: 'Badminton Court', group: 'Play', image: IMG.badmintonCourt },
  { title: 'Squash', group: 'Play', image: IMG.squashPlay },
  { title: 'Billiards', group: 'Play', image: IMG.billiards },
  { title: 'Meeting Rooms', group: 'Work', image: IMG.meetingRoom },
  { title: 'Banqueting Halls', group: 'Celebrate', image: IMG.banquetHall },
  { title: 'Conference Space', group: 'Work', image: IMG.conference },
  { title: 'Outdoor Swimming Pool', group: 'Unwind', image: IMG.outdoorPool },
  { title: 'Indoor Heated Swimming Pool', group: 'Unwind', image: IMG.indoorPool },
  { title: 'Multi-cuisine Restaurant & Bar', group: 'Dine', image: IMG.restaurantBar },
];

export const SPORTS = [
  { title: 'Squash', text: 'Fast-paced games on a well-kept court — for the committed.', image: IMG.squashPlay },
  { title: 'Badminton Court', text: 'An indoor court with professional lighting for spirited matches.', image: IMG.badmintonCourt },
  { title: 'Table Tennis', text: 'Quick reflexes and easy fun, for every age.', image: IMG.tableTennis },
  { title: 'Billiards', text: 'Unhurried games in a relaxed, social setting.', image: IMG.billiards },
  { title: 'Fitness & Recreation', text: 'A well-equipped gym to keep your routine while you stay.', image: IMG.gym },
];

export const EVENT_TYPES = [
  { title: 'Banqueting halls', text: 'Graceful halls that scale from intimate dinners to grand receptions.' },
  { title: 'Corporate events', text: 'Celebrate a big victory with your office mates — offsites, launches and team evenings.' },
  { title: 'Conferences & meetings', text: 'Conference space and meeting rooms for productive days.' },
  { title: 'Family celebrations', text: 'Birthdays, anniversaries and alumni get-togethers, beautifully hosted.' },
];

export const EVENT_SPACES = [
  { name: 'Banqueting Halls', image: IMG.banquetHallWide },
  { name: 'Conference Space', image: IMG.conference },
  { name: 'Meeting Rooms', image: IMG.meetingRoom },
];

export const WELLNESS = [
  { title: 'Spa & Salon', text: 'Restorative treatments and grooming in a calm, unhurried setting.', image: IMG.spaRitual },
  { title: 'Outdoor Swimming Pool', text: 'Sunlit swims by day, a softly glowing pool by evening.', image: IMG.poolNight },
  { title: 'Indoor Heated Swimming Pool', text: 'Warm, sheltered swims to unwind in, whatever the weather.', image: IMG.indoorPool },
];

// "Peace & Privacy, Revel Them With Us" — the three official cards, official photos.
export const ACCOMMODATION = [
  { title: 'Accommodation', text: 'Serene, well-appointed rooms away from the din of city life.', image: IMG.accommodation, href: LINKS.booking, cta: 'Book now' },
  { title: 'Café, Bistro & Lounge', text: 'Easy plates, good coffee and garden evenings.', image: IMG.bistroLounge, href: LINKS.enquireDining, cta: 'Reserve a table' },
  { title: 'Spa & Salon', text: 'Treatments designed to restore and refresh.', image: IMG.spaSalon, href: LINKS.enquireWellness, cta: 'Enquire now' },
];

export const SERVICES = [
  { icon: Plane, title: 'Travel Services' },
  { icon: Shirt, title: 'Laundry' },
  { icon: Car, title: 'Valet Service' },
  { icon: TrainFront, title: 'Airport / Railway Station Pick-up & Drop' },
  { icon: Stethoscope, title: 'Doctor On-call' },
  { icon: Banknote, title: 'Currency Exchange' },
  { icon: Baby, title: 'Baby Cots on Request' },
  { icon: BrushCleaning, title: 'Housekeeping' },
  { icon: UtensilsCrossed, title: 'In-room Dining Services' },
  { icon: Accessibility, title: 'Wheelchair Accessibility' },
];

export const GALLERY = [
  { image: IMG.poolNight, caption: 'The pool at dusk', category: 'Pools' },
  { image: IMG.queenRoom, caption: 'Turn-down welcome', category: 'Rooms' },
  { image: IMG.cafeMacaron, caption: 'Café Macaron', category: 'Dining' },
  { image: IMG.poolside, caption: 'Poolside terrace', category: 'Pools' },
  { image: IMG.diningHall, caption: 'The dining hall', category: 'Dining' },
  { image: IMG.badmintonCourt, caption: 'Indoor badminton court', category: 'Sports' },
  { image: IMG.twinRoom, caption: 'Guest room', category: 'Rooms' },
  { image: IMG.spaRitual, caption: 'Spa rituals', category: 'Wellness' },
  { image: IMG.banquetHallWide, caption: 'Banqueting hall', category: 'Events' },
  { image: IMG.poolTerrace, caption: 'Outdoor pool', category: 'Pools' },
  { image: IMG.accommodation, caption: 'Evening in your room', category: 'Rooms' },
  { image: IMG.gym, caption: 'The gym', category: 'Sports' },
  { image: IMG.restaurantEvening, caption: 'Dinner for two', category: 'Dining' },
  { image: IMG.meetingRoom, caption: 'Meeting room', category: 'Events' },
  { image: IMG.squashPlay, caption: 'Squash court', category: 'Sports' },
  { image: IMG.spaMassage, caption: 'Moments of calm', category: 'Wellness' },
];

/**
 * Single source of truth for every string, link and business detail on the page.
 * Edit here — the components read from this file, nothing is hard-coded in JSX.
 */

/** Change to the real production domain before deploying. Used for canonical URLs, OG tags and the sitemap. */
export const SITE_URL = 'https://www.diamonddogpetgrooming.com'

export const phone = {
  number: '+15153155354',
  display: '515-315-5354',
}

export const callHref = `tel:${phone.number}`

export const email = 'info@diamonddogpetgrooming.com'

export const mailtoHref = `mailto:${email}`

/** Booking provider URL. Swap for the real scheduler (Square, Vagaro, Gingr, …). */
export const BOOKING_URL = '/book'

/**
 * Google Business Profile link, used by the testimonials badge. Shares the
 * destination with the Google entry in `social` below.
 */
export const GOOGLE_REVIEWS_URL = 'https://share.google/6Qu9YPF8bAQF6VVAG'

export const business = {
  name: 'The Diamond Dog',
  legalName: 'The Diamond Dog',
  subtitle: 'Pet Grooming',
  owner: 'Kaylie',
  ownerFullName: 'Kaylie Chalupa',
  ownerRole: 'Owner and groomer',
  street: '2799 100th Street',
  city: 'Urbandale',
  region: 'IA',
  regionName: 'Iowa',
  postalCode: '50322',
  country: 'US',
  /** One line, for running text and meta descriptions. */
  addressFull: '2799 100th Street, Urbandale, IA 50322',
  /** Two lines, the way a postal address is normally set. */
  addressLines: ['2799 100th Street', 'Urbandale, IA 50322'],
  addressLine:
    '2799 100th Street, Urbandale, IA 50322. Serving Clive, Windsor Heights, Johnston and West Des Moines.',
  areaServed: ['Urbandale', 'Clive', 'Windsor Heights', 'Johnston', 'West Des Moines'],
  /**
   * Exact coordinates for the LocalBusiness geo field, left unset on purpose.
   * The full street address geocodes on its own, and a guessed pair would
   * contradict it. To fill it in: open the address in Google Maps, right-click
   * the pin, and copy the latitude/longitude from the top of the menu.
   */
  geo: null as { latitude: number; longitude: number } | null,
  hours: [
    {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '17:00',
      label: 'Mon to Fri 8 to 5',
      labelLong: 'Mon to Fri, 8:00 to 5:00',
    },
    {
      days: ['Saturday'],
      opens: '09:00',
      closes: '15:00',
      label: 'Sat 9 to 3',
      labelLong: 'Sat 9:00 to 3:00, by appointment',
    },
  ],
  hoursSummary: 'Mon to Fri 8 to 5, Sat 9 to 3 by appointment',
  copyright: '\u00A9 2026 The Diamond Dog Pet Grooming',
  priceRange: '$$',
} as const

export const social = [
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/p/The-Diamond-Dog-Pet-Grooming-Urbandale-61594372232376/',
    icon: 'facebook' as const,
  },
  { name: 'Instagram', href: 'https://www.instagram.com/diamonddogpet/', icon: 'instagram' as const },
  { name: 'Google', href: 'https://share.google/6Qu9YPF8bAQF6VVAG', icon: 'google' as const },
]

/**
 * Carrier-required disclosures for the ClickSend A2P/10DLC text programme.
 * These have to be visible on the public site for campaign approval, which is
 * why they sit in the footer on every page rather than only where numbers are
 * collected.
 */
export const smsDisclosure = [
  'Message and data rates may apply.',
  'Message frequency may vary.',
  'Opt out at any time by replying STOP.',
  'For customer care, reply HELP.',
]

/**
 * The /services hub. It lists every service by reusing the home page's service
 * mosaic, so the two can never disagree about what's offered. This object only
 * carries what the hub adds on top: its breadcrumb and its page heading.
 */
export const servicesHub = {
  breadcrumb: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
  ],
  heading: 'Dog grooming services in Urbandale',
  body:
    'Salon-grade grooming, personally guided by me, with no kenneling and home in 45 minutes to an hour.',
}

export const primaryNav = [
  { label: 'Home', href: '/' },
  {
    label: 'Services',
    href: '/services',
    children: [
      { label: 'De-Shedding Treatment', href: '/services/de-shedding-treatment' },
      { label: 'Full Groom', href: '/services/full-groom' },
      { label: 'Bath', href: '/services/bath' },
      { label: 'Sanitary Groom', href: '/services/sanitary-groom' },
      { label: 'Cat Grooming', href: '/services/cat-grooming' },
      { label: 'Add Ons & Single Services', href: '/services/add-ons' },
    ],
  },
  { label: 'Wellness', href: '/wellness' },
  { label: 'Glow Up Gallery', href: '/glow-up-gallery' },
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
]

export const hero = {
  headline: ['A more personal', 'approach to dog', 'grooming in Urbandale'],
  subhead: 'No kenneling. Home in 45 minutes to an hour.',
  body:
    'Salon-grade grooming, personally guided by me, with no kenneling and home in 45 minutes to an hour. That\u2019s health over hair, every time, right here in Urbandale.',
  proof: ['Salon-grade equipment', 'Open play pen', '18+ years grooming'],
  badge: { value: '18+', label: 'Years experience' },
  imageAlt: 'Kaylie kneeling outdoors with four freshly groomed dogs around her.',
}

export const philosophy = {
  heading: 'Health over hair, always',
  body:
    'Healthy coats make for happy pups, and a great haircut is the cherry on top. Every pup is a little different, so I tailor each groom to what their skin and coat need most. Whether we\u2019re maintaining a favorite style, starting fresh, working on skin issues and allergies, or working together to grow out that fluffy coat instead of reaching for the clippers.',
  link: { label: 'Read the philosophy', href: '/about' },
  imageAlt: 'Kaylie holding a black and white dog that is licking her cheek.',
}

export type Service = {
  slug: string
  title: string
  description: string
  imageAlt: string
  badge?: string
}

export const services = {
  eyebrow: 'Services',
  heading: 'A service built around what your dog needs',
  lede:
    'Whatever your dog needs, there\u2019s a service built around it, each with its own booking option so you\u2019re never stuck hunting for the right link.',
  featured: {
    slug: 'de-shedding-treatment',
    title: 'De-Shedding Treatment',
    description:
      'A de-shed is a multi step process built specifically to pull dead undercoat out of a double coated dog, helping them cool their temperature naturally. It starts with a high end de shedding shampoo and conditioner that is specifically formulated to loosen and release the dead hair sitting beneath the top coat, that of which I blow out! The win? Your dog is able to control their temperature and maintain comfortability through Iowa seasons\u2014 for you? It reduces shedding by up to 90 percent!',
    imageAlt: 'A double-coated Australian shepherd lying comfortably on the salon floor.',
    badge: 'Most booked',
  } satisfies Service,
  items: [
    {
      slug: 'full-groom',
      title: 'Full Groom',
      description: 'Cut, bath, blow out, nail trim, ear cleaning and anal gland expression',
      imageAlt: 'A goldendoodle standing in the salon after a full groom, wearing a patterned collar.',
    },
    {
      slug: 'bath',
      title: 'Bath',
      description: 'A full clean and refresh for short-coated breeds like Frenchies and bulldogs.',
      imageAlt: 'A short-coated dog covered in suds standing in the grooming tub.',
    },
    {
      slug: 'sanitary-groom',
      title: 'Sanitary Groom',
      description:
        'A clean tidy-up for doodles, Yorkies, Maltese, or any dog we are growing out. (This service is included in the De-shed)',
      imageAlt: 'A relaxed tan dog rolling onto its back on the salon floor.',
    },
    {
      slug: 'cat-grooming',
      title: 'Cat Grooming',
      description: 'Gentle shave-downs and sanitary trims for cats.',
      imageAlt: 'Kaylie holding a long-haired tabby cat in the salon.',
    },
  ] satisfies Service[],
  addOns: {
    slug: 'add-ons',
    title: 'Add Ons & Single Services',
    description: 'Nail trims, Medicated bath, Paw soak, Flea dip and more.',
    imageAlt: 'A close-up of a nail trim in progress on a spotted dog\u2019s paw.',
  } satisfies Service,
  cta: {
    heading: 'Not sure what your pet needs? Call or text and I can help!',
    body: 'Phone number provided can be texted 24 hours a day!',
  },
}

export const whyChoose = {
  eyebrow: 'The difference',
  heading: 'Why owners choose me',
  body:
    'Eighteen-plus years of experience and know-how, a pace that gets your dog in and out without a long, drawn-out day, schedule flexibility, and I treat your pet like my own. It\u2019s a model built around respecting both your time and your dog\u2019s comfort.',
  stats: [
    { value: '18+', label: 'Years of experience' },
    { value: '45\u201360', label: 'Minutes to home' },
    { value: 'No', label: 'Kenneling \u2014 open play pen' },
    { value: '15 min', label: 'Pre-pickup call' },
  ],
}

export const testimonials = {
  eyebrow: 'Google Reviews',
  heading: 'What owners say',
  lede: 'Nervous paws, rescue pups, first haircuts and seniors, in their owners\u2019 own words.',
  /**
   * Replace with the business's own Google reviews link \u2014 Maps place page, or
   * the "see all reviews" URL from the Google Business Profile.
   */
  reviewsUrl: GOOGLE_REVIEWS_URL,
  reviewsLabel: 'Read all reviews on Google',
  /**
   * Verbatim from the Google Business Profile. These are republished
   * third-party reviews, so they deliberately carry no Review/AggregateRating
   * structured data \u2014 see the README. `quote` takes an array when the review
   * runs to several paragraphs.
   */
  items: [
    {
      quote:
        'Kaylie is the absolute best! Winnie our corgi has never looked cuter, and we\u2019ve never felt more comfortable with a groomer. We really struggled to find a groomer that was able to clip her nails, now she has no issues at all. Kaylie truly cares and works towards long term comfort and solutions over a quick fix!',
      name: 'Craig and VonDe Stoever',
      pet: 'Winnie',
      detail: 'corgi',
      photo: 'winnie',
    },
    {
      quote:
        'I can\u2019t say enough amazing things about Kaylie and the care she gives of my girl, Gia. I have an older German Shepherd that requires a little more care and patience while grooming. Kaylie takes her time to ensure that Gia is comfortable during the process and does not rush. It gives me peace of mind knowing Gia is in such caring hands. Gia smells and looks amazing after her bath and blow out and her fur stays clean and sleek for weeks. Kaylie is always happy, friendly, and upbeat. She has a real passion for her job and treats your dog as they are her own.',
      name: 'Britton Emery',
      pet: 'Gia',
      detail: 'senior german shepherd',
      photo: 'gia',
    },
    {
      quote:
        'Murphy and I absolutely love Kaylie with Diamond Dog Grooming! Murphy is usually very nervous when it comes to having his paws handled, but Kaylie is so patient and gentle that she never has any problems with him. It\u2019s clear she truly cares about the dogs she works with and knows how to make them feel comfortable. Murphy always looks great after his appointments, and I have complete confidence leaving him in her care. After several stressful experiences with other groomers, Kaylie is the only one I trust with Murphy!',
      name: 'Crystal Tjeerdsma',
      pet: 'Murphy',
      detail: 'goldendoodle',
      photo: 'murphy',
    },
    {
      quote: [
        'I met Kaylie at a dog convention at the Altoona Outlets about two years ago. We got to talking, and when I found out she was a groomer, I immediately asked, \u201cWhat do I do with my curly girl?\u201d My dog was always getting shaved down because of mats, and I felt like I could never keep up with her coat.',
        'Kaylie gave me the best advice: daily brushing really is the key, and she told me she could show me how to do it in just a few minutes a day. I visited her salon, where she patiently demonstrated her technique and even recommended her favorite brush.',
        'Since then, Kaylie has completely transformed the way I care for my dog\u2019s coat. Thanks to her guidance, my curly girl has gone from being shaved down regularly to having the longest coat she\u2019s ever had. Even when I choose a shorter haircut, Kaylie\u2019s grooming skills are incredible. My dog always looks beautiful, well-groomed, and exactly how I envisioned.',
        'What impresses me most is that Kaylie doesn\u2019t just groom dogs, she educates owners and genuinely wants to help them succeed between appointments. Her knowledge, patience, and talent are unmatched.',
        'I can honestly say I would follow Kaylie to the ends of the earth. She has earned my complete trust, and I wouldn\u2019t want anyone else grooming my dog. If you\u2019re looking for a groomer who truly cares and delivers amazing results every time, Kaylie is the one.',
      ],
      name: 'Stacee McCrea',
      pet: 'Hannah',
      detail: 'coat grow-out',
      photo: 'hannah',
    },
  ] satisfies {
    quote: string | string[]
    name: string
    pet: string
    detail: string
    /** Key into `testimonialPhotos`; falls back to the name's initial. */
    photo?: string
  }[],
}

export const gallery = {
  eyebrow: 'The Glow Up Gallery',
  heading: 'Glow up gallery',
  lede:
    'Real grooms and full before-and-after transformations that show exactly what a health-over-hair plan can do over time.',
  link: { label: 'See more work', href: '/glow-up-gallery' },
  images: [
    {
      key: 'corgi-table',
      alt: 'A Pembroke Welsh corgi standing on the grooming table, coat brushed out and gleaming.',
      size: 'large' as const,
    },
    {
      key: 'boston-pair',
      alt: 'Two Boston terriers side by side on the grooming table, one in a plaid tie.',
      size: 'large' as const,
    },
    {
      key: 'trio-floor',
      alt: 'A brindle terrier and a white retriever sitting on the salon floor in bandanas.',
      size: 'small' as const,
    },
    {
      key: 'newfoundland',
      alt: 'A black Newfoundland lying down with a green toy after a de-shedding treatment.',
      size: 'small' as const,
    },
    {
      key: 'white-spitz',
      alt: 'A white spitz in a teal plaid necktie sitting on the grooming table.',
      size: 'small' as const,
    },
  ],
}

export const wellness = {
  eyebrow: 'Wellness',
  heading: 'Grooming is where wellness starts',
  body:
    'Grooming is the starting point for your dog\u2019s overall comfort and coat and skin health. Call to learn more about how wellness fits into your dog\u2019s plan.',
  cta: 'Call to talk it through',
  note: 'Wellness is a conversation, not a booking. This one is by phone.',
  imageAlt: 'A groomer working carefully through a sleeping goldendoodle\u2019s coat.',
}

export const finalCta = {
  heading: 'Ready to get started!',
  body: 'Let\u2019s get started. Book online, or call or text anytime.',
}

export const about = {
  breadcrumb: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
  ],
  hero: {
    heading: 'Health Over Hair - About The Diamond Dog',
    body:
      'Health over hair, personally guided from start to finish. Meet Kaylie Chalupa, the groomer behind The Diamond Dog, with over 18 years of experience in Urbandale.',
    proof: [
      { label: 'Never kenneled' },
      { label: 'One dog at a time' },
      { label: 'Home in 45 min to 1 hr' },
    ],
    badge: { value: '18+', label: 'Years experience' },
    imageAlt:
      'A corgi sitting on the grooming table beside the pile of undercoat removed during its de-shed.',
  },
  process: {
    heading: 'How a groom works with me',
    body:
      'Every groom is personally planned and guided. Most dogs are home in 45 minutes to an hour, with large and extra large dogs taking a bit longer, depending on the service and their coat. About 15 minutes before your dog is ready, you\u2019ll get a call, so there\u2019s no unnecessary waiting around while you\u2019re on your way. It\u2019s a small detail, but it\u2019s built directly out of the idea that your dog\u2019s time matters just as much as yours.',
  },
  guide: {
    heading: 'Tell me about your dog, and I\u2019ll guide you',
    body:
      'The best grooming plans start with a real conversation. Come in, tell me about your dog, their coat, their temperament, what\u2019s worked and what hasn\u2019t, and I\u2019ll guide you toward the plan that fits. I do not do one-size-fits-all packages. Call and tell me about your dog\u2019s skin and coat problems so I can give you a solution that works for you and your pet. I follow up after building a plan, because every client should feel like they\u2019re my only client, not one of many moving through on a schedule.',
    imageAlt: 'A tan and white dog rolling happily on its back on the salon floor.',
  },
  cta: {
    heading: 'Ready to get started?',
    body: 'Ready to bring your dog in? Let\u2019s get started! Book online, or call or text anytime.',
    callLabel: 'Call or text',
  },
}

/**
 * The two questions shown on /about. Deliberately separate from `faqPage`:
 * only the dedicated FAQ page emits FAQPage structured data, so the two never
 * contradict each other in search results.
 */
export const aboutFaqs = {
  eyebrow: 'Questions',
  heading: 'Frequently asked questions',
  items: [
    {
      question: 'Is my dog kenneled during grooming?',
      answer:
        'No, I don\u2019t kennel your dog during grooming. While waiting, dogs stay in a comfortable, open room or a play pen if they feel more comfortable in a smaller space rather than a cage.',
    },
    {
      question: 'How long will my dog\u2019s grooming take?',
      answer:
        'The exact time depends on the service, your dog\u2019s size and coat.',
    },
  ],
}

export const faqPage = {
  breadcrumb: [
    { label: 'Home', href: '/' },
    { label: 'FAQ', href: '/faq' },
  ],
  hero: { heading: 'Dog Grooming FAQ', callLabel: 'Call or text' },
  heading: 'The questions',
  items: [
    {
      id: 'kenneling',
      question: 'Is my dog kenneled during grooming?',
      answer:
        'No, I don\u2019t kennel your dog during grooming. While waiting, dogs stay in a comfortable, open room or a play pen if they feel more comfortable in a smaller space rather than a cage.',
      readMoreHref: '/about',
    },
    {
      id: 'bordetella',
      question: 'Why don\u2019t you require the Bordetella vaccine?',
      answer:
        'I do not require Bordetella. It is generally required for boarding dogs that stay kenneled for long periods of time. Dogs are here for a short period of time, making it unnecessary.',
      readMoreHref: '/vaccine-requirements',
    },
    {
      id: 'how-long',
      question: 'How long will my dog\u2019s grooming take?',
      answer:
        'The exact time depends on the service, your dog\u2019s size and coat.',
      readMoreHref: '/about',
    },
    {
      id: 'matting',
      question: 'My dog is matted \u2013 what will you do?',
      answer:
        'I remove the matted coat humanely. Next, I create a plan that combines a regular grooming schedule with at-home brushing, with the goal of growing the coat back out to the length desired.',
      readMoreHref: '/services/full-groom',
    },
    {
      id: 'vaccines',
      question: 'What vaccines does my dog need before grooming?',
      answer:
        'I only require Rabies and Distemper Parvo vaccines per Iowa law. Puppies can begin grooming after their second round of Distemper Parvo (usually around 12 weeks of age). Rabies is required at 16 weeks or later.',
      readMoreHref: '/vaccine-requirements',
    },
    {
      id: 'bath-vs-deshed',
      question: 'What\u2019s the difference between a bath and a de-shed?',
      answer:
        'A bath cleans the coat; my de-shedding treatment removes the dead undercoat trapped underneath it. Double-coated breeds need the de-shed, not a bath, since a bath alone won\u2019t release that undercoat - and the de-shed can reduce shedding by up to 90%.',
      readMoreHref: '/services/de-shedding-treatment',
    },
    {
      id: 'how-often',
      question: 'How often should I groom my doodle or double-coated dog?',
      answer:
        'I recommend grooming most doodle and double-coated dogs every 4 to 6 weeks. I\u2019ll work with you to build a regular pattern that fits your specific dog\u2019s coat and lifestyle.',
      readMoreHref: '/services',
    },
    {
      id: 'anxious-senior',
      question: 'Do you groom anxious or senior dogs?',
      answer:
        'Yes, anxious and senior dogs are exactly who I built my model for. Personal, unhurried attention with no kennel and no long wait tends to suit a nervous or older dog far better than a typical grooming environment.',
      readMoreHref: '/anxious-and-senior-dogs',
    },
    {
      id: 'puppy-first-groom',
      question: 'When can my puppy have its first groom?',
      answer:
        'I can give your puppy its first groom after two sets of distemper/parvo, usually around 12 weeks. Rabies is required after 16 weeks, in line with standard puppy vaccine timing.',
      readMoreHref: '/vaccine-requirements',
    },
    {
      id: 'holding-pickup',
      question: 'What if I can\u2019t pick up my dog right away?',
      answer:
        'I offer holding for a fee if you can\u2019t pick your dog up right away. A respectful heads-up is appreciated and may waive that fee - communication matters more to me than a strict cutoff time.',
      readMoreHref: '/service-agreement',
    },
  ],
  resources: {
    eyebrow: 'Before you book',
    heading: 'The rest of what you might need',
    items: [
      {
        icon: 'shield',
        title: 'Vaccine Requirements',
        description: 'What\u2019s required before a groom, and what isn\u2019t.',
        href: '/vaccine-requirements',
      },
      { icon: 'check', title: 'Service Agreement', href: '/service-agreement' },
      { icon: 'calendar', title: 'Book a groom', href: BOOKING_URL },
    ],
  },
  cta: {
    heading: 'Ready to get started?',
    body: 'Book online any time, or call or text if you\u2019d rather talk it through first.',
    callLabel: 'Call or text',
  },
}

/**
 * MoeGo booking embed. Set to null and the page renders the design's
 * placeholder panel instead of an empty iframe, so the page stays shippable if
 * the scheduler is ever moved or retired.
 */
export const BOOKING_EMBED_URL: string | null =
  'https://booking.moego.pet/ol/TheDiamondDogPetGrooming130030/landing?utm_medium=embed'

export const book = {
  breadcrumb: [
    { label: 'Home', href: '/' },
    { label: 'Book', href: '/book' },
  ],
  hero: {
    heading: 'Book Your Groom',
    body:
      'Booking below will walk you through exactly which services fit your dog, based on their breed, size, and coat, so you\u2019re never left guessing which one to pick.',
  },
  checklist: {
    title: 'Have these ready',
    items: [
      {
        icon: 'shield' as const,
        label: 'Vaccine records',
        text: 'Distemper/parvo and rabies.',
        link: { label: 'What is required', href: '/vaccine-requirements' },
      },
      {
        icon: 'check' as const,
        label: 'The service agreement',
        text: 'Fees and pickup, in plain terms.',
        link: { label: 'Read it first', href: '/service-agreement' },
      },
      {
        icon: 'paw' as const,
        label: 'Which service fits',
        text: 'Priced by coat and size.',
        link: { label: 'Compare services', href: '/services' },
      },
    ],
  },
  booking: {
    eyebrow: 'Booking',
    heading: 'The booking',
    lede:
      'Pick your service and time below. If you\u2019re not sure which service fits, call or text and I\u2019ll help you choose.',
    placeholder: 'MoeGo booking embed',
    caption: 'Booking runs on MoeGo. Wellness enquiries are by phone, not through this form.',
  },
  beforeYouBook: {
    heading: 'Before you book',
    body:
      'A couple of things worth a quick look before your appointment: our vaccine requirements and our service agreement, so there are no surprises on the day.',
    imageAlt: 'Someone booking an appointment on a laptop calendar at a sunlit desk.',
  },
  resources: {
    heading: 'The rest of what you might need',
    items: [
      {
        icon: 'info',
        title: 'FAQ',
        description: 'Straight answers to what owners ask most.',
        href: '/faq',
      },
      { icon: 'shield', title: 'Vaccine Requirements', href: '/vaccine-requirements' },
      { icon: 'check', title: 'Service Agreement', href: '/service-agreement' },
    ],
  },
  cta: {
    heading: 'Ready to get started?',
    body: 'Book online any time, or call or text if you\u2019d rather talk it through first.',
    callLabel: 'Call or text',
  },
}

/**
 * Map embed. The design gives the studio as "Urbandale, Iowa" with no street
 * address, so the map is centred on the town.
 *
 * `embedUrl` uses Google's keyless embed endpoint, which needs no API key and
 * no billing account. If you would rather use the official Maps Embed API,
 * swap in:
 *   https://www.google.com/maps/embed/v1/place?key=YOUR_KEY&q=Urbandale,IA
 */
export const map = {
  query: '2799 100th Street, Urbandale, IA 50322',
  /** Street level — close enough to find the door, wide enough to orient. */
  zoom: 16,
  embedUrl:
    'https://maps.google.com/maps?q=2799%20100th%20Street%2C%20Urbandale%2C%20IA%2050322&z=16&output=embed',
  linkUrl:
    'https://www.google.com/maps/search/?api=1&query=2799%20100th%20Street%2C%20Urbandale%2C%20IA%2050322',
  title: 'Map showing The Diamond Dog at 2799 100th Street, Urbandale, Iowa',
}

export const contact = {
  breadcrumb: [
    { label: 'Home', href: '/' },
    { label: 'Contact', href: '/contact' },
  ],
  hero: {
    heading: 'Contact & Hours',
    body:
      'The easiest ways to reach me is by phone, text, or booking directly online, and most clients find texting the fastest way to get a quick answer. Hours are Monday through Friday 8 to 5, and Saturday 9 to 3, by appointment.',
  },
  details: {
    phoneLabel: 'Phone and text',
    hoursLabel: 'Hours',
    studioLabel: 'Studio',
    studioValue: business.addressLines,
  },
  reach: {
    eyebrow: 'Contact',
    heading: 'How to reach me',
  },
  whereIWork: {
    heading: 'Where I work',
    body:
      'Diamond Dog Grooming serves Urbandale and the surrounding area, including Clive, Windsor Heights, Johnston, and West Des Moines.',
    imageAlt:
      'The front desk at The Diamond Dog, with a framed dachshund print, fresh flowers and trailing plants in the bright entry.',
  },
  cta: {
    heading: 'Ready to get started?',
    body: 'Let\u2019s get started! Book online, or call or text anytime.',
    callLabel: 'Call or text',
  },
}

export const GALLERY_TAGS = [
  'All',
  'De-Shedding Treatment',
  'Full Groom',
  'Bath',
  'Sanitary Groom',
  'Cat Grooming',
  'Add-Ons & Single Services',
] as const

export type GalleryTag = (typeof GALLERY_TAGS)[number]

export const glowUpGallery = {
  breadcrumb: [
    { label: 'Home', href: '/' },
    { label: 'Gallery', href: '/glow-up-gallery' },
  ],
  hero: {
    heading: 'The Glow Up Gallery - before, after, and the plan in between',
    body:
      'Welcome to the Glow Up Gallery. Real dogs, real transformations, including full before-and-after photos that show what a health-over-hair plan looks like over time.',
    callLabel: 'Call or text',
  },
  eyebrow: 'The Glow Up Gallery',
  heading: 'The gallery',
  /** Order here is the order shown under "All". */
  items: [
    /* ---- De-Shedding Treatment ---- */
    {
      key: 'deshed-white-spitz',
      tag: 'De-Shedding Treatment',
      shape: 'portrait',
      alt: 'A white spitz in a teal plaid necktie sitting on the grooming table, coat brushed out.',
    },
    {
      key: 'deshed-black-collie',
      tag: 'De-Shedding Treatment',
      shape: 'portrait',
      alt: 'A black collie mix on the grooming table with the brushed-out undercoat on the floor below.',
    },
    {
      key: 'deshed-corgi',
      tag: 'De-Shedding Treatment',
      shape: 'portrait',
      alt: 'A Pembroke Welsh corgi on the grooming table after a de-shedding treatment.',
    },
    {
      key: 'deshed-newfoundland',
      tag: 'De-Shedding Treatment',
      shape: 'portrait',
      alt: 'A black Newfoundland lying down with a green toy after having its double coat blown out.',
    },
    {
      key: 'deshed-kelpie',
      tag: 'De-Shedding Treatment',
      shape: 'portrait',
      alt: 'A black-and-tan kelpie standing on the grooming table, coat brushed through.',
    },
    {
      key: 'deshed-border-collie',
      tag: 'De-Shedding Treatment',
      shape: 'portrait',
      alt: 'A black-and-white border collie sitting on the salon floor after a de-shedding treatment.',
    },
    {
      key: 'aussie-resting',
      tag: 'De-Shedding Treatment',
      shape: 'square',
      alt: 'An Australian shepherd resting on the salon floor with a bright, de-shedded coat.',
    },
    {
      key: 'deshed-three-dogs',
      tag: 'De-Shedding Treatment',
      shape: 'square',
      alt: 'Three dogs — a brindle terrier, a hound in a bandana and a white retriever — looking up together.',
    },
    /* ---- Full Groom ---- */
    {
      key: 'fullgroom-orange-bandana',
      tag: 'Full Groom',
      shape: 'portrait',
      alt: 'A cream cockapoo in an orange patterned bandana sitting on the grooming table.',
    },
    {
      key: 'fullgroom-cream-doodle-sit',
      tag: 'Full Groom',
      shape: 'portrait',
      alt: 'A cream goldendoodle sitting on the grooming table after a full haircut.',
    },
    {
      key: 'fullgroom-tan-doodle-floor',
      tag: 'Full Groom',
      shape: 'portrait',
      alt: 'A tan goldendoodle in a rust bandana sitting on the salon floor, tail fanned out.',
    },
    {
      key: 'fullgroom-apricot-poodle',
      tag: 'Full Groom',
      shape: 'portrait',
      alt: 'An apricot poodle in a burgundy check bandana, freshly scissored into a rounded trim.',
    },
    {
      key: 'fullgroom-poodle-necktie',
      tag: 'Full Groom',
      shape: 'portrait',
      alt: 'A silver poodle wearing a plaid necktie, tongue out, on the grooming table.',
    },
    {
      key: 'fullgroom-chocolate-poodle',
      tag: 'Full Groom',
      shape: 'portrait',
      alt: 'A chocolate poodle in an orange plaid bandana sitting after a full groom.',
    },
    {
      key: 'fullgroom-brown-terrier',
      tag: 'Full Groom',
      shape: 'portrait',
      alt: 'A small brown terrier mix in an orange harness standing on the grooming table.',
    },
    {
      key: 'fullgroom-lavender-bandana',
      tag: 'Full Groom',
      shape: 'portrait',
      alt: 'A cream cockapoo in a lavender bandana, tongue out, sitting on the grooming table.',
    },
    {
      key: 'fullgroom-red-doodle-stand',
      tag: 'Full Groom',
      shape: 'portrait',
      alt: 'A red goldendoodle standing in profile on the grooming table after a full haircut.',
    },
    {
      key: 'cream-doodle',
      tag: 'Full Groom',
      shape: 'square',
      alt: 'A cream goldendoodle standing in front of a bookshelf after a full groom.',
    },
    /* ---- Bath ---- */
    {
      key: 'bath-shower-cap',
      tag: 'Bath',
      shape: 'portrait',
      alt: 'A brown pit bull in a pink shower cap standing in the stainless bathing tub.',
    },
    {
      key: 'bath-pointer-doorway',
      tag: 'Bath',
      shape: 'portrait',
      alt: 'A brown-and-white pointer mix on a pink lead sitting by the salon door after a bath.',
    },
    {
      key: 'bath-boston-pair',
      tag: 'Bath',
      shape: 'portrait',
      alt: 'Two Boston terriers standing side by side on the grooming table after their baths.',
    },
    {
      key: 'bath-basset-tub',
      tag: 'Bath',
      shape: 'portrait',
      alt: 'A basset hound standing in the stainless bathing tub.',
    },
    {
      key: 'bath-hound-pair',
      tag: 'Bath',
      shape: 'portrait',
      alt: 'Two hounds looking up from the open play pen, clean and dry after their baths.',
    },
    {
      key: 'bath-suds',
      tag: 'Bath',
      shape: 'square',
      alt: 'A short-coated dog covered in suds standing in the grooming tub.',
    },
    /* ---- Sanitary Groom ---- */
    {
      key: 'sanitary-apricot-poodle',
      tag: 'Sanitary Groom',
      shape: 'portrait',
      alt: 'An apricot toy poodle sitting on the salon floor after a sanitary tidy-up.',
    },
    {
      key: 'sanitary-bichon-bowtie',
      tag: 'Sanitary Groom',
      shape: 'portrait',
      alt: 'A cream bichon in a navy bow tie sitting on the grooming table.',
    },
    {
      key: 'sanitary-cockapoo-table',
      tag: 'Sanitary Groom',
      shape: 'portrait',
      alt: 'An apricot cockapoo sitting on the grooming table during a sanitary trim.',
    },
    {
      key: 'sanitary-yorkie',
      tag: 'Sanitary Groom',
      shape: 'portrait',
      alt: 'A Yorkshire terrier in a red collar standing on the grooming table after a sanitary trim.',
    },
    {
      key: 'sanitary-chihuahua',
      tag: 'Sanitary Groom',
      shape: 'portrait',
      alt: 'A long-haired chihuahua in an orange bow tie sitting on the grooming table after a sanitary trim.',
    },
    {
      key: 'dog-rolling',
      tag: 'Sanitary Groom',
      shape: 'wide',
      alt: 'A tan and white dog rolling happily on its back on the salon floor after a sanitary groom.',
    },
    /* ---- Cat Grooming ---- */
    {
      key: 'orange-cat',
      tag: 'Cat Grooming',
      shape: 'square',
      alt: 'An orange cat resting on the table after a lion-cut shave-down.',
    },
    /* ---- Add-Ons & Single Services ---- */
    {
      key: 'red-poodle-bandana',
      tag: 'Add-Ons & Single Services',
      shape: 'square',
      alt: 'A red poodle in a paw-print bandana sitting on the grooming table.',
    },
  ] satisfies {
    key: string
    tag: GalleryTag
    shape: 'wide' | 'square' | 'portrait'
    alt: string
  }[],
  cta: {
    heading: 'Ready to get started?',
    body: 'Like what you see? Let\u2019s get started! Book online, or call or text anytime.',
    callLabel: 'Call or text',
  },
}

export const serviceAgreement = {
  breadcrumb: [
    { label: 'Home', href: '/' },
    { label: 'Service Agreement', href: '/service-agreement' },
  ],
  heading: 'Service Agreement',
  callLabel: 'Call or text',
  sections: [
    {
      id: 'matting-behavior-fee',
      heading: 'The matting & behavior fee',
      body:
        'Some grooms carry an added fee for heavy matting or difficult behavior, assessed in person when your dog arrives. It reflects the real time and care a harder groom takes, and is assessed honestly on the day of arrival.',
    },
    {
      id: 'holding-pickup',
      heading: 'Holding & pickup',
      body:
        'A fee applies if your dog is held for an extended time after their groom is finished, since holding your dog isn\u2019t the same as daycare and takes up time and space meant for the next appointment. That said, communication goes a long way here, a respectful heads-up that you\u2019ll be running late is genuinely appreciated and may waive that fee entirely.',
    },
  ],
  faq: {
    eyebrow: 'Questions',
    heading: 'Frequently asked questions',
    /** Pulled from faqPage.items by id, so the wording can never drift. */
    itemIds: ['holding-pickup'],
  },
  cta: {
    heading: 'Ready to get started?',
    body: 'Like what you see? Let\u2019s get started! Book online, or call or text anytime.',
    callLabel: 'Call or text',
  },
}

/**
 * Privacy policy, supplied by the client and reproduced here as the text of
 * record. It runs at the foot of /service-agreement so there is one public URL
 * carrying both the terms and the privacy terms — which is what the SMS
 * carriers ask to see when reviewing the text programme.
 *
 * All five of the source document's bracketed placeholders are filled from the
 * business details above, so none of them can drift from the rest of the site.
 */
/**
 * Terms for the text message programme, written to the checklist a carrier
 * applies when approving an A2P/10DLC campaign: the sending company by name,
 * what messages cost, how often they arrive, how to stop them, how to get help
 * including an email address, and a link to the privacy policy. ClickSend
 * reviews this against the service agreement URL, which is why it lives here
 * rather than on a page of its own.
 *
 * The heading is "Terms and Conditions" and the six points are kept in the
 * reviewer's own order and wording on purpose: approval is a checklist match,
 * so paraphrasing costs more than it gains.
 */
export const smsTerms = {
  id: 'terms-and-conditions',
  heading: 'Terms and Conditions',
  blocks: [
    {
      list: [
        `${business.legalName} ${business.subtitle}`,
        'Message and data rates may apply',
        'Message frequency may vary',
        `Text STOP to [${phone.display}](${callHref}) to unsubscribe`,
        `Reply HELP to receive help, or email us at [${email}](${mailtoHref})`,
        `Privacy Policy: [${SITE_URL}/service-agreement#privacy-policy](${SITE_URL}/service-agreement#privacy-policy)`,
      ],
    },
  ],
}

export const privacyPolicy = {
  id: 'privacy-policy',
  heading: 'Privacy Policy',
  effective: 'Effective date: October 21, 2026',
  intro:
    'No mobile information will be shared or sold with third parties/affiliates for marketing/promotional purposes. All the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.',
  sections: [
    {
      id: 'privacy-information-we-collect',
      heading: 'Information We Collect',
      body: [
        '**Information you give us.** When you fill out a contact, booking request, or quote form on our Site, we collect the information you choose to provide, which may include:',
        {
          list: [
            'Your name, email address, and phone number',
            'Your pet’s name, breed, size, age, and grooming needs',
            'Preferred appointment dates or times',
            'Any other details you include in your message',
          ],
        },
        '**Information collected automatically.** Like most websites, our hosting provider may automatically record basic technical information such as your IP address, browser type, device type, and the pages you visit. This information is used to keep the Site running securely and is not used to identify you personally.',
      ],
    },
    {
      id: 'privacy-how-we-use-your-information',
      heading: 'How We Use Your Information',
      body: [
        {
          list: [
            'To respond to your questions and quote requests',
            'To schedule, confirm, or follow up on grooming appointments',
            'To provide the services you request and care for your pet',
            'To maintain, secure, and improve our Site',
            'To comply with legal obligations',
          ],
        },
        'We will only send you promotional emails or text messages if you have agreed to receive them. You can opt out at any time by following the unsubscribe instructions or replying STOP to a text message.',
      ],
    },
    {
      id: 'privacy-how-we-share-your-information',
      heading: 'How We Share Your Information',
      body: [
        'We do not sell, rent, or trade your personal information. We share it only in these limited situations:',
        {
          list: [
            '**Service providers** who help us operate our Site and business, such as website hosting, form processing, email, scheduling, and website analytics services. They may use your information only to perform services for us.',
            '**Legal reasons**, when required by law or to protect the rights, safety, or property of Diamond Dog, our customers, or others.',
            '**Business transfers**, if our business is sold or merged, in which case your information may be transferred to the new owner.',
          ],
        },
      ],
    },
    {
      id: 'privacy-cookies',
      heading: 'Cookies',
      body:
        'Our Site uses essential cookies needed for basic functions such as submitting forms and preventing spam. We also use Google Analytics, which sets cookies that tell us how visitors find and use the Site — for example which pages are viewed and roughly where visitors are. That information is reported to us in aggregate and is not used to identify you personally. You can set your browser to refuse cookies, but some parts of the Site may not work properly as a result.',
    },
    {
      id: 'privacy-data-retention',
      heading: 'Data Retention',
      body:
        'We keep your information only as long as needed to respond to you, provide our services, keep accurate business records, and meet legal requirements. When it is no longer needed, we delete it or store it securely.',
    },
    {
      id: 'privacy-how-we-protect-your-information',
      heading: 'How We Protect Your Information',
      body:
        'We use reasonable administrative, technical, and physical safeguards to protect your information. No method of transmission over the internet or electronic storage is completely secure, so we cannot guarantee absolute security.',
    },
    {
      id: 'privacy-your-choices-and-rights',
      heading: 'Your Choices and Rights',
      body:
        'You may contact us at any time to request access to, correction of, or deletion of the personal information we hold about you. Depending on where you live, you may have additional rights under state privacy laws. We will respond to verified requests within the time required by law.',
    },
    {
      id: 'privacy-links-to-other-websites',
      heading: 'Links to Other Websites',
      body:
        'Our Site may link to third-party websites, such as social media pages or map services. We are not responsible for the privacy practices of those sites and encourage you to review their policies.',
    },
    {
      id: 'privacy-changes-to-this-policy',
      heading: 'Changes to This Policy',
      body:
        'We may update this Privacy Policy from time to time. Any changes will be posted on this page with an updated effective date.',
    },
    {
      id: 'privacy-contact-us',
      heading: 'Contact Us',
      body: [
        'If you have questions about this Privacy Policy or your information, please contact us:',
        {
          lines: [
            'The Diamond Dog Pet Grooming',
            business.street,
            `${business.city}, ${business.region} ${business.postalCode}`,
            { text: `Phone: ${phone.display}`, href: callHref },
            { text: `Email: ${email}`, href: mailtoHref },
          ],
        },
      ],
    },
  ],
}

/** Look up FAQ entries by id for pages that reuse a question. */
export function faqsById(ids: string[]) {
  return ids
    .map((id) => faqPage.items.find((item) => item.id === id))
    .filter((item): item is (typeof faqPage.items)[number] => Boolean(item))
}

export const vaccineRequirements = {
  breadcrumb: [
    { label: 'Home', href: '/' },
    { label: 'Vaccine Requirements', href: '/vaccine-requirements' },
  ],
  heading: 'Vaccine Requirements',
  callLabel: 'Call or text',
  sections: [
    {
      id: 'what-the-law-requires',
      heading: 'What the law requires',
      body:
        'Only two vaccines are actually required before grooming: distemper/parvo and rabies. Nothing else is needed to book.',
    },
    {
      id: 'why-no-bordetella',
      heading: 'Why we don\u2019t require the Bordetella vaccine',
      body:
        'Bordetella is typically required for long-term boarding, not for a grooming visit. Most groomers require it because dogs are co-mingled and kenneled together over extended stays, which is exactly the environment where airborne illness like kennel cough spreads. A grooming appointment here doesn\u2019t create that kind of prolonged exposure, so the vaccine that exists to guard against it isn\u2019t required.',
    },
    {
      id: 'puppies',
      heading: 'Puppies',
      body:
        'A puppy\u2019s earliest groom can happen after two sets of distemper/parvo vaccines, typically around 12 weeks old. Rabies vaccination is required after 16 weeks, which lines up with standard puppy vaccine schedules most owners are already following with their vet.',
    },
    {
      id: 'how-to-send-records',
      heading: 'How to send your records',
      body:
        'Sending vaccine records is simple. Just email them over ahead of your appointment, and they\u2019ll be kept on file so you don\u2019t need to bring paperwork every visit.',
    },
  ],
  faq: {
    eyebrow: 'Questions',
    heading: 'Frequently asked questions',
    /** Pulled from faqPage.items by id, so the wording can never drift. */
    itemIds: ['bordetella', 'puppy-first-groom'],
  },
  cta: {
    heading: 'Ready to get started?',
    body: 'Let\u2019s get started! Book online, or call or text anytime.',
    callLabel: 'Call or text',
  },
}

export const wellnessPage = {
  breadcrumb: [
    { label: 'Home', href: '/' },
    { label: 'Wellness', href: '/wellness' },
  ],
  hero: {
    heading: 'Where Grooming Meets Wellness',
    body:
      'I\u2019m looking at their skin, coat, dental, gland expression and ear health.',
    callLabel: 'Call or text',
    imageAlt: 'A freshly bathed white spitz wrapped in a bright blue towel, tongue out and happy.',
  },
  signals: {
    eyebrow: 'What I watch while I work',
    heading: 'A groom is a window into how your dog is doing',
    items: [
      {
        icon: 'sparkle',
        title: 'Coat health',
        description:
          'Hydrate dry, curly coats to prevent matting, exfoliation for our extra oily coats, de-sheds and more!',
      },
      {
        icon: 'leaf',
        title: 'Skin',
        description: 'We look at hydration, redness, oil production, flaky or healthy!',
      },
      {
        icon: 'heart',
        title: 'Comfort',
        description:
          'We watch for joint comfort, anxiety level, handling tolerance and touch sensitivity.',
      },
      {
        icon: 'calendar',
        title: 'The right schedule',
        description:
          'We create a schedule to get your dog\u2019s skin and coat back to top notch.',
      },
    ],
  },
  philosophy: {
    heading: 'The wellness philosophy',
    body:
      '\u201CWhere grooming meets wellness\u201D means I treat every groom as a window into how your dog is really doing. A coat that\u2019s gone dull, skin that reacts differently than it used to, a dog who\u2019s suddenly uncomfortable being brushed in one spot - I notice those things while I work, because I\u2019m with your dog one-on-one from start to finish, not rushing them through a line. To me, none of that is separate from grooming. It\u2019s the same health-over-hair thinking that shapes every cut I do: your dog\u2019s comfort and long-term skin and coat health come first, and the look follows from that. So instead of sending you home with a nice haircut and nothing else, I\u2019ll tell you what I\u2019m seeing and help you build a plan around it - the right bath, the right schedule, the things to keep an eye on. It\u2019s a plan built around your whole dog, not just today\u2019s appointment.',
    link: { label: 'Read the philosophy', href: '/about' },
    imageAlt: 'An owner crouching beside her golden retriever among autumn leaves.',
  },
  assess: {
    heading: 'Come in and let me assess your dog',
    body:
      'The best way to start is simple: bring your dog in and tell me about them. What their coat\u2019s been doing, how they handle grooming, what\u2019s worked and what hasn\u2019t, anything you\u2019ve been wondering about. From there I\u2019ll take a real look and guide you on what they actually need - both the grooming side and the wellness side. I don\u2019t do one-size-fits-all packages, and I don\u2019t guess. I\u2019d rather have a real conversation with you, because that\u2019s genuinely how I work best. I also follow up after we build a plan, because I want every client to feel like they\u2019re my only client, not one dog moving through a busy day. If that sounds like what you\u2019ve been looking for, give me a call and let\u2019s talk through your dog.',
    callLabel: 'Call or text',
    link: { label: 'Anxious and senior dogs', href: '/anxious-and-senior-dogs' },
  },
  boundary: {
    heading: 'Where wellness ends and the vet begins',
    body:
      'To be clear about where my line is: wellness with me means comfort, skin, and coat health - nothing medical. I\u2019m not diagnosing or treating anything. If I notice something that looks like it needs a vet, I\u2019ll tell you plainly and point you to your vet or the right specialist. That boundary matters to me, and I take it seriously. It\u2019s part of taking real care of your dog.',
  },
  cta: {
    heading: 'Want to talk through your dog\u2019s coat, comfort, or overall wellness?',
    body:
      'Give me a call or text and let\u2019s start the conversation - no booking widget, just a real talk about your dog.',
    callLabel: 'Call or text',
    note: 'Wellness is a conversation, not a booking. This one is by phone.',
  },
}

export const anxiousSeniorDogs = {
  breadcrumb: [
    { label: 'Home', href: '/' },
    { label: 'Anxious & Senior Dogs', href: '/anxious-and-senior-dogs' },
  ],
  hero: {
    heading: 'Grooming for Anxious & Senior Dogs in Urbandale',
    body:
      'We take a little extra time with our senior pets, making sure they feel safe, comfortable and never rushed. Our senior pups truly have our hearts, and our goal is for them to enjoy their time with us and leave feeling clean, comfortable and refreshed.',
    callLabel: 'Call or text',
    proof: [
      { icon: 'home', label: 'Never kenneled' },
      { icon: 'paw', label: 'One dog at a time' },
      { icon: 'clock', label: 'Home in 45 min to 1 hr' },
    ],
    imageAlt:
      'A long-coated black and white dog standing calmly on the grooming table in the salon.',
  },
  why: {
    heading: 'Why this model suits an anxious or senior dog',
    body:
      'An anxious or senior dog does best when the things that usually make grooming stressful are simply removed. Here, your dog is personally guided through their groom by me, with no room full of barking dogs and no kennel while they wait their turn, just a comfortable play pen. Most grooms are done in 45 minutes to an hour, with large and extra large dogs taking a bit longer, so there\u2019s no long, anxious wait built into the day. If your dog has had a rough grooming experience before, whether at a busy salon or somewhere they were kenneled between steps, this structure is built to be different and more personal.',
    imageAlt: 'A small red poodle being gently brushed around the face with a slicker brush.',
  },
  exception: {
    heading: 'The one exception',
    body:
      'I have a play pen provided should your dog need, or want to be in their own space away from other dogs. Otherwise, it\u2019s toys and play in the main grooming room while we wait for you to arrive! Reminder, we do not provide daycare services and ask for pick up to be within 40 minutes of their finished appointment.',
    imageAlt:
      'A red-coated dog resting on a bed inside the open play pen, with a water bowl beside it and leashes hanging on the wall.',
  },
  faq: {
    eyebrow: 'Questions',
    heading: 'Frequently asked questions',
    /** Pulled from faqPage.items by id, so the wording can never drift. */
    itemIds: ['anxious-senior', 'kenneling'],
  },
  cta: {
    heading: 'Ready to get started?',
    body:
      'Not sure how your dog will handle grooming? Call or text to talk it through, or book online when you\u2019re ready.',
    callLabel: 'Call or text',
  },
}

export const addOnsPage = {
  breadcrumb: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Add-Ons & Single Services', href: '/services/add-ons' },
  ],
  hero: {
    heading: 'Add-Ons & Single Services in Urbandale',
    body:
      'Need just one thing, like a nail trim or a medicated bath? Single services and add-ons are available in Urbandale. Walk-ins are welcome for nail trims and gland expression during grooming hours - Monday to Friday 8 to 5, Saturday 9 to 3.',
    imageAlt: 'A dalmatian\u2019s paw held gently while its nails are clipped.',
  },
  nails: {
    heading: 'Nails',
    body:
      'No appointment needed for a quick nail trim. Just text me to see if I\u2019m in, and I respond quickly. Anal gland expression works the same way. Bring in any pet for a nail trim, and yes, I mean any: dogs, cats, whatever needs a trim. If you\u2019d rather lock in a time you can still book online. The salon runs by appointment, so text before coming by.',
    details: [
      { label: 'Monday to Friday', value: '8:00 to 5:00' },
      { label: 'Saturday', value: '9:00 to 3:00, by appointment' },
    ],
    imageAlt: 'A groomer in black gloves trimming the paw hair of a yorkshire terrier.',
  },
  overview: {
    heading: 'Single services & add-ons',
    body:
      'Beyond a full groom or bath, several services are available on their own or as an add-on to a groom: anal gland expression, a nail trim for any pet, a medicated bath, a flea bath added onto a groom, skunk treatment added onto a groom, and ear hair plucking. Some of these work well as standalone visits, and others make the most sense tacked onto a groom you already have scheduled. We can help you sort out which fits your dog.',
  },
  fun: {
    heading: 'The fun ones',
    body:
      'For dogs who could use a little extra flair, coat color and nail polish are both available. It\u2019s a small touch that a lot of owners enjoy for a special occasion or just for fun, done with the same care as everything else.',
    imageAlt: 'A dog\u2019s paw resting in a person\u2019s hand, nails freshly trimmed.',
  },
  pricing: {
    eyebrow: 'Pricing',
    heading: 'Prices',
    note: 'All services are subject to a matting or behavior fee, assessed in person.',
    tables: [
      {
        caption: 'Add-Ons & Single Services',
        columns: ['Service', 'Price'],
        rows: [
          ['Anal gland expression', '$20'],
          ['Nail trim, any pet', '$15'],
          ['Medicated bath', '$15 small-medium \u00B7 $25 large-XL'],
          ['Paw soak', '$15'],
          ['Flea bath', '$25 small-medium \u00B7 $45 large-XL'],
          ['Skunk treatment', '$50 starting'],
          ['Coat color, dye on tail, feet and/or ears', '$15 starting'],
          ['Nail polish', '$20'],
          ['Teeth brushing, dogs with no tartar only', '$10'],
        ],
      },
    ],
  },
  more: {
    eyebrow: 'More services',
    heading: 'Other ways I can help your dog',
    items: [
      {
        icon: 'wind',
        title: 'De-Shedding Treatment',
        description:
          'A de-shedding treatment removes the dead undercoat trapped beneath your dog\u2019s fur, reducing shedding by up to 90%.',
        href: '/services/de-shedding-treatment',
      },
      { icon: 'scissors', title: 'Full Groom', href: '/services/full-groom' },
      { icon: 'droplet', title: 'Bath', href: '/services/bath' },
    ],
  },
  cta: {
    heading: 'Ready to get started?',
    body: 'Just need one thing done? Book online, call, or text to ask what fits your dog.',
    callLabel: 'Call or text',
  },
}

export const bathPage = {
  breadcrumb: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Bath', href: '/services/bath' },
  ],
  hero: {
    heading: 'Dog Bath & Tidy in Urbandale',
    body:
      'A dog bath is a full clean and tidy-up for short-coated dogs, or a quick refresh after a dirty day, done right here in Urbandale.',
    imageAlt: 'A short-coated dog standing happily in a tub full of suds.',
  },
  included: {
    blocks: [
      {
        heading: 'What\u2019s included',
        body:
          'The bath service covers nail trim, ear cleaning, anal gland expression, a full bath, brush-out, and blow out. It\u2019s a complete refresh for a dog that doesn\u2019t need a haircut, just a proper clean.',
      },
      {
        heading: 'Typical breeds',
        body:
          'This service fits short-coated breeds well. Pitbulls, Frenchies, bulldogs, and German shorthair pointers, along with any dog that just needs a bath after a muddy walk or a rough day outside.',
      },
    ],
    items: [
      { icon: 'scissors', label: 'Nail trim' },
      { icon: 'droplet', label: 'Anal gland expression' },
      { icon: 'sparkle', label: 'Brush-out' },
      { icon: 'ear', label: 'Ear cleaning' },
      { icon: 'droplet', label: 'Full bath' },
      { icon: 'wind', label: 'Blow out' },
    ],
    imageAlt: 'A wet red setter grinning over the edge of the stainless grooming tub.',
  },
  doubleCoated: {
    heading: 'Double-coated dog? You need a de-shed, not a bath',
    body:
      'If your dog is double-coated, a regular bath won\u2019t get the job done. A bath cleans the topcoat, but it doesn\u2019t remove the dead undercoat trapped underneath, which is the part actually driving most of the shedding you\u2019re dealing with at home. For that, a de-shedding treatment is the right service, built specifically to pull that dead undercoat out rather than just rinse over it.',
  },
  faq: {
    eyebrow: 'Questions',
    heading: 'Frequently asked questions',
    /** Pulled from faqPage.items by id, so the wording can never drift. */
    itemIds: ['bath-vs-deshed', 'kenneling'],
  },
  pricing: {
    eyebrow: 'Pricing',
    heading: 'Pricing',
    note: 'All services are subject to a matting or behavior fee, assessed in person.',
    tables: [
      {
        caption: 'Bath',
        columns: ['By weight (lbs)', 'Price'],
        rows: [
          ['XSmall, 0-10', '$35'],
          ['Small, 11-25', '$40'],
          ['Medium, 26-45', '$50'],
          ['Large, 46-85', '$75'],
          ['X-Large, 86-100', '$85'],
          ['Giant / XXL, 101+', '$100'],
        ],
      },
    ],
  },
  more: {
    heading: 'Other ways I can help your dog',
    items: [
      {
        icon: 'wind',
        title: 'De-Shedding Treatment',
        description:
          'A de-shedding treatment removes the dead undercoat trapped beneath your dog\u2019s fur, reducing shedding by up to 90%.',
        href: '/services/de-shedding-treatment',
      },
      { icon: 'scissors', title: 'Full Groom', href: '/services/full-groom' },
      { icon: 'paw', title: 'Sanitary Groom', href: '/services/sanitary-groom' },
    ],
  },
  cta: {
    heading: 'Ready to get started?',
    body: 'Ready for a fresh, clean dog? Book your bath online today.',
    callLabel: 'Call or text',
  },
}

export const catGroomingPage = {
  breadcrumb: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Cat Grooming', href: '/services/cat-grooming' },
  ],
  hero: {
    heading: 'Cat Grooming in Urbandale',
    body:
      'Cats get gentle, personal grooming here too, including shave-downs, sanitary trims, and nail and ear care in Urbandale and the Des Moines area.',
    imageAlt: 'Kaylie holding a long-haired tabby cat in the salon.',
  },
  shave: {
    heading: 'Cat shave',
    body:
      'A cat shave-down includes a full shave, nail trim, a clean-up with pet-friendly wipes, and ear cleaning. It\u2019s a calm, quick process built around how differently cats respond to grooming compared to dogs.',
    imageAlt: 'A ginger cat resting on the grooming table after a shave-down.',
  },
  sanitary: {
    heading: 'Cat sanitary',
    body:
      'A cat sanitary service covers a nail trim, ear cleaning, and a shave of any soiled or matted areas, whether that\u2019s the private areas specifically or just the spots where matting has formed.',
  },
  /**
   * This question is specific to the cat page and deliberately not in
   * `faqPage.items` — adding it there would put it on /faq, which the design
   * scopes to the ten dog questions.
   */
  faq: {
    eyebrow: 'Questions',
    heading: 'Frequently asked questions',
    items: [
      {
        question: 'Do you groom cats?',
        answer:
          'Yes, cat grooming is available, including shave-downs and sanitary trims. The same calm, one-on-one setting that suits anxious dogs also works well for most cats.',
      },
    ],
  },
  banner: {
    imageAlt: 'A cat being blow-dried gently after its groom, licking its nose.',
  },
  pricing: {
    eyebrow: 'Pricing',
    heading: 'Pricing',
    note: 'All services are subject to a matting or behavior fee, assessed in person.',
    tables: [
      {
        caption: 'Cat Grooming',
        columns: ['Service', 'Time', 'Price'],
        rows: [
          ['Cat shave', '20 min', '$80 onsite'],
          ['Cat Bath', '', '$45 onsite'],
          ['Cat Sanitary / Spot Shave', '10 min', '$55 onsite'],
          ['Nail Trim (Cat)', '', '$28 add'],
          ['Brush Out', '10 min', '$20 add'],
        ],
      },
    ],
  },
  more: {
    heading: 'Other ways I can help your dog',
    items: [
      {
        icon: 'wind',
        title: 'De-Shedding Treatment',
        description:
          'A de-shedding treatment removes the dead undercoat trapped beneath your dog\u2019s fur, reducing shedding by up to 90%.',
        href: '/services/de-shedding-treatment',
      },
      { icon: 'scissors', title: 'Full Groom', href: '/services/full-groom' },
      { icon: 'droplet', title: 'Bath', href: '/services/bath' },
    ],
  },
  cta: {
    heading: 'Ready to get started?',
    body: 'Ready to book your cat\u2019s groom? Book online or call or text to ask any questions first.',
    callLabel: 'Call or text',
  },
}

export const deSheddingPage = {
  breadcrumb: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'De-Shedding Treatment', href: '/services/de-shedding-treatment' },
  ],
  hero: {
    heading: 'De-Shedding Treatment for Dogs in Urbandale',
    body:
      'A de-shedding treatment removes the dead undercoat trapped beneath your dog\u2019s fur, reducing shedding by up to 90%. Available in Urbandale for double-coated and heavy-shedding breeds.',
    callLabel: 'Call or text',
    imageAlt: 'An Australian shepherd lying on the salon floor with a glossy, de-shedded coat.',
  },
  process: {
    heading: 'What is the process of a de-shed and what does it do for my dog?',
    paragraphs: [
      'Dogs use their coat to help control their body temperature. A dead coat no longer helps with that and will fall out, which is the shedding you see at home.',
      'A de-shed treatment is a multi-step process built specifically to pull dead undercoat out of a double-coated dog, helping them cool naturally. It starts with a high-end de-shedding shampoo and conditioner formulated to loosen and release the dead hair sitting beneath the topcoat.',
      'The win? Your dog gets to control their temperature and stay comfortable, naturally. For you, it means up to 90% less shedding hair around the house.',
    ],
    imageAlt: 'A long-coated chihuahua in a bow tie sitting on the grooming table.',
  },
  included: {
    blocks: [
      {
        heading: 'What\u2019s included',
        body:
          'Every de-shedding treatment is a complete service. Along with the de-shed process itself, your dog gets a nail trim, ear cleaning, anal gland expression, and a sanitary cut, so nothing else is left undone while you\u2019re already here.',
      },
    ],
    items: [
      { icon: 'wind', label: 'De-shed process' },
      { icon: 'ear', label: 'Ear cleaning' },
      { icon: 'scissors', label: 'Sanitary cut' },
      { icon: 'scissors', label: 'Nail trim' },
      { icon: 'droplet', label: 'Anal gland expression' },
    ],
    imageAlt:
      'Three dogs in bandanas — a brindle terrier, a hound and a white retriever — sitting together on the salon floor after their de-sheds.',
  },
  pricing: {
    eyebrow: 'Pricing',
    heading: 'Pricing',
    note:
      'My de-shedding treatment is priced by your dog\u2019s coat type - short coat versus long or double coat - and their size, so you can see exactly what to expect below before you book. Huskies have their own pricing, listed separately. Every de-shed is still subject to a matting or behavior fee if your dog\u2019s coat or temperament calls for it, assessed in person on the day. Book online, or call or text if you want to talk it through first.',
    tables: [
      {
        caption: 'De-Shed Bath',
        columns: ['By weight (lbs)', 'Short coat (SC)', 'Long / double coat (LC)'],
        rows: [
          ['XSmall, 0-10', '$40', '$50'],
          ['Small, 11-25', '$45', '$55'],
          ['Medium, 26-45', '$60', '$85'],
          ['Large, 46-85', '$85', '$100'],
          ['X-Large, 86-101', '$100', '$150'],
          ['Giant / XXL, 101+', '$120', '$200'],
        ],
        footnote:
          'SC = short coat (under 1\u2033 fur). LC = long or double coat, and includes ear trim and paw-pad trim.',
      },
      {
        caption: 'Husky De-Shed',
        columns: ['By weight (lbs)', 'Price'],
        rows: [
          ['Medium, 25-45', '$100'],
          ['Large, 56-85', '$150'],
          ['X-Large, 85-100', '$200'],
        ],
      },
    ],
  },
  whereIWork: {
    heading: 'Where I work',
    body:
      'The Diamond Dog Pet Grooming serves Urbandale and the surrounding Des Moines metro, including Clive, Windsor Heights, Johnston, and West Des Moines.',
  },
  faq: {
    eyebrow: 'Questions',
    heading: 'Frequently asked questions',
    /** The first is shared with /faq by id; the second is specific to this page. */
    itemIds: ['bath-vs-deshed'],
    extraItems: [
      {
        question: 'How often should I de-shed my double-coated dog?',
        answer:
          'Most double-coated dogs do best with a de-shedding treatment every 4 to 6 weeks. The right cadence depends on your dog\u2019s breed and coat, and I\u2019ll help you build a schedule that actually keeps shedding under control between visits.',
      },
    ],
  },
  more: {
    eyebrow: 'More services',
    heading: 'Other ways I can help your dog',
    items: [
      {
        icon: 'scissors',
        title: 'Full Groom',
        description:
          'A full groom is a complete haircut and bath, personally planned and guided by Kaylie from start to finish, right here in Urbandale.',
        href: '/services/full-groom',
      },
      { icon: 'droplet', title: 'Bath', href: '/services/bath' },
      { icon: 'paw', title: 'Sanitary Groom', href: '/services/sanitary-groom' },
    ],
  },
  cta: {
    heading: 'Ready to get started?',
    body:
      'Ready to see what a real de-shedding treatment can do for your dog\u2019s coat? Book online, call, or text to talk it through first.',
    callLabel: 'Call or text',
  },
}

export const fullGroomPage = {
  breadcrumb: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Full Groom', href: '/services/full-groom' },
  ],
  hero: {
    heading: 'Full Dog Grooming in Urbandale',
    body:
      'A full groom is a complete haircut and bath, personally planned and guided by Kaylie from start to finish, right here in Urbandale.',
    callLabel: 'Call or text',
    imageAlt: 'A cream goldendoodle standing in the salon after a full groom.',
  },
  included: {
    blocks: [
      {
        heading: 'What\u2019s included',
        body:
          'A full groom covers everything your dog needs for a complete refresh, including full-body cut, bath, blow out, nail trim, ear cleaning, and anal gland expression. It\u2019s built as one complete service rather than a menu of things to add on separately, so your dog leaves fully groomed.',
      },
      {
        heading: 'Typical breeds',
        body:
          'The full groom is the right fit for doodles, poodles, Shih Tzus, cocker spaniels, Yorkies, Maltese, schnauzers, havanese, and cavapoos.',
      },
    ],
    items: [
      { icon: 'scissors', label: 'Full-body cut' },
      { icon: 'wind', label: 'Blow out' },
      { icon: 'ear', label: 'Ear cleaning' },
      { icon: 'droplet', label: 'Bath' },
      { icon: 'scissors', label: 'Nail trim' },
      { icon: 'droplet', label: 'Anal gland expression' },
    ],
    imageAlt: 'Kaylie brushing out a black and tan shepherd on the grooming table.',
  },
  matted: {
    heading: 'Matted dogs - health over hair',
    body:
      'If your dog comes in badly matted, the approach is health over hair. That means humanely removing the unhealthy matted coat first, then building a real grow-out plan to get your dog back to the coat you want, rather than ripping through mats just to preserve length. A heavily matted coat traps moisture and irritation against the skin, and it isn\u2019t safe to leave in place for the sake of appearance. A shave-down isn\u2019t the end of the story, it\u2019s the start of a plan.',
  },
  pricing: {
    eyebrow: 'Pricing',
    heading: 'Pricing',
    note:
      'All grooming services are subject to a possible matting or behavior fee, assessed in person, since that\u2019s the only honest way to price a groom that depends on your dog\u2019s coat and temperament that day.',
    tables: [
      {
        caption: 'Full Groom',
        columns: ['By weight (lbs)', 'Price'],
        rows: [
          ['XSmall, 0-10', '$67'],
          ['Small, 11-25', '$75'],
          ['Medium, 26-45', '$90'],
          ['Large, 46-85', '$140'],
          ['X-Large, 86-100', '$180'],
          ['Giant / XXL, 101+', '$250'],
        ],
        footnote: 'De-shed add-on: $25-$65 depending on size and coat.',
      },
    ],
  },
  whereIWork: {
    heading: 'Where I work',
    body:
      'Diamond Dog Grooming serves Urbandale and the surrounding Des Moines metro, including Clive, Windsor Heights, Johnston, and West Des Moines.',
  },
  faq: {
    eyebrow: 'Questions',
    heading: 'Frequently asked questions',
    /** The first is shared with /faq by id; the second is specific to this page. */
    itemIds: ['matting'],
    extraItems: [
      {
        question: 'How often should I groom my doodle?',
        answer:
          'Most doodles do best with a full groom every 4 to 6 weeks. I work with doodle owners regularly and can help you find the right rhythm for your dog\u2019s specific coat.',
      },
    ],
  },
  more: {
    eyebrow: 'More services',
    heading: 'Other ways I can help your dog',
    items: [
      {
        icon: 'wind',
        title: 'De-Shedding Treatment',
        description:
          'A de-shedding treatment removes the dead undercoat trapped beneath your dog\u2019s fur, reducing shedding by up to 90%.',
        href: '/services/de-shedding-treatment',
      },
      { icon: 'droplet', title: 'Bath', href: '/services/bath' },
      { icon: 'paw', title: 'Sanitary Groom', href: '/services/sanitary-groom' },
    ],
  },
  cta: {
    heading: 'Ready to get started?',
    body: 'Let\u2019s get started! Book online, or call or text anytime.',
    callLabel: 'Call or text',
  },
}

const sanitaryChecklist = [
  { icon: 'scissors', label: 'Belly and privates shaved' },
  { icon: 'scissors', label: 'Face trimmed' },
  { icon: 'paw', label: 'Paw pads cleaned up' },
  { icon: 'sparkle', label: 'Tidy-up, no length change' },
]

export const sanitaryGroomPage = {
  breadcrumb: [
    { label: 'Home', href: '/' },
    { label: 'Services', href: '/services' },
    { label: 'Sanitary Groom', href: '/services/sanitary-groom' },
  ],
  hero: {
    heading: 'Sanitary Groom in Urbandale',
    body:
      'A sanitary groom is a clean tidy-up for the belly, privates, paw pads, and face, without changing your dog\u2019s body length.',
    imageAlt: 'A tan and white dog rolling contentedly on its back on the salon floor.',
  },
  included: {
    blocks: [
      {
        heading: 'What\u2019s included',
        body:
          'The sanitary groom covers shaving the belly and privates, cleaning up the feet by shaving the paw pads, trimming up the face, a nail trim, ear cleaning, a bath, and a blow out. The body coat itself stays exactly the length it already is, this service is about hygiene and comfort, not a haircut.',
      },
      {
        heading: 'Typical breeds',
        body:
          'This service works well for doodles, poodles, Shih Tzus, cocker spaniels, Yorkies, and Maltese, along with the same double-coated breeds who come in for a de-shedding treatment.',
      },
    ],
    items: sanitaryChecklist,
    imageAlt: 'A long-haired chihuahua in an orange bow tie sitting on the grooming table after a sanitary trim.',
  },
  /** Same checklist as above — a sanitary cut is part of every de-shed. */
  inDeShed: {
    blocks: [
      {
        heading: 'Included in the de-shedding treatment',
        body:
          'A sanitary cut is already built into every de-shedding treatment, so if your dog is booked for a de-shed, this part is already covered.',
      },
    ],
    items: sanitaryChecklist,
  },
  pricing: {
    eyebrow: 'Pricing',
    heading: 'Pricing',
    note: 'All services are subject to a matting or behavior fee, assessed in person.',
    tables: [
      {
        caption: 'Sanitary Groom',
        columns: ['By weight (lbs)', 'Price'],
        rows: [
          ['XSmall, 0-10', '$45'],
          ['Small, 11-25', '$60'],
          ['Medium, 26-45', '$65'],
          ['Large, 46-85', '$100'],
          ['X-Large, 86-100', '$150'],
          ['Giant / XXL, 101+', '$200'],
        ],
      },
    ],
  },
  more: {
    eyebrow: 'More services',
    heading: 'Other ways I can help your dog',
    items: [
      {
        icon: 'wind',
        title: 'De-Shedding Treatment',
        description:
          'A de-shedding treatment removes the dead undercoat trapped beneath your dog\u2019s fur, reducing shedding by up to 90%.',
        href: '/services/de-shedding-treatment',
      },
      { icon: 'scissors', title: 'Full Groom', href: '/services/full-groom' },
      { icon: 'droplet', title: 'Bath', href: '/services/bath' },
    ],
  },
  cta: {
    heading: 'Ready to get started?',
    body: 'Ready to book a sanitary groom? Book online today.',
    callLabel: 'Call or text',
  },
}

export const footerColumns = [
  {
    title: 'Services',
    links: [
      { label: 'De-Shedding Treatment', href: '/services/de-shedding-treatment' },
      { label: 'Full Groom', href: '/services/full-groom' },
      { label: 'Bath', href: '/services/bath' },
      { label: 'Sanitary Groom', href: '/services/sanitary-groom' },
      { label: 'Cat Grooming', href: '/services/cat-grooming' },
      { label: 'Add-Ons & Single Services', href: '/services/add-ons' },
    ],
  },
  {
    title: 'Explore',
    links: [
      { label: 'Wellness', href: '/wellness' },
      { label: 'Anxious & Senior Dogs', href: '/anxious-and-senior-dogs' },
      { label: 'About', href: '/about' },
      { label: 'Glow Up Gallery', href: '/glow-up-gallery' },
      { label: 'Blog', href: '/blog' },
    ],
  },
  {
    title: 'Before you book',
    links: [
      { label: 'FAQ', href: '/faq' },
      { label: 'Vaccine Requirements', href: '/vaccine-requirements' },
      { label: 'Service Agreement', href: '/service-agreement' },
      /* The policy lives at the foot of the service agreement, so this is a
         deep link rather than a page of its own. Carriers reviewing the text
         programme look for a privacy link in the footer, which is why it is
         listed separately rather than left for people to scroll to. */
      { label: 'Privacy Policy', href: '/service-agreement#privacy-policy' },
      { label: 'Contact', href: '/contact' },
      { label: 'Book now', href: BOOKING_URL },
    ],
  },
]

export const seo = {
  titleFull: 'The Diamond Dog | Personal Dog Grooming in Urbandale, IA',
  description:
    'A more personal approach to dog grooming in Urbandale, Iowa. No kenneling, home in 45 minutes to an hour, and 18+ years of health-over-hair experience with Kaylie.',
  keywords: [
    'dog grooming Urbandale',
    'dog groomer Urbandale IA',
    'de-shedding treatment Des Moines',
    'no kennel dog grooming',
    'cat grooming Urbandale',
    'pet grooming Iowa',
  ],
}

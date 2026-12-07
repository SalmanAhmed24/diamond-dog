/**
 * The blog: every post, published or not, in the order they appear on /blog.
 *
 * To publish a post, give it a `body` and `published: true`. That is all a new
 * article needs: /blog/<slug> is generated from it, the post cards link to it,
 * and the sitemap picks it up. Posts without a body show on /blog as "Coming
 * soon" cards with no link, so the blog never links to a page that 404s.
 *
 * Body strings may use `**bold**` and `[text](href)`; components/Inline.tsx
 * renders them as real elements, never as raw HTML.
 */
import type { StaticImageData } from 'next/image'

import heroImage from '@/public/images/blog/winter-paw-care-hero.webp'
import pawsImage from '@/public/images/blog/winter-paw-care-paws.webp'
import snowballPupImage from '@/public/images/blog/winter-paw-care-snowball-pup.webp'
import towelImage from '@/public/images/blog/winter-paw-care-towel.webp'
import bootieCoatImage from '@/public/images/blog/winter-paw-care-bootie-coat.webp'
import snowPuppyImage from '@/public/images/blog/winter-paw-care-snow-puppy.webp'
import anxiousImage from '@/public/images/blog/card-anxious-dog.webp'
import earsImage from '@/public/images/blog/card-dog-ears.webp'
import checklistImage from '@/public/images/blog/card-grooming-checklist.webp'
import scaredPomImage from '@/public/images/blog/aggressive-scared-pom.webp'
import groomerSpitzImage from '@/public/images/blog/aggressive-groomer-spitz.webp'
import treatHuskyImage from '@/public/images/blog/aggressive-treat-husky.webp'
import frenchieImage from '@/public/images/blog/aggressive-frenchie-handling.webp'
import hugImage from '@/public/images/blog/aggressive-hug.webp'
import earsCheckImage from '@/public/images/blog/ears-check.webp'
import earsFieldDogImage from '@/public/images/blog/ears-field-dog.webp'
import earsVetImage from '@/public/images/blog/ears-vet-dachshund.webp'
import checklistPawImage from '@/public/images/blog/checklist-paw.webp'
import checklistShihTzuImage from '@/public/images/blog/checklist-shih-tzu.webp'
import checklistBrushingImage from '@/public/images/blog/checklist-brushing.webp'
import checklistBathImage from '@/public/images/blog/checklist-bath.webp'
import checklistTowelImage from '@/public/images/blog/checklist-towel.webp'
import kaylieAvatar from '@/public/images/blog/kaylie-avatar.webp'

import { BOOKING_URL, callHref, phone } from './site'

export type BlogImage = {
  src: StaticImageData
  alt: string
  /** CSS object-position, for photos whose subject isn't centred. */
  position?: string
}

export type BlogBlock =
  | { type: 'p'; text: string }
  /** The larger opening paragraph. */
  | { type: 'lead'; text: string }
  /** A short italic line set apart in teal, like "Your dog gets... their feet." */
  | { type: 'standout'; text: string }
  | { type: 'h2'; id: string; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'figure'; image: BlogImage; caption?: string; aspect: string; wide?: boolean }
  /** A smaller subheading inside an h2 section. */
  | { type: 'h3'; text: string }
  | { type: 'figurePair'; images: [BlogImage, BlogImage]; caption?: string; aspect?: string }
  | { type: 'callout'; tone: 'sand' | 'teal'; title: string; text: string }
  /** Numbered cards. 'dark' is the navy three-up row ("Trust, Treats, Routine"). */
  | { type: 'steps'; items: { title: string; text: string }[]; variant?: 'dark' }
  | { type: 'quote'; text: string; cite: string }
  /** A ruled row of big teal figures, each with a short label ("10 / different shampoos"). */
  | { type: 'stats'; items: { value: string; label: string }[] }
  /** The two-up "What it looks like / What we do" panel. */
  | { type: 'compare'; looks: string; does: string }
  /** A compact numbered strip of step names, previewing what's ahead. */
  | { type: 'stepStrip'; items: string[] }
  /** The navy quick-reference table, with an action badge on every row. */
  | {
      type: 'reference'
      id: string
      eyebrow: string
      title: string
      intro: string
      rows: { label: string; text: string; action: string; tone: 'neutral' | 'warm' | 'teal' | 'gold' }[]
    }

export type BlogPost = {
  slug: string
  title: string
  /**
   * The article's on-page headline (h1), plain part then italic teal part.
   * Often longer than `title`, which is what cards and breadcrumbs show.
   */
  titleLines?: [string, string]
  /** Put the italic part on its own line, as the Winter Paw Care design does. */
  titleBreak?: boolean
  /** A shorter teaser for "Keep reading" cards, when it differs from `excerpt`. */
  cardExcerpt?: string
  /** The handwritten sign-off at the end, with the name printed beside it. */
  signoff?: string
  category: string
  readMinutes: number
  excerpt: string
  cardImage: BlogImage
  published: boolean
  /** Only on published posts. */
  date?: { iso: string; label: string }
  /** When the article's text last changed (YYYY-MM-DD); feeds the sitemap. */
  updated?: string
  hero?: BlogImage
  /** Table of contents labels, keyed by the h2 id they jump to. */
  toc?: { id: string; label: string }[]
  body?: BlogBlock[]
}

export const blogAuthor = {
  name: 'Kaylie Chalupa',
  role: 'Owner & groomer, 18+ years',
  avatar: kaylieAvatar,
  bio:
    'Kaylie is the owner and groomer behind The Diamond Dog in Urbandale. With more than 18 years of grooming, she builds every visit around health over hair: no kenneling, one groomer start to finish, and most pups home in under an hour.',
  storyHref: '/about',
}

export const blogIndex = {
  breadcrumb: [
    { label: 'Home', href: '/' },
    { label: 'Blog', href: '/blog' },
  ],
  eyebrow: 'The Diamond Dog Blog',
  headingLines: ['Notes from the', 'grooming table'] as [string, string],
  body:
    'Grooming tips, seasonal care and honest advice from 18+ years of keeping Urbandale pups healthy, comfortable and looking their best.',
  moreEyebrow: 'More articles',
  moreHeading: 'Grooming tips & advice',
}

export const blogCta = {
  eyebrow: 'Book your groom',
  heading: 'Ready to get started!',
  body: 'Let’s get started. Book online, or call or text anytime.',
  points: [
    'No kenneling. Dogs relax in an open play pen.',
    'Most pups are home in 45 minutes to an hour.',
    'A heads-up call 15 minutes before pickup.',
    '18+ years of grooming experience.',
  ],
  sidebar: 'Personal grooming in Urbandale, no kenneling.',
}

export const blogPosts: BlogPost[] = [
  {
    slug: 'winter-paw-care-iowa',
    title: 'Winter Paw Care in Iowa: Road Salt, Ice, and Snowballs',
    titleLines: ['Winter Paw Care in Iowa:', 'Road Salt, Ice, and Snowballs'],
    titleBreak: true,
    cardExcerpt:
      'Four bare paws against snow, ice and a whole lot of road salt. Here\u2019s how to keep those feet happy until spring finally shows up.',
    signoff: 'Kaylie',
    category: 'Seasonal Care',
    readMinutes: 8,
    excerpt:
      'Winter paw care tips from an Urbandale dog groomer. Protect your pup from road salt, ice and snowballs this Iowa winter in Clive, Johnston and West Des Moines.',
    published: true,
    // The design gives the month only. The 1st stands in as the day for search
    // engines, which want a full date; change it if the real day is known.
    date: { iso: '2026-11-01', label: 'November 2026' },
    updated: '2026-12-07',
    hero: {
      src: heroImage,
      alt: 'A golden retriever lying in the snow, licking the pad of its front paw.',
    },
    cardImage: {
      src: heroImage,
      alt: 'A golden retriever lying in the snow, licking the pad of its front paw.',
    },
    toc: [
      { id: 'road-salt', label: 'Road salt: the not-so-secret enemy' },
      { id: 'ice', label: 'Ice: cracks, cuts and slides' },
      { id: 'snowballs', label: 'Snowballs: the fluffy dog struggle' },
      { id: 'routine', label: 'My routine: wipe, dry, check, moisturize' },
      { id: 'gear', label: 'Gear: booties, balms and bravery' },
      { id: 'professional-grooming', label: 'How professional grooming helps' },
      { id: 'when-to-see-a-vet', label: 'When paw care needs a vet' },
      { id: 'book-your-winter-groom', label: 'Book your winter groom' },
    ],
    body: [
      {
        type: 'lead',
        text: 'Ah, those Iowa winters. We are heading into the season of scraping windshields, losing gloves, and checking the forecast six times a day. We may grumble, but at least we get boots, wool socks and a heated car seat.',
      },
      { type: 'standout', text: 'Your dog gets... their feet. That’s it.' },
      { type: 'p', text: 'Four bare paws against snow, ice and a whole lot of road salt.' },
      {
        type: 'p',
        text: 'Hi! I’m Kaylie, owner of The Diamond Dog in Urbandale! After more than 18 years of grooming, I can tell you that winter is when paws take the biggest beating. Every year, I see cracked pads, red irritated toes and furry feet packed with so many ice balls they look like they’re wearing tiny frozen maracas.',
      },
      {
        type: 'p',
        text: 'The good news? A little winter paw care goes a long way. Whether your pup is trotting through a snowy yard in Urbandale, sniffing around Walker Johnston Park, or strutting down a salted sidewalk in West Des Moines, here’s how to keep those feet happy until spring finally shows up.',
      },

      { type: 'h2', id: 'road-salt', text: 'Winter Paw Care and Road Salt: Iowa’s Not-So-Secret Paw Enemy' },
      {
        type: 'p',
        text: 'As you’re probably aware, Central Iowa does not mess around with road salt. Between city trucks, parking lots and every neighbor with a bag of ice melt, our sidewalks can look like a giant pretzel by January.',
      },
      {
        type: 'p',
        text: 'That salt keeps us from wiping out on the way to the mailbox, but it’s rough on paws. Salt and many ice melt products can dry out paw pads, sting tiny cracks and irritate the skin between the toes. You might notice your dog limping, licking their feet, or suddenly refusing to walk partway down the block. This is a sign that they’re in pain.',
      },
      {
        type: 'figure',
        image: { src: pawsImage, alt: 'Close-up of a dog’s paw pads resting on a gritty sidewalk.' },
        caption: 'Salt and ice melt dry out pads and sting tiny cracks. Limping or licking is your dog telling you it hurts.',
        aspect: '8 / 7',
      },
      {
        type: 'p',
        text: 'There’s also the licking problem. When dogs get home, they clean their feet, which means they can swallow whatever chemicals came along for the ride. The ASPCA explains [the dangers of ice melts for pets](https://www.aspca.org/news/keeping-pets-safe-during-winter-dangers-ice-melts), including upset tummies when dogs lick or eat it.',
      },
      { type: 'p', text: 'A few easy ways to fight back:' },
      {
        type: 'list',
        items: [
          '**Use a pet-friendly ice melt at home.** It won’t fix the whole neighborhood, but your own driveway and steps are a great start. The AKC has a helpful rundown on [dog-safe ice and snow melt](https://www.akc.org/expert-advice/health/dog-safe-ice-snow-melt/), and PetMD shares [what to know about pet-safe ice melts](https://www.petmd.com/dog/general-health/things-to-know-about-pet-safe-ice-melts), since “pet safe” on a label doesn’t always mean what you’d hope.',
          '**Walk on the snowy edges.** Fresh snow beside the sidewalk is usually gentler than a heavily salted path.',
          '**Wipe paws the second you walk in.** More on that below, because it’s my favorite winter habit.',
        ],
      },

      { type: 'h2', id: 'ice', text: 'Winter Paw Care on Ice: Cracks, Cuts and Graceful Slides' },
      {
        type: 'p',
        text: 'If you’ve ever watched your dog hit a patch of ice at full speed, you know it’s equal parts hilarious and terrifying. One second they’re a confident athlete. The next, they’re a baby deer on roller skates.',
      },
      {
        type: 'p',
        text: 'Slipping is only half the trouble. Cold, dry air pulls moisture out of paw pads, and that can leave them rough and cracked. Sharp, crusty ice and frozen chunks of snow can also scrape or cut the skin between the toes. Add road salt to a fresh crack and you have one unhappy pup.',
      },
      { type: 'p', text: 'Here’s what helps:' },
      {
        type: 'list',
        items: [
          '**Keep nails trimmed.** Long nails change the way a dog’s foot lands, which makes slipping more likely. Short nails let the pads do their job and grip.',
          '**Shorten walks on bitter days.** When it’s below zero (and in Iowa, it will be), a few quick potty breaks beat one long trek.',
          '**Check for cracks.** Run your fingers over the pads once in a while. Rough pads are normal for winter. Deep splits or bleeding need attention.',
        ],
      },
      {
        type: 'p',
        text: 'Need a nail trim between full grooms? You can book one on its own through my [add-ons and single services](/services/add-ons).',
      },

      { type: 'h2', id: 'snowballs', text: 'Winter Paw Care for Snowballs: The Fluffy Dog Struggle' },
      {
        type: 'p',
        text: 'Owners of doodles, poodles, shih tzus, Yorkies and other fluffy-footed friends, this one’s for you!',
      },
      {
        type: 'figure',
        image: {
          src: snowballPupImage,
          alt: 'A fluffy cream-and-white puppy in a tan coat sitting in the snow, with mountains behind.',
          position: '50% 62%',
        },
        aspect: '16 / 9',
        wide: true,
      },
      {
        type: 'p',
        text: 'You know the look. Your dog comes inside after five minutes in the yard, and their feet are covered in little ice balls stuck in the fur between their toes. They walk in clicking and clomping like a tiny Clydesdale, then flop down to chew at their paws.',
      },
      {
        type: 'p',
        text: 'Those snowballs form when snow sticks to long paw hair, melts a little from body heat, then refreezes. They keep growing with every step. Besides being uncomfortable, they can pull on the skin, spread the toes apart and rub sore spots between the pads.',
      },
      {
        type: 'p',
        text: 'The best fix is keeping that paw hair short. When the fur between the pads is trimmed back, snow has nothing to grab onto. It’s one of the easiest winter paw care wins out there, and it makes cleanup after walks so much faster.',
      },
      {
        type: 'callout',
        tone: 'sand',
        title: 'Already have snowballs?',
        text: 'Skip the tugging. Soak a washcloth in warm water and hold it on the ice until it melts, or dip their feet in a bowl of warm water. Then dry well between the toes so the cycle doesn’t start over.',
      },

      { type: 'h2', id: 'routine', text: 'My Favorite Winter Paw Care Routine: Wipe, Check, Moisturize' },
      {
        type: 'p',
        text: 'If you only take one thing from this post, make it this. A quick routine by the back door can save your dog a whole winter of sore feet.',
      },
      {
        type: 'steps',
        items: [
          {
            title: 'Wipe',
            text: 'Keep an old towel and a bowl of lukewarm water right by the door. After every walk, dunk and wipe each paw to rinse off salt, ice melt and grime. Pet wipes work in a pinch too.',
          },
          {
            title: 'Dry',
            text: 'Get between the toes and pads. Leftover moisture can chap skin, and wet fur is a snowball waiting to happen.',
          },
          {
            title: 'Check',
            text: 'Take a peek at the pads and between the toes for redness, cracks, cuts or stuck ice. It takes about ten seconds once your dog is used to it.',
          },
          {
            title: 'Moisturize',
            text: 'If the pads look dry or rough, rub in a dog-safe paw balm. Skip human lotions, since dogs will lick it off and some ingredients aren’t meant for them.',
          },
        ],
      },
      {
        type: 'figure',
        image: {
          src: towelImage,
          alt: 'A small white dog wrapped in a fluffy towel and a polka-dot shower cap.',
          position: '50% 38%',
        },
        caption: 'A towel by the back door is the most useful piece of winter gear you own.',
        aspect: '3 / 2',
      },
      {
        type: 'p',
        text: '**Pro tip:** hand out a treat at the end. Before long, your dog will be waiting at the door with their feet up like they’re at a spa. (Or at least not running away from the towel. We’ll call that a win.)',
      },
      {
        type: 'p',
        text: 'VCA Animal Hospital has more on [keeping your dog’s paws safe in winter](https://vcahospitals.com/resources/lifestyle-dog/hazards-safety/dog-be-careful-with-ice-melt), including why rinsing after walks matters so much.',
      },

      { type: 'h2', id: 'gear', text: 'Winter Paw Care Gear: Booties, Balms and Bravery' },
      {
        type: 'p',
        text: 'Let’s talk about dog booties. In theory, they’re the perfect solution. In practice, the first time you put them on, your dog will lift each foot high in the air like they’ve just stepped in pudding. It’s one of the funniest things you’ll ever see.',
      },
      {
        type: 'p',
        text: 'Give it time, though. Most dogs adjust after a few short practice sessions with plenty of treats. Once they get used to them, booties are a great shield against salt, ice and sharp frozen chunks.',
      },
      {
        type: 'figurePair',
        images: [
          {
            src: bootieCoatImage,
            alt: 'A white bichon in a purple snowsuit and yellow booties standing on autumn leaves.',
            position: '38% 50%',
          },
          {
            src: snowPuppyImage,
            alt: 'A Bernese mountain dog puppy with snow on its face.',
            position: '62% 50%',
          },
        ],
        caption: 'Booties take a little practice. Most dogs get the hang of them after a few treat-filled tries.',
      },
      { type: 'p', text: 'A few gear tips:' },
      {
        type: 'list',
        items: [
          '**Get the right fit.** Booties should be snug enough to stay on but not tight enough to rub. Measure your dog’s paw while they’re standing.',
          '**Try paw wax or balm before walks.** A thin layer creates a barrier between pads and salt. It’s a nice middle ground for dogs who refuse booties.',
          '**Consider a coat for short-haired pups.** Frenchies, Boston terriers, chihuahuas and other short-coated breeds feel the cold fast. A warm body helps keep blood flowing to the paws too.',
        ],
      },
      {
        type: 'p',
        text: 'The AKC put together a fun list of [winter dog gear](https://www.akc.org/expert-advice/lifestyle/winter-dog-gear/) if you’re shopping for your pup this season.',
      },

      { type: 'h2', id: 'professional-grooming', text: 'How Professional Grooming Helps With Winter Paw Care in Urbandale' },
      {
        type: 'p',
        text: 'This is where I come in! Paws are always the first stop on my grooming checklist, and in winter, they get extra love. Here’s what I look for and how I help:',
      },
      {
        type: 'list',
        items: [
          '**Trimming paw hair.** I tidy the fur between the pads and around the feet so snowballs have less to cling to. Your floors will thank me too.',
          '**Dremeling nails.** I grind nails down smooth and short, which helps with traction on slick sidewalks.',
          '**Checking every pad.** I look for cracks, redness, swelling, cuts or signs of irritation, and I’ll let you know what I find at pickup.',
          '**Epsom salt paw soaks.** If your dog’s paws look red or irritated, I may suggest an Epsom salt soak for comfort. It’s a soothing little spa moment for tired winter feet.',
          '**The right shampoo and moisturizer.** I carry 10 different shampoos and 4 moisturizers, so I can pick a gentle combo for dogs whose skin is dry and itchy from furnace heat and cold air.',
        ],
      },
      {
        type: 'p',
        text: 'You can get all of this in a [full groom](/services/full-groom), or keep short-coated dogs fresh with a [bath](/services/bath). Want to know more about how grooming fits into your dog’s overall comfort? Check out my [wellness page](/wellness).',
      },
      {
        type: 'quote',
        text: 'In winter, I usually suggest a groom every four to six weeks for fluffy-footed dogs. It keeps paw hair short and lets me catch little problems before they turn into big ones.',
        cite: 'Kaylie, owner & groomer',
      },

      { type: 'h2', id: 'when-to-see-a-vet', text: 'When Winter Paw Care Needs a Vet' },
      {
        type: 'p',
        text: 'I love a good paw spa day, but some things need more than a groomer. Call your veterinarian if you notice:',
      },
      {
        type: 'list',
        items: [
          'Deep cracks or cuts that bleed or won’t heal',
          'Swelling, heat or limping that lasts more than a day',
          'Pads that look pale, gray or blistered after time in the cold, which can be a sign of frostbite',
          'Constant licking or chewing at the feet',
          'Vomiting, drooling or acting off after licking salt or ice melt',
        ],
      },
      {
        type: 'callout',
        tone: 'teal',
        title: 'If your dog ate ice melt',
        text: 'Call your vet or a pet poison hotline right away. It’s always better to ask and be told everything’s fine.',
      },
      {
        type: 'p',
        text: 'As always, I’m a groomer, not a vet. When I spot something that worries me, I’ll show you and suggest you check in with your veterinarian.',
      },

      {
        type: 'h2',
        id: 'book-your-winter-groom',
        text: 'Book Winter Paw Care in Urbandale, Clive, Johnston and West Des Moines',
      },
      {
        type: 'p',
        text: 'Iowa winters are long, but your dog’s feet don’t have to suffer through them. A little wiping, a little trimming and a lot of treats can carry those paws all the way to spring.',
      },
      {
        type: 'p',
        text: 'If your pup is coming inside with snowballs, red toes or salty, crusty pads, let me help. I groom dogs from Urbandale, Clive, Windsor Heights, Johnston, West Des Moines and the greater Des Moines area. There’s no kenneling, most pups are home in 45 minutes to an hour, and I’ll call you 15 minutes before your dog is ready, so you can stay warm inside until then.',
      },
      {
        type: 'p',
        text: `Ready to give those paws some love? [Book your winter groom at The Diamond Dog](${BOOKING_URL}). Have a question first? Check my [FAQ](/faq), or call or text me anytime at [${phone.display}](${callHref}).`,
      },
      { type: 'p', text: 'Stay warm out there, and give your pup a belly rub for me!' },
    ],
  },
  {
    slug: 'is-my-dog-too-aggressive-to-be-groomed',
    title: 'Is My Dog Too Aggressive to Be Groomed?',
    titleLines: ['Aggressive Dog Grooming:', 'Is My Dog Too Aggressive to Be Groomed?'],
    category: 'Anxious & Reactive Dogs',
    readMinutes: 7,
    cardExcerpt:
      'Most dogs with a scary reputation aren’t bad dogs, they’re scared dogs. Here’s how trust, treats and routine change everything.',
    excerpt:
      'Is your dog too aggressive to be groomed? Urbandale groomer Kaylie Chalupa shares her aggressive dog grooming approach: trust, treats and routine.',
    signoff: 'Kaylie Chalupa',
    published: true,
    // The design gives the month only; the 1st stands in as the day.
    date: { iso: '2026-10-01', label: 'October 2026' },
    updated: '2026-12-07',
    hero: { src: anxiousImage, alt: 'A fluffy Pomeranian resting its chin on the floor, looking up warily.' },
    cardImage: { src: anxiousImage, alt: 'A fluffy Pomeranian resting its chin on the floor, looking up warily.' },
    toc: [
      { id: 'without-medication', label: 'Grooming without medication' },
      { id: 'fear', label: 'What’s really behind it: fear' },
      { id: 'calmer-environment', label: 'Why a calmer environment helps' },
      { id: 'toolbox', label: 'My toolbox before turning anyone away' },
      { id: 'trust-treats-routine', label: 'Trust, treats and routine' },
      { id: 'help-at-home', label: 'How you can help at home' },
      { id: 'book', label: 'Book in Urbandale' },
    ],
    body: [
      {
        type: 'lead',
        text: 'There’s one question I hear more than almost any other. It usually comes from an owner whose dog was sent home from a previous groomer halfway through, or who was told their pup was too hard to handle and shouldn’t come back. They look at me and ask, ‘Is my dog too aggressive to be groomed?’',
      },
      { type: 'standout', text: 'Here’s the short answer…No!' },
      {
        type: 'p',
        text: 'I’m Kaylie Chalupa, owner of The Diamond Dog in Urbandale, and I’ve been grooming for more than 18 years. In that time, I’ve worked with plenty of dogs who showed up with a scary reputation. Most of them weren’t bad dogs, they were scared dogs. Once I understood that, aggressive dog grooming stopped being about “handling” a difficult pet and started being about earning trust.',
      },
      {
        type: 'p',
        text: 'In this post, I want to walk you through how I approach dogs who have struggled at the groomer before, why I recommend skipping the medication, and what our plan looks like when your dog needs a little extra patience.',
      },

      { type: 'h2', id: 'without-medication', text: 'Aggressive Dog Grooming Without Medication: Why I Suggest Trying It' },
      {
        type: 'p',
        text: 'You’d be surprised how many people bring me their dog already medicated because a previous groomer told them that’s what their pet needed. I understand why owners go along with it. When someone with experience tells you your dog can’t be groomed any other way, you believe them.',
      },
      {
        type: 'p',
        text: 'But here’s what I’ve seen over and over again. When a dog arrives medicated, they’re groggy, wobbly and confused. They can’t learn anything from the visit, because they don’t fully experience it. The next appointment, they’re just as scared as they were before, and the cycle keeps going.',
      },
      {
        type: 'p',
        text: 'That’s why I always suggest we try no medication at all and see what happens. More often than not, those dogs do great with me. All they needed was a different environment or someone with a little more experience.',
      },
      {
        type: 'callout',
        tone: 'teal',
        title: 'A quick but important note',
        text: 'If your veterinarian prescribed medication for your dog, please talk with them before making any changes. I’m a groomer, not a vet, and your vet knows your dog’s health history best. What I’m talking about here is the habit of sedating a dog for grooming simply because a past groomer said so.',
      },

      { type: 'h2', id: 'fear', text: 'What’s Behind Aggressive Dog Grooming Behavior? Usually Fear' },
      {
        type: 'p',
        text: 'When a dog growls, snaps or tries to bite on the grooming table, it’s easy to call them aggressive. But in my experience, that behavior almost always comes from fear. The dog isn’t trying to be mean. They’re trying to make something scary stop.',
      },
      {
        type: 'figure',
        image: { src: scaredPomImage, alt: 'A wide-eyed Pomeranian on a leash, looking off to one side.' },
        caption: 'Growling, snapping or pulling away on the table is usually a scared dog asking for something to stop.',
        aspect: '3 / 2',
      },
      {
        type: 'p',
        text: 'Think about it from your dog’s side. Grooming means loud dryers, buzzing clippers, water, strange smells and a stranger touching their paws, ears and tail. If a dog had a rough experience before, like a nail cut too short or being rushed through a groom, they remember it. The next time they see a grooming table, their body gets ready to protect itself.',
      },
      {
        type: 'p',
        text: 'Veterinary behavior experts see the same pattern. [VCA Animal Hospitals’ guide to dog behavior concerns](https://vcahospitals.com/resources/behavior-dog/concerns) covers how fear and anxiety can show up as aggression, and why understanding the cause matters more than punishing the behavior.',
      },
      {
        type: 'quote',
        text: 'Once you see aggression as fear, the solution changes. You don’t need to overpower a scared dog. You need to help them feel safe.',
        cite: 'Kaylie, owner & groomer',
      },

      { type: 'h2', id: 'calmer-environment', text: 'How a Different Environment Changes Aggressive Dog Grooming' },
      {
        type: 'p',
        text: 'A lot of the dogs who struggled somewhere else do well with me, and I think the setting has a lot to do with it. I built The Diamond Dog around keeping stress low:',
      },
      {
        type: 'stats',
        items: [
          { value: 'No', label: 'kenneling. Dogs hang out in an open play pen.' },
          { value: '45–60', label: 'minutes, and most pups are home.' },
          { value: '1', label: 'groomer, start to finish.' },
          { value: '15 min', label: 'heads-up call before pickup.' },
        ],
      },
      {
        type: 'list',
        items: [
          '**No kenneling.** Dogs hang out in an open play pen instead of sitting in a crate listening to other dogs bark.',
          '**A quicker visit.** Most pups are home in 45 minutes to an hour, so they aren’t stuck at the salon all day.',
          '**One groomer, start to finish.** Your dog gets to know me, and I get to know them.',
          '**A heads-up call.** I call you 15 minutes before your dog is ready, so pickup is quick and calm.',
        ],
      },
      {
        type: 'p',
        text: 'Experience matters too. After 18+ years, I can usually read a dog’s body language before things escalate. I notice the stiff tail, the whale eye or the lip lick, and I slow down before your dog feels like they need to defend themselves. That kind of timing is hard to teach, and it makes a huge difference for a nervous pup.',
      },
      {
        type: 'p',
        text: 'You can read more about my approach on my [About page](/about), and if your dog is nervous or getting older, my page on [anxious and senior dogs](/anxious-and-senior-dogs) explains how I adjust each visit.',
      },

      { type: 'h2', id: 'toolbox', text: 'My Aggressive Dog Grooming Toolbox: Options Before Turning Anyone Away' },
      {
        type: 'p',
        text: 'Some dogs are still scared or reactive, even in a calmer setting. That’s okay. There are a few different options I work through before I’d ever turn you away. Depending on your dog, that might mean:',
      },
      {
        type: 'figure',
        image: {
          src: groomerSpitzImage,
          alt: 'A groomer gently combing a small white spitz on a grooming table.',
          position: '55% 45%',
        },
        aspect: '16 / 9',
        wide: true,
      },
      {
        type: 'list',
        items: [
          '**Going slow and taking breaks.** If your dog needs a minute, they get a minute. There’s no rushing to fit a schedule.',
          '**Changing the order of the groom.** If paws are the big trigger, I might save them for last, after your dog has relaxed a bit.',
          '**Shorter visits.** Sometimes it’s better to do a bath and tidy one visit, then build up to a full haircut later. Single services like nail trims through my [add-ons and single services](/services/add-ons) can be a great starting point.',
          '**Safety tools when they’re needed.** A properly fitted muzzle, used calmly, keeps everyone safe and lets your dog get through the groom without a struggle. We treat it as a safety tool, rather than a punishment.',
          '**Lots of praise and treats.** Good moments get rewarded, every time.',
        ],
      },
      {
        type: 'p',
        text: 'I never want to force a groom. My goal is to get your dog through it with as little stress as possible, so the next visit starts from a better place.',
      },
      {
        type: 'p',
        text: 'The [Fear Free grooming and husbandry resources](https://www.fearfree.com/topic/grooming-husbandry) are a great read if you want to learn more about low-stress handling. A lot of what they teach lines up with how I’ve worked for years.',
      },

      { type: 'h2', id: 'trust-treats-routine', text: 'Trust, Treats and Routine: The Heart of Aggressive Dog Grooming' },
      {
        type: 'p',
        text: 'If I had to sum up my whole approach in three words, it would be trust, treats and routine.',
      },
      {
        type: 'steps',
        variant: 'dark',
        items: [
          { title: 'Trust', text: 'Earned a little at a time, at your dog’s pace. Never forced.' },
          { title: 'Treats', text: 'Every good moment gets rewarded, so grooming starts to feel good.' },
          { title: 'Routine', text: 'Same place, same groomer, same steps. Familiar isn’t scary.' },
        ],
      },
      {
        type: 'p',
        text: 'The biggest goal for a fearful dog is getting on a regular schedule. Every visit is a chance for your dog to learn that grooming is predictable and safe. They’re in the same place with the same groomer and the same steps. Over time, the unknown becomes familiar, and familiar isn’t scary.',
      },
      {
        type: 'p',
        text: 'A regular schedule also gives your dog room to earn trust at their own pace. I don’t expect a nervous dog to love me on day one. I expect us to make a little progress each time. Maybe on the first visit, they let me trim a few nails. On the next visit, they relax during the bath. A few months later, they’re walking in wagging their tail.',
      },
      {
        type: 'figure',
        image: {
          src: treatHuskyImage,
          alt: 'A husky reaching up to take a treat from a hand on a sunny path.',
          position: '50% 30%',
        },
        caption: 'Small, rewarded wins add up. That’s how a nervous dog learns grooming is safe.',
        aspect: '3 / 2',
      },
      {
        type: 'p',
        text: 'That’s what takes away the fear drive, and the fear drive is usually what creates the aggression in the first place. When a dog stops expecting something bad to happen, they stop feeling the need to protect themselves.',
      },
      {
        type: 'p',
        text: 'Routine helps their coat too. Dogs who come in on a steady schedule don’t build up the heavy mats and tangles that make grooming uncomfortable. Shorter, easier grooms mean fewer bad moments, which keeps the trust growing. Most dogs do well with a [full groom](/services/full-groom) every four to eight weeks, and I’m happy to help you figure out the right rhythm for your pup.',
      },

      { type: 'h2', id: 'help-at-home', text: 'How You Can Help at Home Before Your Dog’s Grooming Visit' },
      {
        type: 'p',
        text: 'You’re a big part of this too. A little practice at home can make a real difference on grooming day. Here are a few things I recommend:',
      },
      {
        type: 'figurePair',
        images: [
          { src: frenchieImage, alt: 'A French bulldog puppy on a sofa having its head gently stroked.' },
          {
            src: hugImage,
            alt: 'A woman hugging a brown dog close outdoors.',
            position: '42% 50%',
          },
        ],
        caption: 'Gentle, everyday handling at home makes grooming-day touch feel normal.',
        aspect: '4 / 5',
      },
      {
        type: 'list',
        items: [
          '**Handle paws, ears and tails often.** Gently touch them during cuddle time and follow it with a treat, so being handled feels normal.',
          '**Brush between visits.** Short, happy brushing sessions keep mats away and get your dog used to being groomed.',
          '**Get them used to sounds.** Let them hear an electric toothbrush or hair dryer from a distance while they get treats.',
          '**Keep your goodbye calm.** Dogs pick up on our nerves. A quick, cheerful drop-off helps them settle faster.',
          '**Tell me everything.** If your dog has had a bad experience, a sore spot or a trigger, let me know when you book so I can plan around it.',
        ],
      },
      {
        type: 'p',
        text: 'Purdue University’s Center for Animal Welfare has a helpful [guide on Fear Free grooming you can practice at home](https://caninewelfare.centers.purdue.edu/resource/fear-free-grooming-how-you-can-help-out-at-home/), and Vetstreet shares more ideas in [5 ways to soothe your dog’s grooming anxiety](https://www.vetstreet.com/our-pet-experts/5-ways-to-soothe-your-dogs-grooming-anxiety).',
      },
      {
        type: 'p',
        text: 'Got more questions before you book? My [FAQ page](/faq) covers a lot of the basics, and you can always call or text me.',
      },

      { type: 'h2', id: 'book', text: 'Book Aggressive Dog Grooming in Urbandale' },
      {
        type: 'p',
        text: 'If your dog has been labeled “too aggressive” somewhere else, I’d love the chance to meet them. I can’t promise every dog will be perfect on the first visit. What I can promise is patience, experience and a plan built around your dog’s comfort.',
      },
      {
        type: 'p',
        text: 'I groom dogs from Urbandale, Clive, Windsor Heights, Johnston and West Des Moines, and I treat every one of them like my own.',
      },
      {
        type: 'p',
        text: `Ready to give your pup a fresh start? [Book your appointment at The Diamond Dog](${BOOKING_URL}). If you’d like to talk it through first, call or text me anytime at [${phone.display}](${callHref}). I’m happy to hear your dog’s story and figure out the best first step together.`,
      },
    ],
  },
  {
    slug: 'what-your-dogs-ears-are-telling-you',
    title: 'What the Inside of Your Dog’s Ears Is Telling You',
    titleLines: ['Dog Ear Cleaning:', 'What the Inside of Your Dog’s Ears Is Telling You'],
    category: 'Health & Wellness',
    readMinutes: 7,
    cardExcerpt:
      'Spotless, waxy, dark, flaky or red. Each ear type gets its own plan, and some need a vet more than a groomer.',
    excerpt:
      'Dog ear cleaning starts with a look inside. Learn what spotless, waxy, dark, flaky or red ears mean and how we handle each one in Urbandale.',
    published: true,
    // The design gives the month only; the 1st stands in as the day.
    date: { iso: '2026-10-01', label: 'October 2026' },
    updated: '2026-12-07',
    hero: {
      src: earsImage,
      alt: 'A cocker spaniel with long feathered ears leaning out of a car window.',
      position: '50% 40%',
    },
    cardImage: {
      src: earsImage,
      alt: 'A cocker spaniel with long feathered ears leaning out of a car window.',
      position: '50% 35%',
    },
    toc: [
      { id: 'why-look-inside', label: 'Why it starts with a look inside' },
      { id: 'spotless', label: 'Spotless ears' },
      { id: 'waxy', label: 'Waxy ears' },
      { id: 'dark-wax', label: 'Dark wax, no redness' },
      { id: 'flaky-debris', label: 'Flaky dark debris (mites?)' },
      { id: 'yellow-discharge', label: 'Yellow discharge, red & swollen' },
      { id: 'at-a-glance', label: 'Ear cleaning at a glance' },
      { id: 'signs-to-watch', label: 'Signs to watch between grooms' },
      { id: 'book', label: 'Book in Urbandale' },
    ],
    body: [
      {
        type: 'lead',
        text: 'Your dog’s ears can tell you everything about their well being. A quick look inside shows whether the ears are healthy, a little dirty, or dealing with something that needs a vet’s help. That’s why every groom at The Diamond Dog follows these important “ear steps.”',
      },
      {
        type: 'p',
        text: 'Dog ear cleaning doesn’t mean scrubbing them during every visit, even though that’s what many people expect. Healthy ears often do a great job taking care of themselves, and over-cleaning can irritate them. Other ears need a gentle flush, and a few need more care than any groomer can give.',
      },
      {
        type: 'p',
        text: 'Here’s what we look for inside your dog’s ears, what each finding usually means, and how we handle it on the grooming table.',
      },

      { type: 'h2', id: 'why-look-inside', text: 'Why Dog Ear Cleaning Starts With a Look Inside' },
      {
        type: 'p',
        text: 'A dog’s ear canal runs down and then bends inward, which makes it easy for wax, dirt and moisture to collect where you can’t see. Floppy ears, hairy ears and dogs who love to swim or roll around outside are all more likely to trap gunk in there.',
      },
      {
        type: 'figure',
        image: {
          src: earsCheckImage,
          alt: 'Two hands gently lifting and checking the ear of a grey-muzzled dog.',
        },
        caption: 'Every ear gets looked at before anything gets cleaned.',
        aspect: '3 / 2',
      },
      { type: 'p', text: 'When we check ears, we’re looking at three things:' },
      {
        type: 'stats',
        items: [
          { value: 'Color', label: 'From clean and pink to brown, black or yellow' },
          { value: 'Texture', label: 'Like soft wax, dry flakes or wet discharge' },
          { value: 'Smell', label: 'A healthy ear shouldn’t have much of one' },
        ],
      },
      {
        type: 'p',
        text: 'Those three clues tell us which of the five ear types below we’re working with. Each type gets its own plan, since a healthy ear and an infected ear need very different care. The American Kennel Club’s [guide to cleaning your dog’s ears](https://www.akc.org/expert-advice/health/how-to-clean-dogs-ears/) makes the same point: know what normal looks like before you start cleaning.',
      },
      {
        type: 'p',
        text: 'Ear care is part of every [full groom](/services/full-groom) we do, right alongside the bath, blow out, haircut and nail trim.',
      },

      { type: 'h2', id: 'spotless', text: 'Spotless Ears: When Dog Ear Cleaning Isn’t Needed' },
      {
        type: 'compare',
        looks: 'Clean, light pink skin with no wax, no discoloration and no odor.',
        does: 'Nothing. We leave these ears alone completely.',
      },
      {
        type: 'p',
        text: 'This surprises some owners, but it’s one of the most important calls we make. Spotless ears are happy ears. They’re already doing a great job maintaining themselves, and the skin inside the canal has its own natural balance. Wiping, flushing or poking around in a healthy ear can upset that balance and cause the very irritation we’re trying to prevent.',
      },
      {
        type: 'p',
        text: 'If your dog has spotless ears, give yourself a pat on the back. Whatever you’re doing at home is working, so keep it up.',
      },

      { type: 'h2', id: 'waxy', text: 'Waxy Ears: A Simple Dog Ear Cleaning' },
      {
        type: 'compare',
        looks: 'A light layer of yellowish or light brown wax, with skin that looks calm and normal.',
        does: 'A normal clean and a gentle wipe.',
      },
      {
        type: 'p',
        text: 'A little wax is no cause for concern. Ear wax is how the ear protects itself, catching dust and debris before it travels deeper into the canal. Some dogs simply make more of it than others.',
      },
      {
        type: 'p',
        text: 'For waxy ears, we wipe away the buildup we can see so it doesn’t pile up between visits. There’s no flushing and no digging. It’s a quick, comfortable step, and most dogs barely notice it’s happening.',
      },

      { type: 'h2', id: 'dark-wax', text: 'Dark Wax Without Redness: Dog Ear Cleaning for Outdoor Pups' },
      {
        type: 'compare',
        looks:
          'Dark brown or blackish wax, but the inner ear isn’t red or swollen and your dog isn’t bothered by it.',
        does: 'A gentle flush with an ear solution, followed by a good wipe with our ear cleaning wipes.',
      },
      {
        type: 'p',
        text: 'Dark wax looks alarming, but when the skin underneath is calm, it’s usually just dirt mixed with wax. We see this all the time on hunting dogs and outdoor pets. Dogs who spend their days running through fields, digging in the yard or splashing in ponds around the Des Moines area pick up plenty of dirt, and some of it ends up in their ears.',
      },
      {
        type: 'figure',
        image: {
          src: earsFieldDogImage,
          alt: 'A happy long-haired dachshund rolling on its back in the grass, ears flopped out.',
          position: '50% 35%',
        },
        caption: 'Field dogs, diggers and swimmers bring a little of the outdoors home in their ears.',
        aspect: '3 / 2',
      },
      {
        type: 'p',
        text: 'The flush loosens the buildup so it comes out easily, and the wipes clear away what’s left. Your dog leaves with clean, comfortable ears, and the ear canal can breathe again.',
      },
      {
        type: 'p',
        text: 'If your dog is a frequent swimmer, drying the ears well after time in the water helps keep this buildup from turning into a bigger problem.',
      },

      { type: 'h2', id: 'flaky-debris', text: 'Flaky Dark Debris: When Dog Ear Cleaning Points to Ear Mites' },
      {
        type: 'compare',
        looks:
          'A dry, flaky, dark substance that some people compare to coffee grounds. Dogs with ear mites often scratch their ears or shake their heads a lot.',
        does: 'We flush the ears, clean out what we can, and suggest a vet visit.',
      },
      {
        type: 'p',
        text: 'This is one where cleaning alone won’t solve the problem. Flaky dark debris can be a sign of ear mites, which are tiny parasites that live in the ear canal. Ear mites are contagious and can progress quickly, so they’re worth taking seriously. If one pet in your home has them, others may too. According to [VCA Animal Hospitals’ guide to ear mites in cats and dogs](https://vcahospitals.com/know-your-pet/ear-mites-otodectes-in-cats), mites spread easily between pets and need treatment from your veterinarian.',
      },
      {
        type: 'p',
        text: 'Cleaning the ears during the groom helps your dog feel more comfortable and removes a lot of the debris, but it won’t get rid of the mites themselves. Your vet can confirm what’s going on and recommend the right treatment.',
      },
      {
        type: 'callout',
        tone: 'teal',
        title: 'We never diagnose',
        text: 'We’re groomers, not veterinarians. When we see this, we’ll show you what we found at pickup so you can decide on next steps with your vet.',
      },

      {
        type: 'h2',
        id: 'yellow-discharge',
        text: 'Yellow Discharge and Red, Swollen Ears: Gentle Dog Ear Cleaning for Infected Ears',
      },
      {
        type: 'compare',
        looks:
          'A yellow substance in the ear, red and swollen skin, and often a yeasty smell. The ear is usually sore, and your dog may pull away when it’s touched.',
        does: 'We gently flush and clean only as much as your dog will tolerate without being in pain, then recommend a vet visit.',
      },
      {
        type: 'p',
        text: 'These are the classic signs of an ear infection. An infected ear is sensitive, and in most cases it needs medication from your vet to heal. No amount of cleaning at the salon will clear it up on its own.',
      },
      {
        type: 'p',
        text: 'That yeasty smell is one of the biggest giveaways. Owners often notice it before anything else, especially when their dog snuggles up close. PetMD explains [why a dog’s ears can smell](https://www.petmd.com/dog/general-health/why-do-my-dogs-ears-smell-bad) and what that odor may mean, and VCA’s overview of [ear infections in dogs](https://vcahospitals.com/know-your-pet/ear-infections-in-dogs) notes that allergies play a role in many cases, especially ones that keep coming back.',
      },
      {
        type: 'p',
        text: 'For these ears, comfort comes first. We go slow, stay gentle, and stop when your dog tells us they’ve had enough. Our goal is to make them a little more comfortable without making a sore ear worse. If your pup is nervous or sensitive in general, you can read about how we handle [anxious and senior dogs](/anxious-and-senior-dogs).',
      },
      {
        type: 'p',
        text: 'The Merck Veterinary Manual’s page on [ear infections and otitis externa](https://www.merckvetmanual.com/dog-owners/ear-disorders-of-dogs/ear-infections-and-otitis-externa-in-dogs) goes into more detail on causes and treatment if you’d like to learn more before your vet appointment.',
      },

      {
        type: 'reference',
        id: 'at-a-glance',
        eyebrow: 'Quick reference',
        title: 'Dog Ear Cleaning at a Glance',
        intro: 'Five ear types, five different plans. Here’s how we read what we see, and what happens next.',
        rows: [
          {
            label: 'Spotless ears',
            text: 'No wax or discoloration means they’re healthy, so we leave them alone.',
            action: 'Leave alone',
            tone: 'neutral',
          },
          {
            label: 'Light wax, calm skin',
            text: 'Normal buildup that just needs a simple clean and wipe.',
            action: 'Clean & wipe',
            tone: 'warm',
          },
          {
            label: 'Dark wax, no redness',
            text: 'Usually dirt mixed with wax, so we gently flush and wipe it out.',
            action: 'Flush & wipe',
            tone: 'teal',
          },
          {
            label: 'Flaky, dark debris',
            text: 'Could mean ear mites. We flush and clean what we can, then suggest a vet visit since mites are contagious.',
            action: 'Flush + vet visit',
            tone: 'gold',
          },
          {
            label: 'Yellow, red, swollen, yeasty',
            text: 'Likely an ear infection. We clean gently to your dog’s comfort level and recommend a vet visit, since it usually needs medication.',
            action: 'Gentle + vet visit',
            tone: 'gold',
          },
        ],
      },

      { type: 'h2', id: 'signs-to-watch', text: 'Between Grooms: Signs Your Dog’s Ears Need Attention' },
      {
        type: 'p',
        text: 'You see your dog every day, so you’re often the first to notice when something changes. Keep an eye out for:',
      },
      {
        type: 'list',
        items: [
          'Head shaking or tilting the head to one side',
          'Scratching or pawing at the ears',
          'A new smell, especially a sour or yeasty one',
          'Redness, swelling or heat inside the ear flap',
          'Discharge or debris that wasn’t there before',
          'Flinching or yelping when you touch their ears',
        ],
      },
      {
        type: 'p',
        text: 'If you spot any of these, it’s a good idea to call your vet instead of waiting for the next groom. Catching ear trouble early usually means a faster recovery and a more comfortable pup.',
      },
      {
        type: 'figure',
        image: {
          src: earsVetImage,
          alt: 'A veterinarian in a white coat examining a black and tan dachshund.',
          position: '50% 40%',
        },
        aspect: '16 / 9',
        wide: true,
      },
      {
        type: 'p',
        text: 'Regular grooming helps too. When we see your dog every few weeks, we get to know what their ears normally look like, which makes changes easier to spot. Ear care is one piece of how we think about your dog’s overall comfort, and you can learn more on our [wellness page](/wellness). Have questions about how often your dog should come in? Our [FAQ](/faq) covers the basics, or you can call or text anytime.',
      },

      { type: 'h2', id: 'book', text: 'Book Dog Ear Cleaning and a Full Groom in Urbandale' },
      {
        type: 'p',
        text: 'Every dog’s ears are different, and they deserve a groomer who looks before they clean. At The Diamond Dog, we check every ear, choose the right level of care, and let you know if anything needs a vet’s attention. Your pup goes home clean, comfortable and cared for, usually in 45 minutes to an hour, with no kenneling.',
      },
      {
        type: 'p',
        text: 'We proudly serve dogs and their families in Urbandale, Clive, Windsor Heights, Johnston and West Des Moines.',
      },
      {
        type: 'p',
        text: `Ready to give your dog’s ears the attention they deserve? [Book your appointment with The Diamond Dog today](${BOOKING_URL}). Not sure what your pup needs? Call or text [${phone.display}](${callHref}) anytime, and we’ll help you figure it out.`,
      },
    ],
  },
  {
    slug: 'dog-grooming-checklist',
    title: 'Our Dog Grooming Checklist: What We Check on Every Pup',
    titleLines: ['Our Dog Grooming Checklist:', 'What We Check on Every Pup in Urbandale'],
    category: 'Inside the Salon',
    readMinutes: 8,
    cardExcerpt:
      'Nails, paws, personal areas, ears and skin. The nose-to-tail check that happens before the clippers ever come out.',
    excerpt:
      'Our dog grooming checklist covers nails, paws, ears, skin and coat, so every Urbandale pup gets a groom built around comfort and health.',
    published: true,
    // The design gives the month only; the 1st stands in as the day.
    date: { iso: '2026-10-01', label: 'October 2026' },
    updated: '2026-12-07',
    hero: { src: checklistImage, alt: 'A groomer scissoring the face of a white poodle on a grooming table.' },
    cardImage: { src: checklistImage, alt: 'A groomer scissoring the face of a white poodle on a grooming table.' },
    toc: [
      { id: 'why-a-checklist', label: 'Why a checklist matters' },
      { id: 'nails-and-paws', label: 'Step 1: Nails and paws' },
      { id: 'personal-areas', label: 'Step 2: Personal areas' },
      { id: 'ears', label: 'Step 3: Ears' },
      { id: 'skin', label: 'Step 4: Skin' },
      { id: 'putting-it-together', label: 'Step 5: Putting it all together' },
      { id: 'after', label: 'What happens after' },
      { id: 'how-often', label: 'How often to come in' },
      { id: 'book', label: 'Book a groom' },
    ],
    body: [
      {
        type: 'lead',
        text: 'A good groom starts long before the clippers come out. It starts with a careful, hands-on look at your dog from nose to tail.',
      },
      {
        type: 'p',
        text: 'At The Diamond Dog in Urbandale, every appointment follows the same dog grooming checklist. It’s how we catch small problems early, pick the right products for your dog’s skin, and send your pup home feeling better than when they arrived. Our approach has always been health over hair, and this checklist is where that idea turns into real work on the table.',
      },
      { type: 'p', text: 'Here’s what we check, why each step matters, and what it means for your dog.' },
      { type: 'stepStrip', items: ['Nails & paws', 'Personal areas', 'Ears', 'Skin', 'The plan'] },

      { type: 'h2', id: 'why-a-checklist', text: 'Why a Dog Grooming Checklist Matters' },
      {
        type: 'p',
        text: 'Dogs can’t tell us their ears itch or a paw has been bothering them for a week. They’re good at hiding discomfort, and owners often don’t notice a single change. A groomer has your dog’s whole body under their hands for close to an hour, which makes the grooming table one of the best places to spot early warning signs for bigger problems.',
      },
      {
        type: 'p',
        text: 'A checklist keeps every visit consistent. No step gets skipped because a dog is wiggly or the day is busy. With 18+ years of grooming experience, Kaylie Chalupa has learned that the small details are usually where important information hides. You can read more about her [health-over-hair grooming philosophy](/about) and how it shapes every appointment.',
      },
      {
        type: 'p',
        text: 'The ASPCA’s [dog grooming tips](https://www.aspca.org/pet-care/dog-care/dog-grooming-tips) make a similar point: grooming time is a great chance to look for fleas, skin trouble and other changes that say a lot about your dog’s overall health. That’s the thinking behind every step below.',
      },

      { type: 'h2', id: 'nails-and-paws', text: 'Dog Grooming Checklist Step One: Nails and Paws' },
      { type: 'p', text: 'We start at the ground and work our way up.' },
      { type: 'h3', text: 'Dremeling the Nails' },
      {
        type: 'p',
        text: 'We use a Dremel to grind each nail down instead of just relying on clippers. Grinding takes the nail down a little at a time, which makes it easier to avoid the quick (the living part of the nail that bleeds when cut too short). It also leaves a smooth, rounded edge that won’t snag carpet or scratch your legs when your dog jumps up to say hello.',
      },
      {
        type: 'p',
        text: 'Nail length matters more than most people think. Long nails push against the ground with every step, which can change how a dog stands and walks over time. The American Kennel Club’s guide to [trimming your dog’s nails safely](https://www.akc.org/expert-advice/health/how-to-trim-dogs-nails-safely/) explains why grinders are a popular choice and why steady, regular trims keep paws healthy.',
      },
      {
        type: 'figure',
        image: { src: checklistPawImage, alt: 'A close-up of a fluffy dog’s paw pads.' },
        caption: 'Paws come first: nails, pads, and everything caught in between.',
        aspect: '3 / 2',
      },
      { type: 'h3', text: 'Checking Every Paw' },
      { type: 'p', text: 'Once the nails are done, we look closely at each paw to check for:' },
      {
        type: 'list',
        items: [
          'Burs and debris caught between the toes and pads, which are common after walks through Iowa parks and fields',
          'Matting between the pads, which can pull at the skin and make walking uncomfortable',
          'Signs of allergy issues, like redness or swelling around the toes and pads',
        ],
      },
      {
        type: 'p',
        text: 'That last one is extremely important. Red, puffy paws are often one of the first places allergies show up in dogs, and a dog who keeps licking or chewing their feet is usually telling you something. When we see these signs, we may suggest an Epsom salt soak for comfort. A paw soak can calm irritated feet and help your dog feel more relaxed, and you can add one to any visit through our [add-ons and single services](/services/add-ons).',
      },
      {
        type: 'p',
        text: 'If a paw looks seriously swollen, cut or infected, we’ll let you know right away so you can follow up with your vet.',
      },

      { type: 'h2', id: 'personal-areas', text: 'Dog Grooming Checklist Step Two: Personal Areas' },
      {
        type: 'p',
        text: 'Nobody loves talking about this step, but it’s one of the most important ones on the list.',
      },
      { type: 'p', text: 'We gently check your dog’s sanitary areas for:' },
      {
        type: 'list',
        items: [
          'Swelling or irritation that seems out of the ordinary',
          'Possible signs of a UTI, like redness, irritation or a strong odor',
          'Matted hair that traps moisture and lets bacteria linger',
        ],
      },
      {
        type: 'p',
        text: 'Matting in these areas is more than a cosmetic problem. Trapped hair holds onto moisture and waste, which creates the perfect spot for bacteria to grow. Over time, that can lead to sore skin and infections. Keeping the area trimmed and clean is a simple way to prevent a lot of discomfort.',
      },
      {
        type: 'p',
        text: 'For doodles, Yorkies, Maltese and dogs who are growing out their coats, our [sanitary groom](/services/sanitary-groom) keeps things tidy between full appointments.',
      },
      {
        type: 'callout',
        tone: 'teal',
        title: 'We never diagnose',
        text: 'We aren’t veterinarians, so we never diagnose. But if something looks off, we’ll point it out and suggest you check in with your vet.',
      },

      { type: 'h2', id: 'ears', text: 'Dog Grooming Checklist Step Three: Ears' },
      { type: 'p', text: 'Ears are another spot where small problems can turn into big ones fast.' },
      { type: 'p', text: 'During this step, we:' },
      {
        type: 'list',
        items: [
          'Check basic ear health and cleanliness, looking for buildup, debris or redness',
          'Pay attention to scent, since an unusual or sour smell can point to a possible infection',
          'Remove inner ear hair so moisture doesn’t get trapped in the ear canal',
        ],
      },
      {
        type: 'p',
        text: 'That last step makes a real difference for breeds with heavy, hairy ears. When hair packs the ear canal, water from baths, swimming or even a rainy walk has nowhere to go. That warm, damp space is where bacteria and yeast love to grow.',
      },
      {
        type: 'figure',
        image: {
          src: checklistShihTzuImage,
          alt: 'A fluffy shih tzu sitting on a tiled floor, looking up at the camera.',
          position: '50% 35%',
        },
        aspect: '16 / 9',
        wide: true,
      },
      {
        type: 'p',
        text: 'According to VCA Animal Hospitals’ overview of [ear infections in dogs](https://vcahospitals.com/know-your-pet/ear-infections-in-dogs), ear infections are among the most common problems vets see in dogs, and allergies play a role in a large share of them. Head shaking, scratching at the ears, redness and odor are all signs worth watching for at home.',
      },
      { type: 'p', text: 'If we notice anything unusual, you’ll hear about it at pickup.' },

      { type: 'h2', id: 'skin', text: 'Dog Grooming Checklist Step Four: Skin' },
      {
        type: 'p',
        text: 'This is the step that shapes the rest of your dog’s groom. A dog’s skin tells us which shampoos and products will help most, so we take our time here.',
      },
      { type: 'h3', text: 'Feeling for Lumps and Bumps' },
      {
        type: 'p',
        text: 'As we work through the coat, we feel for lumps, bumps, scabs, hot spots or anything else that seems abnormal. Many lumps turn out to be harmless, but some need a vet’s attention. Because we see your dog regularly, we can often notice a new bump or a change in an old one before it’s easy to spot at home. Anything we find gets brought to your attention.',
      },
      {
        type: 'figure',
        image: {
          src: checklistBrushingImage,
          alt: 'A happy golden retriever lying on its side while its coat is brushed.',
        },
        caption: 'Brushing through the coat is when we feel for lumps, bumps, scabs and hot spots.',
        aspect: '3 / 2',
      },
      { type: 'h3', text: 'Reading the Skin' },
      {
        type: 'p',
        text: 'Every dog’s skin is a little different. Some of the most common skin types and conditions we see include:',
      },
      {
        type: 'list',
        items: [
          'Oily skin that leaves the coat greasy or smelly soon after a bath',
          'Dry skin that feels tight or rough',
          'Flaky skin with visible dandruff',
          'Red skin that looks irritated or inflamed',
          'Itchy skin that keeps your dog scratching, licking or chewing',
          'Normal and healthy skin, which is always a happy find!',
        ],
      },
      {
        type: 'p',
        text: 'Some of these conditions can be managed with the right product. Others may come from diet or environment. Here in Iowa, dry winter air and furnace heat can leave skin flaky, while spring and summer bring pollen and grass that can set off itchy allergies. PetMD’s guide to [dog skin allergies](https://www.petmd.com/dog/care/dog-skin-allergies-or-bug-bites-what-does-my-pet-have) breaks down common triggers, and the Merck Veterinary Manual’s page on [allergies in dogs](https://www.merckvetmanual.com/dog-owners/skin-disorders-of-dogs/allergies-in-dogs) goes deeper into how vets diagnose and treat them.',
      },
      {
        type: 'p',
        text: 'We do our best to figure out what we’re seeing, share what we think, and move forward with a plan.',
      },

      { type: 'h2', id: 'putting-it-together', text: 'Dog Grooming Checklist Step Five: Putting It All Together' },
      {
        type: 'p',
        text: 'Once we’ve checked the nails, paws, sanitary areas, ears and skin, we have a clear picture of what your dog needs. Now we start the work of getting your pet as close to comfort as we can.',
      },
      {
        type: 'stats',
        items: [
          { value: '10', label: 'different shampoos on the shelf' },
          { value: '4', label: 'different moisturizers to match every skin type' },
        ],
      },
      {
        type: 'p',
        text: 'We carry four different moisturizers and ten different shampoos, so we can build the right combination for your dog instead of using one bottle on every pup that comes through the door. A few examples of how that plays out:',
      },
      {
        type: 'list',
        items: [
          'A dog with dry, flaky skin might get a gentle, hydrating shampoo followed by a richer moisturizer to lock in moisture.',
          'A dog with oily skin might need a clarifying shampoo that cuts through buildup, paired with a lighter moisturizer.',
          'A dog with red, itchy skin might get a soothing formula that calms irritation without stripping the coat.',
          'A dog with healthy skin gets a combo that keeps it that way.',
        ],
      },
      {
        type: 'figurePair',
        images: [
          {
            src: checklistBathImage,
            alt: 'A border collie standing in a bathtub with a teal towel draped over the side.',
          },
          {
            src: checklistTowelImage,
            alt: 'A Pomeranian wrapped in a pink towel having its face combed.',
          },
        ],
        caption: 'The checklist decides the bath: the right shampoo, the right moisturizer, then the blow out and haircut.',
        aspect: '4 / 5',
      },
      {
        type: 'p',
        text: 'From there, we move into the bath, blow out, and haircut. Our [full groom](/services/full-groom) includes a cut, bath, blow out, nail trim, ear cleaning and anal gland expression, all guided by what we found during the checklist.',
      },

      { type: 'h2', id: 'after', text: 'What Happens After the Checklist' },
      {
        type: 'p',
        text: 'At pickup, we’ll walk you through anything worth knowing. That might be a red paw we soaked, a bump we’d like your vet to look at, or a skin type that needs a different routine at home. Our goal is to make you a partner in your dog’s care, so the good work from the grooming table carries over between visits.',
      },
      { type: 'p', text: 'We also built our salon around your dog’s comfort:' },
      {
        type: 'list',
        items: [
          '**No kenneling.** Dogs relax in an open play pen instead of a crate.',
          '**Quick turnaround.** Most pups are home in 45 minutes to an hour.',
          '**A heads-up before pickup.** We call 15 minutes before your dog is ready.',
        ],
      },
      {
        type: 'p',
        text: 'We serve families in Urbandale, Clive, Windsor Heights, Johnston and West Des Moines.',
      },

      { type: 'h2', id: 'how-often', text: 'How Often Should Your Dog Go Through the Checklist?' },
      {
        type: 'p',
        text: 'Every dog is different, but most do well with a groom every four to eight weeks. Dogs with long or curly coats, skin issues or allergies often benefit from the shorter end of that range. Short-coated breeds may be able to stretch a little longer, though their nails, ears and skin still need regular attention.',
      },
      {
        type: 'p',
        text: 'Regular visits help us track changes over time. If we see your dog every six weeks, we’re much more likely to notice a new lump, a flare-up of allergies or ears that are starting to get gunky. Consistency is one of the best things you can give your dog’s skin and coat.',
      },
      {
        type: 'quote',
        text: 'Consistency is one of the best things you can give your dog’s skin and coat.',
        cite: 'The Diamond Dog',
      },

      { type: 'h2', id: 'book', text: 'Book a Groom Built Around Your Dog' },
      {
        type: 'p',
        text: 'Your dog deserves more than a quick bath and a haircut. They deserve a groomer who takes the time to check every paw, ear and patch of skin, and who builds a plan around what they need.',
      },
      {
        type: 'p',
        text: `If you’re in Urbandale or the surrounding area and you’re ready to give your pup the full dog grooming checklist treatment, [book your appointment with The Diamond Dog today](${BOOKING_URL}). Not sure which service fits? Call or text [${phone.display}](${callHref}) anytime, and we’ll help you figure it out.`,
      },
    ],
  },
]

export const publishedPosts = blogPosts.filter(
  (post): post is BlogPost & Required<Pick<BlogPost, 'date' | 'hero' | 'body' | 'toc'>> =>
    post.published && Boolean(post.body && post.date && post.hero && post.toc),
)

export const getPost = (slug: string) => publishedPosts.find((post) => post.slug === slug)

export const postHref = (post: BlogPost) => `/blog/${post.slug}`

/** The full on-page headline, used for the page title and structured data. */
export const headline = (post: BlogPost) => (post.titleLines ? post.titleLines.join(' ') : post.title)

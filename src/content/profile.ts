import type { ImageAsset } from '../types/content'

export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Journey', href: '#journey' },
  { label: 'Fieldwork', href: '#fieldwork' },
  { label: 'Research', href: '#research' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
] as const

export const profile = {
  name: 'Abhay Kumar',
  logo: 'Abhay Kumar.',
  role: 'Grassland Biologist',
  region: 'Jharkhand, India',
  title: 'Abhay Kumar | Grassland Biologist & Wildlife Conservation',
  metaDescription:
    'The personal portfolio of Abhay Kumar, a grassland biologist working in habitat restoration, wildlife ecology and field-based conservation.',
  source: 'Abhay Kumar CV 2026, pages 1–3; MASTER.md editorial copy',
  roleReviewNote: 'Current role is as stated in the 2026 CV; reconfirm before public launch.',
  hero: {
    eyebrow: 'GRASSLAND ECOLOGY · FIELD BIOLOGY',
    heading: 'Beyond the forest,',
    headingEmphasis: 'life takes root.',
    description:
      "I'm Abhay Kumar, a grassland biologist working across habitat restoration, wildlife ecology and field-based conservation. Exploring how healthy landscapes support the return and movement of wildlife.",
    cta: 'Explore my work',
    ctaHref: '#fieldwork',
    videoUrl:
      'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4',
    videoNote: 'Atmospheric design footage. Not presented as footage of Abhay’s field projects.',
    videoPublicUseApproved: false,
  },
  about: {
    label: '01 / THE PERSON',
    heading: 'Field science for living landscapes.',
    description:
      'Abhay Kumar is a grassland biologist working at Palamau Tiger Reserve, Jharkhand, with a background in forestry and wildlife science. His work focuses on grassland conservation and management, habitat restoration, invasive species control, native grass establishment, prey-base enhancement and biodiversity monitoring.',
    secondary:
      'His field experience spans elephant population monitoring, vertebrate scavenger ecology, riparian biodiversity and gaur habitat assessment.',
    degrees: ['B.Sc. (Hons), Forestry', 'M.Sc., Wildlife Science'],
    portrait: { src: '/images/abhay-headshot.jpg', alt: 'Portrait of Abhay Kumar', width: 494, height: 600, credit: 'Portrait supplied by the project owner', source: 'Project owner attachment, 27 December 2026', evidenceStatus: 'owner-supplied', approvedForPublic: true } as ImageAsset,
    approvedForPublic: true,
  },
  journey: {
    label: '02 / THE JOURNEY',
    heading: 'A life in the field.',
    introduction:
      'Forestry and wildlife science, connected by work in the landscapes where conservation takes place.',
    foundationsHeading: 'Field foundations',
    skillsHeading: 'Tools of the trade',
  },
  restoration: {
    label: '03 / CONSERVATION IN PRACTICE',
    heading: 'Restoring landscapes. Rebuilding habitats.',
    introduction:
      'Grassland conservation connects vegetation, water, wildlife and the people caring for a landscape.',
  },
  qila: {
    label: '04 / LANDSCAPES IN TRANSITION',
    heading: 'From barren land to living habitat.',
  },
  biodiversity: {
    label: 'HABITAT & WILDLIFE',
    heading: 'When the grass returns, what follows?',
    introduction:
      'Grasslands connect native vegetation, water and wildlife. Long-term monitoring helps reveal how habitat changes across seasons.',
    targetsLabel: 'Habitat-planning targets',
    targetsNote:
      'These are proposed habitat-planning groups, not confirmed sightings or evidence of wildlife return.',
  },
  research: {
    label: '04 / SCIENTIFIC CONTRIBUTIONS',
    heading: 'Knowledge from the wild.',
    introduction: 'Research that connects field observations with questions of habitat use and conservation.',
  },
  gallery: {
    label: '05 / FIELD IMAGES',
    heading: 'Restoration in view.',
    introduction: 'Field images supplied from the restoration work. Browse the later views alongside the image marked before.',
  },
  footer: {
    line: 'Field science. Thoughtful restoration.',
  },
} as const

export const consultation = {
  label: '06 / WORK WITH ME',
  heading: "Let's restore something together.",
  description:
    'For research collaborations, grassland management, ecological restoration and professional consultation enquiries, get in touch directly. Consultation charges, scope and availability will be shared on WhatsApp.',
  categories: [
    'Grassland development and management',
    'Habitat restoration planning and ecological assessment',
    'Wildlife research methodology and biodiversity monitoring',
    'Field training and institutional collaboration',
  ],
  cta: 'Book a consultation',
  unavailable: 'Consultation enquiries not yet open',
  enquiryNote: 'An enquiry is confirmed only after Abhay replies.',
  defaultMessage:
    'Hello Mr. Abhay Kumar,\n\nI would like to book a consultation regarding grassland management, habitat restoration or wildlife conservation.\n\nCould you please share your availability, consultation charges and the next steps?\n\nThank you.',
  approvedForPublic: true,
  approvalNote: 'Public business contact use and private consultancy permission require express owner approval.',
} as const

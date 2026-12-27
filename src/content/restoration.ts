import type { CaseStudy, RestorationClaim, RestorationFocus, SpeciesRecord } from '../types/content'

// Public copy is intentionally independent of unapproved area and wildlife-return claims.
export const restorationFocus: RestorationFocus[] = [
  {
    id: 'landscape-restoration', number: '01', title: 'Landscape restoration',
    description: 'Habitat assessment, invasive species management and native grass development are central to Abhay’s grassland conservation work.',
    source: 'CV, page 1', evidenceStatus: 'cv-supported', approvedForPublic: true,
  },
  {
    id: 'habitat-management', number: '02', title: 'Habitat management',
    description: 'Field experience in habitat preference, food habits, population assessment and threats informs a practical approach to wildlife habitat.',
    source: 'CV, page 1', evidenceStatus: 'cv-supported', approvedForPublic: true,
  },
  {
    id: 'grassland-monitoring', number: '03', title: 'Native grasslands',
    description: 'Native grass establishment, forage enhancement and biodiversity monitoring connect restoration practice with continued observation.',
    source: 'CV, pages 1 and 3', evidenceStatus: 'cv-supported', approvedForPublic: true,
  },
  {
    id: 'field-training', number: '04', title: 'Knowledge, shared in the field',
    description: 'Practical grassland development and management training for forest personnel, including work with Saranda Forest Division.',
    source: 'CV, page 3', evidenceStatus: 'cv-supported', approvedForPublic: true,
  },
]

// Editorial drafts only. Do not import these into presentation until individually approved.
// User-supplied wording takes precedence over older MASTER.md project details.
export const restorationClaims: RestorationClaim[] = [
  {
    id: 'landscape-area', title: 'Landscape restoration and wildlife habitat improvement',
    description: 'Contributed to the restoration and development of approximately 2,000 hectares of barren and degraded land into productive native grasslands, improving habitat suitability and forage availability for wild herbivores.',
    metric: { value: '2,000', unit: 'ha', context: 'Approximate area; definition and overlap with Qila require confirmation.' },
    details: [
      'Conducted vegetation assessments, habitat suitability evaluations, site selection and invasive species management to facilitate ecological restoration.',
      'Coordinated native grass seed collection, land preparation, seed broadcasting and seasonal grassland management activities.',
    ],
    dateLabel: 'Restoration period not supplied', assets: [], source: 'Project owner’s direct message; December 2026',
    evidenceStatus: 'owner-supplied', approvedForPublic: false,
    reviewNote: 'Confirm area records, dates, area definition, individual/team contribution and whether Qila is included. Never add this to the Qila area.',
  },
  {
    id: 'wildlife-return', title: 'Reported wildlife response',
    description: 'Observed the return of wildlife to restored grasslands where field teams had previously recorded no wildlife sightings.',
    details: [], dateLabel: 'Observation dates not supplied', assets: [], source: 'Project owner’s direct message; December 2026',
    evidenceStatus: 'owner-supplied', approvedForPublic: false,
    reviewNote: 'Requires baseline and follow-up records, observation dates, species identification, survey effort and permission. Absence of earlier sightings does not establish absence of wildlife or prove restoration causation.',
  },
  {
    id: 'qila-area', title: 'Qila Grassland development and management',
    description: 'Contributed to the development and management of 300 hectares of Qila Grassland, Betla Range, through integrated watershed management and species-specific habitat improvement measures.',
    metric: { value: '300', unit: 'ha', context: 'Reported project extent; boundaries and contribution require documentation.' },
    details: [
      'Implemented soil and water conservation measures, including half-moon trenches, to reduce surface runoff, minimise soil erosion and improve soil moisture retention.',
      'Applied species-specific grassland management practices for Asian elephants, gaur, chital and smaller herbivores while maintaining suitable nesting habitats for ground-nesting birds.',
      'Promoted diverse native vegetation to improve forage quality, habitat diversity and long-term ecological resilience.',
    ],
    dateLabel: 'Project dates not supplied', assets: [], source: 'Project owner’s direct message; December 2026',
    evidenceStatus: 'owner-supplied', approvedForPublic: false,
    reviewNote: 'Use “contributed”, not “led”; use “Betla Range”, not “Betla Zone”. Confirm project records, role, boundaries, collaborators, outcomes and publication permission.',
  },
  {
    id: 'native-seed', title: 'Native seed collection and broadcasting',
    description: 'Coordinated the collection and broadcasting of native palatable grasses belonging to the genera Heteropogon, Themeda, Iseilema, Bothriochloa, Dichanthium and Cynodon, along with forage legumes and other palatable plant species.',
    details: ['The genus Iseilema supersedes Ischaemum in the older specification. No species epithets, seed quantities or establishment rates have been supplied.'],
    dateLabel: 'Activity dates not supplied', assets: [], source: 'Project owner’s direct message; December 2026',
    evidenceStatus: 'owner-supplied', approvedForPublic: false,
    reviewNote: 'Verify plant identities, local native status, dates, field records and approved captions. Render genus names in italics when approved.',
  },
  {
    id: 'training-divisions', title: 'Capacity building and technical training',
    description: 'Delivered practical training programmes on grassland restoration and wildlife habitat management to frontline forest personnel across four forest divisions in Jharkhand: Saranda, Saraikela, Garhwa North and Garhwa South.',
    details: [
      'Conducted field demonstrations on restoration site selection, native grass establishment, invasive species control, seed collection and broadcasting techniques.',
      'Trained frontline staff in grassland monitoring, vegetation assessment, forage availability evaluation and sustainable habitat management practices.',
      'Shared field-based restoration techniques developed through experience at Palamau Tiger Reserve to support grassland development initiatives across Jharkhand.',
    ],
    dateLabel: 'Training dates not supplied', assets: [], source: 'Project owner’s direct message; Saranda also supported by CV, page 3',
    evidenceStatus: 'owner-supplied', approvedForPublic: false,
    reviewNote: 'Latest division names replace “Garhwa” and “Anra” from MASTER.md. Confirm dates, official division spelling, individual role, institutional permissions and approved photographs. Do not invent participant counts.',
  },
]

export const nativeGrassGenera = ['Heteropogon', 'Themeda', 'Iseilema', 'Bothriochloa', 'Dichanthium', 'Cynodon'] as const

export const qilaCaseStudy: CaseStudy = {
  title: 'Qila Grassland', location: 'Betla Range, Palamau Tiger Reserve',
  introduction: 'A field case study in preparation, connecting the starting landscape, restoration work and the evidence gathered over time.',
  status: 'Awaiting approved photographs and project documentation',
  source: 'Project owner’s direct message; MASTER.md, section 8', evidenceStatus: 'pending', approvedForPublic: false,
  comparison: null,
  reviewNote: 'The staging section may identify this proposed case study. Hide pending project claims and the comparison from a public release until approved.',
  chapters: [
    { number: '01', title: 'Understand the landscape', description: 'Document baseline conditions, site boundaries and ecological challenges.' },
    { number: '02', title: 'Record the intervention', description: 'Describe watershed measures, native grass establishment and habitat planning alongside dates and field records.' },
    { number: '03', title: 'Observe the response', description: 'Compare vegetation and wildlife records with their survey methods, seasons and limitations.' },
    { number: '04', title: 'Keep learning', description: 'Acknowledge the field team, describe Abhay’s contribution and document the next monitoring questions.' },
  ],
}

export const restorationSequence = [
  { number: '01', title: 'Baseline landscape', description: 'Understand the starting conditions.' },
  { number: '02', title: 'Native vegetation', description: 'Record establishment and habitat structure.' },
  { number: '03', title: 'Biodiversity monitoring', description: 'Observe carefully, with consistent methods.' },
  { number: '04', title: 'Wildlife use', description: 'Study how animals use the changing habitat.' },
] as const

// These records describe proposed management targets, never observed wildlife.
// Keep them gated until project-owner approval for publication is explicit.
export const speciesTargets: SpeciesRecord[] = [
  { id: 'asian-elephant', commonName: 'Asian elephant', scientificName: 'Elephas maximus', description: 'Proposed target for species-specific habitat planning.' },
  { id: 'gaur', commonName: 'Gaur', scientificName: 'Bos gaurus', description: 'Proposed target for forage and habitat planning.' },
  { id: 'chital', commonName: 'Chital', scientificName: 'Axis axis', description: 'Proposed target for grassland habitat planning.' },
  { id: 'small-herbivores', commonName: 'Smaller herbivores', description: 'A broad planning group; no species-level identification supplied.' },
  { id: 'ground-nesting-birds', commonName: 'Ground-nesting birds', description: 'A broad planning group; no nest locations or species records supplied.' },
].map((record) => ({
  ...record, evidenceType: 'planning-target', dateLabel: 'Planning period not supplied',
  location: 'Qila Grassland, Betla Range', image: null, baseline: null, followUp: null,
  source: 'Project owner’s direct message; scientific names supplied in MASTER.md, section 9',
  evidenceStatus: 'owner-supplied', approvedForPublic: false,
  reviewNote: 'No sighting or restoration outcome is asserted. Approve target list and verify scientific names before public release.',
}))

export const wildlifeObservations: SpeciesRecord[] = []

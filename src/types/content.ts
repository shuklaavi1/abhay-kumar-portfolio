export type EvidenceStatus = 'cv-supported' | 'owner-supplied' | 'verified' | 'pending'

export interface Provenance {
  source: string
  evidenceStatus: EvidenceStatus
  approvedForPublic: boolean
  reviewNote?: string
}

export interface ImageAsset extends Provenance {
  src: string
  alt: string
  width: number
  height: number
  credit: string
  caption?: string
  dateLabel?: string
  season?: string
  srcSet?: string
  sizes?: string
}

export interface TimelineItem extends Provenance {
  id: string
  dateLabel: string
  title: string
  location: string
  description: string
  kind: 'education' | 'fieldwork' | 'role' | 'training'
}

export interface FieldFoundation extends Provenance {
  id: string
  title: string
  location: string
  duration?: string
  description: string
}

export interface SkillGroup {
  title: string
  items: string[]
}

export interface RestorationClaim extends Provenance {
  id: string
  title: string
  description: string
  dateLabel: string
  assets: ImageAsset[]
  metric?: { value: string; unit: string; context: string }
  details: string[]
}

export interface RestorationFocus extends Provenance {
  id: string
  number: string
  title: string
  description: string
}

export interface ComparisonPair {
  before: ImageAsset
  after: ImageAsset
  comparisonNote: string
  approvedForPublic: boolean
}

export interface CaseStudy extends Provenance {
  title: string
  location: string
  introduction: string
  status: string
  comparison: ComparisonPair | null
  chapters: { number: string; title: string; description: string }[]
}

export interface SpeciesRecord extends Provenance {
  id: string
  commonName: string
  scientificName?: string
  evidenceType: 'planning-target' | 'field-observation' | 'camera-trap' | 'survey'
  dateLabel: string
  location: string
  description: string
  image: ImageAsset | null
  baseline: string | null
  followUp: string | null
}

export interface Publication extends Provenance {
  id: string
  year: number
  title: string
  authors: string[]
  journal: string
  volume?: string
  issue?: string
  articleNumber?: string
  doi: string
  url: string
  tags: string[]
  metadataVerified: boolean
  citation: string | null
  metadataSources: string[]
}

export type GalleryCategory = 'Grasslands' | 'Wildlife' | 'Fieldwork' | 'Flora' | 'Training'

export interface GalleryItem extends ImageAsset {
  id: string
  category: GalleryCategory
  caption: string
  year?: string
}

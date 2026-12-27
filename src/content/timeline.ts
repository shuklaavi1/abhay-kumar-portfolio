import type { FieldFoundation, SkillGroup, TimelineItem } from '../types/content'

export const timeline: TimelineItem[] = [
  {
    id: 'forestry-degree', dateLabel: '2021', title: 'B.Sc. (Hons), Forestry',
    location: 'Banda University of Agriculture and Technology',
    description: 'A foundation in forestry and the management of natural resources.',
    kind: 'education', source: 'CV, page 2', evidenceStatus: 'cv-supported', approvedForPublic: true,
  },
  {
    id: 'wildlife-degree', dateLabel: '2023', title: 'M.Sc., Wildlife Science',
    location: 'Aligarh Muslim University',
    description: 'Advanced study in wildlife science.',
    kind: 'education', source: 'CV, page 2', evidenceStatus: 'cv-supported', approvedForPublic: true,
    reviewNote: 'Completion year only. The order of events within 2023 is not established.',
  },
  {
    id: 'pench-riparian', dateLabel: 'Jan–May 2023', title: 'Riparian biodiversity',
    location: 'Pench Tiger Reserve, Madhya Pradesh',
    description: 'Floral and faunal diversity assessment along riverine habitats, including reptile and turtle identification. The project was funded by the Madhya Pradesh Forest Department.',
    kind: 'fieldwork', source: 'CV, page 1', evidenceStatus: 'cv-supported', approvedForPublic: true,
    reviewNote: 'Overlaps the degree completion year; no unsupported within-year chronology is implied.',
  },
  {
    id: 'gaur-project', dateLabel: '2023–24', title: 'Gaur relocation project',
    location: 'Palamau Tiger Reserve',
    description: 'Assessment of habitat preference, food habits, population density and threats to inform the relocation project.',
    kind: 'fieldwork', source: 'CV, page 1', evidenceStatus: 'cv-supported', approvedForPublic: true,
  },
  {
    id: 'grassland-biologist', dateLabel: 'Current role', title: 'Grassland Biologist',
    location: 'Palamau Tiger Reserve, Jharkhand',
    description: 'Grassland conservation and management, habitat restoration, invasive species control, native grass development, prey-base enhancement, biodiversity monitoring and ecological research.',
    kind: 'role', source: 'CV, page 1', evidenceStatus: 'cv-supported', approvedForPublic: true,
    reviewNote: 'Reconfirm current appointment and permission for institutional references before launch.',
  },
]

export const fieldFoundations: FieldFoundation[] = [
  {
    id: 'rajaji-elephants', title: 'Elephant population monitoring', location: 'Rajaji Tiger Reserve', duration: 'Six-month internship',
    description: 'Camera trapping, line transects and sign surveys for a project evaluating elephant population estimation methods.',
    source: 'CV, page 1', evidenceStatus: 'cv-supported', approvedForPublic: true,
  },
  {
    id: 'aravalli-scavengers', title: 'Vertebrate scavenger ecology', location: 'Western Aravalli Hill Ranges, Haryana', duration: 'Two-month internship',
    description: 'Camera trapping and questionnaire surveys for a study of the vertebrate scavenging community.',
    source: 'CV, page 1', evidenceStatus: 'cv-supported', approvedForPublic: true,
  },
  {
    id: 'saranda-training', title: 'Grassland field training', location: 'Saranda Forest Division, Chaibasa',
    description: 'Technical training in scientific grassland development and management for forest personnel, including restoration, invasive species management and monitoring.',
    source: 'CV, page 3', evidenceStatus: 'cv-supported', approvedForPublic: true,
  },
  {
    id: 'wccb-workshop', title: 'Wildlife crime workshop', location: 'Wildlife Crime Control Bureau', duration: 'Two-day workshop',
    description: 'Attended a workshop on wildlife crime detection and prosecution.',
    source: 'CV, page 3', evidenceStatus: 'cv-supported', approvedForPublic: true,
    reviewNote: 'Workshop attendance only; not a certification.',
  },
]

export const skillGroups: SkillGroup[] = [
  { title: 'Field methods', items: ['Line transects', 'Sign surveys', 'Scat sampling', 'Camera trapping'] },
  { title: 'Species & vegetation', items: ['Vegetation identification', 'Reptile handling', 'Raptor and common bird identification and handling'] },
  { title: 'Spatial analysis', items: ['QGIS', 'ArcGIS'] },
  { title: 'Ecological & statistical tools', items: ['PAST', 'Distance', 'SPSS', 'ExifPro', 'MS Office'] },
]

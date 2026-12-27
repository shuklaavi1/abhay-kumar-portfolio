import type { Publication } from '../types/content'

export const publications: Publication[] = [
  {
    id: 'leopard-prey-2026', year: 2026,
    title: 'Livestock dependence and prey selection by leopards in Eastern India: implications for long-term conservation',
    authors: ['Prajesh Jena', 'Shahzada Iqbal', 'Manish Bakshi', 'Tapas Karmakar', 'Abhay Kumar'],
    journal: 'Ethology Ecology & Evolution',
    doi: '10.1080/03949370.2026.2747625', url: 'https://doi.org/10.1080/03949370.2026.2747625',
    tags: ['Leopard ecology', 'Prey selection', 'Conservation'],
    source: 'Taylor & Francis article page and journal latest articles, checked 27 December 2026',
    evidenceStatus: 'verified', approvedForPublic: true, metadataVerified: true,
    citation: 'Jena, P., Iqbal, S., Bakshi, M., Karmakar, T., & Kumar, A. (2026). Livestock dependence and prey selection by leopards in Eastern India: implications for long-term conservation. Ethology Ecology & Evolution. https://doi.org/10.1080/03949370.2026.2747625',
    metadataSources: ['https://www.tandfonline.com/doi/full/10.1080/03949370.2026.2747625'],
  },
  {
    id: 'gaur-site-use-2025', year: 2025,
    title: 'Investigating the role of ecological and anthropogenic factors in shaping the site use patterns of Gaur (Bos gaurus) in Palamau tiger Reserve, Jharkhand, India',
    authors: ['Shahzada Iqbal', 'Prajesh Kant Jena', 'Rohan Desai', 'Arshyaan Shahid', 'Abhay Kumar', 'Orus Ilyas'],
    journal: 'European Journal of Wildlife Research', volume: '71', issue: '6', articleNumber: '139',
    doi: '10.1007/s10344-025-02022-2', url: 'https://doi.org/10.1007/s10344-025-02022-2',
    tags: ['Gaur', 'Habitat use', 'Wildlife ecology'],
    source: 'CV, page 2; publisher-deposited Crossref metadata and Aligarh Muslim University publication record, checked 25 December 2026',
    evidenceStatus: 'verified', approvedForPublic: true, metadataVerified: true,
    citation: 'Iqbal, S., Jena, P. K., Desai, R., Shahid, A., Kumar, A., & Ilyas, O. (2025). Investigating the role of ecological and anthropogenic factors in shaping the site use patterns of Gaur (Bos gaurus) in Palamau tiger Reserve, Jharkhand, India. European Journal of Wildlife Research, 71(6), Article 139. https://doi.org/10.1007/s10344-025-02022-2',
    metadataSources: [
      'https://api.crossref.org/works/10.1007/s10344-025-02022-2',
      'https://www.amu.ac.in/ur/department/wildlife-sciences/news-publication',
    ],
    reviewNote: 'Crossref confirms publication date 8 November 2025 and the complete author order. Abhay is a coauthor, not first author. No paper findings or full text reproduced.',
  },
]

type SectionInfo = {
  id: string
  label: string
  // Set when the component places its own title inside its layout
  ownTitle?: boolean
}

// Single source for the section order, used by both the page and the menu
export const sections: SectionInfo[] = [
  { id: 'about', label: 'About', ownTitle: true },
  { id: 'publication', label: 'Publication', ownTitle: true },
  { id: 'projects', label: 'Projects' },
  { id: 'background', label: 'Background' },
  { id: 'contact', label: 'Contact', ownTitle: true },
]

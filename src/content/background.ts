type Milestone = {
  // Months as YYYY-MM. With an end, the whole period lights up on the timeline
  start: string
  end?: string
  // Moves the marker by some months, to keep close ones apart
  shift?: number
  title: string
  place: string
  // Website of the place, opened from its name on the card
  url?: string
  details: string
}

// In chronological order
export const milestones: Milestone[] = [
  {
    start: '2021-06',
    end: '2021-07',
    title: 'Internship in Industrial Wiring',
    place: 'Elettrica Systems S.r.l.',
    details:
      'Assembled industrial electrical panels and wired their control circuits, working from technical schematics.',
  },
  {
    start: '2022-06',
    end: '2022-07',
    title: 'Internship in IT Support',
    place: 'Project Informatica S.r.l.',
    url: 'https://www.weareproject.com/',
    details:
      'Troubleshot hardware and operating systems on enterprise workstations, from diagnosis and repair to deployment.',
  },
  {
    start: '2022-06',
    end: '2026-09',
    shift: 3,
    title: 'Sports Educator and Staff Coordinator',
    place: 'Black Eagles Rugby A.S.D.',
    url: 'https://www.rugbyblackeagles.it/',
    details:
      'Coordinated the staff, led training activities for children aged 6 to 13 and acted as a contact for parents.',
  },
  {
    start: '2023-06',
    title: 'Diploma in Informatica',
    place: 'Istituto Marconi, Dalmine',
    details:
      'Gained the foundations of computer science through five years of hands-on practice. Final mark 94/100.',
  },
  {
    start: '2023-10',
    end: '2026-07',
    title: 'BSc in Computer Science',
    place: 'University of Milano-Bicocca',
    url: 'https://en.unimib.it/',
    details:
      'Built on my technical background with the theory and mathematics behind computing, up to a research thesis.',
  },
  {
    start: '2026-07',
    shift: -1,
    title: 'Graduated in Computer Science',
    place: 'University of Milano-Bicocca',
    url: 'https://en.unimib.it/',
    details:
      'Final mark 103/110, equivalent to a UK 2:1, with a thesis on 3D segmentation that led to the EAGLE paper.',
  },
  {
    start: '2026-09',
    end: '2027-09',
    title: 'MSc in Advanced Computer Science',
    place: 'Queen Mary University of London',
    url: 'https://www.qmul.ac.uk/',
    details:
      'Moving on to advanced and more specialised topics, applied through group projects and research work.',
  },
  {
    start: '2026-11',
    shift: 1,
    title: 'EAGLE published',
    place: 'Eurographics STAG 2026',
    details:
      'First author of a peer-reviewed paper on extracting 3D objects from smart glasses video using eye tracking.',
  },
  {
    start: '2027-09',
    title: 'MSc graduation',
    place: 'Queen Mary University of London',
    url: 'https://www.qmul.ac.uk/',
    details:
      'Expected completion of the degree, concluding with an individual research project and a written dissertation.',
  },
]

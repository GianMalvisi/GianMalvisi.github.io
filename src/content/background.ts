type Milestone = {
  // Months as YYYY-MM. With an end, the whole period lights up on the timeline
  start: string
  end?: string
  // Moves the marker by some months, to keep close ones apart
  shift?: number
  title: string
  place: string
  details: string
}

// In chronological order
export const milestones: Milestone[] = [
  {
    start: '2021-06',
    end: '2021-07',
    title: 'Industrial wiring intern',
    place: 'Elettrica Systems',
    details: 'Assembled electrical control panels from technical drawings.',
  },
  {
    start: '2022-06',
    end: '2022-07',
    title: 'IT support intern',
    place: 'Project Informatica',
    details: 'Found and fixed hardware and software faults on company workstations.',
  },
  {
    start: '2022-06',
    end: '2026-09',
    shift: 3,
    title: 'Sports educator and staff coordinator',
    place: 'Black Eagles Rugby',
    details: 'Ran training for groups aged 6 to 13, working with parents and staff.',
  },
  {
    start: '2023-06',
    title: 'Technical diploma in computer science',
    place: 'Istituto Marconi, Dalmine',
    details: 'Final mark 94 out of 100.',
  },
  {
    start: '2023-10',
    end: '2026-07',
    title: 'BSc in Computer Science',
    place: 'University of Milano-Bicocca',
    details: 'Algorithms, software design, databases and maths.',
  },
  {
    start: '2026-07',
    shift: -1,
    title: 'Graduated in Computer Science',
    place: 'University of Milano-Bicocca',
    details: '103 out of 110, a UK 2:1. My thesis led to the EAGLE paper.',
  },
  {
    start: '2026-09',
    end: '2027-09',
    title: 'MSc in Advanced Computer Science',
    place: 'Queen Mary University of London',
    details: 'Focus on cloud computing and security.',
  },
  {
    start: '2026-11',
    shift: 1,
    title: 'EAGLE published',
    place: 'Eurographics STAG 2026',
    details: 'First author of a peer-reviewed paper.',
  },
  {
    start: '2027-09',
    title: 'MSc complete',
    place: 'Queen Mary University of London',
    details: 'From here, a graduate role in the UK.',
  },
]

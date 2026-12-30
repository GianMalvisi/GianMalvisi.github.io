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
    title: 'Internship in Industrial Wiring',
    place: 'Elettrica Systems',
    details:
      'Assembled industrial electrical panels and wired their control circuits, working from technical schematics.',
  },
  {
    start: '2022-06',
    end: '2022-07',
    title: 'Internship in IT Support',
    place: 'Project Informatica',
    details:
      'Diagnosed and repaired hardware and operating system faults on company workstations, and installed updates.',
  },
  {
    start: '2022-06',
    end: '2026-09',
    shift: 3,
    title: 'Sports Educator and Staff Coordinator',
    place: 'Black Eagles Rugby',
    details:
      'Coordinated training programmes and schedules for groups aged 6 to 13, working with parents and staff.',
  },
  {
    start: '2023-06',
    title: 'Diploma in Informatica',
    place: 'Istituto Marconi, Dalmine',
    details:
      'Five years on the fundamentals: programming, databases, operating systems and networks. Final mark 94/100.',
  },
  {
    start: '2023-10',
    end: '2026-07',
    title: 'BSc in Computer Science',
    place: 'University of Milano-Bicocca',
    details:
      'Core training in algorithms, software design, databases, calculus, linear algebra, probability and statistics.',
  },
  {
    start: '2026-07',
    shift: -1,
    title: 'Graduated in Computer Science',
    place: 'University of Milano-Bicocca',
    details:
      'Final mark 103/110, equivalent to a UK 2:1. My thesis on gaze-driven 3D segmentation became the EAGLE paper.',
  },
  {
    start: '2026-09',
    end: '2027-09',
    title: 'MSc in Advanced Computer Science',
    place: 'Queen Mary University of London',
    details:
      'Modules in cloud computing, security and authentication, human-computer interaction and Bayesian risk analysis.',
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
    details:
      'Expected completion of the degree, concluding with an individual research project and a written dissertation.',
  },
]

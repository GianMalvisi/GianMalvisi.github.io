type Project = {
  title: string
  kind: string
  description: string
  role: string
  tags: string[]
  // Path of a file in public/, e.g. '/spoonful.jpg'. Empty shows a placeholder
  image: string
  // Empty hides the link
  codeUrl: string
}

export const projects: Project[] = [
  {
    title: 'Spoonful',
    kind: 'Cloud recipe app, group project',
    description:
      'A web app to share, rate and comment on recipes, running on Google Kubernetes Engine.',
    role: 'I built the Firestore database, the sign-in flow and the access rules, and deployed the app to the cluster.',
    tags: ['React', 'Firebase', 'Docker', 'Kubernetes'],
    image: '',
    codeUrl: '',
  },
  {
    title: 'Orma',
    kind: 'Android app, team of 4',
    description: 'A mobile app that helps pet owners keep track of health schedules.',
    role: 'I worked on the interface components and on local data storage.',
    tags: ['Java', 'Android'],
    image: '',
    codeUrl: '',
  },
  {
    title: 'Infomovie',
    kind: 'Full-stack web app',
    description: 'A portal to browse and manage a relational movie database.',
    role: 'I designed the responsive interface and the backend validation for database updates.',
    tags: ['PHP', 'MySQL', 'JavaScript'],
    image: '',
    codeUrl: '',
  },
]

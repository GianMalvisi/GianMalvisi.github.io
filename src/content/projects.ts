type Project = {
  // Also the key of the illustration in projectArt
  id: string
  title: string
  description: string
  details: string
  // Path of a file in public/, e.g. '/spoonful.jpg'. Empty shows the illustration
  image: string
  // Empty hides the link
  codeUrl: string
}

export const projects: Project[] = [
  {
    id: 'spoonful',
    title: 'Spoonful',
    description:
      'A web app to share, rate and comment on recipes, running on Google Kubernetes Engine. I built the database, sign-in and access rules, then deployed it to the cluster.',
    details: 'Group project with React, Firebase, Docker and Kubernetes',
    image: '',
    codeUrl: '',
  },
  {
    id: 'orma',
    title: 'Orma',
    description:
      'An Android app that helps pet owners keep track of health schedules. I worked on the interface and on local storage.',
    details: 'Team of four, Java and Android Studio',
    image: '',
    codeUrl: '',
  },
  {
    id: 'infomovie',
    title: 'Infomovie',
    description:
      'A portal to browse and manage a relational movie database. I designed the responsive interface and the backend validation.',
    details: 'PHP, MySQL and JavaScript',
    image: '',
    codeUrl: '',
  },
]

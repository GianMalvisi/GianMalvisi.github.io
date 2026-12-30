type Project = {
  // Also the key of the illustration in projectArt
  id: string
  title: string
  description: string
  // Words of the description that open a website
  link?: { text: string; url: string }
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
      'A community recipe book with a base collection from Recipe API. Anyone can search it or find dishes by ingredient, signed-in users vote, comment and save their favourites, and chefs publish their own recipes.',
    link: { text: 'Recipe API', url: 'https://recipeapi.io/' },
    details: 'React, Firebase, Docker and Google Kubernetes Engine',
    image: '',
    codeUrl: '',
  },
  {
    id: 'orma',
    title: 'Orma',
    description:
      'A shared diary for families with dogs and cats. Everyone at home can follow the health record, weight and mood of each pet, and plan walks, grooming and vet visits in one calendar.',
    details: 'Java, Android Studio, Firebase and Room',
    image: '',
    codeUrl: '',
  },
  {
    id: 'infomovie',
    title: 'Infomovie',
    description:
      'A website for film lovers. Users can look up films, rate them, keep private reviews, chat in the comments and save titles to their favourites or to a watch later list.',
    details: 'PHP, MySQL, JavaScript, Tailwind and AWS Lightsail',
    image: '',
    codeUrl: '',
  },
]

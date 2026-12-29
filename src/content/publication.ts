export const publication = {
  title:
    'EAGLE: Egocentric Automated Gaze-driven Lifting of Entities for 3D Segmentation',
  authors: ['Gianluca Malvisi', 'Simone Melzi', 'Alessandro Riva'],
  venue: 'Eurographics STAG 2026',
  // The name of the glasses links to their page, in the middle of the summary
  summary: {
    start: 'EAGLE extracts 3D models of individual objects from video recorded with',
    glasses: {
      name: "Meta's Project Aria",
      url: 'https://www.projectaria.com/glasses/',
    },
    end: 'smart glasses. It uses eye tracking to identify the object the wearer is looking at, follows it through the video and isolates it in a 3D reconstruction of the scene, with no manual selection.',
  },
  // Publisher page. The DOI (10.2312/stag.20261011) does not resolve yet:
  // the publisher registered the page under a handle without the dot
  paperUrl: 'https://diglib.eg.org/items/61d684e4-4561-4d79-9831-739ac2ce9782',
  codeUrl: 'https://github.com/GianMalvisi/EAGLE',
}

export const publication = {
  title:
    'EAGLE: Egocentric Automated Gaze-driven Lifting of Entities for 3D Segmentation',
  authors: ['Gianluca Malvisi', 'Simone Melzi', 'Alessandro Riva'],
  venue: 'Eurographics STAG 2026',
  summary:
    'A pipeline that uses the gaze recorded by Meta Aria glasses to find the objects a person looks at, segment them and rebuild them in 3D, with no manual input.',
  results: [
    { value: '13 / 15', label: 'scenes where EAGLE outperforms SA3D' },
    { value: '86.45%', label: 'F-score' },
    { value: '51.84%', label: 'volumetric IoU' },
  ],
  // Path of a file in public/, e.g. '/eagle.jpg'. Empty shows a placeholder
  image: '',
  // Empty hides the button
  paperUrl: '',
  codeUrl: 'https://github.com/GianMalvisi/EAGLE',
  bibtex: `@inproceedings{malvisi2026eagle,
  title     = {{EAGLE}: Egocentric Automated Gaze-driven Lifting of Entities for {3D} Segmentation},
  author    = {Malvisi, Gianluca and Melzi, Simone and Riva, Alessandro},
  booktitle = {Smart Tools and Applications in Graphics (STAG)},
  year      = {2026}
}`,
}

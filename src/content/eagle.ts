export type SceneObject = {
  name: string
  outcome: string
  // Center and radius of the marker, in percent of the frame
  x: number
  y: number
  radius: number
  // File in public/ with the reconstructed mesh, or the color of the loose points
  // shown for objects that EAGLE did not rebuild
  model?: string
  color?: string
}

export const frame = '/eagle/frame.jpg'

export const objects: SceneObject[] = [
  {
    name: 'Action figure',
    outcome: 'Tracked throughout the recording and fully reconstructed.',
    x: 48,
    y: 82.4,
    radius: 10.2,
    model: '/eagle/figure.bin',
  },
  {
    name: 'Garden gnome',
    outcome: 'Partially reconstructed, as it was not always in view.',
    x: 24.2,
    y: 68.2,
    radius: 9.3,
    model: '/eagle/gnome.bin',
  },
  {
    name: 'Toy forklift',
    outcome: 'Not reconstructed, as it was observed too briefly.',
    x: 63.9,
    y: 59.8,
    radius: 4.7,
    color: '#e8b818',
  },
  {
    name: 'Toy cat',
    outcome: 'Not reconstructed, as it was observed too briefly.',
    x: 48.4,
    y: 54.2,
    radius: 2.9,
    color: '#7d8894',
  },
]

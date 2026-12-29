export type MetricId = 'surface' | 'volume' | 'error'

type Metric = {
  id: MetricId
  label: string
  description: string
  unit: string
  decimals: number
  // Value drawn as a full-height bar
  max: number
}

type Scores = Record<MetricId, number>

export const metrics: Metric[] = [
  {
    id: 'surface',
    label: 'Surface',
    description:
      'F-score: how much of the rebuilt surface lands within 1 cm of the real object, and the other way round. Higher is better.',
    unit: '%',
    decimals: 2,
    max: 100,
  },
  {
    id: 'volume',
    label: 'Volume',
    description:
      'Volumetric IoU: how much of the space filled by the model and by the real object is shared. Higher is better.',
    unit: '%',
    decimals: 2,
    max: 100,
  },
  {
    id: 'error',
    label: 'Error',
    description:
      'Chamfer distance: how far the rebuilt surface is from the real one on average. Lower is better.',
    unit: ' mm',
    decimals: 1,
    max: 32,
  },
]

// Table 1 of the paper, from the metrics published in the EAGLE repository
export const scenes: { name: string; eagle: Scores; sa3d: Scores }[] = [
  {
    name: 'Airplane',
    eagle: { surface: 93.01, volume: 44.69, error: 8.6 },
    sa3d: { surface: 72.26, volume: 29.81, error: 16.1 },
  },
  {
    name: 'Banana',
    eagle: { surface: 91.23, volume: 56.62, error: 6.9 },
    sa3d: { surface: 83.59, volume: 41.97, error: 10.9 },
  },
  {
    name: 'Barn',
    eagle: { surface: 48.65, volume: 17.82, error: 26.2 },
    sa3d: { surface: 53.68, volume: 21.85, error: 30.5 },
  },
  {
    name: 'Bearhouse',
    eagle: { surface: 91.77, volume: 61.94, error: 7.3 },
    sa3d: { surface: 55.07, volume: 23.28, error: 22.7 },
  },
  {
    name: 'Car',
    eagle: { surface: 94.58, volume: 65.48, error: 6.0 },
    sa3d: { surface: 67.09, volume: 29.92, error: 15.9 },
  },
  {
    name: 'Dragon',
    eagle: { surface: 91.88, volume: 58.29, error: 7.4 },
    sa3d: { surface: 53.61, volume: 21.49, error: 26.6 },
  },
  {
    name: 'Duck',
    eagle: { surface: 89.11, volume: 46.23, error: 10.1 },
    sa3d: { surface: 73.01, volume: 35.23, error: 14.7 },
  },
  {
    name: 'Dumbbell',
    eagle: { surface: 88.06, volume: 48.74, error: 9.9 },
    sa3d: { surface: 60.06, volume: 26.36, error: 25.4 },
  },
  {
    name: 'Gargoyle',
    eagle: { surface: 97.1, volume: 63.8, error: 6.5 },
    sa3d: { surface: 52.16, volume: 21.22, error: 26.1 },
  },
  {
    name: 'Gnome',
    eagle: { surface: 94.01, volume: 64.58, error: 6.2 },
    sa3d: { surface: 71.4, volume: 32.41, error: 17.3 },
  },
  {
    name: 'Hammer',
    eagle: { surface: 86.59, volume: 44.35, error: 11.8 },
    sa3d: { surface: 76.24, volume: 39.81, error: 14.4 },
  },
  {
    name: 'Mug',
    eagle: { surface: 55.03, volume: 26.2, error: 19.0 },
    sa3d: { surface: 74.97, volume: 36.05, error: 14.0 },
  },
  {
    name: 'Spoon',
    eagle: { surface: 94.25, volume: 50.85, error: 7.7 },
    sa3d: { surface: 81.92, volume: 43.6, error: 12.5 },
  },
  {
    name: 'Teapot',
    eagle: { surface: 82.58, volume: 54.87, error: 14.7 },
    sa3d: { surface: 45.54, volume: 18.92, error: 28.3 },
  },
  {
    name: 'Vase',
    eagle: { surface: 98.91, volume: 73.19, error: 4.5 },
    sa3d: { surface: 83.52, volume: 41.08, error: 12.9 },
  },
]

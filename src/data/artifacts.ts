export interface ArtifactData {
  id: string
  nameKey: string
  descriptionKey: string
  position: [number, number, number]
  color: string
  emissive: string
  shape: 'cylinder' | 'box' | 'torus' | 'sphere'
  scale: [number, number, number]
  geometryArgs: number[]
  quizKey: string
  correctIndex: number
}

export const artifacts: ArtifactData[] = [
  {
    id: 'pottery',
    nameKey: 'artifacts.pottery.name',
    descriptionKey: 'artifacts.pottery.description',
    position: [-4, 1.5, -3],
    color: '#C4622D',
    emissive: '#6B3410',
    shape: 'cylinder',
    scale: [0.6, 0.6, 0.6],
    geometryArgs: [0.35, 0.5, 0.8, 16],
    quizKey: 'artifacts.pottery.quiz',
    correctIndex: 0,
  },
  {
    id: 'dagger',
    nameKey: 'artifacts.dagger.name',
    descriptionKey: 'artifacts.dagger.description',
    position: [4, 1.5, -2],
    color: '#CD7F32',
    emissive: '#8B5A00',
    shape: 'box',
    scale: [0.15, 1.2, 0.08],
    geometryArgs: [1, 1, 1],
    quizKey: 'artifacts.dagger.quiz',
    correctIndex: 1,
  },
  {
    id: 'tablet',
    nameKey: 'artifacts.tablet.name',
    descriptionKey: 'artifacts.tablet.description',
    position: [-3, 1.5, 3],
    color: '#C2B280',
    emissive: '#8B7D5B',
    shape: 'box',
    scale: [0.8, 0.6, 0.08],
    geometryArgs: [1, 1, 1],
    quizKey: 'artifacts.tablet.quiz',
    correctIndex: 1,
  },
  {
    id: 'necklace',
    nameKey: 'artifacts.necklace.name',
    descriptionKey: 'artifacts.necklace.description',
    position: [3, 1.5, 4],
    color: '#FFD700',
    emissive: '#B8860B',
    shape: 'torus',
    scale: [0.5, 0.5, 0.5],
    geometryArgs: [0.5, 0.12, 16, 100],
    quizKey: 'artifacts.necklace.quiz',
    correctIndex: 1,
  },
]

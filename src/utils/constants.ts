export const COLORS = {
  desertSand: '#E8D5B7',
  desertDark: '#C4A265',
  oasisBlue: '#4ECDC4',
  sunsetOrange: '#FF6B35',
  palmGreen: '#2ECC71',
  potteryRed: '#C4622D',
  gold: '#FFD700',
  nightBlue: '#1A1A2E',
  cream: '#FFF8F0',
  correct: '#2ECC71',
  incorrect: '#E74C3C',
  bronze: '#CD7F32',
  sandstone: '#C2B280',
} as const

export const SCENE = {
  fogNear: 15,
  fogFar: 50,
  groundSize: 60,
  cameraPosition: [0, 3, 12] as [number, number, number],
  cameraFov: 55,
  sunPosition: [10, 8, -5] as [number, number, number],
} as const

export const TIMING = {
  typewriterSpeed: 40,
  loadingDuration: 2000,
  poiAppearDelay: 1000,
  screenTransition: 500,
  quizFeedbackDuration: 2000,
} as const

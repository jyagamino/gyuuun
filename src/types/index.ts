export type QuizData = {
  id: string;
  imageSrc: string;
  title: string;
  crop: { x: number; y: number };
  zoom: number;
};

export type GamePhase = 'home' | 'setup' | 'game' | 'reveal';

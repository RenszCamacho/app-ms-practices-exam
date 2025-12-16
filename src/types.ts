export type Question = {
  id: number;
  domain: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
};

export type Answer = { selected: number; correct: number } | undefined;

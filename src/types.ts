export interface Question {
  id: number;
  type: 'multiple-choice' | 'multiple-select' | 'note-completion';
  text: string;
  options?: string[];
  correctAnswer: string | string[];
  hint?: string;
  explanation?: string;
}

export interface QuizData {
  title: string;
  transcript: string;
  questions: Question[];
}

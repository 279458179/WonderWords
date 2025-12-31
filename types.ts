export enum AppMode {
  HOME = 'HOME',
  WORD_EXPLORER = 'WORD_EXPLORER',
  CHAT_BUDDY = 'CHAT_BUDDY',
  STORY_TIME = 'STORY_TIME'
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  timestamp: number;
}

export interface StoryData {
  title: string;
  content: string;
  vocabulary: string[];
}

export interface WordCardData {
  word: string;
  definition: string;
  exampleSentence: string;
  imageUrl?: string;
}

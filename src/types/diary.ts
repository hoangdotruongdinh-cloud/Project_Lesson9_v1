export type Category = 'email' | 'news' | 'blog' | 'social' | 'other';

export interface DiaryEntry {
  id: string;
  title: string;
  category: Category;
  content: string;
  tags: string[];
  sourceUrl?: string;
  createdAt: number;
  reminder?: number;
}

export interface DiaryStore {
  entries: DiaryEntry[];
  categories: Category[];
}

export type NewEntryInput = Omit<DiaryEntry, 'id' | 'createdAt'>;

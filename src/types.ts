export interface Website {
  id: string;
  title: string;
  description: string;
  url: string;
  imageUrl: string;
  category: 'video' | 'anime' | 'manga' | 'other';
}

export type Category = 'video' | 'anime' | 'manga' | 'other';
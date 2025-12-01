export interface Comment {
  id: string;
  username: string;
  handle: string;
  content: string;
  timestamp: string;
}

export interface Post {
  id: string;
  username: string;
  handle: string;
  content: string;
  timestamp: string;
  likes: number;
  comments: number;
  isLiked: boolean;
  commentsList: Comment[];
}

export type PageType = 'home' | 'profile';

export type TabType = 'posts' | 'comments';

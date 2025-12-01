import type { Post, Comment } from '@/types';

// API Request Types
export interface CreatePostRequest {
  content: string;
}

export interface CreateCommentRequest {
  content: string;
}

// API Response Types
export interface PostResponse extends Post {}

export interface CommentResponse extends Comment {}

export interface CommentWithContextResponse extends Comment {
  postId: string;
  postContent: string;
}

export interface UserResponse {
  username: string;
  handle: string;
  bio: string;
  location: string;
  joinedDate: string;
}

export interface ErrorResponse {
  message: string;
  code?: string;
}

// API Service Interface
export interface ApiService {
  // Posts
  getPosts(): Promise<Post[]>;
  createPost(data: CreatePostRequest): Promise<Post>;
  deletePost(postId: string): Promise<void>;
  toggleLike(postId: string): Promise<Post>;

  // Comments
  getComments(postId: string): Promise<Comment[]>;
  addComment(postId: string, data: CreateCommentRequest): Promise<Comment>;

  // Users
  getCurrentUser(): Promise<UserResponse>;
  getCurrentUserPosts(): Promise<Post[]>;
  getCurrentUserComments(): Promise<CommentWithContextResponse[]>;
}

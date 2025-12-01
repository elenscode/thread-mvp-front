import type {
  ApiService,
  CreatePostRequest,
  CreateCommentRequest,
  CommentWithContextResponse,
  UserResponse,
} from './types';
import type { Post, Comment } from '@/types';

const API_BASE_URL = 'http://localhost:3001/api';

class ApiClient implements ApiService {
  private async request<T>(
    endpoint: string,
    options?: RequestInit
  ): Promise<T> {
    const url = `${API_BASE_URL}${endpoint}`;

    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...options?.headers,
      },
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({
        message: 'An error occurred',
      }));
      throw new Error(error.message || `HTTP error! status: ${response.status}`);
    }

    // Handle 204 No Content
    if (response.status === 204) {
      return undefined as T;
    }

    return response.json();
  }

  // Posts
  async getPosts(): Promise<Post[]> {
    return this.request<Post[]>('/posts');
  }

  async createPost(data: CreatePostRequest): Promise<Post> {
    return this.request<Post>('/posts', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async deletePost(postId: string): Promise<void> {
    return this.request<void>(`/posts/${postId}`, {
      method: 'DELETE',
    });
  }

  async toggleLike(postId: string): Promise<Post> {
    return this.request<Post>(`/posts/${postId}/like`, {
      method: 'POST',
    });
  }

  // Comments
  async getComments(postId: string): Promise<Comment[]> {
    return this.request<Comment[]>(`/posts/${postId}/comments`);
  }

  async addComment(
    postId: string,
    data: CreateCommentRequest
  ): Promise<Comment> {
    return this.request<Comment>(`/posts/${postId}/comments`, {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  // Users
  async getCurrentUser(): Promise<UserResponse> {
    return this.request<UserResponse>('/users/me');
  }

  async getCurrentUserPosts(): Promise<Post[]> {
    return this.request<Post[]>('/users/me/posts');
  }

  async getCurrentUserComments(): Promise<CommentWithContextResponse[]> {
    return this.request<CommentWithContextResponse[]>('/users/me/comments');
  }
}

export const apiClient = new ApiClient();

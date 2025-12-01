import { http, HttpResponse } from 'msw';
import type { Post, Comment } from '@/types';
import { mockPosts } from './data';
import { CURRENT_USER } from '@/constants/user';
import { generateId, generateTimestamp } from '@/utils/format';

// In-memory storage for mock data
let posts: Post[] = JSON.parse(JSON.stringify(mockPosts));

const API_BASE_URL = 'http://localhost:3001/api';

export const handlers = [
  // GET /api/posts - Get all posts
  http.get(`${API_BASE_URL}/posts`, () => {
    return HttpResponse.json(posts);
  }),

  // POST /api/posts - Create a new post
  http.post(`${API_BASE_URL}/posts`, async ({ request }) => {
    const body = await request.json() as { content: string };

    const newPost: Post = {
      id: generateId(),
      username: CURRENT_USER.username,
      handle: CURRENT_USER.handle,
      content: body.content,
      timestamp: generateTimestamp(),
      likes: 0,
      comments: 0,
      isLiked: false,
      commentsList: [],
    };

    posts = [newPost, ...posts];
    return HttpResponse.json(newPost, { status: 201 });
  }),

  // DELETE /api/posts/:postId - Delete a post
  http.delete(`${API_BASE_URL}/posts/:postId`, ({ params }) => {
    const { postId } = params;
    const postIndex = posts.findIndex((p) => p.id === postId);

    if (postIndex === -1) {
      return HttpResponse.json(
        { message: 'Post not found', code: 'NOT_FOUND' },
        { status: 404 }
      );
    }

    posts = posts.filter((p) => p.id !== postId);
    return new HttpResponse(null, { status: 204 });
  }),

  // POST /api/posts/:postId/like - Toggle like on a post
  http.post(`${API_BASE_URL}/posts/:postId/like`, ({ params }) => {
    const { postId } = params;
    const post = posts.find((p) => p.id === postId);

    if (!post) {
      return HttpResponse.json(
        { message: 'Post not found', code: 'NOT_FOUND' },
        { status: 404 }
      );
    }

    post.isLiked = !post.isLiked;
    post.likes = post.isLiked ? post.likes + 1 : post.likes - 1;

    return HttpResponse.json(post);
  }),

  // GET /api/posts/:postId/comments - Get comments for a post
  http.get(`${API_BASE_URL}/posts/:postId/comments`, ({ params }) => {
    const { postId } = params;
    const post = posts.find((p) => p.id === postId);

    if (!post) {
      return HttpResponse.json(
        { message: 'Post not found', code: 'NOT_FOUND' },
        { status: 404 }
      );
    }

    return HttpResponse.json(post.commentsList);
  }),

  // POST /api/posts/:postId/comments - Add a comment to a post
  http.post(`${API_BASE_URL}/posts/:postId/comments`, async ({ request, params }) => {
    const { postId } = params;
    const body = await request.json() as { content: string };
    const post = posts.find((p) => p.id === postId);

    if (!post) {
      return HttpResponse.json(
        { message: 'Post not found', code: 'NOT_FOUND' },
        { status: 404 }
      );
    }

    const newComment: Comment = {
      id: generateId('c'),
      username: CURRENT_USER.username,
      handle: CURRENT_USER.handle,
      content: body.content,
      timestamp: generateTimestamp(),
    };

    post.commentsList.push(newComment);
    post.comments += 1;

    return HttpResponse.json(newComment, { status: 201 });
  }),

  // GET /api/users/me - Get current user
  http.get(`${API_BASE_URL}/users/me`, () => {
    return HttpResponse.json(CURRENT_USER);
  }),

  // GET /api/users/me/posts - Get current user's posts
  http.get(`${API_BASE_URL}/users/me/posts`, () => {
    const userPosts = posts.filter((post) => post.username === CURRENT_USER.username);
    return HttpResponse.json(userPosts);
  }),

  // GET /api/users/me/comments - Get current user's comments
  http.get(`${API_BASE_URL}/users/me/comments`, () => {
    const userComments: Array<Comment & { postId: string; postContent: string }> = [];

    posts.forEach((post) => {
      post.commentsList.forEach((comment) => {
        if (comment.username === CURRENT_USER.username) {
          userComments.push({
            ...comment,
            postId: post.id,
            postContent: post.content,
          });
        }
      });
    });

    return HttpResponse.json(userComments);
  }),
];

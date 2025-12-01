import { useMemo } from 'react';
import type { Post } from '@/types';
import type { CommentWithContext } from '@/components/profile/CommentsList';

export function useUserContent(posts: Post[], username: string) {
  const userPosts = useMemo(
    () => posts.filter((post) => post.username === username),
    [posts, username]
  );

  const userComments = useMemo(() => {
    const comments: CommentWithContext[] = [];
    posts.forEach((post) => {
      post.commentsList.forEach((comment) => {
        if (comment.username === username) {
          comments.push({
            ...comment,
            postId: post.id,
            postContent: post.content,
          });
        }
      });
    });
    return comments;
  }, [posts, username]);

  return { userPosts, userComments };
}

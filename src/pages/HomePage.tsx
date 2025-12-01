import { useState } from 'react';
import { PostCard } from '../components/PostCard';
import { CreatePostModal } from '../components/CreatePostModal';
import type { Post } from '@/types';

interface HomePageProps {
  posts: Post[];
  onLike: (postId: string) => void;
  onDelete: (postId: string) => void;
  onAddComment: (postId: string, content: string) => void;
  onCreatePost: (content: string) => void;
}

export function HomePage({
  posts,
  onLike,
  onDelete,
  onAddComment,
  onCreatePost
}: HomePageProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleSubmit = (content: string) => {
    onCreatePost(content);
    setIsModalOpen(false);
  };

  return (
    <>
      <main className="pb-8">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onLike={onLike}
            onDelete={onDelete}
            onAddComment={onAddComment}
          />
        ))}
      </main>

      <CreatePostModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
      />
    </>
  );
}

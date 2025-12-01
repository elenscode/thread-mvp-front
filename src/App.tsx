import { useState, useEffect } from "react";
import { Header } from "./components/Header";
import { CreatePostModal } from "./components/CreatePostModal";
import { HomePage } from "./pages/HomePage";
import { ProfilePage } from "./pages/ProfilePage";
import { apiClient } from "./api/client";
import type { Post, PageType } from "./types";

export default function App() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load posts on mount
  useEffect(() => {
    loadPosts();
  }, []);

  const loadPosts = async () => {
    try {
      setLoading(true);
      const data = await apiClient.getPosts();
      setPosts(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  const handleLike = async (postId: string) => {
    try {
      const updatedPost = await apiClient.toggleLike(postId);
      setPosts(posts.map((post) =>
        post.id === postId ? updatedPost : post
      ));
    } catch (err) {
      console.error('Failed to toggle like:', err);
    }
  };

  const handleCreatePost = async (content: string) => {
    try {
      const newPost = await apiClient.createPost({ content });
      setPosts([newPost, ...posts]);
      setIsModalOpen(false);
    } catch (err) {
      console.error('Failed to create post:', err);
    }
  };

  const handleDeletePost = async (postId: string) => {
    try {
      await apiClient.deletePost(postId);
      setPosts(posts.filter((post) => post.id !== postId));
    } catch (err) {
      console.error('Failed to delete post:', err);
    }
  };

  const handleAddComment = async (postId: string, content: string) => {
    try {
      const newComment = await apiClient.addComment(postId, { content });
      setPosts(
        posts.map((post) => {
          if (post.id === postId) {
            return {
              ...post,
              commentsList: [...post.commentsList, newComment],
              comments: post.comments + 1,
            };
          }
          return post;
        })
      );
    } catch (err) {
      console.error('Failed to add comment:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-red-500">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto max-w-2xl">
        <Header
          onCreatePost={() => setIsModalOpen(true)}
          currentPage={currentPage}
          onNavigate={setCurrentPage}
        />

        {currentPage === 'home' ? (
          <HomePage
            posts={posts}
            onLike={handleLike}
            onDelete={handleDeletePost}
            onAddComment={handleAddComment}
            onCreatePost={handleCreatePost}
          />
        ) : (
          <ProfilePage posts={posts} />
        )}
      </div>

      <CreatePostModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreatePost}
      />
    </div>
  );
}

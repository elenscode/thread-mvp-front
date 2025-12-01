import { Heart, MessageCircle, Share, MoreHorizontal } from 'lucide-react';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Button } from './ui/button';
import { Separator } from './ui/separator';
import { DeletePostModal } from './DeletePostModal';
import { CommentModal } from './CommentModal';
import { useState } from 'react';
import type { Post } from '@/types';

interface PostCardProps {
  post: Post;
  onLike: (id: string) => void;
  onDelete: (id: string) => void;
  onAddComment: (postId: string, content: string) => void;
}

export function PostCard({ post, onLike, onDelete, onAddComment }: PostCardProps) {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isCommentModalOpen, setIsCommentModalOpen] = useState(false);

  return (
    <>
      <article className="w-full">
        <div className="flex gap-3 px-4 py-4">
          <Avatar className="size-10">
            <AvatarFallback className="text-gray-600">
              {post.username[0].toUpperCase()}
            </AvatarFallback>
          </Avatar>

          <div className="flex-1 space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="font-semibold">{post.username}</span>
                <span className="text-sm text-gray-500">{post.handle}</span>
                <span className="text-gray-500">·</span>
                <span className="text-sm text-gray-500">{post.timestamp}</span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                className="size-8 -mr-2"
                onClick={() => setIsDeleteModalOpen(true)}
              >
                <MoreHorizontal className="size-4 text-gray-500" />
              </Button>
            </div>

            <p className="text-[15px] leading-normal whitespace-pre-wrap">
              {post.content}
            </p>

            <div className="flex items-center gap-4 pt-2">
              <Button
                variant="ghost"
                size="sm"
                className="gap-2 h-8 px-2 -ml-2"
                onClick={() => onLike(post.id)}
              >
                <Heart
                  className={`size-4 ${post.isLiked ? 'fill-red-500 text-red-500' : 'text-gray-500'}`}
                />
                {post.likes > 0 && (
                  <span className={`text-sm ${post.isLiked ? 'text-red-500' : 'text-gray-500'}`}>
                    {post.likes}
                  </span>
                )}
              </Button>

              <Button
                variant="ghost"
                size="sm"
                className="gap-2 h-8 px-2"
                onClick={() => setIsCommentModalOpen(true)}
              >
                <MessageCircle className="size-4 text-gray-500" />
                {post.comments > 0 && (
                  <span className="text-sm text-gray-500">{post.comments}</span>
                )}
              </Button>

              <Button variant="ghost" size="sm" className="h-8 px-2">
                <Share className="size-4 text-gray-500" />
              </Button>
            </div>
          </div>
        </div>
        <Separator />
      </article>

      <DeletePostModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={() => onDelete(post.id)}
      />

      <CommentModal
        isOpen={isCommentModalOpen}
        onClose={() => setIsCommentModalOpen(false)}
        postUsername={post.username}
        postHandle={post.handle}
        postContent={post.content}
        postTimestamp={post.timestamp}
        comments={post.commentsList}
        onAddComment={(content) => onAddComment(post.id, content)}
      />
    </>
  );
}
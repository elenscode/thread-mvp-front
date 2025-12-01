import { useState } from 'react';
import { MessageCircle, Send } from 'lucide-react';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Textarea } from './ui/textarea';
import { Separator } from './ui/separator';
import { CURRENT_USER } from '@/constants/user';
import type { Comment } from '@/types';

interface CommentModalProps {
  isOpen: boolean;
  onClose: () => void;
  postUsername: string;
  postHandle: string;
  postContent: string;
  postTimestamp: string;
  comments: Comment[];
  onAddComment: (content: string) => void;
}

export function CommentModal({
  isOpen,
  onClose,
  postUsername,
  postHandle,
  postContent,
  postTimestamp,
  comments,
  onAddComment,
}: CommentModalProps) {
  const [commentText, setCommentText] = useState('');

  const handleSubmit = () => {
    if (commentText.trim()) {
      onAddComment(commentText);
      setCommentText('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      handleSubmit();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[600px] max-h-[80vh] flex flex-col p-0">
        <DialogHeader className="px-6 pt-6 pb-4">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-full bg-blue-100">
              <MessageCircle className="size-5 text-blue-600" />
            </div>
            <DialogTitle>댓글</DialogTitle>
          </div>
        </DialogHeader>

        <Separator />

        {/* Original Post */}
        <div className="px-6 py-4 bg-gray-50">
          <div className="flex gap-3">
            <Avatar className="size-10">
              <AvatarFallback className="text-gray-600">
                {postUsername[0].toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <span className="font-semibold">{postUsername}</span>
                <span className="text-sm text-gray-500">{postHandle}</span>
                <span className="text-gray-500">·</span>
                <span className="text-sm text-gray-500">{postTimestamp}</span>
              </div>
              <p className="mt-1 text-gray-700">{postContent}</p>
            </div>
          </div>
        </div>

        <Separator />

        {/* Comments List */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {comments.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <MessageCircle className="size-12 mx-auto mb-3 text-gray-300" />
              <p>아직 댓글이 없습니다.</p>
              <p className="text-sm mt-1">첫 댓글을 작성해보세요!</p>
            </div>
          ) : (
            comments.map((comment) => (
              <div key={comment.id} className="flex gap-3">
                <Avatar className="size-8">
                  <AvatarFallback className="text-gray-600 text-xs">
                    {comment.username[0].toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-sm">{comment.username}</span>
                    <span className="text-xs text-gray-500">{comment.handle}</span>
                    <span className="text-gray-500">·</span>
                    <span className="text-xs text-gray-500">{comment.timestamp}</span>
                  </div>
                  <p className="mt-1 text-sm text-gray-700">{comment.content}</p>
                </div>
              </div>
            ))
          )}
        </div>

        <Separator />

        {/* Comment Input */}
        <div className="px-6 py-4">
          <div className="flex gap-3">
            <Avatar className="size-10">
              <AvatarFallback className="text-gray-600">
                {CURRENT_USER.username[0].toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 space-y-3">
              <Textarea
                placeholder="댓글을 입력하세요..."
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                onKeyDown={handleKeyDown}
                className="min-h-[80px] resize-none"
              />
              <div className="flex justify-end">
                <Button
                  onClick={handleSubmit}
                  disabled={!commentText.trim()}
                  className="gap-2"
                >
                  <Send className="size-4" />
                  댓글 작성
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

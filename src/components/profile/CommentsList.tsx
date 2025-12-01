import { Separator } from '../ui/separator';
import { truncateText } from '@/utils/format';
import type { Comment } from '@/types';

interface CommentWithContext extends Comment {
  postId: string;
  postContent: string;
}

interface CommentsListProps {
  comments: CommentWithContext[];
}

export function CommentsList({ comments }: CommentsListProps) {
  if (comments.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p>작성한 댓글이 없습니다.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {comments.map((comment) => (
        <div key={comment.id} className="border rounded-lg p-4 space-y-3">
          <div className="text-sm text-gray-500">
            <span className="text-gray-700">댓글 대상:</span>{' '}
            {truncateText(comment.postContent, 50)}
          </div>
          <Separator />
          <div className="space-y-2">
            <span className="text-sm text-gray-500">{comment.timestamp}</span>
            <p className="text-gray-700">{comment.content}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export type { CommentWithContext };

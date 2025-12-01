import { Calendar, MapPin } from 'lucide-react';
import { Avatar, AvatarFallback } from '../ui/avatar';
import { Button } from '../ui/button';

interface ProfileHeaderProps {
  username: string;
  handle: string;
  bio: string;
  location: string;
  joinedDate: string;
  postsCount: number;
  commentsCount: number;
}

export function ProfileHeader({
  username,
  handle,
  bio,
  location,
  joinedDate,
  postsCount,
  commentsCount,
}: ProfileHeaderProps) {
  return (
    <div className="px-4 py-6 space-y-4">
      <div className="flex items-start justify-between">
        <Avatar className="size-20">
          <AvatarFallback className="text-2xl text-gray-600">
            {username[0].toUpperCase()}
          </AvatarFallback>
        </Avatar>
        <Button variant="outline" className="rounded-full">
          프로필 수정
        </Button>
      </div>

      <div className="space-y-2">
        <div>
          <h1 className="text-xl font-bold">{username}</h1>
          <p className="text-gray-500">{handle}</p>
        </div>

        <p className="text-gray-700">{bio}</p>

        <div className="flex flex-wrap gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-1">
            <MapPin className="size-4" />
            {location}
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="size-4" />
            {joinedDate}에 가입함
          </div>
        </div>

        <div className="flex gap-4 text-sm">
          <div>
            <span className="font-semibold">{postsCount}</span>
            <span className="text-gray-500 ml-1">게시물</span>
          </div>
          <div>
            <span className="font-semibold">{commentsCount}</span>
            <span className="text-gray-500 ml-1">댓글</span>
          </div>
        </div>
      </div>
    </div>
  );
}

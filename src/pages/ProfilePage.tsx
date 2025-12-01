import { useState } from 'react';
import { Separator } from '../components/ui/separator';
import { ProfileHeader } from '../components/profile/ProfileHeader';
import { ProfileTabs } from '../components/profile/ProfileTabs';
import { PostsList } from '../components/profile/PostsList';
import { CommentsList } from '../components/profile/CommentsList';
import { useUserContent } from '../hooks/useUserContent';
import { CURRENT_USER } from '../constants/user';
import type { Post, TabType } from '../types';

interface ProfilePageProps {
  posts: Post[];
}

export function ProfilePage({ posts }: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState<TabType>('posts');
  const { userPosts, userComments } = useUserContent(posts, CURRENT_USER.username);

  return (
    <div className="pb-8">
      <ProfileHeader
        username={CURRENT_USER.username}
        handle={CURRENT_USER.handle}
        bio={CURRENT_USER.bio}
        location={CURRENT_USER.location}
        joinedDate={CURRENT_USER.joinedDate}
        postsCount={userPosts.length}
        commentsCount={userComments.length}
      />

      <Separator />

      <ProfileTabs activeTab={activeTab} onTabChange={setActiveTab} />

      <div className="px-4 py-4">
        {activeTab === 'posts' ? (
          <PostsList posts={userPosts} />
        ) : (
          <CommentsList comments={userComments} />
        )}
      </div>
    </div>
  );
}

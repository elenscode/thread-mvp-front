import { useState } from "react";
import { Header } from "./components/Header";
import { CreatePostModal } from "./components/CreatePostModal";
import { HomePage } from "./pages/HomePage";
import { ProfilePage } from "./pages/ProfilePage";
import { CURRENT_USER } from "./constants/user";
import { generateId, generateTimestamp } from "./utils/format";
import type { Post, PageType } from "./types";

const initialPosts: Post[] = [
  {
    id: "1",
    username: "아무개",
    handle: "@user",
    content:
      "오늘 공지 사항은 아무래도 그래도 밥은 먹고 일하고 우리 회식은 내년도 최종",
    timestamp: "1m",
    likes: 0,
    comments: 0,
    isLiked: false,
    commentsList: [],
  },
  {
    id: "2",
    username: "김철수",
    handle: "@chulsoo",
    content: "새로운 프로젝트를 시작했어요! 너무 설레네요 🎉",
    timestamp: "5m",
    likes: 3,
    comments: 2,
    isLiked: false,
    commentsList: [
      {
        id: "c1",
        username: "이영희",
        handle: "@younghee",
        content: "축하합니다! 응원할게요!",
        timestamp: "3m",
      },
      {
        id: "c2",
        username: "박민수",
        handle: "@minsoo",
        content: "화이팅입니다!",
        timestamp: "2m",
      },
    ],
  },
  {
    id: "3",
    username: "이영희",
    handle: "@younghee",
    content:
      "오늘 날씨 정말 좋네요. 산책하기 딱 좋은 날씨입니다.",
    timestamp: "10m",
    likes: 7,
    comments: 1,
    isLiked: false,
    commentsList: [
      {
        id: "c3",
        username: "정수진",
        handle: "@sujin",
        content: "저도 산책 다녀왔어요!",
        timestamp: "8m",
      },
    ],
  },
  {
    id: "4",
    username: "박민수",
    handle: "@minsoo",
    content: "맛있는 점심 먹고 왔습니다. 다들 오늘도 화이팅!",
    timestamp: "15m",
    likes: 5,
    comments: 0,
    isLiked: false,
    commentsList: [],
  },
  {
    id: "5",
    username: "정수진",
    handle: "@sujin",
    content: "새로운 카페 발견했어요. 커피 맛이 정말 좋네요 ☕",
    timestamp: "20m",
    likes: 12,
    comments: 4,
    isLiked: false,
    commentsList: [
      {
        id: "c4",
        username: "최동욱",
        handle: "@dongwook",
        content: "어디에요? 저도 가보고 싶어요!",
        timestamp: "18m",
      },
      {
        id: "c5",
        username: "한지민",
        handle: "@jimin",
        content: "사진 올려주세요~",
        timestamp: "15m",
      },
      {
        id: "c6",
        username: "송민호",
        handle: "@minho",
        content: "거기 저도 가봤는데 정말 좋더라구요",
        timestamp: "12m",
      },
      {
        id: "c7",
        username: "강유나",
        handle: "@yuna",
        content: "위치 알려주세요!",
        timestamp: "10m",
      },
    ],
  },
  {
    id: "6",
    username: "최동욱",
    handle: "@dongwook",
    content: "주말에 영화 볼 사람 있나요? 추천 영화 받습니다!",
    timestamp: "25m",
    likes: 2,
    comments: 3,
    isLiked: false,
    commentsList: [
      {
        id: "c8",
        username: "윤서준",
        handle: "@seojun",
        content: "저번에 본 영화 너무 재밌었어요",
        timestamp: "20m",
      },
      {
        id: "c9",
        username: "김철수",
        handle: "@chulsoo",
        content: "액션 영화 추천합니다!",
        timestamp: "18m",
      },
      {
        id: "c10",
        username: "이영희",
        handle: "@younghee",
        content: "저도 같이 보고 싶어요",
        timestamp: "15m",
      },
    ],
  },
  {
    id: "7",
    username: "한지민",
    handle: "@jimin",
    content: "운동 끝! 오늘도 열심히 달렸습니다 💪",
    timestamp: "30m",
    likes: 15,
    comments: 5,
    isLiked: false,
    commentsList: [
      {
        id: "c11",
        username: "박민수",
        handle: "@minsoo",
        content: "대단하세요!",
        timestamp: "28m",
      },
      {
        id: "c12",
        username: "정수진",
        handle: "@sujin",
        content: "몇 km 달리셨어요?",
        timestamp: "25m",
      },
      {
        id: "c13",
        username: "최동욱",
        handle: "@dongwook",
        content: "저도 운동 시작해야겠어요",
        timestamp: "22m",
      },
      {
        id: "c14",
        username: "한지민",
        handle: "@jimin",
        content: "오늘은 5km 달렸어요!",
        timestamp: "20m",
      },
      {
        id: "c15",
        username: "송민호",
        handle: "@minho",
        content: "멋있어요! 화이팅!",
        timestamp: "18m",
      },
    ],
  },
  {
    id: "8",
    username: "송민호",
    handle: "@minho",
    content:
      "새로운 책을 읽기 시작했어요. 벌써부터 재미있네요 📚",
    timestamp: "35m",
    likes: 8,
    comments: 2,
    isLiked: false,
    commentsList: [
      {
        id: "c16",
        username: "강유나",
        handle: "@yuna",
        content: "무슨 책이에요?",
        timestamp: "30m",
      },
      {
        id: "c17",
        username: "윤서준",
        handle: "@seojun",
        content: "저도 읽어보고 싶네요",
        timestamp: "28m",
      },
    ],
  },
  {
    id: "9",
    username: "강유나",
    handle: "@yuna",
    content:
      "여행 계획 세우는 중입니다. 추천 장소 있으면 알려주세요!",
    timestamp: "40m",
    likes: 6,
    comments: 7,
    isLiked: false,
    commentsList: [
      {
        id: "c18",
        username: "김철수",
        handle: "@chulsoo",
        content: "제주도 추천합니다!",
        timestamp: "38m",
      },
      {
        id: "c19",
        username: "이영희",
        handle: "@younghee",
        content: "부산도 좋아요",
        timestamp: "36m",
      },
      {
        id: "c20",
        username: "박민수",
        handle: "@minsoo",
        content: "강릉 다녀오세요~",
        timestamp: "34m",
      },
      {
        id: "c21",
        username: "정수진",
        handle: "@sujin",
        content: "전주 한옥마을 어때요?",
        timestamp: "32m",
      },
      {
        id: "c22",
        username: "최동욱",
        handle: "@dongwook",
        content: "경주도 볼거리 많아요",
        timestamp: "30m",
      },
      {
        id: "c23",
        username: "한지민",
        handle: "@jimin",
        content: "속초 추천!",
        timestamp: "28m",
      },
      {
        id: "c24",
        username: "송민호",
        handle: "@minho",
        content: "좋은 여행 되세요!",
        timestamp: "25m",
      },
    ],
  },
  {
    id: "10",
    username: "윤서준",
    handle: "@seojun",
    content:
      "오늘 하루도 고생 많으셨습니다. 편안한 저녁 되세요 🌙",
    timestamp: "45m",
    likes: 20,
    comments: 6,
    isLiked: false,
    commentsList: [
      {
        id: "c25",
        username: "아무개",
        handle: "@user",
        content: "감사합니다! 좋은 밤 되세요",
        timestamp: "43m",
      },
      {
        id: "c26",
        username: "김철수",
        handle: "@chulsoo",
        content: "고생하셨어요~",
        timestamp: "42m",
      },
      {
        id: "c27",
        username: "이영희",
        handle: "@younghee",
        content: "수고하셨습니다",
        timestamp: "40m",
      },
      {
        id: "c28",
        username: "박민수",
        handle: "@minsoo",
        content: "편안한 저녁 되세요!",
        timestamp: "38m",
      },
      {
        id: "c29",
        username: "정수진",
        handle: "@sujin",
        content: "오늘도 화이팅하셨어요!",
        timestamp: "36m",
      },
      {
        id: "c30",
        username: "최동욱",
        handle: "@dongwook",
        content: "좋은 밤 되세요~",
        timestamp: "34m",
      },
    ],
  },
];

export default function App() {
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState<PageType>('home');

  const handleLike = (postId: string) => {
    setPosts(
      posts.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            isLiked: !post.isLiked,
            likes: post.isLiked
              ? post.likes - 1
              : post.likes + 1,
          };
        }
        return post;
      }),
    );
  };

  const handleCreatePost = (content: string) => {
    const newPost: Post = {
      id: generateId(),
      username: CURRENT_USER.username,
      handle: CURRENT_USER.handle,
      content,
      timestamp: generateTimestamp(),
      likes: 0,
      comments: 0,
      isLiked: false,
      commentsList: [],
    };
    setPosts([newPost, ...posts]);
  };

  const handleDeletePost = (postId: string) => {
    setPosts(posts.filter((post) => post.id !== postId));
  };

  const handleAddComment = (postId: string, content: string) => {
    setPosts(
      posts.map((post) => {
        if (post.id === postId) {
          const newComment = {
            id: generateId('c'),
            username: CURRENT_USER.username,
            handle: CURRENT_USER.handle,
            content,
            timestamp: generateTimestamp(),
          };
          return {
            ...post,
            commentsList: [...post.commentsList, newComment],
            comments: post.comments + 1,
          };
        }
        return post;
      })
    );
  };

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
# API 구조 문서

이 프로젝트는 MSW(Mock Service Worker)를 사용하여 API를 모킹합니다.

## 구조

```
src/
├── api/
│   ├── client.ts          # API 클라이언트 구현
│   ├── types.ts           # API 타입 정의
│   ├── index.ts           # API exports
│   └── mock/
│       ├── browser.ts     # MSW 브라우저 설정
│       ├── handlers.ts    # API 요청 핸들러
│       └── data.ts        # Mock 데이터
├── hooks/
│   └── useApi.ts          # API 호출을 위한 커스텀 훅
└── main.tsx               # MSW 초기화
```

## OpenAPI 스펙

프로젝트 루트의 `openapi.yaml` 파일에서 전체 API 스펙을 확인할 수 있습니다.

## 사용 방법

### 1. API 클라이언트 직접 사용

```typescript
import { apiClient } from '@/api';

// 게시물 조회
const posts = await apiClient.getPosts();

// 게시물 생성
const newPost = await apiClient.createPost({ content: '안녕하세요!' });

// 좋아요 토글
const updatedPost = await apiClient.toggleLike(postId);

// 댓글 추가
const comment = await apiClient.addComment(postId, { content: '댓글입니다' });
```

### 2. 커스텀 훅 사용

```typescript
import { useQuery, useMutation } from '@/hooks/useApi';
import { apiClient } from '@/api';

function MyComponent() {
  // Query 사용 (자동 로딩)
  const { data, loading, error } = useQuery(() => apiClient.getPosts());

  // Mutation 사용 (수동 트리거)
  const { execute: createPost } = useMutation(
    (content: string) => apiClient.createPost({ content })
  );

  const handleCreate = async () => {
    await createPost('새 게시물');
  };
}
```

## API 엔드포인트

### Posts

- `GET /api/posts` - 모든 게시물 조회
- `POST /api/posts` - 새 게시물 생성
- `DELETE /api/posts/:postId` - 게시물 삭제
- `POST /api/posts/:postId/like` - 좋아요 토글

### Comments

- `GET /api/posts/:postId/comments` - 게시물의 댓글 조회
- `POST /api/posts/:postId/comments` - 댓글 추가

### Users

- `GET /api/users/me` - 현재 사용자 정보
- `GET /api/users/me/posts` - 현재 사용자의 게시물
- `GET /api/users/me/comments` - 현재 사용자의 댓글

## Mock 데이터 수정

`src/api/mock/data.ts` 파일에서 초기 mock 데이터를 수정할 수 있습니다.

## 실제 API로 전환

실제 백엔드 API로 전환하려면:

1. `src/api/client.ts`의 `API_BASE_URL`을 실제 API 서버 주소로 변경
2. `src/main.tsx`에서 MSW 초기화 코드 제거 또는 조건부 실행
3. 필요한 경우 인증 헤더 추가

```typescript
// src/api/client.ts
const API_BASE_URL = process.env.VITE_API_URL || 'https://api.example.com/api';
```

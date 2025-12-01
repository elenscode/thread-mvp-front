# API 구조 문서

이 프로젝트는 실제 백엔드 API를 호출하거나 MSW(Mock Service Worker)를 사용하여 API를 모킹할 수 있습니다.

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
└── main.tsx               # MSW 초기화 (선택적)
```

## OpenAPI 스펙

- 프로젝트 루트: `openapi.yaml` - 프론트엔드 API 스펙
- 백엔드 API: `http://127.0.0.1:3001/openapi.json` - 실제 API 스펙

## 환경 설정

### 실제 API 사용 (기본값)

`.env` 파일:
```env
VITE_API_BASE_URL=http://127.0.0.1:3001
VITE_USE_MSW=false
```

### Mock API 사용

`.env` 파일:
```env
VITE_API_BASE_URL=http://127.0.0.1:3001
VITE_USE_MSW=true
```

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

- `GET /posts` - 모든 게시물 조회
- `POST /posts` - 새 게시물 생성
- `DELETE /posts/:postId` - 게시물 삭제
- `POST /posts/:postId/like` - 좋아요 토글

### Comments

- `GET /posts/:postId/comments` - 게시물의 댓글 조회
- `POST /posts/:postId/comments` - 댓글 추가

### Users

- `GET /users/me` - 현재 사용자 정보
- `GET /users/me/posts` - 현재 사용자의 게시물
- `GET /users/me/comments` - 현재 사용자의 댓글

## 백엔드 API 서버

실제 백엔드 API는 `http://127.0.0.1:3001`에서 실행되어야 합니다.

### API 테스트

```bash
# OpenAPI 스펙 확인
curl http://127.0.0.1:3001/openapi.json

# 게시물 목록 조회
curl http://127.0.0.1:3001/posts

# 새 게시물 생성
curl -X POST http://127.0.0.1:3001/posts \
  -H "Content-Type: application/json" \
  -d '{"content":"테스트 게시물"}'
```

## 디버깅

API 클라이언트는 모든 요청을 콘솔에 로깅합니다:

```
[API] GET http://127.0.0.1:3001/posts
[API] Success [...]
```

에러 발생 시:
```
[API Error] { message: "..." }
[API] Request failed: Error: ...
```

## CORS 설정

백엔드 서버에서 CORS를 허용해야 합니다:

```javascript
// Express 예시
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
```

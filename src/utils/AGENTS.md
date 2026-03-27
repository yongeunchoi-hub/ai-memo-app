# Utils - AI Agent 지침서

## 모듈 역할

유틸리티 함수 및 외부 서비스 클라이언트 집합. Supabase 연결 설정 등 인프라 관련 헬퍼를 제공한다.

## 의존성 관계

- `@supabase/supabase-js` — Supabase 클라이언트

## 유틸리티 목록

| 파일 | 역할 |
|------|------|
| `supabase.ts` | Supabase 클라이언트 생성 팩토리 |

## supabase.ts 구조

```typescript
getSupabaseClient(): SupabaseClient  // Supabase 클라이언트 인스턴스 반환
```

환경변수:
- `NEXT_PUBLIC_SUPABASE_URL` — Supabase 프로젝트 URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — Supabase anon 키

## Implementation Patterns

### 새 유틸리티 파일 작성 템플릿

```typescript
import { SomeType } from '@/types/someType'

const CONFIG_VALUE = 'some-config'

export const utilName = {
  method1: (param: ParamType): ReturnType => {
    // 구현
  },

  method2: (param: ParamType): ReturnType => {
    // 구현
  },
}
```

## Local Golden Rules

### Do's

- 모든 유틸리티는 순수 함수로 작성 (사이드 이펙트 최소화)
- 에러 발생 시 적절한 기본값 반환
- JSON 파싱/직렬화 시 try-catch 필수

### Don'ts

- React 훅 사용 금지 (유틸리티는 훅이 아님)
- 전역 상태 변경 금지
- 직접 DOM 조작 금지 (React에 위임)
- 비동기 함수에서 에러 무시 금지

## 테스트 고려사항

유틸리티 함수는 단위 테스트하기 용이함:
- 순수 함수는 입력 -> 출력 테스트
- Supabase 의존 함수는 모킹 필요

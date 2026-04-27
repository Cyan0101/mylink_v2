# [PRD] MyLink MVP - Link-in-Bio Service

## 1. Project Overview
- **Goal**: 사용자가 자신의 여러 SNS 링크를 모아볼 수 있는 단일 랜딩 페이지를 빠르고 쉽게 생성함.
- **Phase**: MVP (Minimal Viable Product)
- **Tech Stack**: Next.js, Shadcn UI (Preset: b7ClONSHA), Lucide React (Icons)

## 2. Core Features (MVP)
### A. Mock Authentication
- **Logic**: 이메일 형식의 입력만 있으면 무조건 성공으로 간주하고 대시보드(마이페이지)로 진입.
- **Purpose**: 복잡한 인증 로직 배제하고 서비스 흐름 테스트에 집중.

### B. Link Management (Admin)
- **Link Addition**: URL과 제목(Title)을 입력하여 목록에 추가.
- **Link Display**: 추가된 링크들이 리스트 형태로 관리 화면에 즉시 노출.
- **Status**: 현재는 '추가' 및 '조회' 기능에 집중 (수정/삭제/순서변경은 추후 확장).

### C. Public Profile Page (View)
- **URL Structure**: `/profile/[username]` 또는 개인 도메인 연결 기반.
- **UI**: 중앙 정렬된 버튼 리스트 형태. 클릭 시 해당 URL로 새 탭에서 이동.

## 3. Data Schema (Entity)
AI가 데이터베이스나 상태 관리(State)를 정의할 때 참고할 구조입니다.
- **User**: `id`, `email`, `username`, `displayName`
- **Link**: `id`, `userId`, `title`, `url`, `createdAt`

## 4. Constraint & Rules
- 디자인은 `shadcn` 라이브러리의 컴포넌트를 우선 사용한다.
- 모든 페이지는 반응형(Mobile First)으로 설계한다.
- 커스터마이징 기능은 배제하고 기본 화이트/그레이 톤의 깔끔한 디자인을 유지한다.
- 개인 도메인 연결을 고려한 구조로 설계한다.

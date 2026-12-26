# 개발 일지 (DEVLOG)

작업 세션(또는 커밋) 단위로 시간순으로 아래에 **추가**한다. 새 항목은 항상 파일 맨 아래에 붙인다.
**마지막 항목만 읽으면 직전에 어디까지 했고 다음에 뭘 해야 하는지 알 수 있어야 한다.**

각 항목 형식 (커밋 1개 = 항목 1개가 기본. 커밋 전 임시로 적어둔 경우 다음 커밋 시 해시를 채워 넣는다):

```
## YYYY-MM-DD - `<commit-hash>` 커밋 메시지 요약

### 한 일
- ...

### 기획 변경
- (없으면 "없음")

### 다음에 할 일
- ...
```

---

## 2026-08-26 - `7569d90` feat: 로그인/DB 기반 컨택트·상태위젯 구현 및 개발 문서 정비

### 한 일
- 로그인/회원가입: `next-auth` v5(JWT 세션) + `bcryptjs` (`src/auth.ts`, `src/app/(auth)/`, `src/app/api/auth/`, `src/lib/actions/auth.ts`).
- DB 도입: Neon + Drizzle ORM (`src/db/`, `drizzle.config.ts`), `scripts/promote-admin.ts`로 role 승격.
- `siteStatus` 싱글톤 테이블 + 관리자 전용 `StatusEditor`로 Online/Offline 상태 위젯 구현 (`src/components/status/`, `src/lib/actions/status.ts`).
- 홈페이지 Contact 섹션: nodemailer + Gmail SMTP 발송, 허니팟 스팸 방지 (`src/components/contact/`, `src/lib/actions/contact.ts`, `src/lib/mailer.ts`).
- shadcn 기반 디자인 시스템 적용 (`components.json`, `src/components/ui/`, `src/components/layout/`), 테두리 없는 스타일 + `--radius: 0.25rem` + 보라 프라이머리, 다크모드 제거.
- `docs/PLANNING.md` 기획 문서 작성, `docs/DEVLOG.md` 신설.
- AGENTS.md: "코드 import는 `@/*` 절대경로만 사용" 규칙 추가, 매 세션/커밋마다 이 개발 일지를 갱신하라는 지침 추가.

### 기획 변경
- 없음 (기존 `docs/PLANNING.md` 범위 내 1차 구현).

### 다음에 할 일
- `docs/PLANNING.md` 기준으로 Blog(`/blog`)·Notes(`/notes`)·Guestbook(`/guestbook`) 라우트 미착수 — 다음 구현 대상.
- 홈페이지 포트폴리오 콘텐츠(자기소개, 프로젝트 카드 등)는 의도적으로 비워둔 상태 — 채울 시점 논의 필요.

---

## 2026-08-26 - `a1a6f0d` feat: admin 페이지 추가

### 한 일
- `/admin` 라우트 추가 (`src/app/admin/page.tsx`): `auth()`로 세션 확인 후 비로그인은 `/login`으로 redirect, 로그인했지만 admin이 아니면 `notFound()`(404)로 존재 자체를 숨김, admin만 페이지 진입 가능.
- 사이드바(`src/components/layout/sidebar-content.tsx`)에 admin 로그인 시에만 보이는 "관리자 페이지" 버튼 추가.
- 검증: `tsc --noEmit` 통과, 개발 서버로 비로그인 상태 `/admin` 접근 시 `/login`으로 307 redirect 확인. admin 계정으로 로그인한 화면은 실제 admin 크리덴셜이 없어 직접 확인은 못 함.

### 기획 변경
- 없음.

### 다음에 할 일
- `docs/PLANNING.md` 기준으로 Blog(`/blog`)·Notes(`/notes`)·Guestbook(`/guestbook`) 라우트 미착수 — 다음 구현 대상.
- 홈페이지 포트폴리오 콘텐츠(자기소개, 프로젝트 카드 등)는 의도적으로 비워둔 상태 — 채울 시점 논의 필요.
- `/admin` 페이지는 현재 플레이스홀더 상태 — 실제 관리 기능(콘텐츠 관리 등)이 생기면 여기에 채울지 논의 필요.

---

## 2026-08-26 - `07693ae` feat: 사이드바를 shadcn 컴포넌트로 교체하고 오른쪽으로 이동

### 한 일
- 직접 구현했던 사이드바(`sidebar-shell.tsx` + `sidebar-content.tsx`)를 shadcn 공식 `sidebar` 컴포넌트로 교체.
  - `npx shadcn@latest add sidebar` 실행. 프로젝트가 Base UI(`@base-ui/react`) 기반 커스텀 스타일(`base-nova`)이라 CLI가 Base UI 호환 코드를 그대로 생성함 — Radix 이식 불필요했음.
  - `button.tsx`, `input.tsx`는 CLI가 덮어쓰려 했으나 **거부**함: 프로젝트의 테두리 없음/`--radius: 0.25rem` 커스텀 스타일을 되돌리고 다크모드 관련 클래스를 재도입하려 했기 때문 (AGENTS.md의 "App-specific decisions"와 충돌). 신규 파일만 추가: `src/components/ui/{sidebar,skeleton,tooltip}.tsx`, `src/hooks/use-mobile.ts`.
  - `sidebar-content.tsx` → `app-sidebar.tsx`로 이름 변경, `Sidebar`/`SidebarHeader`/`SidebarContent`/`SidebarFooter`로 재구성 (async 서버 컴포넌트로 유지, `auth()` 그대로 사용).
  - `src/app/layout.tsx`: `SidebarProvider` + `SidebarInset` + `AppSidebar` 구조로 교체. 오른쪽 배치를 위해 JSX 순서를 `SidebarInset` → `AppSidebar`로 둠(사이드바의 flex 자리(gap div)가 DOM 순서를 따르기 때문에, `side="right"`만으로는 부족하고 순서도 맞춰야 함). 모바일 상단바의 커스텀 햄버거 버튼은 `SidebarTrigger`로 교체.
  - `--sidebar-*` CSS 변수는 이미 `globals.css`에 있어 추가 작업 없이 그대로 재사용됨.
- 검증: `tsc --noEmit` 통과. 개발 서버 + Chrome으로 데스크톱(1400px) 확인 — 사이드바가 화면 오른쪽에 렌더링, 상단 로고/하단 로그인 상태(admin 세션으로 확인)·관리자 페이지·로그아웃 버튼 위치 정상. 모바일 폭(768px 미만)에서의 Sheet 드로어 동작은 브라우저 창 리사이즈가 실제 뷰포트에 반영되지 않아(멀티 모니터 환경 이슈로 추정) 직접 스크린샷으로는 재확인 못함 — 로직은 기존 `md:hidden`/`useIsMobile` 768px 기준과 동일해 회귀 위험 낮다고 판단.

### 기획 변경
- 없음.

### 다음에 할 일
- 다음 세션 시작 시 실제 모바일 폭(또는 별도 디바이스/DevTools)에서 사이드바 Sheet 드로어 열기/닫기 한 번 더 확인.
- `docs/PLANNING.md` 기준 Blog(`/blog`)·Notes(`/notes`)·Guestbook(`/guestbook`) 라우트 미착수.
- 홈페이지 포트폴리오 콘텐츠(자기소개, 프로젝트 카드 등) 비어있음.
- `/admin` 페이지 실제 관리 기능 논의 필요.

---

## 2026-08-26 - `1c5872c` feat: 로그인 폼에 자동로그인(로그인 유지) 체크박스 추가

### 한 일
- 로그인 폼(`src/components/auth/login-form.tsx`)에 "자동로그인" 체크박스 추가. `npx shadcn@4.19.0 add checkbox`로 `src/components/ui/checkbox.tsx` 생성 후, CLI 기본 출력의 `border-input`/`dark:*` 클래스를 프로젝트 규칙(테두리 없음, `bg-muted` 채움, 다크모드 제거)에 맞게 수정.
- `src/lib/actions/auth.ts`의 `login()` 액션: next-auth v5는 세션 쿠키 만료(Max-Age)를 로그인 시점마다 동적으로 바꿀 수 있는 공식 API가 없음(`session.maxAge`는 앱 설정 시점에 고정, 기본 30일). 이를 우회하기 위해 `signIn(..., { redirect: false })`로 호출해 리다이렉트 전에 제어권을 돌려받은 뒤, 체크 해제 시에만 next-auth가 이미 발급한 세션 쿠키(`authjs.session-token` / `__Secure-authjs.session-token`, 접두사는 이름 자체로 판별)를 만료 시간 없이 재발급(`cookies().set`)해 브라우저 종료 시 로그아웃되게 함. 체크 시에는 손대지 않아 기존 30일 만료 그대로 유지. 이후 직접 `redirect("/")` 호출로 기존 리다이렉트 동작 유지.
- 검증: `tsc --noEmit` 통과, 변경 파일 대상 `eslint` 통과. 실제 브라우저에서 체크/미체크 시 쿠키 발급 동작(개발자도구 Application 탭 등)은 아직 확인 못함 — 다음 세션에서 확인 필요.

### 기획 변경
- 없음.

### 다음에 할 일
- 브라우저에서 자동로그인 체크/미체크 각각 로그인 후 세션 쿠키의 Expires/Max-Age 값이 의도대로(체크: 30일 뒤 만료, 미체크: 세션 쿠키) 나오는지 직접 확인.
- `docs/PLANNING.md` 기준 Blog(`/blog`)·Notes(`/notes`)·Guestbook(`/guestbook`) 라우트 미착수.
- 홈페이지 포트폴리오 콘텐츠(자기소개, 프로젝트 카드 등) 비어있음.
- `/admin` 페이지 실제 관리 기능 논의 필요.
- 모바일 폭에서 사이드바 Sheet 드로어 열기/닫기 재확인 (이전 세션부터 이월).

---

## 2026-10-18 - `d6e0c47` feat: /admin 하위에 miniapps/memo 라우트 뼈대 추가

### 한 일
- `/admin`을 대시보드로 보고 그 하위에 미니앱 라우트를 nesting하는 구조로 결정 (처음엔 `/miniapps`를 최상위 라우트로 만들었다가, 사용자 피드백으로 `/admin` 하위로 이동).
- 인증/권한 가드를 `src/app/admin/page.tsx`에서 `src/app/admin/layout.tsx`로 옮김 — 비로그인은 `/login` redirect, admin이 아니면 `notFound()`. 이제 `/admin/*` 전체가 이 레이아웃 하나로 보호됨.
- `src/app/admin/miniapps/page.tsx`: 미니앱 목록 페이지(현재는 메모 링크 버튼 하나뿐인 뼈대).
- `src/app/admin/miniapps/memo/page.tsx`: 메모 앱 자리만 잡아둔 placeholder ("준비 중"). 실제 기획은 다음에 전달 예정.
- `/admin` 페이지에 "미니앱"으로 이동하는 버튼 추가.
- 검증: `tsc --noEmit` 통과. 브라우저로 직접 확인은 안 함.

### 기획 변경
- `docs/PLANNING.md`에는 아직 반영 안 함 — miniapps(메모 등)는 PLANNING.md의 사이트맵(blog/notes/guestbook)과 별개로 `/admin` 하위, 로그인한 본인만 쓰는 개인용 도구 모음으로 추가되는 영역. 구체적인 메모 앱 기획은 아직 안 받음.

### 다음에 할 일
- 메모 앱 구체 기획 받으면 `src/app/admin/miniapps/memo/page.tsx` 채우기.
- `docs/PLANNING.md` 기준 Blog(`/blog`)·Notes(`/notes`)·Guestbook(`/guestbook`) 라우트 미착수.
- 홈페이지 포트폴리오 콘텐츠(자기소개, 프로젝트 카드 등) 비어있음.
- 모바일 폭에서 사이드바 Sheet 드로어 열기/닫기 재확인 (이전 세션부터 이월).

---

## 2026-10-18 - `f79d390` docs: 메모 앱 기획 문서 작성 + 기획문서 네이밍 컨벤션 + 디자인 규칙 문서 신설

### 한 일
- `docs/PLANNING_MEMO.md` 작성 (메모 앱 상세 기획, `/admin/miniapps/memo`용). 제목 없이 본문+태그+메타데이터만 있는 메모, 카드 리스트(생성일 내림차순 기본), 모달 편집 다이얼로그(ESC/바깥 클릭 불가, 저장/되돌리기로만 닫힘, 동시 편집 불가), 소프트 삭제 + 휴지통(복원/영구삭제), 영구삭제는 확인 다이얼로그 대신 5초 되돌리기 타이머, 본문 유효성(trim 후 1글자 이상 필요) 등을 확정. `userId` 컬럼은 불필요(본인 1인 전용)로 확정. 새 `memos` 테이블(`content`/`tags`/`createdAt`/`updatedAt`/`deletedAt`) 스키마는 문서에만 설계, 아직 `src/db/schema.ts`에는 반영 안 함.
  - 구현 시점에 자유롭게 결정하고 기록만 하면 되는 항목 2개로 남김: 30일 경과 휴지통 자동 영구삭제의 실행 방식(크론 vs lazy cleanup 등), 휴지통 화면 라우팅(탭/토글 vs 별도 라우트).
- 기획 문서 네이밍 컨벤션 도입: `docs/PLANNING_<주제>.md` (기존 `docs/MEMO_PLANNING.md`를 `docs/PLANNING_MEMO.md`로 리네임). `AGENTS.md`에 규칙 추가.
- `docs/DESIGN.md` 신설 — 미리 정하는 디자인 시스템이 아니라, 독립적으로 작성된 코드들에서 사후적으로 반복 확인된 패턴만 기록하는 문서. 1차로 담은 내용: 색은 시맨틱 토큰만 사용, h1 `text-xl font-semibold`(login/signup/admin 3곳 일치), 보조 텍스트/에러 텍스트 클래스, 콘텐츠 페이지 wrapper vs 인증 페이지 wrapper 구분, 폼 필드 그룹 구조, Base UI `Button`을 링크로 쓸 때 `nativeButton={false}` + `render={<Link/>}` 필요(gotcha). `AGENTS.md`에도 이 문서의 운영 방식(사후 관찰, 1회성 패턴은 올리지 않음) 메모 추가.

### 기획 변경
- 메모 앱: 이전 세션에서 "인라인 체크/되돌리기 아이콘" 방식으로 잡았던 편집 UX를 전부 폐기하고 "모달 편집 다이얼로그" 방식으로 재설계 (사용자 피드백 반영). 삭제도 즉시 영구삭제가 아니라 소프트 삭제(휴지통) 2단계로 변경.

### 다음에 할 일
- `docs/PLANNING_MEMO.md` 기준으로 실제 구현 시작: `memos` 테이블 `src/db/schema.ts`에 추가, `src/lib/actions/memo.ts` 서버 액션(생성/수정/소프트삭제/복원/영구삭제), 리스트/다이얼로그/휴지통 화면 구현.
- 구현하면서 30일 자동삭제 실행 방식 + 휴지통 라우팅 방식을 정하고 `docs/PLANNING_MEMO.md` 6장에 기록.
- 태그 입력 UI(자동완성/재사용)는 Phase 2 — MVP 범위 아님, 착수 안 함.
- `docs/PLANNING.md` 기준 Blog(`/blog`)·Notes(`/notes`)·Guestbook(`/guestbook`) 라우트 미착수.
- 홈페이지 포트폴리오 콘텐츠(자기소개, 프로젝트 카드 등) 비어있음.
- 모바일 폭에서 사이드바 Sheet 드로어 열기/닫기 재확인 (이전 세션부터 이월).

---

## 2026-10-18 - `6f65be6` feat: memos 테이블 스키마 추가

### 한 일
- `docs/PLANNING_MEMO.md` 2장에서 확정한 설계대로 `src/db/schema.ts`에 `memos` 테이블 추가: `id`(text PK, `crypto.randomUUID()`), `content`(text, not null), `tags`(text[], not null, default `[]`), `createdAt`/`updatedAt`(timestamp with tz, not null, default now), `deletedAt`(timestamp with tz, nullable — 휴지통 판별용, `null`이면 정상 메모).
- 실제 Neon DB에는 아직 반영 안 함 — `npm run db:push`는 사용자가 직접 실행하기로 함(코드만 작성/커밋, DB push는 별도).

### 기획 변경
- 없음.

### 다음에 할 일
- `npm run db:push`로 실제 Neon DB에 `memos` 테이블 생성.
- `src/lib/actions/memo.ts` 서버 액션(생성/수정/소프트삭제/복원/영구삭제) 작성.
- 리스트/편집 다이얼로그/휴지통 화면 구현 (`docs/PLANNING_MEMO.md` 3장 기준).
- 구현하면서 30일 자동삭제 실행 방식 + 휴지통 라우팅 방식을 정하고 `docs/PLANNING_MEMO.md` 6장에 기록.
- 태그 입력 UI(자동완성/재사용)는 Phase 2 — MVP 범위 아님, 착수 안 함.
- `docs/PLANNING.md` 기준 Blog(`/blog`)·Notes(`/notes`)·Guestbook(`/guestbook`) 라우트 미착수.
- 홈페이지 포트폴리오 콘텐츠(자기소개, 프로젝트 카드 등) 비어있음.
- 모바일 폭에서 사이드바 Sheet 드로어 열기/닫기 재확인 (이전 세션부터 이월).

---

## 2026-12-23 - `262a892` feat: 메모 서버 액션 추가

### 한 일
- `src/lib/actions/memo.ts` 작성: `createMemo`/`updateMemo`/`moveMemoToTrash`/`restoreMemo`/`deleteMemoPermanently`. 본문은 trim 후 1글자 이상이어야 하고 저장은 원문 그대로. 휴지통에 있는 메모는 수정 불가, 영구삭제는 휴지통에 있는 메모만 가능.
- 서버 액션은 `/admin` 레이아웃 가드와 무관하게 직접 호출될 수 있으므로 액션마다 admin 권한을 다시 확인하도록 함 (`docs/PLANNING_MEMO.md` 4장의 권한 항목에 대한 결정).
- 검증: `tsc --noEmit`, `eslint` 통과. 호출하는 화면이 아직 없어 실제 DB 동작은 확인 안 함.

### 기획 변경
- 없음.

### 다음에 할 일
- `npm run db:push`로 실제 Neon DB에 `memos` 테이블 생성 (사용자가 직접 실행하기로 함, 실행 여부 미확인).
- 리스트/편집 다이얼로그/휴지통 화면 구현 (`docs/PLANNING_MEMO.md` 3장 기준). 영구삭제 5초 되돌리기 타이머는 클라이언트에서 처리.
- 구현하면서 30일 자동삭제 실행 방식 + 휴지통 라우팅 방식을 정하고 `docs/PLANNING_MEMO.md` 6장에 기록.
- 태그 입력 UI(자동완성/재사용)는 Phase 2 — MVP 범위 아님, 착수 안 함.
- `docs/PLANNING.md` 기준 Blog(`/blog`)·Notes(`/notes`)·Guestbook(`/guestbook`) 라우트 미착수.
- 홈페이지 포트폴리오 콘텐츠(자기소개, 프로젝트 카드 등) 비어있음.
- 모바일 폭에서 사이드바 Sheet 드로어 열기/닫기 재확인 (이전 세션부터 이월).

---

## 2026-12-23 - `83100e4` feat: 메모 리스트 읽기 전용 화면 추가

### 한 일
- `/admin/miniapps/memo`의 "준비 중" placeholder를 실제 리스트로 교체: `src/components/memo/memo-list.tsx`(휴지통 제외, 생성일 내림차순 조회 + 빈 상태 문구), `src/components/memo/memo-card.tsx`(본문/태그/생성일/수정일, 시간대는 Asia/Seoul 고정).
- 레이아웃 가드는 클라이언트 이동 시 다시 실행되지 않을 수 있어 `MemoList`에서도 조회 직전에 admin 권한을 확인함.
- Neon DB에 `memos` 테이블이 이미 있고 컬럼이 설계와 일치하는 것을 확인함 (`db:push` 추가 실행 불필요).
- 검증: `tsc --noEmit`, `eslint`, `next build` 통과. 테스트 메모 1건을 DB에 넣고 사용자가 브라우저에서 카드 표시를 확인함 (테스트 메모는 DB에 남아 있음).

### 기획 변경
- 없음.

### 다음에 할 일
- 새 메모/수정 편집 다이얼로그 구현 (`docs/PLANNING_MEMO.md` 3.2~3.4).
- 카드의 휴지통 이동 버튼, 휴지통 화면 구현 (3.1, 3.5). 영구삭제 5초 되돌리기 타이머는 클라이언트에서 처리.
- 구현하면서 30일 자동삭제 실행 방식 + 휴지통 라우팅 방식을 정하고 `docs/PLANNING_MEMO.md` 6장에 기록.
- 태그 입력 UI(자동완성/재사용)는 Phase 2 — MVP 범위 아님, 착수 안 함.
- `docs/PLANNING.md` 기준 Blog(`/blog`)·Notes(`/notes`)·Guestbook(`/guestbook`) 라우트 미착수.
- 홈페이지 포트폴리오 콘텐츠(자기소개, 프로젝트 카드 등) 비어있음.
- 모바일 폭에서 사이드바 Sheet 드로어 열기/닫기 재확인 (이전 세션부터 이월).

---

## 2026-12-23 - `a426bec` feat: 새 메모 작성 다이얼로그 추가

### 한 일
- `src/components/ui/dialog.tsx` 추가: 기존 `sheet.tsx`와 같은 Base UI Dialog 기반 공용 모달 (새 패키지 없음).
- `src/components/memo/new-memo-dialog.tsx` 추가 후 메모 페이지에 "새 메모" 버튼으로 연결. ESC/바깥 클릭으로 닫히지 않고, 본문이 trim 후 비어 있으면 저장 비활성화, 저장 실패 시 오류를 표시하고 작성 중인 본문은 유지.
- 검증: `tsc --noEmit`, `eslint`, `next build` 통과. 사용자가 브라우저에서 동작 확인함 (버튼 이름을 "취소"로 바꾸기 전 기준).
- 작업 중 `node_modules/next`의 파일 상당수가 사라져 dev 서버가 모든 페이지에서 500을 내는 일이 있었음. 원인 미확인 (해당 시각 npm 실행 기록 없음, 프로젝트가 OneDrive 폴더 안에 있어 동기화가 의심되지만 근거는 없음). dev 서버를 끄고 `npm ci` 후 다시 켜서 복구.

### 기획 변경
- 편집 다이얼로그의 "되돌리기" 버튼 이름을 "취소"로 변경 (창을 닫는 버튼임이 분명하도록). `docs/PLANNING_MEMO.md` 3장 반영. 영구삭제의 "5초 되돌리기 타이머"는 그대로.

### 다음에 할 일
- 카드 더블클릭으로 기존 메모 수정 (`docs/PLANNING_MEMO.md` 3.3). 새 메모 다이얼로그의 폼을 재사용.
- 카드의 휴지통 이동 버튼, 휴지통 화면 구현 (3.1, 3.5). 영구삭제 5초 되돌리기 타이머는 클라이언트에서 처리.
- 구현하면서 30일 자동삭제 실행 방식 + 휴지통 라우팅 방식을 정하고 `docs/PLANNING_MEMO.md` 6장에 기록.
- DB에 남아 있는 확인용 테스트 메모 정리 (휴지통/영구삭제 기능 확인에 쓴 뒤).
- 태그 입력 UI(자동완성/재사용)는 Phase 2 — MVP 범위 아님, 착수 안 함.
- `docs/PLANNING.md` 기준 Blog(`/blog`)·Notes(`/notes`)·Guestbook(`/guestbook`) 라우트 미착수.
- 홈페이지 포트폴리오 콘텐츠(자기소개, 프로젝트 카드 등) 비어있음.
- 모바일 폭에서 사이드바 Sheet 드로어 열기/닫기 재확인 (이전 세션부터 이월).

---

## 2026-12-23 - `4d61d17` docs: 다이어리 디자인 레퍼런스 추가

### 한 일
- `docs/reference/diary-book-design/` 추가: 종이 공책 느낌의 다이어리 UI 디자인 자료 (`README.md`, `DESIGN.md`, `tokens.css`, `example.html`, 스크린샷 15장). 디자인 참고용이며 코드에는 아직 적용하지 않음.
- 프로젝트 폴더를 OneDrive 안(`OneDrive/Documents/workspace`)에서 `LocalOnly/dev-projects`로 옮김. 옛 폴더와 비교해 누락된 파일이 없음을 확인함.
- 검증: 새 위치에서 `tsc --noEmit`, `eslint` 통과, dev 서버의 `/`·`/login`·`/signup` 200 응답과 비로그인 `/admin` 리다이렉트 확인. `next build`는 실행 안 함.

### 기획 변경
- 없음.

### 다음에 할 일
- 푸시 후 OneDrive에 남아 있는 옛 프로젝트 폴더 삭제 (사용자가 직접).
- 카드 더블클릭으로 기존 메모 수정 (`docs/PLANNING_MEMO.md` 3.3). 새 메모 다이얼로그의 폼을 재사용.
- 카드의 휴지통 이동 버튼, 휴지통 화면 구현 (3.1, 3.5). 영구삭제 5초 되돌리기 타이머는 클라이언트에서 처리.
- 구현하면서 30일 자동삭제 실행 방식 + 휴지통 라우팅 방식을 정하고 `docs/PLANNING_MEMO.md` 6장에 기록.
- DB에 남아 있는 확인용 테스트 메모 정리 (휴지통/영구삭제 기능 확인에 쓴 뒤).
- 태그 입력 UI(자동완성/재사용)는 Phase 2 — MVP 범위 아님, 착수 안 함.
- `docs/PLANNING.md` 기준 Blog(`/blog`)·Notes(`/notes`)·Guestbook(`/guestbook`) 라우트 미착수.
- 홈페이지 포트폴리오 콘텐츠(자기소개, 프로젝트 카드 등) 비어있음.
- 모바일 폭에서 사이드바 Sheet 드로어 열기/닫기 재확인 (이전 세션부터 이월).

---

## 2026-12-24 - `8832a15` feat: 메모 수정 다이얼로그 추가

### 한 일
- 카드 본문을 더블클릭하면 기존 내용이 채워진 수정 다이얼로그가 열리도록 함 (`src/components/memo/editable-memo-content.tsx`, 기존 `updateMemo` 액션 사용).
- 새 메모 다이얼로그의 창/폼을 `src/components/memo/memo-dialog.tsx`로 분리해 새 메모와 수정에서 공용으로 사용. 닫힘 규칙, 유효성, 오류 처리는 기존과 동일.
- 검증: `tsc --noEmit`, `eslint`, `next build` 통과. 브라우저 동작은 아직 확인 안 함.

### 기획 변경
- 없음.

### 다음에 할 일
- 브라우저에서 메모 수정 동작 확인 (저장/취소/ESC, 새 메모 작성도 재확인).
- OneDrive에 남아 있는 옛 프로젝트 폴더 삭제 (사용자가 직접, 푸시 후. 완료 여부 미확인).
- 카드의 휴지통 이동 버튼, 휴지통 화면 구현 (`docs/PLANNING_MEMO.md` 3.1, 3.5). 영구삭제 5초 되돌리기 타이머는 클라이언트에서 처리.
- 구현하면서 30일 자동삭제 실행 방식 + 휴지통 라우팅 방식을 정하고 `docs/PLANNING_MEMO.md` 6장에 기록.
- DB에 남아 있는 확인용 테스트 메모 정리 (휴지통/영구삭제 기능 확인에 쓴 뒤).
- 태그 입력 UI(자동완성/재사용)는 Phase 2 — MVP 범위 아님, 착수 안 함.
- `docs/PLANNING.md` 기준 Blog(`/blog`)·Notes(`/notes`)·Guestbook(`/guestbook`) 라우트 미착수.
- 홈페이지 포트폴리오 콘텐츠(자기소개, 프로젝트 카드 등) 비어있음.
- 모바일 폭에서 사이드바 Sheet 드로어 열기/닫기 재확인 (이전 세션부터 이월).

---

## 2026-12-24 - `232c4ed` feat: 메모 카드에 수정 버튼 추가, 커서 정리

### 한 일
- 메모 카드 오른쪽 위에 수정(연필) 버튼 추가. 한 번 클릭하거나 키보드로 수정 창을 열 수 있음.
- 커서는 글자 위 텍스트(I자), 여백 기본 화살표, 버튼 위 포인터(손 모양). 카드 여백에 손 모양을 써봤으나 한 번 클릭으로 열리는 것처럼 보여 되돌림.
- 더블클릭은 단축 동작으로 유지하고 영역을 본문에서 카드 전체로 확장 (`editable-memo-content.tsx` → `editable-memo-card.tsx`).
- 검증: `tsc --noEmit`, `eslint` 통과. 브라우저 동작은 아직 확인 안 함.

### 기획 변경
- 카드에 수정 버튼 추가, 더블클릭 영역을 카드 전체로 변경, 커서 규칙 추가. `docs/PLANNING_MEMO.md` 3.1, 3.3 반영.

### 다음에 할 일
- 브라우저에서 수정 버튼, 커서 모양, 메모 수정 동작 확인 (저장/취소/ESC, 새 메모 작성도 재확인).
- 휴지통 버튼을 카드에 넣을 때 버튼 더블클릭이 수정 창을 열지 않도록 이벤트 전파 처리.
- OneDrive에 남아 있는 옛 프로젝트 폴더 삭제 (사용자가 직접, 푸시 후. 완료 여부 미확인).
- 카드의 휴지통 이동 버튼, 휴지통 화면 구현 (`docs/PLANNING_MEMO.md` 3.1, 3.5). 영구삭제 5초 되돌리기 타이머는 클라이언트에서 처리.
- 구현하면서 30일 자동삭제 실행 방식 + 휴지통 라우팅 방식을 정하고 `docs/PLANNING_MEMO.md` 6장에 기록.
- DB에 남아 있는 확인용 테스트 메모 정리 (휴지통/영구삭제 기능 확인에 쓴 뒤).
- 태그 입력 UI(자동완성/재사용)는 Phase 2 — MVP 범위 아님, 착수 안 함.
- `docs/PLANNING.md` 기준 Blog(`/blog`)·Notes(`/notes`)·Guestbook(`/guestbook`) 라우트 미착수.
- 홈페이지 포트폴리오 콘텐츠(자기소개, 프로젝트 카드 등) 비어있음.
- 모바일 폭에서 사이드바 Sheet 드로어 열기/닫기 재확인 (이전 세션부터 이월).

---

## 2026-12-24 - `523956c` feat: 관리자 페이지 primary 색 변경

### 한 일
- `/admin` 이하 페이지에서 `--primary`/`--ring`을 `#cc0099`로 변경. 관리자 레이아웃에 `data-admin` 표시를 두고 `globals.css`의 `:root:has([data-admin])`에서 덮어써, 레이아웃 바깥에 렌더링되는 사이드바와 다이얼로그에도 적용됨. 그 외 페이지는 기존 보라색 유지.
- 검증: `tsc --noEmit`, `eslint`, `next build` 통과. 브라우저 동작은 아직 확인 안 함.
- 실행 중이던 dev 서버가 `globals.css` 변경을 감지하지 못하고 옛 CSS를 내보내는 일이 있었음. 원인 미확인, 색이 안 바뀌면 dev 서버 재시작.

### 기획 변경
- 관리자 페이지 전용 primary 색 도입. `AGENTS.md` 디자인 시스템 항목 반영.

### 다음에 할 일
- 브라우저에서 관리자 페이지 색 확인 (나갔을 때 보라색으로 돌아오는지 포함).
- 브라우저에서 수정 버튼, 커서 모양, 메모 수정 동작 확인 (저장/취소/ESC, 새 메모 작성도 재확인).
- 휴지통 버튼을 카드에 넣을 때 버튼 더블클릭이 수정 창을 열지 않도록 이벤트 전파 처리.
- OneDrive에 남아 있는 옛 프로젝트 폴더 삭제 (사용자가 직접, 푸시 후. 완료 여부 미확인).
- 카드의 휴지통 이동 버튼, 휴지통 화면 구현 (`docs/PLANNING_MEMO.md` 3.1, 3.5). 영구삭제 5초 되돌리기 타이머는 클라이언트에서 처리.
- 구현하면서 30일 자동삭제 실행 방식 + 휴지통 라우팅 방식을 정하고 `docs/PLANNING_MEMO.md` 6장에 기록.
- DB에 남아 있는 확인용 테스트 메모 정리 (휴지통/영구삭제 기능 확인에 쓴 뒤).
- 태그 입력 UI(자동완성/재사용)는 Phase 2 — MVP 범위 아님, 착수 안 함.
- `docs/PLANNING.md` 기준 Blog(`/blog`)·Notes(`/notes`)·Guestbook(`/guestbook`) 라우트 미착수.
- 홈페이지 포트폴리오 콘텐츠(자기소개, 프로젝트 카드 등) 비어있음.
- 모바일 폭에서 사이드바 Sheet 드로어 열기/닫기 재확인 (이전 세션부터 이월).

---

## 2026-12-24 - `cbd3878` feat: 메모 휴지통 추가

### 한 일
- 메모 카드에 휴지통 이동 버튼, 메모 페이지에 "휴지통" 버튼 추가. 버튼을 빠르게 두 번 눌러도 수정 창이 열리지 않도록 더블클릭 전파를 막음.
- 휴지통 화면 `/admin/miniapps/memo/trash` 추가 (`src/components/memo/trash-list.tsx`, `trash-memo-card.tsx`): 삭제일 내림차순 목록, 복원, 5초 되돌리기가 있는 영구삭제. 카운트다운 중 화면을 떠나면 삭제하지 않음.
- 휴지통 화면을 열 때 삭제한 지 30일이 지난 메모를 영구삭제.
- 태그 전용 색상 변수 `--tag`(연한 분홍)/`--tag-foreground`(검정)와 Badge의 `tag` 변형을 추가하고 메모 태그에 적용.
- 회색(`bg-muted`) 버튼의 hover 색을 더 밝아지는 대신 약간 어두워지도록 변경 (`button.tsx`의 `outline` 변형, 사이트 전체 적용).
- 사이드바 로그아웃 버튼을 회색에서 primary 색으로 변경.
- 카드 내용 표시를 `memo-body.tsx`로 분리해 메인 리스트와 휴지통에서 공용으로 사용.
- 검증: `tsc --noEmit`, `eslint`, `next build` 통과. 브라우저 동작은 아직 확인 안 함.

### 기획 변경
- 30일 자동삭제 방식(휴지통 진입 시 lazy cleanup)과 휴지통 라우팅(별도 라우트) 결정. `docs/PLANNING_MEMO.md` 2~4장, 6장 반영.

### 다음에 할 일
- 브라우저에서 휴지통 이동/복원/영구삭제/되돌리기 확인. DB에 남아 있는 테스트 메모를 여기에 쓰고 정리.
- 브라우저에서 관리자 페이지 색, 수정 버튼, 커서 모양, 메모 수정 동작 확인.
- OneDrive에 남아 있는 옛 프로젝트 폴더 삭제 (사용자가 직접, 완료 여부 미확인).
- 확인이 끝나면 메모 Phase 1 완료. 태그 입력 UI(자동완성/재사용), 정렬, 필터링은 Phase 2 — 착수 안 함.
- `docs/PLANNING.md` 기준 Blog(`/blog`)·Notes(`/notes`)·Guestbook(`/guestbook`) 라우트 미착수.
- 홈페이지 포트폴리오 콘텐츠(자기소개, 프로젝트 카드 등) 비어있음.
- 모바일 폭에서 사이드바 Sheet 드로어 열기/닫기 재확인 (이전 세션부터 이월).

---

## 2026-12-24 - `9668fa5` feat: 메모 태그 입력 추가

### 한 일
- 새 메모/수정 다이얼로그에 태그 입력 추가 (`src/components/memo/tag-input.tsx`, Base UI Combobox 사용, 새 패키지 없음): 기존 태그 자동완성, 새 태그 추가, 제거. 저장할 때 쓰다 만 글자도 태그로 추가.
- `createMemo`/`updateMemo`가 태그를 받아 검증 후 저장. 태그 규칙은 `src/lib/memo-tags.ts`, 자동완성 목록 조회는 `src/lib/memo-queries.ts`.
- Base UI Combobox는 목록이 닫힌 상태에서 ESC를 누르면 선택을 모두 지우므로, 태그가 지워지지 않도록 막음.
- 검증: `tsc --noEmit`, `eslint`, `next build` 통과. 임시 페이지(삭제함)와 헤드리스 Edge로 자동완성, 추가/제거, ESC, 한글 조합 입력, 저장 시 전달되는 값을 확인. 자동완성 쿼리는 실제 DB에서 실행 확인. 로그인한 실제 메모 화면에서 DB에 저장되는 것은 아직 확인 안 함.
- dev 서버가 `globals.css` 변경을 반영하지 못하는 문제가 다시 재현됨 (원인 미확인). 색상 변수를 바꾼 뒤에는 dev 서버 재시작 필요.

### 기획 변경
- 태그 입력 세부 규칙 결정. `docs/PLANNING_MEMO.md` 3.6, 5장 반영.

### 다음에 할 일
- 브라우저에서 태그 저장/수정, 휴지통 이동/복원/영구삭제/되돌리기 확인. DB에 남아 있는 테스트 메모 정리.
- 메모 Phase 2 나머지: 태그 기반 필터링, 정렬 방향/기준, 다양한 뷰.
- OneDrive에 남아 있는 옛 프로젝트 폴더 삭제 (사용자가 직접, 완료 여부 미확인).
- `docs/PLANNING.md` 기준 Blog(`/blog`)·Notes(`/notes`)·Guestbook(`/guestbook`) 라우트 미착수.
- 홈페이지 포트폴리오 콘텐츠(자기소개, 프로젝트 카드 등) 비어있음.
- 모바일 폭에서 사이드바 Sheet 드로어 열기/닫기 재확인 (이전 세션부터 이월).

---

## 2026-12-24 - `(pending)` feat: 메모 태그 필터링 추가

### 한 일
- 메모 리스트 위에 태그 필터 추가 (`src/components/memo/tag-filter.tsx`, `tag-link.tsx`). 카드의 태그도 눌러서 거를 수 있음. 선택한 태그는 `?tag=`에 저장하고 서버에서 조회할 때 거름.
- 거른 상태에서 새 메모를 만들면 그 태그가 미리 붙어 있도록 함.
- 메모 페이지의 "새 메모", "휴지통" 버튼을 오른쪽 정렬로 변경.
- 카드의 버튼/태그 링크 더블클릭이 수정 창을 열지 않도록 카드의 더블클릭 처리에서 한 번에 거름.
- 검증: `tsc --noEmit`, `eslint`, `next build` 통과. 임시 페이지(삭제함)와 헤드리스 Edge로 링크 주소, 더블클릭 동작, 새 메모의 태그 미리 붙이기를 확인. 거르는 쿼리는 실제 DB에서 읽기만 해서 결과가 맞는 것을 확인. 로그인한 실제 메모 화면에서는 아직 확인 안 함.

### 기획 변경
- 태그 필터링 규칙 결정 (태그 하나씩, 주소에 저장). `docs/PLANNING_MEMO.md` 3.7, 5장 반영.

### 다음에 할 일
- 브라우저에서 태그 필터링과 태그 저장/수정, 휴지통 이동/복원/영구삭제/되돌리기 확인. DB에 남아 있는 테스트 메모 정리.
- 메모 Phase 2 나머지: 정렬 방향/기준, 다양한 뷰.
- OneDrive에 남아 있는 옛 프로젝트 폴더 삭제 (사용자가 직접, 완료 여부 미확인).
- `docs/PLANNING.md` 기준 Blog(`/blog`)·Notes(`/notes`)·Guestbook(`/guestbook`) 라우트 미착수.
- 홈페이지 포트폴리오 콘텐츠(자기소개, 프로젝트 카드 등) 비어있음.
- 모바일 폭에서 사이드바 Sheet 드로어 열기/닫기 재확인 (이전 세션부터 이월).

---

## 2026-12-26 - `(pending)` chore: 메모 미니앱을 myapps로 이식, 이 저장소 쪽 코드 제거

### 한 일
- 메모 미니앱을 별도 프로젝트(`myapps`, `/memo`)로 옮기기로 하고, 이 저장소의 관련 코드를 삭제: `src/app/admin/miniapps/memo/`(본문+휴지통 라우트), `src/components/memo/`(11개 파일 전체), `src/lib/actions/memo.ts`, `src/lib/memo-queries.ts`, `src/lib/memo-tags.ts`.
- `src/db/schema.ts`에서 `memos` 테이블 선언 제거 (실제 Neon DB의 `memos` 테이블 자체는 건드리지 않음 — 다음에 `db:push`를 돌리면 drizzle-kit이 테이블 삭제를 제안할 것이니 그때 신중히 확인).
- `src/app/admin/miniapps/page.tsx`에서 메모로 가는 버튼 제거 (죽은 링크 방지). 미니앱 목록은 당분간 비어있는 상태.
- 아직 커밋 안 함 (사용자 요청). `node_modules`가 설치되어 있지 않아 이번 세션에서 `tsc`/`eslint`/`next build`로 직접 검증은 못 했고, grep으로 "memo" 참조가 더 안 남아있는 것만 확인함 (`src/components/ui/sidebar.tsx`의 매치는 `React.memo`라 무관).
- `docs/PLANNING_MEMO.md`는 지우지 않고 그대로 둠 — 이제 없는 기능에 대한 기획 문서라 과거 기록으로만 남는 상태. 정리 여부는 다음에 논의.

### 기획 변경
- 메모 미니앱은 이 저장소(`/admin/miniapps/memo`)가 아니라 `myapps` 프로젝트(`/memo`)에서 계속 개발. 이 저장소에서는 더 이상 메모 기능을 유지하지 않음.

### 다음에 할 일
- `npm install` 후 `tsc --noEmit`/`eslint`/`next build`로 이번 삭제가 안전한지 검증 (이번 세션에서 미완료).
- 커밋 여부 결정 — 확인되면 위 `(pending)` 해시를 실제 커밋 해시로 채워 넣을 것.
- `docs/PLANNING_MEMO.md` 보관할지 삭제할지 결정.
- `docs/PLANNING.md` 기준 Blog(`/blog`)·Notes(`/notes`)·Guestbook(`/guestbook`) 라우트 미착수.
- 홈페이지 포트폴리오 콘텐츠(자기소개, 프로젝트 카드 등) 비어있음.
- 모바일 폭에서 사이드바 Sheet 드로어 열기/닫기 재확인 (이전 세션부터 이월).

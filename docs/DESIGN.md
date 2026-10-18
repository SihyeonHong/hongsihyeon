# 디자인 규칙

이 문서는 미리 정한 디자인 시스템이 아니라, **구현하다 보니 자연스럽게 반복된 패턴**을 뒤늦게 규칙으로 못박아두는 곳이다. 새 화면을 만들 때 여기 있는 건 그대로 따르고, 똑같은 패턴이 또 반복되면 (단, 서로 다른 시점에 독립적으로 만든 코드에서 우연히 일치한 경우에 한해) 이 문서에 추가한다. 한 번만 쓰인 패턴이나 구현마다 제각각인 건 올리지 않는다.

테마 자체의 기반 결정(보더 없음, `--radius: 0.25rem`, 보라 primary, 다크모드 미사용, Pretendard 폰트)은 `AGENTS.md`의 "App-specific decisions"에 이미 있으므로 여기서 반복하지 않는다. 이 문서는 그보다 한 단계 아래, 클래스/컴포넌트 조합 수준의 규칙을 다룬다.

## 색상

- 색은 항상 Tailwind 시맨틱 토큰으로만 쓴다 (`bg-primary`, `text-primary`, `text-muted-foreground`, `text-destructive`, `bg-muted` 등). 보라색이든 뭐든 hex/oklch 값을 컴포넌트에 직접 박아넣지 않는다 — 전부 `globals.css`의 CSS 변수를 거친다.

## 타이포그래피

- **페이지 제목(h1)**: `text-xl font-semibold`. (`/login`, `/signup`, `/admin`에서 독립적으로 동일하게 사용됨)
- **보조/설명 텍스트**: `text-sm text-muted-foreground`.
- **폼 에러 메시지**: `text-sm text-destructive`. (로그인/회원가입/Contact 폼에서 동일하게 `{state?.error && <p className="text-sm text-destructive">{state.error}</p>}` 패턴 반복)
- **본문 안 인라인 링크**: `text-primary underline-offset-4 hover:underline`.

## 레이아웃

- **콘텐츠 페이지 wrapper** (사이드바 안쪽에 들어가는 일반 페이지): `flex w-full flex-col gap-6 p-6 md:p-10`. (홈, `/admin`, `/admin/miniapps`, `/admin/miniapps/memo`에서 반복)
- **인증 페이지(중앙 정렬) wrapper**: `flex flex-1 flex-col items-center justify-center gap-6 p-6`. 위 콘텐츠 wrapper와는 별도 패턴 — 혼용하지 말 것. (`/login`, `/signup`에서 동일)
- **폼 필드 그룹**: `<div className="flex flex-col gap-1.5"><Label htmlFor="x">...</Label><Input id="x" ... /></div>`. (로그인/회원가입/Contact 폼 3곳에서 독립적으로 동일한 형태)

## 컴포넌트 패턴

- **Button을 링크처럼 쓸 때**: `<Button nativeButton={false} render={<Link href="..." />}>`. Base UI `Button`은 기본적으로 네이티브 `<button>`을 렌더링하므로, `nativeButton={false}` 없이 `render`에 `Link`를 넘기면 제대로 동작하지 않는다 — 빠뜨리기 쉬운 gotcha라 규칙으로 남김. (사이드바, `/admin`, `/admin/miniapps` 모두 동일)

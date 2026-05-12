# 📅 KJY Calendar

Windows용 개인 캘린더 데스크톱 앱. Electron + React로 만든 로컬 우선 캘린더로, 점진적으로 Google 캘린더 동기화와 알림 기능을 추가해나가는 바이브코딩 프로젝트입니다.

---

## 스크린샷

| 라이트 모드 | 다크 모드 |
|-------------|-----------|
| ![라이트 모드](docs/screenshots/light-mode.png) | ![다크 모드](docs/screenshots/dark-mode.png) |

**일정 추가 모달**

![일정 추가 모달](docs/screenshots/event-modal.png)

---

## 현재 버전

**v0.1** — 로컬 캘린더 (MVP)

- 로컬 일정 추가 / 수정 / 삭제
- 월간 뷰 + 오늘 일정 사이드바
- 다크모드 토글 (재시작해도 유지)
- SQLite 로컬 DB 저장

---

## 버전 로드맵

| 버전 | 핵심 가치 | 상태 |
|------|-----------|------|
| v0.1 | 로컬 일정 관리 (CRUD + 월간 뷰 + 다크모드) | 🚧 진행 중 |
| v0.2 | Google 캘린더 읽기 전용 동기화 | 예정 |
| v0.3 | Google 캘린더 양방향 동기화 | 예정 |
| v0.4 | 알림 / 리마인더 | 예정 |
| v1.0 | 정식 빌드 (인스톨러 배포) | 예정 |

---

## 기술 스택

| 영역 | 기술 |
|------|------|
| 프레임워크 | [Electron](https://www.electronjs.org/) |
| UI | [React](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) |
| 빌드 | [electron-vite](https://electron-vite.org/) |
| 스타일링 | [Tailwind CSS](https://tailwindcss.com/) |
| 컴포넌트 | [shadcn/ui](https://ui.shadcn.com/) |
| 캘린더 UI | [react-big-calendar](https://jquense.github.io/react-big-calendar/) |
| 로컬 DB | [better-sqlite3](https://github.com/WiseLibs/better-sqlite3) |
| 패키징 | [electron-builder](https://www.electron.build/) |

---

## 프로젝트 구조

```
kjy-260512-calendar/
├── src/
│   ├── main/               # Electron 메인 프로세스
│   │   ├── index.ts        # 앱 진입점, 윈도우 생성
│   │   └── db.ts           # SQLite DB 초기화 및 IPC 핸들러
│   ├── preload/
│   │   └── index.ts        # 렌더러 ↔ 메인 브릿지 (contextBridge)
│   └── renderer/
│       ├── index.html
│       └── src/
│           ├── components/ # UI 컴포넌트
│           │   ├── CalendarView.tsx  # 월간 캘린더 그리드
│           │   ├── EventModal.tsx    # 일정 추가/수정 모달
│           │   ├── Header.tsx        # 상단 네비게이션
│           │   ├── Sidebar.tsx       # 오늘 일정 사이드바
│           │   └── ui/               # shadcn/ui 기본 컴포넌트
│           ├── hooks/
│           │   └── useDarkMode.ts    # 다크모드 상태 관리
│           ├── lib/
│           │   └── eventUtils.ts     # 일정 관련 유틸 함수
│           ├── types/
│           │   └── electron.d.ts     # IPC API 타입 정의
│           └── App.tsx               # 루트 컴포넌트
├── docs/
│   └── prd.md              # 제품 요구사항 문서
├── electron.vite.config.ts
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

---

## DB 스키마

```sql
-- 일정 테이블
CREATE TABLE events (
  id          TEXT PRIMARY KEY,   -- UUID
  title       TEXT NOT NULL,
  description TEXT,
  location    TEXT,
  start_time  TEXT NOT NULL,      -- ISO 8601 형식
  end_time    TEXT NOT NULL,
  all_day     INTEGER DEFAULT 0,  -- 0: 시간 지정, 1: 종일
  created_at  TEXT NOT NULL,
  updated_at  TEXT NOT NULL
);

-- 설정 테이블
CREATE TABLE settings (
  key   TEXT PRIMARY KEY,
  value TEXT
);
-- 예: ('theme', 'dark')
```

---

## 시작하기

### 사전 요구사항

- [Node.js](https://nodejs.org/) 20 이상
- npm (Node.js에 포함)
- Windows 10 / 11

### 설치 및 실행

```bash
# 저장소 클론
git clone <repository-url>
cd kjy-260512-calendar

# 의존성 설치
npm install

# 개발 서버 시작 (핫 리로드 지원)
npm run dev
```

### 빌드

```bash
# TypeScript 타입 체크
npm run typecheck

# 프로덕션 빌드
npm run build
```

---

## 키보드 단축키

| 단축키 | 동작 |
|--------|------|
| `Ctrl + N` | 새 일정 추가 |
| `Ctrl + T` | 오늘로 이동 |

---

## 개발 방식

이 프로젝트는 **바이브코딩** 방식으로 진행됩니다.

- 버전 단위로 점진적 개발 (v0.1 → v0.2 → ...)
- 각 버전은 그 자체로 완성된 앱
- 한 버전을 며칠 실제로 사용해본 뒤 다음 버전 시작
- 자세한 스펙은 [`docs/prd.md`](docs/prd.md) 참고

---

## 라이선스

개인 프로젝트 — 라이선스 미정

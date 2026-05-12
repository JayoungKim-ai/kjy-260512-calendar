# 캘린더 데스크톱앱 PRD

## 1. 개요

### 제품명
(미정 — 추후 결정)

### 목적
Windows 환경에서 사용하는 개인용 캘린더 데스크톱 애플리케이션. 로컬에서 일정을 관리하고, 점진적으로 Google 캘린더 동기화와 알림 기능을 추가한다.

### 개발 전략
**작은 MVP를 빠르게 완성하고, 버전을 올려가며 기능을 추가한다.**
각 버전은 그 자체로 쓸 만한 완성된 앱이어야 한다. 한 버전이 끝나면 며칠 실제로 써보고, 다음 버전을 시작한다.

### 타깃 사용자
- 개발자 본인 (1인 사용자)
- Windows 데스크톱 환경

---

## 2. 기술 스택 (전 버전 공통)

| 영역 | 선택 |
|---|---|
| 프레임워크 | Electron |
| UI 라이브러리 | React + TypeScript |
| 빌드 도구 | Vite (electron-vite 템플릿) |
| 스타일링 | Tailwind CSS |
| 컴포넌트 | shadcn/ui |
| 캘린더 UI | react-big-calendar |
| 로컬 DB | better-sqlite3 |
| 패키징 | electron-builder |

**버전별 추가 의존성**
- v0.2~: `googleapis`, OAuth 처리 라이브러리
- v0.4~: Electron Notification API (내장)

---

## 3. 버전 로드맵

| 버전 | 핵심 가치 | 주요 기능 |
|---|---|---|
| v0.1 | "내가 만든 캘린더로 일정 관리하기" | 로컬 일정 CRUD + 월간 뷰 + 다크모드 |
| v0.2 | "Google 일정도 한 화면에서 보기" | Google 캘린더 읽기 전용 동기화 |
| v0.3 | "내 앱이 Google과 완전히 같이 움직임" | 양방향 동기화 |
| v0.4 | "까먹지 않게 알려주기" | 알림/리마인더 |
| v1.0 | "다른 사람에게도 줄 수 있는 앱" | 빌드, 인스톨러, 다듬기 |

---

## 4. v0.1 — 로컬 캘린더 (진짜 MVP)

### 4.1 목표
**Google 연동 없이도 그 자체로 쓸 만한 캘린더 앱.**
재시작해도 일정이 남아있고, 디자인이 마음에 들어서 매일 켜고 싶은 수준.

### 4.2 기능 명세

#### F1. 일정 CRUD (로컬)
- **추가**: 제목, 시작/종료 시간, 종일 여부, 설명, 위치
- **조회**: 월간 뷰 + 사이드바 오늘 일정
- **수정**: 일정 클릭 → 모달에서 편집
- **삭제**: 모달 내 삭제 버튼 (확인 다이얼로그)

#### F2. 월간 뷰 + 사이드바
- 메인: 월간 캘린더 그리드 (좌우 화살표로 월 이동, "오늘" 버튼)
- 사이드바: 오늘 일정 리스트 (시간순)
- 오늘 날짜 하이라이트
- 일정 있는 날 점 표시

#### F3. 다크모드
- 라이트/다크 토글 버튼
- 설정값을 로컬 DB에 저장 (재시작 후에도 유지)

#### F4. 데이터 영속성
- SQLite에 일정 저장
- 앱 재시작 시 자동 로드

### 4.3 화면 레이아웃

```
┌──────────────────────────────────────────────────┐
│  [<] 2026년 5월 [>] [오늘]        [🌙] [+ 추가]  │
├──────────────────────────┬───────────────────────┤
│                          │                       │
│      월간 캘린더         │   오늘 (5월 12일)     │
│      그리드              │                       │
│                          │   • 09:00 회의        │
│      (날짜/일정 클릭     │   • 14:00 점심        │
│       → 편집 모달)       │   • 19:00 운동        │
│                          │                       │
└──────────────────────────┴───────────────────────┘
```

### 4.4 데이터 구조

```sql
CREATE TABLE events (
  id TEXT PRIMARY KEY,           -- UUID
  title TEXT NOT NULL,
  description TEXT,
  location TEXT,
  start_time TEXT NOT NULL,      -- ISO 8601
  end_time TEXT NOT NULL,
  all_day INTEGER DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE settings (
  key TEXT PRIMARY KEY,
  value TEXT
);
-- 예: ('theme', 'dark')
```

### 4.5 디자인 가이드
- **분위기**: 미니멀, 깔끔, 시각적 노이즈 최소화
- **색상**: 무채색 베이스 + 강조색 1가지 (인디고 추천)
- **폰트**: Pretendard 또는 Inter
- **모서리**: 둥근 모서리 (8px)

### 4.6 v0.1 마일스톤

| 단계 | 내용 | 완료 기준 |
|---|---|---|
| M1 | 프로젝트 세팅 | electron-vite 템플릿 + Tailwind + shadcn/ui, 빈 창에 "Hello Calendar" 표시 |
| M2 | 캘린더 UI (더미 데이터) | react-big-calendar로 월간 뷰 + 사이드바 레이아웃, 하드코딩 일정 표시 |
| M3 | 다크모드 토글 | 라이트/다크 전환, 새로고침해도 유지 (localStorage 임시 사용) |
| M4 | SQLite 연동 | better-sqlite3 설치, IPC로 메인↔렌더러 통신, 더미 데이터를 DB에서 로드 |
| M5 | 일정 추가/수정/삭제 | 모달 UI + DB 저장, 재시작해도 일정 유지 |
| M6 | 다듬기 | 디자인 점검, 빈 상태 처리, 키보드 단축키 (Ctrl+N) |

**v0.1 완성 = 며칠 실제로 써보기.** 불편한 점 메모하고 v0.2 시작.

---

## 5. v0.2 — Google 캘린더 읽기 동기화

### 5.1 목표
Google 캘린더의 일정을 내 앱에서도 볼 수 있게. **읽기 전용**이라 구현 난이도가 양방향보다 훨씬 낮다.

### 5.2 추가 기능
- Google OAuth 2.0 로그인 (refresh token 저장)
- 앱 시작 시 Google 캘린더 이벤트 가져오기
- 수동 동기화 버튼
- Google에서 온 일정은 시각적으로 구분 (예: 색 다르게, "G" 뱃지)
- Google 일정은 이 버전에서는 **읽기 전용** (편집/삭제 불가, 안내 메시지)

### 5.3 데이터 구조 변경
```sql
ALTER TABLE events ADD COLUMN google_id TEXT UNIQUE;
ALTER TABLE events ADD COLUMN source TEXT DEFAULT 'local'; -- 'local' | 'google'
```

### 5.4 사전 준비 (사용자)
- Google Cloud Console에서 프로젝트 생성
- OAuth 2.0 클라이언트 ID 발급 (Desktop app 타입)
- 필요한 스코프: `https://www.googleapis.com/auth/calendar.events.readonly`

### 5.5 마일스톤
- M1: OAuth 로그인 흐름 구현 (Electron + 로컬 서버 콜백)
- M2: refresh token 안전 저장 (keytar 또는 암호화)
- M3: Google 이벤트 가져와서 DB에 저장
- M4: 출처별 시각적 구분 + 읽기 전용 처리
- M5: 수동 동기화 버튼 + 자동 (앱 시작 시)

---

## 6. v0.3 — 양방향 동기화

### 6.1 목표
내 앱에서 추가/수정/삭제한 일정이 Google에도 반영, 그 반대도 가능.

### 6.2 추가 기능
- OAuth 스코프를 `calendar.events` (읽기/쓰기)로 변경
- 로컬 변경 사항을 Google에 푸시
- 충돌 해결 (`updated_at` 비교, 최신 우선)
- 주기적 백그라운드 동기화 (5분마다)
- 동기화 상태 표시 (마지막 동기화 시각)

### 6.3 데이터 구조 변경
```sql
ALTER TABLE events ADD COLUMN sync_status TEXT DEFAULT 'synced';
-- 'synced' | 'pending_create' | 'pending_update' | 'pending_delete'
```

### 6.4 동기화 로직 개요
1. 앱 시작 → 로컬 DB 로드 → 화면 표시
2. 백그라운드에서 Google `events.list` (증분: `updatedMin` 파라미터)
3. 머지:
   - Google에만 있음 → 로컬 추가
   - 로컬 `pending_*` → Google에 푸시
   - 양쪽 수정됨 → `updated_at` 비교, 최신 우선
4. `last_sync` 업데이트

### 6.5 주의사항
- **시간대 처리**: 모든 시간은 UTC로 저장, 표시 시 로컬로 변환
- **오프라인**: 네트워크 끊겨도 로컬 변경은 가능, 복구 시 푸시
- **에러 처리**: API 호출 실패 시 재시도, 사용자에게 알림

---

## 7. v0.4 — 알림/리마인더

### 7.1 목표
설정한 시간에 Windows 알림센터에 일정 알림이 뜸.

### 7.2 추가 기능
- 일정별 알림 설정 (없음 / 10분 전 / 30분 전 / 1시간 전 / 1일 전)
- Electron Notification API로 네이티브 알림
- 알림 클릭 시 앱 열고 해당 일정 표시
- 백그라운드 스케줄러 (앱이 켜져있을 때만)

### 7.3 데이터 구조 변경
```sql
ALTER TABLE events ADD COLUMN reminder_minutes INTEGER;
```

### 7.4 향후 (v0.4+ 고려사항)
- 시스템 트레이 상주 (앱을 닫아도 알림 동작)
- Windows 시작 시 자동 실행

---

## 8. v1.0 — 정식 빌드

### 8.1 목표
다른 PC에 설치해서 쓸 수 있는 완성품.

### 8.2 할 일
- electron-builder 설정
- 앱 아이콘, 이름 결정
- `.exe` 인스톨러 빌드
- 코드 서명 (선택 — Windows Defender 경고 줄이려면 필요)
- README 작성

### 8.3 향후 확장 후보 (v1.0 이후)
- 반복 일정 (주간/월간)
- 일정 검색
- 주간/일간 뷰
- 다중 캘린더 색상 구분
- 카테고리/태그

---

## 9. 공통 비기능 요구사항

- **성능**: 일정 1,000개까지 부드럽게
- **오프라인**: v0.2부터 Google 끊겨도 로컬 동작
- **보안**: refresh token은 keytar(OS 자격 증명 저장소) 사용
- **접근성**: 키보드 단축키 (Ctrl+N: 일정 추가, Ctrl+T: 오늘로 이동)

---

## 10. 바이브코딩 작업 규칙

- 한 번에 한 마일스톤만 진행
- 마일스톤 끝날 때마다 멈추고 확인 → 동작 테스트 → git commit
- 에러 메시지는 그대로 복사해서 전달
- 추측하지 말고 막히면 근본 원인 분석부터
- 새로운 라이브러리/명령어 도입 시 간단한 설명 추가

import Database from 'better-sqlite3'
import { app } from 'electron'
import { join } from 'path'
import { randomUUID } from 'crypto' // Node.js 내장 — uuid 패키지 없이도 UUID 생성 가능

// DB 파일은 앱 데이터 폴더에 저장됨
// Windows 기준: C:\Users\<user>\AppData\Roaming\kjy-calendar\calendar.db
const dbPath = join(app.getPath('userData'), 'calendar.db')
const db = new Database(dbPath)

// WAL 모드: 읽기/쓰기 성능 향상 (SQLite 권장 설정)
db.pragma('journal_mode = WAL')

// 테이블 초기화 — IF NOT EXISTS 이므로 재시작해도 기존 데이터 유지됨
db.exec(`
  CREATE TABLE IF NOT EXISTS events (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    location TEXT,
    start_time TEXT NOT NULL,
    end_time TEXT NOT NULL,
    all_day INTEGER DEFAULT 0,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS settings (
    key TEXT PRIMARY KEY,
    value TEXT
  );
`)

// ── Events ────────────────────────────────────────────────

export interface EventRow {
  id: string
  title: string
  description: string | null
  location: string | null
  start_time: string   // ISO 8601 문자열
  end_time: string
  all_day: number      // SQLite에는 boolean이 없어서 0/1로 저장
  created_at: string
  updated_at: string
}

export function getAllEvents(): EventRow[] {
  return db.prepare('SELECT * FROM events ORDER BY start_time').all() as EventRow[]
}

export function insertEvent(event: Omit<EventRow, 'id' | 'created_at' | 'updated_at'>): EventRow {
  const now = new Date().toISOString()
  const id = randomUUID()
  db.prepare(`
    INSERT INTO events (id, title, description, location, start_time, end_time, all_day, created_at, updated_at)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `).run(id, event.title, event.description, event.location, event.start_time, event.end_time, event.all_day, now, now)
  return db.prepare('SELECT * FROM events WHERE id = ?').get(id) as EventRow
}

export function updateEvent(id: string, data: Omit<EventRow, 'id' | 'created_at' | 'updated_at'>): void {
  const now = new Date().toISOString()
  db.prepare(`
    UPDATE events
    SET title = ?, description = ?, location = ?, start_time = ?, end_time = ?, all_day = ?, updated_at = ?
    WHERE id = ?
  `).run(data.title, data.description, data.location, data.start_time, data.end_time, data.all_day, now, id)
}

export function deleteEvent(id: string): void {
  db.prepare('DELETE FROM events WHERE id = ?').run(id)
}

// ── Settings ──────────────────────────────────────────────

export function getSetting(key: string): string | null {
  const row = db.prepare('SELECT value FROM settings WHERE key = ?').get(key) as { value: string } | undefined
  return row?.value ?? null
}

export function setSetting(key: string, value: string): void {
  db.prepare('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)').run(key, value)
}

// ── 초기 더미 데이터 시드 ─────────────────────────────────
// events 테이블이 비어 있을 때만 샘플 데이터를 삽입 (첫 실행 시 1회만)

export function seedIfEmpty(): void {
  const count = (db.prepare('SELECT COUNT(*) as cnt FROM events').get() as { cnt: number }).cnt
  if (count > 0) return

  const today = new Date()
  const y = today.getFullYear()
  const m = today.getMonth()
  const d = today.getDate()

  const samples = [
    { title: '팀 스탠드업', start_time: new Date(y, m, d, 9, 0).toISOString(), end_time: new Date(y, m, d, 9, 30).toISOString(), all_day: 0, description: '매일 오전 팀 미팅', location: null },
    { title: '점심 약속', start_time: new Date(y, m, d, 12, 30).toISOString(), end_time: new Date(y, m, d, 13, 30).toISOString(), all_day: 0, description: '강남역 스시집', location: null },
    { title: '운동', start_time: new Date(y, m, d, 19, 0).toISOString(), end_time: new Date(y, m, d, 20, 0).toISOString(), all_day: 0, description: null, location: null },
    { title: '프로젝트 리뷰', start_time: new Date(y, m, d + 2, 14, 0).toISOString(), end_time: new Date(y, m, d + 2, 15, 30).toISOString(), all_day: 0, description: 'v0.1 완성 리뷰', location: null },
    { title: '생일 파티', start_time: new Date(y, m, d + 5).toISOString(), end_time: new Date(y, m, d + 5).toISOString(), all_day: 1, description: null, location: null },
  ]

  for (const s of samples) {
    insertEvent(s)
  }
}

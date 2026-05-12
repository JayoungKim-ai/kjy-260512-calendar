import { format } from 'date-fns'
import { ko } from 'date-fns/locale'
import { ChevronLeft, ChevronRight, Moon, Sun } from 'lucide-react'

interface Props {
  date: Date
  isDark: boolean
  onPrev: () => void
  onNext: () => void
  onToday: () => void
  onToggleDark: () => void
  onAddEvent: () => void
}

export default function Header({
  date,
  isDark,
  onPrev,
  onNext,
  onToday,
  onToggleDark,
  onAddEvent
}: Props): JSX.Element {
  return (
    <header className="flex items-center justify-between px-6 py-3 border-b border-border shrink-0">
      {/* 왼쪽: 월 내비게이션 */}
      <div className="flex items-center gap-2">
        <button
          onClick={onPrev}
          className="p-1.5 rounded-md hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
          aria-label="이전 달"
        >
          <ChevronLeft size={18} />
        </button>

        <h1 className="text-lg font-semibold text-foreground w-32 text-center">
          {format(date, 'yyyy년 M월', { locale: ko })}
        </h1>

        <button
          onClick={onNext}
          className="p-1.5 rounded-md hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
          aria-label="다음 달"
        >
          <ChevronRight size={18} />
        </button>

        <button
          onClick={onToday}
          className="ml-2 px-3 py-1 text-sm rounded-md border border-border hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
        >
          오늘
        </button>
      </div>

      {/* 오른쪽: 다크모드 토글 + 추가 버튼 */}
      <div className="flex items-center gap-2">
        {/* 다크모드 토글 — isDark에 따라 아이콘 전환 */}
        <button
          onClick={onToggleDark}
          className="p-1.5 rounded-md hover:bg-accent text-muted-foreground hover:text-foreground transition-colors"
          aria-label={isDark ? '라이트 모드로 전환' : '다크 모드로 전환'}
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        <button
          onClick={onAddEvent}
          className="px-3 py-1.5 text-sm font-medium rounded-md bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
        >
          + 추가
        </button>
      </div>
    </header>
  )
}

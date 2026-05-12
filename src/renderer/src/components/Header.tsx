import { format } from 'date-fns'
import { ko } from 'date-fns/locale'
import { ChevronLeft, ChevronRight } from 'lucide-react'

interface Props {
  date: Date
  onPrev: () => void
  onNext: () => void
  onToday: () => void
}

export default function Header({ date, onPrev, onNext, onToday }: Props): JSX.Element {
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

      {/* 오른쪽: 추후 기능 버튼 자리 (M3에서 다크모드 토글 추가) */}
      <div className="flex items-center gap-2">
        <button
          className="px-3 py-1.5 text-sm font-medium rounded-md bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
          disabled
        >
          + 추가
        </button>
      </div>
    </header>
  )
}

import { useState, useEffect } from 'react'
import { X, Trash2 } from 'lucide-react'
import type { CalendarEvent } from '../data/dummyEvents'

interface Props {
  // event가 있으면 수정 모드, null이면 추가 모드
  event: CalendarEvent | null
  // 날짜 클릭 시 초기 시작 날짜를 채워줌
  initialDate: Date
  onSave: (data: EventFormData) => void
  onDelete: (id: string) => void
  onClose: () => void
}

export interface EventFormData {
  id?: string
  title: string
  startTime: Date
  endTime: Date
  allDay: boolean
  description: string
}

// Date → <input type="datetime-local"> 의 value 형식 변환 (YYYY-MM-DDTHH:mm)
function toDatetimeLocal(date: Date): string {
  const pad = (n: number): string => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`
}

// Date → <input type="date"> 의 value 형식 변환 (YYYY-MM-DD)
function toDateInput(date: Date): string {
  const pad = (n: number): string => String(n).padStart(2, '0')
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`
}

export default function EventModal({ event, initialDate, onSave, onDelete, onClose }: Props): JSX.Element {
  const isEdit = event !== null

  // 초기 시작/종료 시간: 수정이면 기존 값, 추가면 클릭한 날짜 기준
  const defaultStart = event?.start ?? new Date(initialDate.getFullYear(), initialDate.getMonth(), initialDate.getDate(), 9, 0)
  const defaultEnd = event?.end ?? new Date(initialDate.getFullYear(), initialDate.getMonth(), initialDate.getDate(), 10, 0)

  const [title, setTitle] = useState(event?.title ?? '')
  const [allDay, setAllDay] = useState(event?.allDay ?? false)
  const [startValue, setStartValue] = useState(toDatetimeLocal(defaultStart))
  const [endValue, setEndValue] = useState(toDatetimeLocal(defaultEnd))
  const [startDateValue, setStartDateValue] = useState(toDateInput(defaultStart))
  const [endDateValue, setEndDateValue] = useState(toDateInput(defaultEnd))
  const [description, setDescription] = useState(event?.description ?? '')
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [titleError, setTitleError] = useState(false)

  // ESC 키로 닫기
  useEffect(() => {
    const handleKey = (e: KeyboardEvent): void => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [onClose])

  const handleSave = (): void => {
    if (!title.trim()) {
      setTitleError(true)
      return
    }
    const startTime = allDay ? new Date(startDateValue) : new Date(startValue)
    const endTime = allDay ? new Date(endDateValue) : new Date(endValue)
    onSave({
      id: event?.id,
      title: title.trim(),
      startTime,
      endTime,
      allDay,
      description,
    })
  }

  return (
    // 배경 오버레이 — 클릭하면 닫힘
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      onClick={onClose}
    >
      {/* 모달 본체 — 클릭이 오버레이로 전파되지 않도록 stopPropagation */}
      <div
        className="w-full max-w-md bg-background border border-border rounded-xl shadow-xl p-6 mx-4"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 헤더 */}
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold text-foreground">
            {isEdit ? '일정 수정' : '새 일정'}
          </h2>
          <button
            onClick={onClose}
            className="p-1 rounded-md hover:bg-accent text-muted-foreground"
          >
            <X size={18} />
          </button>
        </div>

        <div className="space-y-4">
          {/* 제목 */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              제목 <span className="text-destructive">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => { setTitle(e.target.value); setTitleError(false) }}
              placeholder="일정 제목을 입력하세요"
              className={`w-full px-3 py-2 text-sm rounded-lg border bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-colors ${titleError ? 'border-destructive' : 'border-input'}`}
              autoFocus
            />
            {titleError && <p className="text-xs text-destructive mt-1">제목을 입력해 주세요</p>}
          </div>

          {/* 종일 여부 */}
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={allDay}
              onChange={(e) => setAllDay(e.target.checked)}
              className="w-4 h-4 rounded accent-primary"
            />
            <span className="text-sm text-foreground">종일</span>
          </label>

          {/* 날짜/시간 입력 */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">시작</label>
              {allDay ? (
                <input type="date" value={startDateValue} onChange={(e) => setStartDateValue(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
              ) : (
                <input type="datetime-local" value={startValue} onChange={(e) => setStartValue(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
              )}
            </div>
            <div>
              <label className="block text-xs font-medium text-muted-foreground mb-1">종료</label>
              {allDay ? (
                <input type="date" value={endDateValue} onChange={(e) => setEndDateValue(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
              ) : (
                <input type="datetime-local" value={endValue} onChange={(e) => setEndValue(e.target.value)}
                  className="w-full px-3 py-2 text-sm rounded-lg border border-input bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
              )}
            </div>
          </div>

          {/* 설명 */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">설명</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="설명 (선택)"
              rows={3}
              className="w-full px-3 py-2 text-sm rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary resize-none"
            />
          </div>
        </div>

        {/* 버튼 영역 */}
        <div className="flex items-center justify-between mt-6">
          {/* 삭제 버튼 (수정 모드에서만) */}
          <div>
            {isEdit && !showDeleteConfirm && (
              <button
                onClick={() => setShowDeleteConfirm(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 text-sm text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
              >
                <Trash2 size={15} />
                삭제
              </button>
            )}
            {isEdit && showDeleteConfirm && (
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">정말 삭제할까요?</span>
                <button
                  onClick={() => onDelete(event!.id)}
                  className="px-3 py-1.5 text-sm bg-destructive text-destructive-foreground rounded-lg hover:opacity-90"
                >
                  삭제
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(false)}
                  className="px-3 py-1.5 text-sm border border-border rounded-lg hover:bg-accent"
                >
                  취소
                </button>
              </div>
            )}
          </div>

          {/* 취소 + 저장 */}
          <div className="flex gap-2">
            <button
              onClick={onClose}
              className="px-4 py-1.5 text-sm border border-border rounded-lg hover:bg-accent text-foreground transition-colors"
            >
              취소
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-1.5 text-sm bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-opacity font-medium"
            >
              저장
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

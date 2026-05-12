import { format, isSameDay } from 'date-fns'
import { ko } from 'date-fns/locale'
import { CalendarEvent } from '../data/dummyEvents'

interface Props {
  events: CalendarEvent[]
  today: Date
}

export default function Sidebar({ events, today }: Props): JSX.Element {
  // 오늘 날짜에 해당하는 일정만 필터링 후 시작 시간 순 정렬
  const todayEvents = events
    .filter((e) => isSameDay(e.start, today))
    .sort((a, b) => a.start.getTime() - b.start.getTime())

  return (
    <aside className="w-64 shrink-0 border-l border-border flex flex-col">
      {/* 사이드바 헤더 */}
      <div className="p-4 border-b border-border">
        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">오늘</p>
        <p className="text-lg font-semibold text-foreground mt-0.5">
          {format(today, 'M월 d일 (EEE)', { locale: ko })}
        </p>
      </div>

      {/* 일정 목록 */}
      <div className="flex-1 overflow-y-auto p-4 space-y-2">
        {todayEvents.length === 0 ? (
          <p className="text-sm text-muted-foreground">오늘 일정이 없습니다</p>
        ) : (
          todayEvents.map((event) => (
            <div
              key={event.id}
              className="flex items-start gap-2 p-2 rounded-lg hover:bg-accent transition-colors cursor-default"
            >
              {/* 인디고 색 점 */}
              <span className="mt-1.5 w-2 h-2 rounded-full bg-primary shrink-0" />
              <div>
                {/* 종일 일정이 아닌 경우만 시간 표시 */}
                {!event.allDay && (
                  <p className="text-xs text-muted-foreground">
                    {format(event.start, 'HH:mm')} – {format(event.end, 'HH:mm')}
                  </p>
                )}
                {event.allDay && (
                  <p className="text-xs text-muted-foreground">종일</p>
                )}
                <p className="text-sm font-medium text-foreground leading-tight">{event.title}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </aside>
  )
}

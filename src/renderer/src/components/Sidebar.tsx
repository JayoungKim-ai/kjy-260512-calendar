import { format, isSameDay } from 'date-fns'
import { ko } from 'date-fns/locale'
import { CalendarEvent } from '../data/dummyEvents'

interface Props {
  events: CalendarEvent[]
  today: Date
  onSelectEvent: (event: CalendarEvent) => void
}

export default function Sidebar({ events, today, onSelectEvent }: Props): JSX.Element {
  const todayEvents = events
    .filter((e) => isSameDay(e.start, today))
    .sort((a, b) => a.start.getTime() - b.start.getTime())

  return (
    <aside className="w-64 shrink-0 border-l border-border flex flex-col">
      <div className="p-4 border-b border-border">
        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wide">오늘</p>
        <p className="text-lg font-semibold text-foreground mt-0.5">
          {format(today, 'M월 d일 (EEE)', { locale: ko })}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-1">
        {todayEvents.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-24 text-center">
            <p className="text-sm text-muted-foreground">오늘 일정이 없습니다</p>
            <p className="text-xs text-muted-foreground/60 mt-1">Ctrl+N 으로 추가하세요</p>
          </div>
        ) : (
          todayEvents.map((event) => (
            <button
              key={event.id}
              onClick={() => onSelectEvent(event)}
              className="w-full flex items-start gap-2 p-2 rounded-lg hover:bg-accent transition-colors text-left"
            >
              <span className="mt-1.5 w-2 h-2 rounded-full bg-primary shrink-0" />
              <div className="min-w-0">
                {!event.allDay ? (
                  <p className="text-xs text-muted-foreground">
                    {format(event.start, 'HH:mm')} – {format(event.end, 'HH:mm')}
                  </p>
                ) : (
                  <p className="text-xs text-muted-foreground">종일</p>
                )}
                <p className="text-sm font-medium text-foreground leading-tight truncate">{event.title}</p>
              </div>
            </button>
          ))
        )}
      </div>
    </aside>
  )
}

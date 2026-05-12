import { Calendar, dateFnsLocalizer, Views } from 'react-big-calendar'
import { format, parse, startOfWeek, getDay } from 'date-fns'
import { ko } from 'date-fns/locale'
import 'react-big-calendar/lib/css/react-big-calendar.css'
import { CalendarEvent } from '../data/dummyEvents'

// date-fns 로케일라이저: react-big-calendar에게 날짜 포맷 방법을 알려주는 설정
const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 0 }), // 일요일 시작
  getDay,
  locales: { ko }
})

interface Props {
  events: CalendarEvent[]
  date: Date
  onNavigate: (date: Date) => void
}

export default function CalendarView({ events, date, onNavigate }: Props): JSX.Element {
  return (
    <div className="flex-1 min-h-0 rbc-wrapper">
      <Calendar
        localizer={localizer}
        events={events}
        defaultView={Views.MONTH}
        views={[Views.MONTH]}
        date={date}
        onNavigate={onNavigate}
        // 커스텀 툴바를 App.tsx의 헤더로 대체하므로 내장 툴바는 숨김
        toolbar={false}
        style={{ height: '100%' }}
        // 이벤트 제목 표시 포맷
        formats={{
          dateFormat: 'd',
          dayFormat: (d) => format(d, 'EEE', { locale: ko }),
          weekdayFormat: (d) => format(d, 'EEE', { locale: ko }),
          monthHeaderFormat: (d) => format(d, 'yyyy년 M월', { locale: ko })
        }}
      />
    </div>
  )
}

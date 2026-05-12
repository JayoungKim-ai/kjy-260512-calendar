import { Calendar, dateFnsLocalizer, Views, SlotInfo } from 'react-big-calendar'
import { format, parse, startOfWeek, getDay } from 'date-fns'
import { ko } from 'date-fns/locale'
import 'react-big-calendar/lib/css/react-big-calendar.css'
import { CalendarEvent } from '../data/dummyEvents'

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 0 }),
  getDay,
  locales: { ko }
})

interface Props {
  events: CalendarEvent[]
  date: Date
  onNavigate: (date: Date) => void
  onSelectEvent: (event: CalendarEvent) => void  // 이벤트 클릭
  onSelectSlot: (date: Date) => void             // 빈 날짜 클릭
}

export default function CalendarView({ events, date, onNavigate, onSelectEvent, onSelectSlot }: Props): JSX.Element {
  return (
    <div className="flex-1 min-h-0 rbc-wrapper">
      <Calendar
        localizer={localizer}
        events={events}
        defaultView={Views.MONTH}
        views={[Views.MONTH]}
        date={date}
        onNavigate={onNavigate}
        toolbar={false}
        style={{ height: '100%' }}
        // selectable: true 여야 빈 날짜 클릭 이벤트(onSelectSlot)가 발생함
        selectable
        onSelectEvent={(event) => onSelectEvent(event as CalendarEvent)}
        onSelectSlot={(slot: SlotInfo) => onSelectSlot(slot.start as Date)}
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

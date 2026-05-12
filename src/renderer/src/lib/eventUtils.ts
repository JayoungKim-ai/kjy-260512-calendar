import type { EventRow } from '../../../main/db'
import type { CalendarEvent } from '../data/dummyEvents'

// DB에서 읽어온 EventRow(날짜가 ISO 문자열)를
// react-big-calendar가 사용하는 CalendarEvent(Date 객체)로 변환
export function rowToCalendarEvent(row: EventRow): CalendarEvent {
  return {
    id: row.id,
    title: row.title,
    start: new Date(row.start_time),
    end: new Date(row.end_time),
    allDay: row.all_day === 1,
    description: row.description ?? undefined,
  }
}

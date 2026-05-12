export interface CalendarEvent {
  id: string
  title: string
  start: Date
  end: Date
  allDay?: boolean
  description?: string
}

// 오늘 날짜 기준으로 더미 이벤트 생성 (M4에서 DB로 교체 예정)
const today = new Date()
const y = today.getFullYear()
const m = today.getMonth()

export const dummyEvents: CalendarEvent[] = [
  {
    id: '1',
    title: '팀 스탠드업',
    start: new Date(y, m, today.getDate(), 9, 0),
    end: new Date(y, m, today.getDate(), 9, 30),
    description: '매일 오전 팀 미팅'
  },
  {
    id: '2',
    title: '점심 약속',
    start: new Date(y, m, today.getDate(), 12, 30),
    end: new Date(y, m, today.getDate(), 13, 30),
    description: '강남역 스시집'
  },
  {
    id: '3',
    title: '운동',
    start: new Date(y, m, today.getDate(), 19, 0),
    end: new Date(y, m, today.getDate(), 20, 0)
  },
  {
    id: '4',
    title: '프로젝트 리뷰',
    start: new Date(y, m, today.getDate() + 2, 14, 0),
    end: new Date(y, m, today.getDate() + 2, 15, 30),
    description: 'v0.1 완성 리뷰'
  },
  {
    id: '5',
    title: '생일 파티',
    start: new Date(y, m, today.getDate() + 5),
    end: new Date(y, m, today.getDate() + 5),
    allDay: true
  },
  {
    id: '6',
    title: '코드 리뷰',
    start: new Date(y, m, today.getDate() - 2, 10, 0),
    end: new Date(y, m, today.getDate() - 2, 11, 0)
  }
]

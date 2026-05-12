import { useState, useEffect } from 'react'
import { addMonths, subMonths } from 'date-fns'
import Header from './components/Header'
import CalendarView from './components/CalendarView'
import Sidebar from './components/Sidebar'
import { useDarkMode } from './hooks/useDarkMode'
import { rowToCalendarEvent } from './lib/eventUtils'
import type { CalendarEvent } from './data/dummyEvents'

export default function App(): JSX.Element {
  const [currentDate, setCurrentDate] = useState(new Date())
  const today = new Date()
  const [isDark, toggleDark] = useDarkMode()

  // DB에서 불러온 이벤트 목록
  const [events, setEvents] = useState<CalendarEvent[]>([])

  // 앱 시작 시 DB에서 이벤트를 가져와서 상태에 저장
  useEffect(() => {
    window.electronAPI.getEvents().then((rows) => {
      setEvents(rows.map(rowToCalendarEvent))
    })
  }, [])

  return (
    <div className="h-screen flex flex-col bg-background text-foreground overflow-hidden">
      <Header
        date={currentDate}
        isDark={isDark}
        onPrev={() => setCurrentDate(subMonths(currentDate, 1))}
        onNext={() => setCurrentDate(addMonths(currentDate, 1))}
        onToday={() => setCurrentDate(today)}
        onToggleDark={toggleDark}
      />

      <div className="flex flex-1 min-h-0">
        <CalendarView
          events={events}
          date={currentDate}
          onNavigate={setCurrentDate}
        />
        <Sidebar events={events} today={today} />
      </div>
    </div>
  )
}

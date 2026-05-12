import { useState } from 'react'
import { addMonths, subMonths } from 'date-fns'
import Header from './components/Header'
import CalendarView from './components/CalendarView'
import Sidebar from './components/Sidebar'
import { dummyEvents } from './data/dummyEvents'
import { useDarkMode } from './hooks/useDarkMode'

export default function App(): JSX.Element {
  const [currentDate, setCurrentDate] = useState(new Date())
  const today = new Date()

  // isDark: 현재 다크모드 여부 / toggleDark: 토글 함수
  const [isDark, toggleDark] = useDarkMode()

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
          events={dummyEvents}
          date={currentDate}
          onNavigate={setCurrentDate}
        />
        <Sidebar events={dummyEvents} today={today} />
      </div>
    </div>
  )
}

import { useState } from 'react'
import { addMonths, subMonths } from 'date-fns'
import Header from './components/Header'
import CalendarView from './components/CalendarView'
import Sidebar from './components/Sidebar'
import { dummyEvents } from './data/dummyEvents'

export default function App(): JSX.Element {
  // 현재 캘린더에 표시 중인 날짜 (월 이동에 사용)
  const [currentDate, setCurrentDate] = useState(new Date())
  const today = new Date()

  return (
    // h-screen: 화면 전체 높이 사용 / overflow-hidden: 스크롤바 방지
    <div className="h-screen flex flex-col bg-background text-foreground overflow-hidden">
      <Header
        date={currentDate}
        onPrev={() => setCurrentDate(subMonths(currentDate, 1))}
        onNext={() => setCurrentDate(addMonths(currentDate, 1))}
        onToday={() => setCurrentDate(today)}
      />

      {/* 메인 콘텐츠: 캘린더(좌) + 사이드바(우) */}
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

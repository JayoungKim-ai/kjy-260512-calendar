import { useState, useEffect, useCallback } from 'react'
import { addMonths, subMonths } from 'date-fns'
import Header from './components/Header'
import CalendarView from './components/CalendarView'
import Sidebar from './components/Sidebar'
import EventModal, { EventFormData } from './components/EventModal'
import { useDarkMode } from './hooks/useDarkMode'
import { rowToCalendarEvent } from './lib/eventUtils'
import type { CalendarEvent } from './data/dummyEvents'

export default function App(): JSX.Element {
  const [currentDate, setCurrentDate] = useState(new Date())
  const today = new Date()
  const [isDark, toggleDark] = useDarkMode()
  const [events, setEvents] = useState<CalendarEvent[]>([])

  // 모달 상태
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null) // null = 새 일정
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())

  // DB에서 이벤트를 불러와 상태 갱신하는 함수
  const loadEvents = useCallback(async () => {
    const rows = await window.electronAPI.getEvents()
    setEvents(rows.map(rowToCalendarEvent))
  }, [])

  useEffect(() => {
    loadEvents()
  }, [loadEvents])

  // Ctrl+N: 메인 프로세스가 before-input-event로 가로채서 이 채널로 신호를 보냄
  useEffect(() => {
    window.electronAPI.onNewEvent(() => openNewModal())
  }, [])

  // 모달 열기: 새 일정 (날짜 클릭 또는 + 버튼)
  const openNewModal = (date: Date = today): void => {
    setSelectedEvent(null)
    setSelectedDate(date)
    setModalOpen(true)
  }

  // 모달 열기: 기존 일정 수정 (이벤트 클릭)
  const openEditModal = (event: CalendarEvent): void => {
    setSelectedEvent(event)
    setSelectedDate(event.start)
    setModalOpen(true)
  }

  const closeModal = (): void => setModalOpen(false)

  // 저장 (추가 or 수정)
  const handleSave = async (data: EventFormData): Promise<void> => {
    const payload = {
      title: data.title,
      description: data.description || null,
      location: null,
      start_time: data.startTime.toISOString(),
      end_time: data.endTime.toISOString(),
      all_day: data.allDay ? 1 : 0,
    }

    if (data.id) {
      await window.electronAPI.updateEvent(data.id, payload)
    } else {
      await window.electronAPI.insertEvent(payload)
    }

    await loadEvents() // DB 반영 후 화면 갱신
    closeModal()
  }

  // 삭제
  const handleDelete = async (id: string): Promise<void> => {
    await window.electronAPI.deleteEvent(id)
    await loadEvents()
    closeModal()
  }

  return (
    <div className="h-screen flex flex-col bg-background text-foreground overflow-hidden">
      <Header
        date={currentDate}
        isDark={isDark}
        onPrev={() => setCurrentDate(subMonths(currentDate, 1))}
        onNext={() => setCurrentDate(addMonths(currentDate, 1))}
        onToday={() => setCurrentDate(today)}
        onToggleDark={toggleDark}
        onAddEvent={() => openNewModal()}
      />

      <div className="flex flex-1 min-h-0">
        <CalendarView
          events={events}
          date={currentDate}
          onNavigate={setCurrentDate}
          onSelectEvent={openEditModal}
          onSelectSlot={openNewModal}
        />
        <Sidebar events={events} today={today} onSelectEvent={openEditModal} />
      </div>

      {/* 모달: modalOpen일 때만 렌더링 */}
      {modalOpen && (
        <EventModal
          event={selectedEvent}
          initialDate={selectedDate}
          onSave={handleSave}
          onDelete={handleDelete}
          onClose={closeModal}
        />
      )}
    </div>
  )
}

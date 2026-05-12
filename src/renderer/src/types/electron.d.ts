import type { EventRow } from '../../../main/db'

type EventInput = Omit<EventRow, 'id' | 'created_at' | 'updated_at'>

declare global {
  interface Window {
    electronAPI: {
      getEvents: () => Promise<EventRow[]>
      insertEvent: (data: EventInput) => Promise<EventRow>
      updateEvent: (id: string, data: EventInput) => Promise<void>
      deleteEvent: (id: string) => Promise<void>
      getSetting: (key: string) => Promise<string | null>
      setSetting: (key: string, value: string) => Promise<void>
      onNewEvent: (callback: () => void) => void
    }
  }
}

export {}

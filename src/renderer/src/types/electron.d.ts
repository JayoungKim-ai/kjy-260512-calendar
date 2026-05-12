import type { EventRow } from '../../../main/db'

// window.electronAPI 의 타입 선언
// 이 파일 덕분에 렌더러 코드에서 window.electronAPI.xxx() 호출 시 자동완성이 됨
declare global {
  interface Window {
    electronAPI: {
      getEvents: () => Promise<EventRow[]>
      getSetting: (key: string) => Promise<string | null>
      setSetting: (key: string, value: string) => Promise<void>
    }
  }
}

export {}

import { contextBridge, ipcRenderer } from 'electron'
import type { EventRow } from '../main/db'

type EventInput = Omit<EventRow, 'id' | 'created_at' | 'updated_at'>

contextBridge.exposeInMainWorld('electronAPI', {
  // 조회
  getEvents: () => ipcRenderer.invoke('events:getAll'),
  // 추가
  insertEvent: (data: EventInput) => ipcRenderer.invoke('events:insert', data),
  // 수정
  updateEvent: (id: string, data: EventInput) => ipcRenderer.invoke('events:update', id, data),
  // 삭제
  deleteEvent: (id: string) => ipcRenderer.invoke('events:delete', id),
  // 설정
  getSetting: (key: string) => ipcRenderer.invoke('settings:get', key),
  setSetting: (key: string, value: string) => ipcRenderer.invoke('settings:set', key, value),
  // 단축키: 메인 프로세스가 Ctrl+N을 가로채서 이 채널로 신호를 보냄
  onNewEvent: (callback: () => void) => ipcRenderer.on('shortcut:new-event', callback),
})

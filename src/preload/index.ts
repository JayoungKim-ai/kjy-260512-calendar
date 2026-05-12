import { contextBridge, ipcRenderer } from 'electron'

// 렌더러(React)에서 window.electronAPI.xxx() 형태로 호출 가능하게 노출
// ipcRenderer.invoke: 메인 프로세스의 ipcMain.handle에 메시지를 보내고 응답을 기다림
contextBridge.exposeInMainWorld('electronAPI', {
  // 모든 이벤트 조회
  getEvents: () => ipcRenderer.invoke('events:getAll'),
  // 설정값 조회
  getSetting: (key: string) => ipcRenderer.invoke('settings:get', key),
  // 설정값 저장
  setSetting: (key: string, value: string) => ipcRenderer.invoke('settings:set', key, value),
})

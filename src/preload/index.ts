import { contextBridge } from 'electron'
import { electronAPI } from '@electron-toolkit/preload'

// 렌더러(React)에서 window.electron 으로 안전하게 Electron API에 접근 가능하게 해줌
if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('electron', electronAPI)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (contextIsolation 꺼진 경우 — 개발 환경에서만 해당)
  window.electron = electronAPI
}

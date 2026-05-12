import { resolve } from 'path'
import { defineConfig, externalizeDepsPlugin } from 'electron-vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  main: {
    plugins: [externalizeDepsPlugin()]
  },
  preload: {
    plugins: [externalizeDepsPlugin()]
  },
  renderer: {
    server: {
      // 포트를 고정해야 localStorage 데이터가 재시작 후에도 유지됨
      // (localStorage는 origin = 프로토콜+호스트+포트 기준으로 저장됨)
      port: 5173,
      strictPort: false // 5173이 사용 중이면 다음 포트로 이동 (강제 실패 방지)
    },
    resolve: {
      alias: {
        '@renderer': resolve('src/renderer/src')
      }
    },
    plugins: [react()]
  }
})

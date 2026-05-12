import { useState, useEffect } from 'react'

const SETTING_KEY = 'theme'

function applyTheme(isDark: boolean): void {
  const root = document.documentElement
  if (isDark) {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
}

export function useDarkMode(): [boolean, () => void] {
  const [isDark, setIsDark] = useState<boolean>(false)
  // loaded: DB에서 초기값을 불러왔는지 여부
  // false인 동안에는 DB에 저장하지 않아서 덮어쓰기 방지
  const [loaded, setLoaded] = useState<boolean>(false)

  // 앱 시작 시 DB에서 저장된 테마를 1회 불러옴
  useEffect(() => {
    window.electronAPI.getSetting(SETTING_KEY).then((saved) => {
      const dark =
        saved !== null
          ? saved === 'dark'
          : window.matchMedia('(prefers-color-scheme: dark)').matches
      setIsDark(dark)
      applyTheme(dark)
      setLoaded(true) // 이제부터 변경 사항을 DB에 저장해도 안전
    })
  }, [])

  // loaded가 true가 된 이후부터만 변경 시 DB에 저장
  useEffect(() => {
    if (!loaded) return
    applyTheme(isDark)
    window.electronAPI.setSetting(SETTING_KEY, isDark ? 'dark' : 'light')
  }, [isDark, loaded])

  const toggle = (): void => setIsDark((prev) => !prev)

  return [isDark, toggle]
}

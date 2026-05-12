import { useState, useEffect } from 'react'

// localStorage에 저장할 키 이름
const STORAGE_KEY = 'theme'

export function useDarkMode(): [boolean, () => void] {
  // localStorage에 저장된 값으로 초기 상태 결정
  // 저장된 값이 없으면 시스템 다크모드 설정을 따름
  const [isDark, setIsDark] = useState<boolean>(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved !== null) return saved === 'dark'
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  })

  useEffect(() => {
    // Tailwind의 darkMode: 'class' 방식 → <html> 요소에 'dark' 클래스를 붙이면 다크모드 활성화
    const root = document.documentElement
    if (isDark) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    // 설정을 localStorage에 저장 (앱 재시작 후에도 유지)
    localStorage.setItem(STORAGE_KEY, isDark ? 'dark' : 'light')
  }, [isDark])

  const toggle = (): void => setIsDark((prev) => !prev)

  return [isDark, toggle]
}

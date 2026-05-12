import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// cn() = Tailwind 클래스명 충돌 없이 합치는 유틸 함수
// 예: cn("p-4", condition && "bg-red-500") → 조건부 클래스 처리
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

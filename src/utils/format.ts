/**
 * 텍스트를 지정된 길이로 자르고 말줄임표를 추가합니다
 */
export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return `${text.slice(0, maxLength)}...`;
}

/**
 * 현재 시간 기준으로 타임스탬프를 생성합니다
 */
export function generateTimestamp(): string {
  return '방금';
}

/**
 * 고유 ID를 생성합니다
 */
export function generateId(prefix: string = ''): string {
  return `${prefix}${Date.now()}`;
}

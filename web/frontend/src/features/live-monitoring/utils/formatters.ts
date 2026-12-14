export function formatDuration(seconds: number) {
  const total = Math.max(0, Math.floor(seconds))

  const hours = Math.floor(total / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  const remainingSeconds = total % 60

  return [
    hours,
    minutes,
    remainingSeconds,
  ]
    .map((value) => String(value).padStart(2, '0'))
    .join(':')
}

export function formatTime(timestamp: string) {
  const date = new Date(timestamp)

  if (Number.isNaN(date.getTime())) {
    return 'Unknown time'
  }

  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    timeZone: 'Asia/Ho_Chi_Minh',
  }).format(date)
}

export function formatLatency(milliseconds: number) {
  if (milliseconds <= 0) {
    return '—'
  }

  return `${(milliseconds / 1000).toFixed(2)}s`
}

export function formatConfidence(confidence: number) {
  return `${(confidence * 100).toFixed(0)}%`
}

export function formatSegmentId(segmentId: string) {
  const match = segmentId.match(/SEG-(\d+)$/)

  return match
    ? `SEG-${match[1]}`
    : segmentId
}
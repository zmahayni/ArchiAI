// Mode labels and UI constants

export const MODES = {
  TUTOR: 'tutor',
  DESIGN: 'design',
} as const

export type Mode = (typeof MODES)[keyof typeof MODES]

// Curated tutor questions
export const TUTOR_QUESTIONS = [
  'Design a URL shortening service like bit.ly',
  'Design a news feed system like Twitter/X',
  'Design a video streaming platform like YouTube',
  'Design a ride-sharing service like Uber',
  'Design a distributed key-value store',
  'Design a rate limiter',
  'Design a notification system',
  'Design a web crawler',
  'Design a chat system like WhatsApp',
  'Design a file storage system like Dropbox',
]

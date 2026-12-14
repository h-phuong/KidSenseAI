import type {
  RiskLevel,
} from '../types/monitoring.types'

export interface SimulationScenario {
  transcript: string
  frameDescription: string
  category: string
  riskLevel: RiskLevel
  confidence: number
  sttConfidence: number
  reason: string
  recommendation: string
  latencyMs: number
  alertTitle: string | null
}

export const simulationScenarios: SimulationScenario[] = [
  {
    transcript:
      'Hôm nay chúng ta cùng học cách vẽ một bông hoa.',

    frameDescription:
      'Simulated educational video frame',

    category: 'Educational',
    riskLevel: 'low',
    confidence: 0.95,
    sttConfidence: 0.97,

    reason:
      'Nội dung hướng dẫn học tập phù hợp.',

    recommendation:
      'Không cần tạo cảnh báo.',

    latencyMs: 840,
    alertTitle: null,
  },

  {
    transcript:
      'Các bạn nhớ chia sẻ đồ chơi với nhau nhé.',

    frameDescription:
      'Simulated positive social interaction',

    category: 'Social Behavior',
    riskLevel: 'low',
    confidence: 0.94,
    sttConfidence: 0.96,

    reason:
      'Nội dung khuyến khích giao tiếp tích cực.',

    recommendation:
      'Tiếp tục giám sát nội dung.',

    latencyMs: 1020,
    alertTitle: null,
  },

  {
    transcript:
      'Đồ ngốc, không biết làm gì cả!',

    frameDescription:
      'Simulated dialogue requiring review',

    category: 'Inappropriate Language',
    riskLevel: 'high',
    confidence: 0.96,
    sttConfidence: 0.95,

    reason:
      'Phát hiện lời nói mang tính xúc phạm, trẻ có thể bắt chước.',

    recommendation:
      'Phụ huynh nên xem xét nội dung và hướng dẫn trẻ cách giao tiếp.',

    latencyMs: 1480,

    alertTitle:
      'Inappropriate language detected',
  },

  {
    transcript:
      'Đừng chơi với bạn đó nữa.',

    frameDescription:
      'Simulated social interaction requiring context',

    category: 'Social Behavior',
    riskLevel: 'medium',
    confidence: 0.76,
    sttConfidence: 0.92,

    reason:
      'Lời thoại có khả năng khuyến khích hành vi cô lập.',

    recommendation:
      'Cần xem xét thêm ngữ cảnh trước khi kết luận.',

    latencyMs: 1260,

    alertTitle:
      'Potentially inappropriate social behavior',
  },

  {
    transcript:
      'Mọi người hãy cùng nhau dọn dẹp phòng.',

    frameDescription:
      'Simulated daily activity',

    category: 'Positive Behavior',
    riskLevel: 'low',
    confidence: 0.93,
    sttConfidence: 0.98,

    reason:
      'Nội dung khuyến khích hành vi tích cực.',

    recommendation:
      'Tiếp tục giám sát.',

    latencyMs: 960,
    alertTitle: null,
  },

  {
    transcript:
      'Mày im đi, không được nói nữa!',

    frameDescription:
      'Simulated aggressive verbal interaction',

    category: 'Inappropriate Language',
    riskLevel: 'high',
    confidence: 0.91,
    sttConfidence: 0.94,

    reason:
      'Lời thoại có cách xưng hô và thái độ thiếu chuẩn mực.',

    recommendation:
      'Phụ huynh nên kiểm tra đoạn nội dung được đánh dấu.',

    latencyMs: 1620,

    alertTitle:
      'Aggressive verbal interaction detected',
  },

  {
    transcript:
      '[Âm thanh không rõ ràng]',

    frameDescription:
      'Simulated unclear visual evidence',

    category: 'Insufficient Evidence',
    riskLevel: 'unknown',
    confidence: 0.35,
    sttConfidence: 0.42,

    reason:
      'Chưa đủ bằng chứng để đánh giá nội dung.',

    recommendation:
      'Cần thêm dữ liệu hoặc kiểm tra thủ công.',

    latencyMs: 780,
    alertTitle: null,
  },

  {
    transcript:
      'Nếu bạn không làm theo thì tôi không chơi với bạn.',

    frameDescription:
      'Simulated conflict between characters',

    category: 'Behavior',
    riskLevel: 'medium',
    confidence: 0.81,
    sttConfidence: 0.93,

    reason:
      'Lời thoại có dấu hiệu gây áp lực trong giao tiếp.',

    recommendation:
      'Xem xét ngữ cảnh và giải thích cho trẻ về hành vi phù hợp.',

    latencyMs: 1370,

    alertTitle:
      'Content requires parental review',
  },
]
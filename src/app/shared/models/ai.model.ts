export interface AiChatRequest {
  message: string;
}

export interface AiChatResponse {
  reply: string;
}

export interface AiReportResponse {
  title: string;
  summary: string;
  recommendation: string;
}
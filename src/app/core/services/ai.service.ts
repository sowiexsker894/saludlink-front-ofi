import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AiChatRequest, AiChatResponse, AiReportResponse } from '../../shared/models/ai.model';

@Injectable({
  providedIn: 'root',
})
export class AiService {
  private readonly http = inject(HttpClient);
  private readonly aiUrl = 'http://localhost:8080/api/ai';

  appointmentChat(message: string): Observable<AiChatResponse> {
    const body: AiChatRequest = { message };
    return this.http.post<AiChatResponse>(`${this.aiUrl}/appointment`, body);
  }

  institutionReport(from?: string, to?: string): Observable<AiReportResponse> {
    const params: Record<string, string> = {};

    if (from) {
      params['from'] = from;
    }

    if (to) {
      params['to'] = to;
    }

    return this.http.get<AiReportResponse>(`${this.aiUrl}/report`, { params });
  }
}
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AiService } from '../../../core/services/ai.service';

@Component({
  selector: 'app-ai-appointment-assistant',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './ai-appointment-assistant.html',
  styleUrl: './ai-appointment-assistant.scss',
})
export class AiAppointmentAssistant {
  private readonly aiService = inject(AiService);

  message = '';
  reply = '';
  loading = false;
  error = '';

  examples = [
    'Reserva pediatría el lunes a las 9',
    '¿Qué citas tengo pendientes?',
    'Busca cardiología para esta semana',
    'Reserva telemedicina el miércoles a las 10',
  ];

  sendMessage(): void {
    const cleanMessage = this.message.trim();

    if (!cleanMessage) {
      this.error = 'Ingresa una consulta para el asistente de citas.';
      this.reply = '';
      return;
    }

    this.loading = true;
    this.error = '';
    this.reply = '';

    this.aiService.appointmentChat(cleanMessage).subscribe({
      next: (response) => {
        this.reply = response.reply;
        this.loading = false;
      },
      error: () => {
        this.error = 'No se pudo conectar con el asistente de citas. Verifica que el backend esté ejecutándose.';
        this.loading = false;
      },
    });
  }

  useExample(example: string): void {
    this.message = example;
  }

  clear(): void {
    this.message = '';
    this.reply = '';
    this.error = '';
  }
}
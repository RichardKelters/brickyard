import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly apiStatus = signal('checking...');

  constructor() {
    inject(HttpClient).get<{ status: string }>('/api/status').subscribe({
      next: (response) => this.apiStatus.set(response.status),
      error: () => this.apiStatus.set('unavailable')
    });
  }
}

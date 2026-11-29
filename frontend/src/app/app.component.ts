import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { catchError, of } from 'rxjs';
import { API_BASE_URL, apiUrl } from './core/api-config';

@Component({
  selector: 'lm-root',
  standalone: true,
  imports: [CommonModule],
  template: `
<div class="app-shell"><aside class="sidebar"><div class="brand"><span class="brand-mark">L</span><span>LittleMind</span></div><p class="nav-label">WORKSPACE</p><a class="nav-item active">▦ <span>Overview</span></a><a class="nav-item">♧ <span>My Class</span></a><a class="nav-item">＋ <span>Quick Log</span></a><a class="nav-item">♡ <span>Food & Nutrition</span></a><a class="nav-item">▤ <span>Reports</span></a><div class="sidebar-note">Small observations.<br>Meaningful growth.</div></aside>
<main class="main"><header class="topbar"><div><span class="eyebrow">EARLY YEARS • SCHOOL WORKSPACE</span><h1>Good morning</h1><p class="muted">A calm space to notice, support and celebrate every child.</p></div><div class="avatar">LM</div></header>
<section class="welcome"><div><span class="pill">YOUR CLASSROOM, AT A GLANCE</span><h2>Every little step matters.</h2><p>Capture everyday observations, connect with families, and support joyful learning.</p></div><div class="illustration" aria-hidden="true">✿</div></section>
<section class="grid"><article class="panel"><span class="metric-label">API STATUS</span><strong class="metric">{{apiStatus}}</strong><p class="muted">Spring Boot service connection</p></article><article class="panel"><span class="metric-label">CLASSROOMS</span><strong class="metric">—</strong><p class="muted">Classroom API is not yet implemented</p></article><article class="panel"><span class="metric-label">OBSERVATIONS</span><strong class="metric">—</strong><p class="muted">Observation API is not yet implemented</p></article></section>
<section class="panel next"><div><span class="metric-label">GETTING STARTED</span><h3>Connect your school workspace</h3><p class="muted">The API health check is connected. Sign-in, school membership, consent and role permissions must be implemented before child records can be loaded.</p></div><span class="status-dot">● Secure by design</span></section><footer>LittleMind is an educational observation and family-engagement tool, not a diagnostic service.</footer></main></div>`
})
export class AppComponent {
  private readonly http = inject(HttpClient);
  apiStatus = 'Checking…';

  constructor() {
    if (!API_BASE_URL && window.location.hostname.endsWith('.vercel.app')) {
      this.apiStatus = 'Backend URL not configured';
      return;
    }

    this.http.get<{ status: string }>(apiUrl('/api/v1/health')).pipe(
      catchError(() => of({ status: 'Unavailable' }))
    ).subscribe(response => {
      this.apiStatus = response.status === 'UP' ? 'Connected' : response.status;
    });
  }
}

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'lm-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="demo-banner">
      <span class="demo-dot"></span>
      DEMO MODE · Sample data only · Backend disconnected
    </div>

    <div class="app-shell">
      <aside class="sidebar">
        <div class="brand"><span class="brand-mark">L</span><span>LittleMind</span></div>
        <p class="nav-label">WORKSPACE</p>
        <a class="nav-item active"><span class="nav-icon">▦</span><span>Overview</span></a>
        <a class="nav-item"><span class="nav-icon">♧</span><span>My Class</span></a>
        <a class="nav-item"><span class="nav-icon">＋</span><span>Quick Log</span></a>
        <a class="nav-item"><span class="nav-icon">♡</span><span>Food & Nutrition</span></a>
        <a class="nav-item"><span class="nav-icon">▤</span><span>Reports</span></a>
        <div class="sidebar-note">Small observations.<br>Meaningful growth.</div>
      </aside>

      <main class="main">
        <header class="topbar">
          <div>
            <span class="eyebrow">EARLY YEARS · SCHOOL WORKSPACE</span>
            <h1>Good morning!</h1>
            <p class="muted">A calm space to notice, support and celebrate every child.</p>
          </div>
          <div class="topbar-right">
            <span class="demo-chip">Preview workspace</span>
            <div class="avatar">LM</div>
          </div>
        </header>

        <section class="welcome">
          <div>
            <span class="pill">YOUR CLASSROOM, AT A GLANCE</span>
            <h2>Every little step matters.</h2>
            <p>Capture everyday observations, connect with families, and support joyful learning.</p>
          </div>
          <div class="illustration" aria-hidden="true">✿</div>
        </section>

        <section class="section-heading">
          <div><h2>Today at a glance</h2><p class="muted">Illustrative classroom snapshot</p></div>
          <span class="date-label">MONDAY · DEMO WEEK</span>
        </section>

        <section class="grid">
          <article class="panel stat-card">
            <span class="metric-label">CHILDREN IN THIS DEMO</span>
            <strong class="metric">24</strong>
            <p class="trend">Across 3 classroom groups</p>
          </article>
          <article class="panel stat-card">
            <span class="metric-label">OBSERVATIONS THIS WEEK</span>
            <strong class="metric">18</strong>
            <p class="trend">12 learning · 6 wellbeing</p>
          </article>
          <article class="panel stat-card">
            <span class="metric-label">CLASSROOM GROUPS</span>
            <strong class="metric">3</strong>
            <p class="trend">Toddlers · Explorers · Discoverers</p>
          </article>
        </section>

        <section class="content-grid">
          <article class="panel activity-panel">
            <div class="panel-heading"><div><h3>Recent observations</h3><p class="muted">Fictional examples for preview only</p></div><span class="subtle-link">View all →</span></div>
            <div class="observation" *ngFor="let item of observations">
              <div class="child-avatar" [ngClass]="item.tone">{{ item.initials }}</div>
              <div class="observation-copy">
                <strong>{{ item.title }}</strong>
                <p>{{ item.description }}</p>
                <span class="observation-meta">{{ item.group }} · {{ item.when }}</span>
              </div>
              <span class="tag" [ngClass]="item.tagTone">{{ item.tag }}</span>
            </div>
          </article>

          <article class="panel side-panel">
            <div class="panel-heading"><div><h3>Quick actions</h3><p class="muted">Explore the demo workspace</p></div></div>
            <div class="quick-action"><span class="action-icon blue">＋</span><div><strong>Log an observation</strong><p>Add a learning moment</p></div><span>›</span></div>
            <div class="quick-action"><span class="action-icon peach">♡</span><div><strong>Wellbeing note</strong><p>Record a daily check-in</p></div><span>›</span></div>
            <div class="quick-action"><span class="action-icon green">▤</span><div><strong>View class report</strong><p>Explore sample insights</p></div><span>›</span></div>
            <div class="demo-note"><strong>Preview environment</strong><p>These records are illustrative and are not connected to a school, child, or database.</p></div>
          </article>
        </section>

        <footer>LittleMind supports educational observation and family engagement. It is not a diagnostic service.</footer>
      </main>
    </div>
  `
})
export class AppComponent {
  readonly observations = [
    { initials: 'A.K.', title: 'Explored a new building activity', description: 'Enjoyed stacking blocks and trying different shapes with a friend.', group: 'Explorers', when: 'Today · 9:15 AM', tag: 'Learning', tone: 'tone-blue', tagTone: 'tag-blue' },
    { initials: 'R.M.', title: 'Joined the morning circle', description: 'Listened to the story and shared an idea with the group.', group: 'Toddlers', when: 'Today · 8:50 AM', tag: 'Social', tone: 'tone-peach', tagTone: 'tag-peach' },
    { initials: 'S.D.', title: 'Tried a new fruit at snack time', description: 'Showed curiosity and described the taste in their own words.', group: 'Discoverers', when: 'Yesterday · 11:30 AM', tag: 'Wellbeing', tone: 'tone-green', tagTone: 'tag-green' }
  ];
}

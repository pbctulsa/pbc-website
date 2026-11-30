import { Component, OnDestroy, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { upcomingChristmasEvents } from './christmas-events';

@Component({
  selector: 'app-christmas-events',
  standalone: true,
  imports: [RouterLink],
  template: `
    @if (events().length) {
      <section class="page-section christmas-events" aria-labelledby="christmas-title">
        <div class="section-inner">
          <p class="eyebrow">Celebrate the coming of our Savior</p>
          <h2 id="christmas-title">Upcoming Christmas Events</h2>
          <div class="christmas-grid">
            @for (event of events(); track event.id) {
              <article class="christmas-card">
                <p class="eyebrow">{{ event.date }}</p>
                <h3>{{ event.title }}</h3>
                <p class="theme">{{ event.theme }}</p>
                <p><strong>{{ event.time }}</strong></p>
                <p>{{ event.venue }}<br>{{ event.address }}</p>
                @if (event.notice) { <p class="notice">{{ event.notice }}</p> }
                <p>{{ event.description }}</p>
                <details>
                  <summary>View program</summary>
                  <ol>
                    @for (item of event.program; track item) { <li>{{ item }}</li> }
                  </ol>
                </details>
              </article>
            }
          </div>
          <a class="events-link" routerLink="/events">All church events</a>
        </div>
      </section>
    }
  `,
  styles: [`
    :host { display: block; }
    .christmas-events { background: var(--color-surface); }
    h2, h3 { color: var(--color-blue-900); font-family: var(--font-serif); line-height: 1.15; }
    h2 { font-size: clamp(2rem, 4vw, 3rem); margin: 0 0 1.5rem; }
    h3 { font-size: 1.8rem; margin: 0 0 .65rem; }
    .christmas-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.25rem; align-items: start; }
    .christmas-card { background: var(--color-white); border: 1px solid var(--color-border); border-top: 4px solid var(--color-red-700); border-radius: .6rem; padding: clamp(1rem, 3vw, 2rem); box-shadow: var(--shadow-soft); }
    .theme { color: var(--color-muted); font-style: italic; }
    .notice { color: var(--color-red-700); font-weight: 800; }
    summary { cursor: pointer; font-weight: 700; color: var(--color-blue-900); }
    li { margin: .5rem 0; }
    .events-link { display: inline-block; margin-top: 1.25rem; font-weight: 700; color: var(--color-red-700); }
    @media (max-width: 760px) { .christmas-grid { grid-template-columns: 1fr; } }
  `]
})
export class ChristmasEventsComponent implements OnDestroy {
  protected readonly events = signal(upcomingChristmasEvents());
  private readonly timer = setInterval(() => this.events.set(upcomingChristmasEvents()), 1000);
  ngOnDestroy(): void { clearInterval(this.timer); }
}

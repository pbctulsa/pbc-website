import { Component, OnDestroy, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { upcomingChristmasEvents } from './christmas-events';

@Component({
  selector: 'app-christmas-events',
  standalone: true,
  imports: [RouterLink],
  template: `
    @if (active(); as event) {
      <section class="christmas-carousel" aria-label="Upcoming Christmas events">
        <div class="banner">
          <a routerLink="/events" [fragment]="event.id" [attr.aria-label]="'View details for ' + event.title">
            <img [src]="image(event.id)" [alt]="event.title + ' — ' + event.theme + '. ' + event.date + ', ' + event.time + ', ' + event.venue + '. ' + event.notice" width="1648" height="928">
          </a>
          @if (events().length > 1) {
            <button class="arrow previous" type="button" aria-label="Previous event" (click)="move(-1)">&#10094;</button>
            <button class="arrow next" type="button" aria-label="Next event" (click)="move(1)">&#10095;</button>
          }
        </div>
        <div class="controls">
          <a class="button-link" routerLink="/events" [fragment]="event.id">View Event Details</a>
          @if (events().length > 1) {
            <div class="dots">
              @for (item of events(); track item.id; let i = $index) {
                <button type="button" [class.selected]="item.id === event.id" [attr.aria-label]="'Show ' + item.title" [attr.aria-pressed]="item.id === event.id" (click)="select(i)"></button>
              }
              <button class="pause" type="button" (click)="paused.set(!paused())">{{ paused() ? 'Play' : 'Pause' }}</button>
            </div>
          }
          <a class="all" routerLink="/events">All events</a>
        </div>
      </section>
    }
  `,
  styles: [`
    :host { display: block; }
    .christmas-carousel { background: #101b2b; color: white; }
    .banner { position: relative; max-width: 1440px; margin: auto; }
    .banner a, img { display: block; width: 100%; }
    img { height: auto; aspect-ratio: 1648 / 928; object-fit: contain; }
    .arrow { position: absolute; top: 50%; transform: translateY(-50%); border: 1px solid #ffffff80; border-radius: 50%; background: #0009; color: white; width: 2.75rem; height: 2.75rem; cursor: pointer; }
    .previous { left: .75rem; } .next { right: .75rem; }
    .controls { display: flex; align-items: center; justify-content: center; gap: 1.25rem; flex-wrap: wrap; padding: 1rem; }
    .dots { display: flex; align-items: center; gap: .5rem; }
    .dots button:not(.pause) { width: 1rem; height: 1rem; border-radius: 50%; border: 1px solid white; background: transparent; cursor: pointer; }
    .dots button.selected { background: white; }
    .pause { background: transparent; color: white; border: 1px solid #ffffff80; border-radius: .3rem; padding: .35rem .65rem; cursor: pointer; }
    .all { color: white; }
    @media(max-width: 600px) { .arrow { width: 2rem; height: 2rem; } .controls { gap: .75rem; } }
  `]
})
export class ChristmasEventsComponent implements OnDestroy {
  protected readonly events = signal(upcomingChristmasEvents());
  protected readonly index = signal(0);
  protected readonly paused = signal(typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches);
  protected readonly active = computed(() => this.events()[this.index() % Math.max(1, this.events().length)]);
  private readonly expiryTimer = setInterval(() => {
    const next = upcomingChristmasEvents();
    if (next.length !== this.events().length) {
      this.events.set(next);
      this.index.set(0);
    }
  }, 1000);
  private readonly slideTimer = setInterval(() => {
    if (!this.paused() && this.events().length > 1) this.move(1);
  }, 8000);
  protected image(id: string): string {
    return id === 'christmas-thangkou' ? '/images/christmas-thangkou.png' : '/images/joint-christmas-carol-fellowship.png';
  }
  protected move(delta: number): void {
    const count = this.events().length;
    if (count) this.index.set((this.index() + delta + count) % count);
  }
  protected select(index: number): void { this.index.set(index); }
  ngOnDestroy(): void { clearInterval(this.expiryTimer); clearInterval(this.slideTimer); }
}

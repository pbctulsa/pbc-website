import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'events',
    loadComponent: () => import('./features/events/events.component').then(m => m.EventsComponent),
    title: 'Upcoming Events | PBC'
  },
  {
    path: 'events/mission-outreach',
    loadComponent: () => import('./features/events/outreach.component').then(m => m.OutreachComponent),
    title: 'Mission Outreach — Free Lunch & Clothes | PBC'
  },
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then((m) => m.HomeComponent),
    title: 'Home | PBC'
  },
  {
    path: 'christmas',
    loadComponent: () => import('./features/christmas/christmas.component').then((m) => m.ChristmasComponent),
    title: 'Christmas & New Year Celebration | PBC'
  },
  {
    path: 'jubilee',
    redirectTo: '',
    pathMatch: 'full'
  },
  {
    path: 'songbook',
    loadComponent: () => import('./features/songbook/songbook.component').then((m) => m.SongbookComponent),
    title: 'Songbook | PBC'
  },
  {
    path: 'songbook/privacy',
    redirectTo: 'songbookapp/privacy',
    pathMatch: 'full'
  },
  {
    path: 'songbook/:id',
    loadComponent: () => import('./features/songbook/song-detail/song-detail.component').then((m) => m.SongDetailComponent),
    title: 'Song Detail | PBC'
  },
  {
    path: 'songs',
    redirectTo: 'songbook',
    pathMatch: 'full'
  },
  {
    path: 'staff',
    redirectTo: 'about/staff',
    pathMatch: 'full'
  },
  {
    path: 'about/staff',
    loadComponent: () => import('./features/staff/staff.component').then((m) => m.StaffComponent),
    title: 'Staff | PBC'
  },
  {
    path: 'about/staff/:id',
    loadComponent: () => import('./features/staff/staff-detail/staff-detail.component').then((m) => m.StaffDetailComponent),
    title: 'Staff Profile | PBC'
  },
  {
    path: 'about/bylaws',
    loadComponent: () => import('./features/bylaws/bylaws.component').then((m) => m.BylawsComponent),
    title: 'Bylaws | PBC'
  },
  {
    path: 'ministries',
    loadComponent: () => import('./features/ministries/ministries.component').then((m) => m.MinistriesComponent),
    title: 'Ministries | PBC'
  },
  {
    path: 'ministries/youth',
    redirectTo: 'ministries/khanglai',
    pathMatch: 'full'
  },
  {
    path: 'ministries/:slug',
    loadComponent: () => import('./features/ministries/ministries.component').then((m) => m.MinistriesComponent),
    title: 'Ministry | PBC'
  },
  {
    path: 'about',
    loadComponent: () => import('./features/about/about.component').then((m) => m.AboutComponent),
    title: 'About | PBC'
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact.component').then((m) => m.ContactComponent),
    title: 'Contact | PBC'
  },
  {
    path: 'privacy',
    redirectTo: 'songbookapp/privacy',
    pathMatch: 'full'
  },
  {
    path: 'songbookapp',
    loadComponent: () => import('./features/songbook-app/songbook-app.component').then((m) => m.SongbookAppComponent),
    title: 'PBC Songbook App'
  },
  {
    path: 'songbookapp/privacy',
    loadComponent: () => import('./features/privacy/privacy.component').then((m) => m.PrivacyComponent),
    title: 'Privacy Policy | PBC Songbook App'
  },
  {
    path: 'bibleapp/privacy',
    loadComponent: () => import('./features/bible-app-privacy/bible-app-privacy.component').then((m) => m.BibleAppPrivacyComponent),
    title: 'Privacy Policy | PBC Thadou Kuki Bible'
  },
  {
    path: 'sermons',
    loadComponent: () => import('./features/sermons/sermons.component').then((m) => m.SermonsComponent),
    title: 'Sermons | PBC'
  },
  {
    path: '**',
    redirectTo: ''
  }
];

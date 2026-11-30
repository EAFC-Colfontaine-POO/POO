import { Injectable, signal, effect } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  readonly theme = signal<'dark' | 'light'>('dark');

  constructor() {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('poo_studio_theme') as 'dark' | 'light' | null;
      if (savedTheme === 'light' || savedTheme === 'dark') {
        this.theme.set(savedTheme);
      }
    }

    effect(() => {
      const current = this.theme();
      if (typeof document !== 'undefined') {
        document.body.className = `theme-${current}`;
        document.documentElement.setAttribute('data-theme', current);
        localStorage.setItem('poo_studio_theme', current);
      }
    });
  }

  toggleTheme(): void {
    this.theme.update(t => t === 'dark' ? 'light' : 'dark');
  }
}

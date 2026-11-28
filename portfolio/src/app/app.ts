import { DOCUMENT, Component, computed, effect, inject, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { CONTENT, Lang } from './content';

const read = (key: string): string | null => {
  try { return localStorage.getItem(key); } catch { return null; }
};
const save = (key: string, value: string): void => {
  try { localStorage.setItem(key, value); } catch { /* sin almacenamiento */ }
};

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  private readonly document = inject(DOCUMENT);
  private readonly title = inject(Title);

  // Por defecto: inglés y modo claro
  readonly lang = signal<Lang>(read('lang') === 'es' ? 'es' : 'en');
  readonly dark = signal(read('theme') === 'dark');
  readonly t = computed(() => CONTENT[this.lang()]);

  constructor() {
    effect(() => {
      this.document.documentElement.lang = this.lang();
      this.title.setTitle(this.t().title);
    });
    effect(() => {
      this.document.documentElement.dataset['theme'] = this.dark() ? 'dark' : 'light';
    });
  }

  toggleLang(): void {
    this.lang.update((l) => (l === 'en' ? 'es' : 'en'));
    save('lang', this.lang());
  }

  toggleTheme(): void {
    this.dark.update((d) => !d);
    save('theme', this.dark() ? 'dark' : 'light');
  }
}

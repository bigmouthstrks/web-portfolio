import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  const render = async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  };

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({ imports: [App] }).compileComponents();
  });

  it('starts in English and light mode', async () => {
    const { el } = await render();
    expect(el.querySelector('h1')?.textContent).toContain('Software engineer.');
    expect(document.documentElement.lang).toBe('en');
    expect(document.documentElement.dataset['theme']).toBe('light');
    expect(el.querySelectorAll('.job').length).toBe(6);
  });

  it('switches language and theme, and remembers both', async () => {
    const { fixture, el } = await render();
    const [lang, theme] = Array.from(el.querySelectorAll<HTMLButtonElement>('.toggles button'));
    lang.click();
    theme.click();
    await fixture.whenStable();
    expect(el.querySelector('h1')?.textContent).toContain('Ingeniero de software.');
    expect(document.documentElement.lang).toBe('es');
    expect(document.documentElement.dataset['theme']).toBe('dark');
    expect(localStorage.getItem('lang')).toBe('es');
    expect(localStorage.getItem('theme')).toBe('dark');
  });
});

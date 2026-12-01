import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have the 'portfolio-website' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('portfolio-website');
  });

  it('should render title', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Tawsif Kamal');
  });

  it('serves a responsive portrait with AVIF, WebP and JPEG candidates', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    const portrait = compiled.querySelector<HTMLImageElement>('picture > .profile-image');
    const sources = Array.from(portrait?.parentElement?.querySelectorAll('source') ?? []);

    expect(sources.map((source) => source.getAttribute('type'))).toEqual(['image/avif', 'image/webp']);
    for (const [element, extension] of [[sources[0], 'avif'], [sources[1], 'webp'], [portrait, 'jpeg']] as const) {
      expect(element?.getAttribute('srcset')).toBe(
        `assets/images/profile-250.${extension} 250w, assets/images/profile-500.${extension} 500w`,
      );
      expect(element?.getAttribute('sizes')).toBe('250px');
    }
    expect(portrait?.getAttribute('src')).toBe('assets/images/profile-250.jpeg');
    expect(portrait?.getAttribute('width')).toBe('250');
    expect(portrait?.getAttribute('height')).toBe('300');
    expect(portrait?.getAttribute('alt')).toBe('Portrait of Tawsif Kamal');
    expect(portrait?.getAttribute('fetchpriority')).toBe('high');
  });
});

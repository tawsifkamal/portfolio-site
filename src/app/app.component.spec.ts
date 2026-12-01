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

  it('shows only the linked Portfolio Site project', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    const cards = compiled.querySelectorAll('#PROJECTS .project-card');
    expect(cards.length).toBe(1);
    expect(cards[0].matches('a[href="https://github.com/tawsifkamal/portfolio-site"]')).toBe(true);
    expect(cards[0].querySelector('h2')?.textContent).toBe('Portfolio Site');
    expect(cards[0].querySelector('.project-link')?.textContent).toContain('View Project');
  });

  it('names social links and provides an alternative for the profile photo', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;

    expect(Array.from(compiled.querySelectorAll('.profile-icons a'), (link) =>
      link.getAttribute('aria-label')
    )).toEqual(['YouTube', 'LinkedIn', 'GitHub', 'Medium']);
    expect(compiled.querySelector('.profile-image')?.getAttribute('alt')).toBe('Tawsif Kamal');
    expect(compiled.querySelector('img:not([alt])')).toBeNull();
  });
});

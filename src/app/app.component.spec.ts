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

  for (const isSmall of [false, true]) {
    it(`renders a sequential heading outline on ${isSmall ? 'mobile' : 'desktop'}`, () => {
      const fixture = TestBed.createComponent(AppComponent);
      fixture.componentInstance.screen.isSmall = isSmall;
      fixture.detectChanges();
      const compiled = fixture.nativeElement as HTMLElement;
      const headings = Array.from(compiled.querySelectorAll('h1, h2, h3, h4, h5, h6'));

      expect(headings.map(heading => `${heading.tagName} ${heading.textContent?.trim()}`)).toEqual([
        'H1 Tawsif Kamal',
        'H2 Experience',
        'H2 Projects',
        'H3 DevBox CLI',
        'H3 LLM Orchestrator',
        'H3 Portfolio Site',
        'H2 Articles',
      ]);
      expect(headings[1].classList.contains('cdk-visually-hidden')).toBe(!isSmall);
    });
  }
});

import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NavigationComponent } from './navigation.component';

describe('NavigationComponent', () => {
  let component: NavigationComponent;
  let fixture: ComponentFixture<NavigationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NavigationComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(NavigationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('uses native buttons and emits the section on activation', () => {
    const nav = fixture.nativeElement as HTMLElement;
    const buttons = Array.from(nav.querySelectorAll('button[type="button"]'));
    const selections: string[] = [];
    component.sectionChangeEvent.subscribe(section => selections.push(section));

    expect(buttons.map(button => button.textContent?.trim())).toEqual(['ABOUT', 'EXPERIENCE', 'PROJECTS']);
    expect(nav.querySelector('[aria-current="location"]')).toBe(buttons[0]);
    for (const button of [buttons[1], buttons[2], buttons[0]]) {
      (button as HTMLButtonElement).click();
      fixture.detectChanges();
      expect(nav.querySelector('[aria-current="location"]')).toBe(button);
    }
    expect(selections).toEqual(['EXPERIENCE', 'PROJECTS', 'ABOUT']);
  });
});

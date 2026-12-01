import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WorkExperienceCardComponent } from './work-experience-card.component';

describe('ProjectCardComponent', () => {
  let component: WorkExperienceCardComponent;
  let fixture: ComponentFixture<WorkExperienceCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WorkExperienceCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(WorkExperienceCardComponent);
    component = fixture.componentInstance;
    component.workExperience = {
      role: 'Test Role',
      company: 'Test Company',
      dateWorked: '2023',
      description: 'Test Description',
      skills: ['Test Skill'],
      logoSrc: 'test.png',
      additionalInfo: 'Test Info'
    };
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows additional information below the role in the small layout', () => {
    component.screen.isSmall = true;
    component.screen.isMedium = false;
    component.screen.isLarge = false;
    fixture.detectChanges();
    const card = fixture.nativeElement as HTMLElement;

    expect(card.querySelector('.role + .additional-info')?.textContent).toBe('Test Info');
    expect(card.querySelector('.logo')?.getAttribute('alt')).toBe('Test Company logo');

    component.workExperience = { ...component.workExperience, additionalInfo: undefined };
    fixture.detectChanges();
    expect(card.querySelector('.additional-info')).toBeNull();
  });

  it('keeps additional information and the logo alternative in the large layout', () => {
    component.screen.isSmall = false;
    component.screen.isMedium = false;
    component.screen.isLarge = true;
    fixture.detectChanges();
    const card = fixture.nativeElement as HTMLElement;

    expect(card.querySelector('.additional-info')?.textContent).toBe('Test Info');
    expect(card.querySelector('.left-section .logo')?.getAttribute('alt')).toBe('Test Company logo');
  });
});

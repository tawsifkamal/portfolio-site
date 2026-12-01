import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProjectCardComponent } from './project-card.component';

describe('ProjectCardComponent', () => {
  let component: ProjectCardComponent;
  let fixture: ComponentFixture<ProjectCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProjectCardComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ProjectCardComponent);
    component = fixture.componentInstance;
    component.project = {
      name: 'Test Project',
      description: 'Test Description',
      imageUrl: 'test.jpg',
      skills: ['Test Skill'],
      link: 'http://test.com'
    };
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders the link icon when there is a destination', () => {
    component.project = { ...component.project, linkIconSrc: 'icon.png' };
    fixture.detectChanges();
    const card = fixture.nativeElement as HTMLElement;
    expect(card.querySelector('a')?.getAttribute('href')).toBe('http://test.com');
    expect(card.querySelector('.img-wrapper img')?.getAttribute('alt')).toBe('Test Project preview');
    expect(card.querySelector('a .icon')?.getAttribute('alt')).toBe('');
  });
});

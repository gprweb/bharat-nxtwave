import { ComponentFixture, TestBed } from '@angular/core/testing';
import { GovernmentGrants } from './government-grants';

describe('GovernmentGrants', () => {
  let component: GovernmentGrants;
  let fixture: ComponentFixture<GovernmentGrants>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GovernmentGrants],
    }).compileComponents();

    fixture = TestBed.createComponent(GovernmentGrants);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

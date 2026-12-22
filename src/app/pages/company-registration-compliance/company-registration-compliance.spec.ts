import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CompanyRegistrationCompliance } from './company-registration-compliance';

describe('CompanyRegistrationCompliance', () => {
  let component: CompanyRegistrationCompliance;
  let fixture: ComponentFixture<CompanyRegistrationCompliance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CompanyRegistrationCompliance],
    }).compileComponents();

    fixture = TestBed.createComponent(CompanyRegistrationCompliance);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

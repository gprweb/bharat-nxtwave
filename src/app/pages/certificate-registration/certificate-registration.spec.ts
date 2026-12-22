import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CertificateRegistration } from './certificate-registration';

describe('CertificateRegistration', () => {
  let component: CertificateRegistration;
  let fixture: ComponentFixture<CertificateRegistration>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CertificateRegistration],
    }).compileComponents();

    fixture = TestBed.createComponent(CertificateRegistration);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

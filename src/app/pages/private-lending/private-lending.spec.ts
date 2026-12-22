import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PrivateLending } from './private-lending';

describe('PrivateLending', () => {
  let component: PrivateLending;
  let fixture: ComponentFixture<PrivateLending>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PrivateLending],
    }).compileComponents();

    fixture = TestBed.createComponent(PrivateLending);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

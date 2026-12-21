import { TestBed } from '@angular/core/testing';
import { GoogleReviews } from './google-reviews';

describe('GoogleReviews', () => {
  let service: GoogleReviews;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GoogleReviews);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});

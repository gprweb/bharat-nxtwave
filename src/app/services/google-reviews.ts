
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface GoogleReviewsResponse {
  success: boolean;
  message: string;
  reviews: object[];
}

export interface CustomerReview {
  name: string;
  rating: number;
  review: string;
  submittedAt?: string;
}

@Injectable({
  providedIn: 'root'
})
export class GoogleReviews {
  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:5021/api/GoogleReviews';

  private googleSheetUrl =
    'https://script.google.com/macros/s/AKfycbx2fjRgFrXNawKTexhp9Sia_a0WqybK7hI3LNgn96h-MvkSB1FtAqCTHz2_a2ik3y8R/exec';

  // Existing Google Reviews API
  getReviews(): Observable<GoogleReviewsResponse> {
    return this.http.get<GoogleReviewsResponse>(this.apiUrl);
  }

  // Fetch approved customer reviews
  getCustomerReviews(): Promise<CustomerReview[]> {
    return fetch(this.googleSheetUrl)
      .then(response => {
        if (!response.ok) {
          throw new Error('Unable to fetch customer reviews.');
        }

        return response.json();
      })
      .then(data => {
        if (!Array.isArray(data)) {
          throw new Error('Invalid customer reviews response.');
        }

        return data as CustomerReview[];
      });
  }

  // Submit customer review
  submitCustomerReview(data: {
    name: string;
    email?: string;
    rating: number;
    review: string;
  }): Observable<any> {
    return this.http.post(
      this.googleSheetUrl,
      {
        type: 'review',
        ...data
      },
      {
        headers: {
          'Content-Type': 'text/plain'
        }
      }
    );
  }
}

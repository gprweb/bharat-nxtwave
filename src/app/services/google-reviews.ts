
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface GoogleReviewsResponse {
  success: boolean;
  message: string;
  reviews: object[];
}

@Injectable({
  providedIn: 'root'
})
export class GoogleReviews {
  private http = inject(HttpClient);

  private apiUrl = 'http://localhost:5021/api/GoogleReviews';

  getReviews(): Observable<GoogleReviewsResponse> {
    return this.http.get<GoogleReviewsResponse>(this.apiUrl);
  }
}

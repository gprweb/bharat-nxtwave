
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GoogleReviews } from '../../services/google-reviews';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {

  private googleReviewsService = inject(GoogleReviews);
  private http = inject(HttpClient);

  isSubmitting = false;

  ngOnInit(): void {
    this.googleReviewsService.getReviews().subscribe({
      next: (response) => {
        console.log('BACKEND CONNECTED:', response);
      },
      error: (error) => {
        console.error('BACKEND CONNECTION ERROR:', error);
      }
    });
  }

  onSubmit(event: Event): void {
    event.preventDefault();

    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);

    const enquiry = {
      name: formData.get('name')?.toString() || '',
      email: formData.get('email')?.toString() || '',
      phone: formData.get('phone')?.toString() || '',
      subject: formData.get('subject')?.toString() || '',
      message: formData.get('message')?.toString() || ''
    };

    this.isSubmitting = true;

    this.http.post(
      'https://judy-removal-highlights-midlands.trycloudflare.com/api/ContactEnquiries',
      enquiry
    ).subscribe({
      next: (response: any) => {
        alert(response.message);
        form.reset();
        this.isSubmitting = false;
      },
      error: (error) => {
        console.error('CONTACT API ERROR:', error);

        alert(
          error.error?.message ||
          'Unable to submit your enquiry. Please try again.'
        );

        this.isSubmitting = false;
      }
    });
  }

}

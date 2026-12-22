import {
  Component,
  OnInit,
  inject,
  ChangeDetectorRef
} from '@angular/core';

import { RouterLink } from '@angular/router';

import {
  GoogleReviews,
  CustomerReview
} from '../../services/google-reviews';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {

  private googleReviewsService = inject(GoogleReviews);
  private cdr = inject(ChangeDetectorRef);

  isSubmitting = false;

  // Customer reviews
  customerReviews: CustomerReview[] = [];
  isReviewSubmitting = false;
  reviewMessage = '';

  ngOnInit(): void {

    // Existing backend Google Reviews
    this.googleReviewsService.getReviews().subscribe({
      next: (response) => {
        console.log('BACKEND CONNECTED:', response);
      },
      error: (error) => {
        console.error('BACKEND CONNECTION ERROR:', error);
      }
    });

    // Load approved customer reviews
    this.loadCustomerReviews();
  }

  // Load approved reviews from Google Sheets
  async loadCustomerReviews(): Promise<void> {

    try {

      const reviews =
        await this.googleReviewsService.getCustomerReviews();

      this.customerReviews = Array.isArray(reviews)
        ? reviews
        : [];

      console.log(
        'CUSTOMER REVIEWS LOADED:',
        this.customerReviews
      );

    } catch (error) {

      console.error('CUSTOMER REVIEWS ERROR:', error);

      this.customerReviews = [];

    } finally {

      this.cdr.detectChanges();

    }
  }

  // Submit customer review
  async onReviewSubmit(event: Event): Promise<void> {

    event.preventDefault();

    const form = event.target as HTMLFormElement;
    const formData = new FormData(form);

    const reviewData = {
      name: formData.get('reviewName')?.toString().trim() || '',
      email: formData.get('reviewEmail')?.toString().trim() || '',
      rating: Number(formData.get('rating')),
      review: formData.get('reviewText')?.toString().trim() || ''
    };

    if (
      !reviewData.name ||
      !reviewData.review ||
      !Number.isInteger(reviewData.rating) ||
      reviewData.rating < 1 ||
      reviewData.rating > 5
    ) {

      this.reviewMessage =
        'Please complete all required fields and select a valid rating.';

      return;
    }

    this.isReviewSubmitting = true;
    this.reviewMessage = '';

    try {

      await fetch(
        'https://script.google.com/macros/s/AKfycbx2fjRgFrXNawKTexhp9Sia_a0WqybK7hI3LNgn96h-MvkSB1FtAqCTHz2_a2ik3y8R/exec',
        {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8'
          },
          body: JSON.stringify({
            type: 'review',
            ...reviewData
          })
        }
      );

      this.reviewMessage =
        'Thank you! Your review has been submitted for approval.';

      form.reset();

    } catch (error) {

      console.error('REVIEW SUBMISSION ERROR:', error);

      this.reviewMessage =
        'Unable to submit your review. Please try again.';

    } finally {

      this.isReviewSubmitting = false;

    }
  }

  // Existing contact form
  async onSubmit(event: Event): Promise<void> {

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

    try {

      await fetch(
        'https://script.google.com/macros/s/AKfycbx2fjRgFrXNawKTexhp9Sia_a0WqybK7hI3LNgn96h-MvkSB1FtAqCTHz2_a2ik3y8R/exec',
        {
          method: 'POST',
          mode: 'no-cors',
          headers: {
            'Content-Type': 'text/plain;charset=utf-8'
          },
          body: JSON.stringify(enquiry)
        }
      );

      alert(
        'Enquiry sent. Please check your Google Sheet to confirm it was received.'
      );

      form.reset();

    } catch (error) {

      console.error('CONTACT FORM ERROR:', error);

      alert('Unable to send your enquiry. Please try again.');

    } finally {

      this.isSubmitting = false;

    }
  }

  scrollToContact(): void {

    document.getElementById('contact')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });

  }

}
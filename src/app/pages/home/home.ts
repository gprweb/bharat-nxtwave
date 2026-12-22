
import { Component, OnInit, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GoogleReviews } from '../../services/google-reviews';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink],
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home implements OnInit {

  private googleReviewsService = inject(GoogleReviews);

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

      alert('Enquiry sent. Please check your Google Sheet to confirm it was received.');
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

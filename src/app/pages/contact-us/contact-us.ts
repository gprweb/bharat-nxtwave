
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './contact-us.html',
  styleUrl: './contact-us.css'
})
export class ContactUs {

  isSubmitting = false;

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

      alert('Enquiry submitted. Please check your Google Sheet to confirm receipt.');
      form.reset();

    } catch (error) {
      console.error('CONTACT FORM ERROR:', error);
      alert('Unable to submit your enquiry. Please try again.');

    } finally {
      this.isSubmitting = false;
    }
  }
}

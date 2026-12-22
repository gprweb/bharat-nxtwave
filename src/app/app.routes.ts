
import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { PrivacyPolicy } from './pages/privacy-policy/privacy-policy';
import { TermsAndConditions } from './pages/terms-and-conditions/terms-and-conditions';
import { AboutUs } from './pages/about-us/about-us';
import { OurServices } from './pages/our-services/our-services';
import { Blogs } from './pages/blogs/blogs';
import { CompanyRegistrationCompliance } from './pages/company-registration-compliance/company-registration-compliance';
import { CertificateRegistration } from './pages/certificate-registration/certificate-registration';
import { GovernmentGrants } from './pages/government-grants/government-grants';
import { PrivateLending } from './pages/private-lending/private-lending';
import { DigitalMarketing } from './pages/digital-marketing/digital-marketing';
import { ContactUs } from './pages/contact-us/contact-us';

export const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'privacy-policy',
    component: PrivacyPolicy
  },
  {
    path: 'terms-and-conditions',
    component: TermsAndConditions
  },
  { path: 'about-us', 
    component: AboutUs 
  },
  { path: 'our-services', 
    component: OurServices 
  },
  { path: 'blogs', 
    component: Blogs 
  },
  {
  path: 'company-registration-compliance',
  component: CompanyRegistrationCompliance
},
{
  path: 'certificate-registration',
  component: CertificateRegistration
},
{
  path: 'government-grants',
  component: GovernmentGrants
},
{
  path: 'private-lending',
  component: PrivateLending
},
{
  path: 'digital-marketing',
  component: DigitalMarketing
},
{
  path: 'contact-us',
  component: ContactUs
},
  {
    path: '**',
    redirectTo: ''
  }
];

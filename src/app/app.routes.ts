
import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { PrivacyPolicy } from './pages/privacy-policy/privacy-policy';
import { TermsAndConditions } from './pages/terms-and-conditions/terms-and-conditions';
import { AboutUs } from './pages/about-us/about-us';
import { OurServices } from './pages/our-services/our-services';
import { Blogs } from './pages/blogs/blogs';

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
    path: '**',
    redirectTo: ''
  }
];

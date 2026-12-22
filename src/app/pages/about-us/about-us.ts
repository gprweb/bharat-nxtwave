import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-about-us',
  standalone: true,
  imports: [RouterLink],
  styleUrl: './about-us.css',
  templateUrl: './about-us.html',
})
export class AboutUs {}
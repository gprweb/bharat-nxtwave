
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

  isMenuOpen = false;
  isServicesOpen = false;

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;

    if (!this.isMenuOpen) {
      this.isServicesOpen = false;
    }
  }

  closeMenu(): void {
    this.isMenuOpen = false;
    this.isServicesOpen = false;
  }

  toggleServicesMenu(): void {
    this.isServicesOpen = !this.isServicesOpen;
  }

  openServicesMenu(): void {
    this.isServicesOpen = true;
  }

  closeServicesMenu(): void {
    this.isServicesOpen = false;
  }
}

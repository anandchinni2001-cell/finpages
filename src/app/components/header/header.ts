import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';



@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  constructor(private router: Router) {}



isMenuOpen = false;

openMenu() {
  this.isMenuOpen = true;
}

closeMenu() {
  this.isMenuOpen = false;
}



    goToServices() {
    this.router.navigate(['/services']);
  }
    goToAbout() {
    this.router.navigate(['/about']);
  }
    goToPricing() {
    this.router.navigate(['/pricing']);
  }
  activeSection: string = 'home';

  setActive(section: string) {
    this.activeSection = section;
  }
}



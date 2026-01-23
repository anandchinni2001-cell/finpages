import { Component, OnInit, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {

  formData = {
    name: '',
    email: '',
    message: ''
  };
isMenuOpen = false;

toggleMenu(): void {
  this.isMenuOpen = !this.isMenuOpen;
}

closeMenu(): void {
  this.isMenuOpen = false;
}

navigateAndClose(page: string, section: string | null = null): void {
  this.navigateTo(page, section);
  this.closeMenu();
}


  ngOnInit(): void {
    this.reveal();
  }

  // ✅ Page Navigation
  navigateTo(page: string, section: string | null = null): void {
    document.querySelectorAll('.page').forEach(p =>
      p.classList.remove('active')
    );

    const targetPage = document.getElementById(page + '-page');
    if (targetPage) {
      targetPage.classList.add('active');

      document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if ((link as HTMLElement).dataset['page'] === page) {
          link.classList.add('active');
        }
      });

      window.scrollTo({ top: 0, behavior: 'smooth' });

      if (section) {
        setTimeout(() => {
          const sectionEl = document.getElementById(section);
          sectionEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 400);
      }
    }
  }

  // ✅ Scroll reveal animation
  reveal(): void {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => {
      const windowHeight = window.innerHeight;
      const elementTop = el.getBoundingClientRect().top;
      if (elementTop < windowHeight - 150) {
        el.classList.add('active');
      }
    });
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.reveal();

    const header = document.querySelector('header') as HTMLElement;
    if (!header) return;

    if (window.pageYOffset > 100) {
      header.style.background = 'rgba(10,10,10,0.95)';
      header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.5)';
    } else {
      header.style.background = 'rgba(10,10,10,0.8)';
      header.style.boxShadow = 'none';
    }
  }

  // ✅ Contact Form
  handleSubmit(): void {
    alert('Thank you for your message! We will get back to you soon.');
    console.log(this.formData);
    this.formData = { name: '', email: '', message: '' };
  }
}

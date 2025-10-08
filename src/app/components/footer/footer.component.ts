import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss'],
  animations: [
    trigger('hoverScale', [
      transition(':enter', [
        animate('0.3s ease-out', style({ scale: 1.1, transform: 'translateY(-2px)' }))
      ])
    ])
  ]
})
export class FooterComponent {
  socialLinks = [
    { name: 'linkedin', href: 'https://www.linkedin.com/in/dhieb-tarak-03b192258/', color: 'hover:text-blue-400' },
    { name: 'github', href: 'https://github.com/dhiebtarak', color: 'hover:text-gray-300' },
    { name: 'mail', href: 'mailto:tarak.dhieb.job@gmail.com', color: 'hover:text-red-400' }
  ];

  quickLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Services', href: '#services' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' }
  ];

  scrollToSection(href: string) {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
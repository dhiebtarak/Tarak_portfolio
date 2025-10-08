import { Component, AfterViewInit, ElementRef, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormBuilder } from '@angular/forms';
import { trigger, transition, style, animate } from '@angular/animations';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, LucideAngularModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
  animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('0.8s ease-out')
      ])
    ]),
    trigger('slideInLeft', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(-50px)' }),
        animate('0.8s 0.2s ease-out')
      ])
    ]),
    trigger('slideInRight', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(50px)' }),
        animate('0.8s 0.4s ease-out')
      ])
    ]),
    trigger('buttonHover', [
      transition(':enter', [
        animate('0.3s ease-out', style({ scale: 1.02 }))
      ])
    ])
  ]
})
export class ContactComponent implements AfterViewInit, OnDestroy {
  form: FormGroup;
  focusedField = '';
  inView = false;

  socialLinks = [
    { name: 'linkedin', href: 'https://www.linkedin.com/in/dhieb-tarak-03b192258/', color: 'hover:text-blue-400' },
    { name: 'github', href: 'https://github.com/dhiebtarak', color: 'hover:text-gray-300' },
    { name: 'mail', href: 'mailto:tarak.dhieb.job@gmai.com', color: 'hover:text-red-400' }
  ];

  contactInfo = [
    { name: 'mail', label: 'Email', value: 'tarak.dhieb@example.com' },
    { name: 'phone', label: 'Phone', value: '+216 29 590 495' },
    { name: 'map-pin', label: 'Location', value: 'Tunis, Tunisia' }
  ];

  private observer: IntersectionObserver | undefined = undefined;

  constructor(private fb: FormBuilder, private el: ElementRef) {
    this.form = this.fb.group({
      name: [''],
      email: [''],
      subject: [''],
      message: ['']
    });
  }

  ngAfterViewInit() {
    setTimeout(() => {
      const element = this.el.nativeElement.querySelector('#contact-section') as HTMLElement;
      if (element) {
        this.observer = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) {
            this.inView = true;
            this.observer?.disconnect();
          }
        }, { threshold: 0.2 });
        this.observer.observe(element);
      } else {
        console.error('Element #contact-section not found!');
      }
    }, 0);
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }

  onSubmit() {
    if (this.form.valid) {
      console.log('Form submitted:', this.form.value);
    }
  }

  onFieldFocus(field: string) {
    this.focusedField = field;
  }

  onFieldBlur() {
    this.focusedField = '';
  }
}
import { Component, AfterViewInit, ElementRef, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormBuilder } from '@angular/forms';
import { trigger, transition, style, animate, state } from '@angular/animations';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, LucideAngularModule],
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss'],
  animations: [
    // Fade in from bottom for section heading (scroll-triggered)
    trigger('fadeInUp', [
      state('hidden', style({ opacity: 0, transform: 'translateY(30px)' })),
      state('visible', style({ opacity: 1, transform: 'translateY(0)' })),
      transition('hidden => visible', [
        animate('0.8s ease-out')
      ]),
      transition('visible => hidden', [
        animate('0.5s ease-in')
      ])
    ]),

    // Slide in from left for form (scroll-triggered)
    trigger('slideInLeft', [
      state('hidden', style({ opacity: 0, transform: 'translateX(-50px)' })),
      state('visible', style({ opacity: 1, transform: 'translateX(0)' })),
      transition('hidden => visible', [
        animate('0.8s ease-out')
      ]),
      transition('visible => hidden', [
        animate('0.5s ease-in')
      ])
    ]),

    // Slide in from right for info (scroll-triggered)
    trigger('slideInRight', [
      state('hidden', style({ opacity: 0, transform: 'translateX(50px)' })),
      state('visible', style({ opacity: 1, transform: 'translateX(0)' })),
      transition('hidden => visible', [
        animate('0.8s ease-out')
      ]),
      transition('visible => hidden', [
        animate('0.5s ease-in')
      ])
    ]),

    // Entire section fades in/out when scrolling
    trigger('fadeInOutOnScroll', [
      state('visible', style({ opacity: 1, transform: 'translateY(0)' })),
      state('hidden', style({ opacity: 0, transform: 'translateY(-30px)' })),
      transition('visible <=> hidden', [
        animate('500ms ease-in-out')
      ])
    ]),

    // Button hover (enter animation on load, as original)
    trigger('buttonHover', [
      transition(':enter', [
        animate('0.3s ease-out', style({ transform: 'scale(1.02)' }))
      ])
    ])
  ]
})
export class ContactComponent implements AfterViewInit, OnDestroy {
  private backendUrl = 'https://portfolio-backend-9hn5.onrender.com/contact';
  form: FormGroup;
  focusedField = '';
  inView = false;

  socialLinks = [
    { name: 'linkedin', href: 'https://www.linkedin.com/in/dhieb-tarak-03b192258/', color: 'hover:text-blue-400' },
    { name: 'github', href: 'https://github.com/dhiebtarak', color: 'hover:text-gray-300' },
    { name: 'mail', href: 'mailto:tarak.dhieb.job@gmail.com', color: 'hover:text-red-400' }
  ];

  contactInfo = [
    { name: 'mail', label: 'Email', value: 'tarak.dhieb.job@gmail.com' },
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
    // Observe the entire section for symmetric scroll detection
    const element = this.el.nativeElement.querySelector('#contact') as HTMLElement;
    if (element) {
      this.observer = new IntersectionObserver(([entry]) => {
        this.inView = entry.isIntersecting;
      }, { 
        threshold: 0.1,
        rootMargin: '-20% 0px -20% 0px' // Symmetric margins: expands viewport padding on top and bottom for consistent enter/exit detection
      });
      this.observer.observe(element);
    } else {
      console.error('Element #contact not found!');
    }
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }

  loading = false;

  onSubmit() {
    if (this.form.valid) {
      this.loading = true;
      const formData = this.form.value;
  
      fetch(this.backendUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
      .then(res => res.json())
      .then(data => {
        this.loading = false;
        if (data.message) {
          alert('Message sent successfully!');
          this.form.reset();
        } else {
          alert('Something went wrong.');
        }
      })
      .catch(err => {
        this.loading = false;
        console.error(err);
        alert('Error sending message.');
      });
    }
  }
  
  

  onFieldFocus(field: string) {
    this.focusedField = field;
  }

  onFieldBlur() {
    this.focusedField = '';
  }
}
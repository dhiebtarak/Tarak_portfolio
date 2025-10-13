import { Component, AfterViewInit, ElementRef, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';
import { trigger, transition, style, animate, state } from '@angular/animations';

@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.scss'],
  animations: [
    // Fade in from bottom for section heading (now scroll-triggered)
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

    // Slide in from left (now scroll-triggered with state)
    trigger('slideInFromLeft', [
      state('hidden', style({ opacity: 0, transform: 'translateX(-50px)' })),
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
    
    // Slide in from right (now scroll-triggered with state)
    trigger('slideInFromRight', [
      state('hidden', style({ opacity: 0, transform: 'translateX(50px)' })),
      state('visible', style({ opacity: 1, transform: 'translateX(0)' })),
      transition('hidden => visible', [
        animate('0.8s ease-out')
      ]),
      transition('visible => hidden', [
        animate('0.5s ease-in')
      ])
    ])
  ]
})
export class EducationComponent implements AfterViewInit, OnDestroy {

  education = [
    {
      degree: "MSc in Computer Science Engineering",
      specialization: "AI Specialization",
      institution: "ENSI (École Nationale des Sciences de l'Informatique)",
      location: "Tunisia",
      period: "2022 - 2025",
      description: "Advanced studies in Artificial Intelligence, Machine Learning, and Computer Science Engineering with focus on practical applications and research."
    },
    {
      degree: "Preparatory Cycle",
      specialization: "Mathematics & Physics",
      institution: "Sfax Faculty of Science",
      location: "Sfax, Tunisia",
      period: "2020 - 2022",
      description: "Intensive mathematical and physical sciences preparation for engineering studies, building strong analytical and problem-solving foundations."
    }
  ];

  inView = false;
  itemStates = ['hidden', 'hidden']; // Stagger states for items

  private observer: IntersectionObserver | undefined = undefined;

  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    // Observe the entire section for better coverage
    const element = this.el.nativeElement.querySelector('#education') as HTMLElement;
    if (element) {
      this.observer = new IntersectionObserver(([entry]) => {
        this.inView = entry.isIntersecting;
        if (this.inView) {
          // Stagger the item animations when entering view
          setTimeout(() => {
            this.itemStates[0] = 'visible';
          }, 100); // Slight delay for heading first
          setTimeout(() => {
            this.itemStates[1] = 'visible';
          }, 400);
        } else {
          // Reset to hidden when leaving view (for repeat animations)
          this.itemStates = ['hidden', 'hidden'];
        }
      }, { 
        threshold: 0.2, // Even lower: stays "in view" until only 5% is visible (delays fade-out further)
        rootMargin: '0px 0px -100px 0px' // No bottom margin: only fades out when the section is fully off-screen
      });
      this.observer.observe(element);
    } else {
      console.error('Element #education not found!');
    }
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}
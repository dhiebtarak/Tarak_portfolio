import { Component, AfterViewInit, ElementRef, OnDestroy, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate, query, stagger, state } from '@angular/animations';
import { LucideAngularModule, Code, Lightbulb, Award } from 'lucide-angular';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss'],
  animations: [
    trigger('fadeInUp', [
      state('hidden', style({ opacity: 0, transform: 'translateY(30px)' })),
      state('visible', style({ opacity: 1, transform: 'translateY(0)' })),
      transition('hidden <=> visible', animate('0.8s ease-out')),
    ]),
    trigger('slideInLeft', [
      state('hidden', style({ opacity: 0, transform: 'translateX(-50px)' })),
      state('visible', style({ opacity: 1, transform: 'translateX(0)' })),
      transition('hidden <=> visible', animate('0.8s 0.2s ease-out')),
    ]),
    trigger('slideInRight', [
      state('hidden', style({ opacity: 0, transform: 'translateX(50px)' })),
      state('visible', style({ opacity: 1, transform: 'translateX(0)' })),
      transition('hidden <=> visible', animate('0.8s 0.4s ease-out')),
    ]),
    trigger('staggerCards', [
      state('hidden', style({ opacity: 0, transform: 'translateY(20px)' })),
      state('visible', style({ opacity: 1, transform: 'translateY(0)' })),
      transition('hidden => visible', [
        query('div', stagger(100, [
          style({ opacity: 0, transform: 'translateY(20px)' }),
          animate('0.5s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
        ]), { optional: true })
      ]),
      transition('visible => hidden', [
        query('div', [
          animate('0.3s ease-in', style({ opacity: 0, transform: 'translateY(20px)' }))
        ], { optional: true })
      ])
    ]),
    // New fadeInOutOnScroll trigger to fade out/in entire about section on scroll
    trigger('fadeInOutOnScroll', [
      state('visible', style({ opacity: 1, transform: 'translateY(0)' })),
      state('hidden', style({ opacity: 0, transform: 'translateY(-30px)' })),
      transition('hidden <=> visible', animate('0.8s ease-out')),
    ])
  ]
})
export class AboutComponent implements AfterViewInit, OnDestroy {
  iconMap: { [key: string]: any } = {
    code: Code,
    lightbulb: Lightbulb,
    award: Award
  };

  highlights = [
    { name: 'code', title: 'Technologies', description: 'Python, PyTorch, Scikit-learn, Docker, Kubernetes, Angular' },
    { name: 'lightbulb', title: 'Specialties', description: 'NLP, Computer Vision, MLOps, and Full-stack Development' },
    { name: 'award', title: 'Achievements', description: 'MSc in AI, Multiple deployed ML projects, Industry recognition' }
  ];

  inView: 'hidden' | 'visible' = 'hidden';
  private observer: IntersectionObserver | null = null;

  constructor(private el: ElementRef, private ngZone: NgZone) {}

  ngAfterViewInit() {
    const element = this.el.nativeElement.querySelector('#about') as HTMLElement;
    if (element) {
      this.observer = new IntersectionObserver(([entry]) => {
        this.ngZone.run(() => {
          this.inView = entry.isIntersecting ? 'visible' : 'hidden';
        });
      }, { threshold: 0.2 });
      this.observer.observe(element);
    } else {
      console.error('Element #about not found!');
    }
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}

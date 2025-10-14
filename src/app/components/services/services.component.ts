import { Component, AfterViewInit, ElementRef, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate, stagger, query, state, animateChild } from '@angular/animations';
import { LucideAngularModule, Database, Brain, Cog, Eye, Globe, ChartBar } from 'lucide-angular';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.scss'],
  animations: [
    // Fade in and slide up animation for section heading
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('0.8s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    // Stagger fade and scale animation for service cards (now state-based, triggers on scroll into view)
    trigger('staggerServices', [
      transition(':enter', [
        query('div', [
          style({ opacity: 0, transform: 'translateY(30px) scale(0.95)' }),
          stagger(100, [
            animate('0.5s ease-out', style({ opacity: 1, transform: 'translateY(0) scale(1)' }))
          ])
        ], { optional: true })
      ]),
      transition(':leave', [
        query('div', [
          stagger(-100, [
            animate('0.3s ease-in', style({ opacity: 0, transform: 'translateY(30px) scale(0.95)' }))
          ])
        ], { optional: true })
      ]),
      // New state transitions for scroll-based triggering
      transition('hidden => visible', [
        query('div', [
          style({ opacity: 0, transform: 'translateY(30px) scale(0.95)' }),
          stagger(100, [
            animate('0.5s ease-out', style({ opacity: 1, transform: 'translateY(0) scale(1)' }))
          ])
        ], { optional: true })
      ]),
      transition('visible => hidden', [
        query('div', [
          stagger(-100, [
            animate('0.3s ease-in', style({ opacity: 0, transform: 'translateY(30px) scale(0.95)' }))
          ])
        ], { optional: true })
      ])
    ]),
    // Fade out/in entire section on scroll
    trigger('fadeInOutOnScroll', [
      state('visible', style({ opacity: 1, transform: 'translateY(0)' })),
      state('hidden', style({ opacity: 0, transform: 'translateY(-20px)' })),
      transition('visible <=> hidden', [
        animate('500ms ease-in-out')
      ])
    ]),
  ]
})
export class ServicesComponent implements AfterViewInit, OnDestroy {
  iconMap: { [key: string]: any } = {
    database: Database,
    brain: Brain,
    cog: Cog,
    eye: Eye,
    globe: Globe,
    'bar-chart-3': ChartBar,
  };

  services = [
    { name: 'database', title: 'Data Science', description: 'AI-powered solutions for finance and healthcare.' },
    { name: 'brain', title: 'Artificial Intelligence', description: 'Chatbots, LLM-powered assistants, predictive models.' },
    { name: 'cog', title: 'Machine Learning Solutions', description: 'ML pipelines with Kubeflow and Docker.' },
    { name: 'eye', title: 'Deep Learning & NLP', description: 'Computer vision, sentiment analysis, LLM fine-tuning.' },
    { name: 'globe', title: 'Web Development', description: 'Fast scalable apps with FastAPI, Flask, Angular.' },
    { name: 'bar-chart-3', title: 'Data Visualization', description: 'Interactive dashboards and visual insights.' }
  ];

  inView: 'visible' | 'hidden' = 'hidden';
  private observer?: IntersectionObserver;

  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    const element = this.el.nativeElement.querySelector('#services') as HTMLElement;
    if (element) {
      this.observer = new IntersectionObserver(([entry]) => {
        this.inView = entry.isIntersecting ? 'visible' : 'hidden';
      }, { threshold: 0.3 });
      this.observer.observe(element);
    } else {
      console.error('Element #services not found!');
    }
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}
import { Component, AfterViewInit, ElementRef, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate, stagger, query } from '@angular/animations';
import { LucideAngularModule, Briefcase, Code2 } from 'lucide-angular';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './experience.component.html',
  styleUrl: './experience.component.scss',
  // Add this to your animations array in the component decorator
animations: [
  trigger('fadeInUp', [
    transition(':enter', [
      style({ opacity: 0, transform: 'translateY(30px)' }),
      animate('0.8s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
    ])
  ]),
  trigger('staggerTimeline', [
    transition(':enter', [
      query('.timeline-item', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        stagger(120, [
          animate('0.6s cubic-bezier(.4,0,.2,1)', style({ opacity: 1, transform: 'translateY(0)' }))
        ])
      ], { optional: true })
    ])
  ])
]
})
export class ExperienceComponent implements AfterViewInit, OnDestroy {
  iconMap: { [key: string]: any } = {
    briefcase: Briefcase,
    code: Code2
  };
  experiences = [
    {
      name: 'briefcase',
      title: 'Software Engineer Intern',
      company: 'FIS',
      location: 'Tunis, Tunisia',
      period: 'Feb 2025 – Jun 2025',
      description: `Developed a real-time LLM-powered chat application with multi-model support, built and deployed an end-to-end MLOps pipeline with Kubeflow/AKS/Docker, and optimized LLM fine-tuning workflows with Unsloth, reducing training time by 90%.`,
      tools: ['Kubeflow', 'Kubernetes', 'AKS', 'Ollama', 'Flask', 'Angular', 'Docker', 'Unsloth', 'MLOps']
    },
    {
      name: 'code',
      title: 'AI Engineer Intern',
      company: 'OliveSoft',
      location: 'Sfax, Tunisia',
      period: 'Jun 2024 – Sep 2024',
      description: `Designed and deployed a sentiment analysis model on 100K+ social media comments (92% accuracy), automated data collection via web scraping (Apify, Python), reducing manual data-prep time by 70%.`,
      tools: ['Python', 'NLP', 'Web Scraping', 'Apify', 'GCS', 'Git']
    },
    {
      name: 'code',
      title: 'Front End Intern',
      company: 'Intelitech',
      location: 'Sfax, Tunisia',
      period: 'July 2023 - Aug 2023',
      description: `Updated the website of a pharmacy created with Angular, transitioning from version 4 to version 16.`,
      tools: ['Angular', 'Web Development']
    }
  ];

  inView = false;
  private observer: IntersectionObserver | undefined = undefined;

  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    setTimeout(() => {
      const element = this.el.nativeElement.querySelector('#experience-section') as HTMLElement;
      if (element) {
        this.observer = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) {
            this.inView = true;
            this.observer?.disconnect();
          }
        }, { threshold: 0.2 });
        this.observer.observe(element);
      } else {
        console.error('Element #experience-section not found!');
      }
    }, 0);
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}

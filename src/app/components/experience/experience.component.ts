import {
  Component,
  AfterViewInit,
  ElementRef,
  OnDestroy
} from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  trigger,
  transition,
  style,
  animate,
  state
} from '@angular/animations';
import { LucideAngularModule, Briefcase, Code2 } from 'lucide-angular';

@Component({
  selector: 'app-experience',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.scss'],
  animations: [
    // Section title fade in & slide up on first load
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('0.8s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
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

    // Each experience card fades from right
    trigger('fadeInRight', [
      state('hidden', style({ opacity: 0, transform: 'translateX(50px)' })),
      state('visible', style({ opacity: 1, transform: 'translateX(0)' })),
      transition('hidden => visible', animate('700ms ease-out'))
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

  inView = 'hidden';
  itemVisibility: string[] = [];
  private sectionObserver?: IntersectionObserver;
  private itemObservers: IntersectionObserver[] = [];

  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    // Observe entire section
    const section = this.el.nativeElement.querySelector('#experience');
    if (section) {
      this.sectionObserver = new IntersectionObserver(
        ([entry]) => {
          this.inView = entry.isIntersecting ? 'visible' : 'hidden';
        },
        { threshold: 0.2 }
      );
      this.sectionObserver.observe(section);
    }

    // Observe each experience item
    const items = this.el.nativeElement.querySelectorAll('.timeline-item');
    this.itemVisibility = Array(items.length).fill('hidden');

    items.forEach((item: HTMLElement, i: number) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) this.itemVisibility[i] = 'visible';
        },
        { threshold: 0.3 }
      );
      observer.observe(item);
      this.itemObservers.push(observer);
    });
  }

  ngOnDestroy() {
    this.sectionObserver?.disconnect();
    this.itemObservers.forEach(o => o.disconnect());
  }
}

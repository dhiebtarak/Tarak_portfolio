import { Component, AfterViewInit, ElementRef, OnDestroy, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate, state, query, stagger } from '@angular/animations';

interface Skill {
  name: string;
  icon: string;
  proficiency?: string;
}

interface SkillCategory {
  title: string;
  skills: Skill[];
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.scss'],
  animations: [
    // Enter-only fadeInUp for header and categories (triggers on load/enter)
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('0.8s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    // Staggered enter animation for skill cards within categories
    trigger('staggerSkills', [
      transition(':enter', [
        query('.skill-card', [
          style({ opacity: 0, transform: 'translateY(30px) scale(0.95)' }),
          stagger(100, [
            animate('0.5s ease-out', style({ opacity: 1, transform: 'translateY(0) scale(1)' }))
          ])
        ], { optional: true })
      ])
    ]),
    // Fade in/out entire section on scroll (state-based for binding)
    trigger('fadeInOutOnScroll', [
      state('visible', style({ opacity: 1, transform: 'translateY(0)' })),
      state('hidden', style({ opacity: 0, transform: 'translateY(-30px)' })),
      transition('hidden <=> visible', animate('0.8s ease-out'))
    ])
  ]
})
export class SkillsComponent implements AfterViewInit, OnDestroy {
  categories: SkillCategory[] = [
    {
      title: 'Programming & Data',
      skills: [
        { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', proficiency: 'Advanced' },
        { name: 'SQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg', proficiency: 'Advanced' },
        { name: 'C/C++', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg', proficiency: 'Intermediate' },
        { name: 'Pandas', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pandas/pandas-original.svg', proficiency: 'Advanced' },
        { name: 'Scikit-learn', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg', proficiency: 'Advanced' }
      ]
    },
    {
      title: 'AI & ML',
      skills: [
        { name: 'PyTorch', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytorch/pytorch-original.svg', proficiency: 'Advanced' },
        { name: 'OpenCV', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/opencv/opencv-original.svg', proficiency: 'Advanced' },
        { name: 'HuggingFace', icon: 'https://huggingface.co/front/assets/huggingface_logo.svg', proficiency: 'Advanced' },
        { name: 'LangChain', icon: 'https://avatars.githubusercontent.com/u/126733545', proficiency: 'Intermediate' },
        { name: 'RAG', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tensorflow/tensorflow-original.svg', proficiency: 'Intermediate' }
      ]
    },
    {
      title: 'MLOps & Cloud',
      skills: [
        { name: 'Kubernetes', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg', proficiency: 'Advanced' },
        { name: 'Kubeflow', icon: 'https://www.kubeflow.org/images/logo.svg', proficiency: 'Intermediate' },
        { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', proficiency: 'Advanced' },
        { name: 'Azure AKS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/azure/azure-original.svg', proficiency: 'Intermediate' },
        { name: 'GCS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/googlecloud/googlecloud-original.svg', proficiency: 'Intermediate' }
      ]
    },
    {
      title: 'Web Development',
      skills: [
        { name: 'Angular', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/angularjs/angularjs-original.svg', proficiency: 'Advanced' },
        { name: 'Node.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg', proficiency: 'Advanced' },
        { name: 'Express.js', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg', proficiency: 'Advanced' },
        { name: 'REST APIs', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg', proficiency: 'Advanced' },
        { name: 'Postman', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postman/postman-original.svg', proficiency: 'Advanced' }
      ]
    },
    {
      title: 'Database Management',
      skills: [
        { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', proficiency: 'Advanced' },
        { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg', proficiency: 'Advanced' },
        { name: 'Pinecone', icon: 'https://www.pinecone.io/images/pinecone-logo.svg', proficiency: 'Intermediate' }
      ]
    }
  ];

  private observer?: IntersectionObserver;
  private resizeObserver?: ResizeObserver; // For resize detection
  inView: 'visible' | 'hidden' = 'visible'; // Start visible to avoid initial hide

  constructor(private el: ElementRef, private ngZone: NgZone) {}

  ngAfterViewInit() {
    // Observe the whole section for better mobile detection
    const element = this.el.nativeElement.querySelector('#skills') as HTMLElement;
    if (element) {
      this.observer = new IntersectionObserver(([entry]) => {
        this.ngZone.run(() => {
          this.inView = entry.isIntersecting ? 'visible' : 'hidden';
          console.log('Skills inView:', this.inView); // Debug: Check console on mobile/resize
        });
      }, { 
        threshold: 0.1, // Lower for mobile (triggers at 5% visibility)
        rootMargin: '10px' // No margin to avoid edge cases
      });
      this.observer.observe(element);
      console.log('Skills observer set on #skills'); // Debug
    } else {
      console.error('Element #skills not found!');
      this.inView = 'visible'; // Fallback
    }

    // Handle resize for change detection (prevents flicker on mobile rotate/resize)
    this.resizeObserver = new ResizeObserver(() => {
      this.ngZone.run(() => {
        // Force re-check intersection on resize
        if (this.observer) {
          this.observer.unobserve(element!);
          this.observer.observe(element!);
        }
      });
    });
    this.resizeObserver.observe(this.el.nativeElement);
  }

  ngOnDestroy() {
    this.observer?.disconnect();
    this.resizeObserver?.disconnect();
  }

  getCategoryDelay(index: number): string {
    return `${index * 0.1}s`;
  }

  getSkillDelay(categoryIndex: number, skillIndex: number): string {
    return `${(categoryIndex * 0.1) + (skillIndex * 0.05)}s`;
  }

  isUrl(icon: string): boolean {
    return icon.startsWith('http');
  }
}
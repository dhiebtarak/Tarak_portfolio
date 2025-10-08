import { Component, AfterViewInit, ElementRef, OnDestroy, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';

interface Skill {
  name: string;
  icon: string;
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
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(40px)' }),
        animate('0.8s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    trigger('fadeInScale', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.9)' }),
        animate('0.6s ease-out', style({ opacity: 1, transform: 'scale(1)' }))
      ])
    ])
  ]
})
export class SkillsComponent implements AfterViewInit, OnDestroy {
  categories: SkillCategory[] = [
    {
      title: 'Programming Languages',
      skills: [
        { name: 'Python', icon: '🐍' },
        { name: 'C/C++', icon: '⚙️' },
        { name: 'SQL', icon: '🗃️' }
      ]
    },
    {
      title: 'AI & Machine Learning',
      skills: [
        { name: 'PyTorch', icon: '🔥' },
        { name: 'Scikit-learn', icon: '🤖' },
        { name: 'Pandas', icon: '🐼' },
        { name: 'OpenCV', icon: '👁️' },
        { name: 'LangChain', icon: '🔗' },
        { name: 'RAG', icon: '📚' }
      ]
    },
    {
      title: 'Frameworks & Tools',
      skills: [
        { name: 'Angular', icon: '🅰️' },
        { name: 'Flask', icon: '🌶️' },
        { name: 'FastAPI', icon: '⚡' },
        { name: 'Tailwind', icon: '🎨' },
        { name: 'Docker', icon: '🐳' },
        { name: 'Kubernetes', icon: '☸️' }
      ]
    }
  ];

  private observer?: IntersectionObserver;
  inView = false;

  constructor(private el: ElementRef, private ngZone: NgZone) {}

  ngAfterViewInit() {
    const element = this.el.nativeElement.querySelector('#skills-section');
    if (element) {
      this.observer = new IntersectionObserver(([entry]) => {
        this.ngZone.run(() => {
          this.inView = entry.isIntersecting;
        });
      }, { threshold: 0.3 });
      this.observer.observe(element);
    }
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }

  getCategoryDelay(index: number): string {
    return `${index * 0.1}s`;
  }

  getSkillDelay(categoryIndex: number, skillIndex: number): string {
    return `${(categoryIndex * 0.1) + (skillIndex * 0.05)}s`;
  }
}

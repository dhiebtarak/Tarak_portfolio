import { Component, AfterViewInit, ElementRef, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LucideAngularModule } from 'lucide-angular';

import { trigger, transition, style, animate } from '@angular/animations';
@Component({
  selector: 'app-education',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.scss'],
  animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('0.8s ease-out')
      ])
    ]),
    trigger('slideInFromLeft', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(-50px)' }),
        animate('0.8s ease-out')
      ])
    ]),
    trigger('slideInFromRight', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(50px)' }),
        animate('0.8s ease-out')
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
  private observer: IntersectionObserver | undefined = undefined;

  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    setTimeout(() => {
      const element = this.el.nativeElement.querySelector('#education-section') as HTMLElement;
      if (element) {
        this.observer = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) {
            this.inView = true;
            this.observer?.disconnect();
          }
        }, { threshold: 0.2 });
        this.observer.observe(element);
      } else {
        console.error('Element #education-section not found!');
      }
    }, 0);
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}
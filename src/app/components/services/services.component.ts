import { Component, AfterViewInit, ElementRef, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate, stagger, query } from '@angular/animations';
import { LucideAngularModule, Database, Brain, Cog, Eye, Globe, BarChart3, ChartBar } from 'lucide-angular';

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss',
  animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('0.8s ease-out')
      ])
    ]),
    trigger('staggerServices', [
      transition(':enter', [
        query('div', stagger(100, [
          style({ opacity: 0, transform: 'translateY(30px)' }),
          animate('0.5s ease-out')
        ]))
      ])
    ])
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
    { name: 'database', title: "Data Science", description: "AI-powered solutions for finance and healthcare, leveraging data-driven insights to improve decision-making and drive business growth." },
    { name: 'brain', title: "Artificial Intelligence", description: "Intelligent systems including chatbots, LLM-powered assistants, and predictive models that enhance user experiences and automate processes." },
    { name: 'cog', title: "Machine Learning Solutions", description: "End-to-end ML pipelines with Kubeflow and Docker for scalable deployment, ensuring robust and maintainable AI systems." },
    { name: 'eye', title: "Deep Learning & NLP", description: "Computer vision, sentiment analysis, and LLM fine-tuning for advanced AI applications that understand and interpret complex data." },
    { name: 'globe', title: "Web Development", description: "Fast, scalable applications with FastAPI, Flask, Angular, and Tailwind, creating seamless user experiences across platforms." },
    { name: 'bar-chart-3', title: "Data Visualization", description: "Interactive dashboards and visual insights that transform complex data into actionable business intelligence and clear narratives." }
  ];

  inView = false;
  private observer: IntersectionObserver | undefined = undefined;

  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    setTimeout(() => {
      const element = this.el.nativeElement.querySelector('#services-section') as HTMLElement;
      if (element) {
        this.observer = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) {
            this.inView = true;
            this.observer?.disconnect();
          }
        }, { threshold: 0.2 });
        this.observer.observe(element);
      } else {
        console.error('Element #services-section not found!');
      }
    }, 0);
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}
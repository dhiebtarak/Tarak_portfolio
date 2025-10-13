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
  state,
  query,
  stagger
} from '@angular/animations';
import { LucideAngularModule, ExternalLink, Github } from 'lucide-angular';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss'],
  animations: [
    // Section fade in
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('0.8s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
  
    // Fade section on scroll
    trigger('fadeInOutOnScroll', [
      state('visible', style({ opacity: 1, transform: 'translateY(0)' })),
      state('hidden', style({ opacity: 0, transform: 'translateY(20px)' })),
      transition('visible <=> hidden', animate('600ms ease-in-out'))
    ]),
  
    // Unified project card animation: fade from right + slight scale-up
    trigger('cardAnimate', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(50px) scale(0.95)' }),
        animate('800ms ease-out', style({ opacity: 1, transform: 'translateX(0) scale(1)' }))
      ])
    ])
  ]
  
})
export class ProjectsComponent implements AfterViewInit, OnDestroy {
  iconMap: { [key: string]: any } = {
    'external-link': ExternalLink,
    github: Github
  };

  projects = [
    {
      title: "Bitcoin Price Prediction",
      description:
        "Advanced time-series machine learning model using LSTM networks and technical indicators to predict Bitcoin price movements with high accuracy.",
      image:
        "https://images.pexels.com/photos/844124/pexels-photo-844124.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Python", "TensorFlow", "LSTM", "Time Series Analysis"],
      demoLink: "#",
      githubLink: "https://www.kaggle.com/code/dhiebtarak/lstm-bitcoin-price-in-the-futur",
      animationType: "bitcoin",
      iconNameDemo: "external-link",
      iconNameCode: "github"
    },
    {
      title: "Brain Tumor Detection",
      description:
        "CNN-based computer vision system for automated brain tumor detection from MRI scans. Achieved 95% accuracy using deep learning techniques.",
      image:
        "https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Computer Vision", "PyTorch", "OpenCV", "CNN"],
      demoLink: "#",
      githubLink: "https://www.kaggle.com/code/dhiebtarak/brain-tumor-using-cnn",
      animationType: "brain",
      iconNameDemo: "external-link",
      iconNameCode: "github"
    },
    {
      title: "SpotWise Parking System",
      description:
        "Smart parking solution using YOLO object detection on Jetson Nano with mobile app integration. Real-time parking monitoring and notifications.",
      image:
        "https://images.pexels.com/photos/63294/autos-technology-vw-multi-storey-car-park-63294.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Computer Vision", "IoT", "YOLO", "Jetson Nano", "React Native"],
      demoLink: "https://www.upwork.com/freelancers/~013586b0828d8568be?p=1843083535873359872",
      githubLink: "https://github.com/dhiebtarak/SpotWise",
      animationType: "spotwise",
      iconNameDemo: "external-link",
      iconNameCode: "github"
    },
    {
      title: "ERP System",
      description:
        "Comprehensive ERP system built with Angular and Node.js. Includes inventory, financial tracking, and reporting dashboards.",
      image:
        "https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Angular", "Node.js", "PostgreSQL", "Full-stack"],
      demoLink: "#",
      githubLink: "#",
      animationType: "erp",
      status: "incomplete",
      iconNameDemo: "external-link",
      iconNameCode: "github"
    }
  ];

  inView = 'hidden';
  projectStates: string[] = [];
  private observer?: IntersectionObserver;

  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    const section = this.el.nativeElement.querySelector('#projects') as HTMLElement;
    if (section) {
      this.observer = new IntersectionObserver(
        ([entry]) => {
          this.inView = entry.isIntersecting ? 'visible' : 'hidden';
        },
        { threshold: 0.2 }
      );
      this.observer.observe(section);
    }

    const items = this.el.nativeElement.querySelectorAll('.project-card');
    this.projectStates = Array(items.length).fill('void');
    items.forEach((item: HTMLElement, i : any) => {
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting)
            this.projectStates[i] = this.projects[i].animationType;
        },
        { threshold: 0.3 }
      );
      observer.observe(item);
    });
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}

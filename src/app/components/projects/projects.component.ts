import { Component, AfterViewInit, ElementRef, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { LucideAngularModule, ExternalLink , Github} from 'lucide-angular';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.scss'],
  animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(30px)' }),
        animate('0.8s ease-out')
      ])
    ]),
    trigger('cardAnimate', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(50px)' }),
        animate('0.8s ease-out')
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
      description: "Advanced time-series machine learning model using LSTM networks and technical indicators to predict Bitcoin price movements with high accuracy. Implemented with Python, TensorFlow, and real-time data processing.",
      image: "https://images.pexels.com/photos/844124/pexels-photo-844124.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Python", "TensorFlow", "LSTM", "Time Series Analysis"],
      demoLink: "#",
      githubLink: "https://www.kaggle.com/code/dhiebtarak/lstm-bitcoin-price-in-the-futur",
      iconNameDemo: 'external-link',
      iconNameCode: 'github'
    },
    {
      title: "Brain Tumor Detection",
      description: "CNN-based computer vision system for automated brain tumor detection from MRI scans. Achieved 95% accuracy using deep learning techniques and medical image preprocessing with PyTorch and OpenCV.",
      image: "https://images.pexels.com/photos/3825517/pexels-photo-3825517.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Computer Vision","PyTorch", "OpenCV", "CNN", "Medical Imaging"],
      demoLink: "#",
      githubLink: "https://www.kaggle.com/code/dhiebtarak/brain-tumor-using-cnn",
      iconNameDemo: 'external-link',
      iconNameCode: 'github'
    },
    {
      title: "SpotWise Parking System",
      description: "Smart parking solution using YOLO object detection on Jetson Nano with mobile app integration. Real-time parking space monitoring and automated notification system for efficient urban parking management.",
      image: "https://images.pexels.com/photos/63294/autos-technology-vw-multi-storey-car-park-63294.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Computer Vision", "IoT","YOLO", "Jetson Nano", "React Native","MongoDB"],
      demoLink: "https://www.upwork.com/freelancers/~013586b0828d8568be?p=1843083535873359872",
      githubLink: "https://github.com/dhiebtarak/SpotWise",
      iconNameDemo: 'external-link',
      iconNameCode: 'github'
    },
    {
      title: "ERP System",
      description: "Comprehensive Enterprise Resource Planning system built with modern full-stack technologies. Features include inventory management, financial tracking, and automated reporting with Angular frontend and robust backend.",
      image: "https://images.pexels.com/photos/590016/pexels-photo-590016.jpeg?auto=compress&cs=tinysrgb&w=800",
      technologies: ["Angular", "Node.js", "PostgreSQL", "Full-stack"],
      demoLink: "#",
      githubLink: "#",
      status: "incomplete",
      iconNameDemo: 'external-link',
      iconNameCode: 'github'
    },
    // {
    //   title: "Social Media Sentiment Analysis",
    //   description: "Large-scale NLP project analyzing sentiment from 100k+ social media comments. Implemented advanced text preprocessing, feature extraction, and machine learning models for accurate emotion detection.",
    //   image: "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800",
    //   technologies: ["NLP", "Sentiment Analysis", "Python", "Big Data"],
    //   demoLink: "#",
    //   githubLink: "#",
    //   iconNameDemo: 'external-link',
    //   iconNameCode: 'github'
    // }
  ];

  inView = false;
  private observer: IntersectionObserver | undefined = undefined;

  constructor(private el: ElementRef) {}

  ngAfterViewInit() {
    setTimeout(() => {
      const element = this.el.nativeElement.querySelector('#projects-section') as HTMLElement;
      if (element) {
        this.observer = new IntersectionObserver(([entry]) => {
          if (entry.isIntersecting) {
            this.inView = true;
            this.observer?.disconnect();
          }
        }, { threshold: 0.1 });
        this.observer.observe(element);
      } else {
        console.error('Element #projects-section not found!');
      }
    }, 0);
  }

  ngOnDestroy() {
    this.observer?.disconnect();
  }
}
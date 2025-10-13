import { Component, AfterViewInit, HostListener, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { trigger, transition, style, animate, query, stagger, state, AnimationTriggerMetadata, state as animationState, transition as animationTransition } from '@angular/animations';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.scss'],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  animations: [
    trigger('staggerFadeInUp', [
      transition(':enter', [
        query(':self, h1, p, button', [
          style({ opacity: 0, transform: 'translateY(30px)' }),
          stagger(150, [
            animate('800ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true }),
        query('svg, svg *', [
          style({ opacity: 0, transform: 'translateY(20px)' }),
          stagger(100, [
            animate('700ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ]),
    trigger('scrollIndicator', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('1s 1s ease-out', style({ opacity: 1 }))
      ])
    ]),
    trigger('buttonPress', [
      transition('void => pressed', [
        animate('0.1s ease-in', style({ transform: 'scale(0.98)' })),
        animate('0.1s 0.1s ease-out', style({ transform: 'scale(1)' }))
      ])
    ]),
    trigger('fadeInOutOnScroll', [
      state('visible', style({ opacity: 1, transform: 'translateY(0)' })),
      state('hidden', style({ opacity: 0, transform: 'translateY(-30px)' })),
      transition('visible <=> hidden', [
        animate('500ms ease-in-out')
      ])
    ]),
  ] as AnimationTriggerMetadata[]
})
export class HeroComponent implements AfterViewInit {
  professions = ['AI/ML Engineer', 'MLOps Engineer', 'Data Scientist'];
  typingSpeed = 100;
  erasingSpeed = 60;
  pauseDelay = 1200;
  buttonState = 'default';

  // Control fade on scroll state
  scrollAnimationState: 'visible' | 'hidden' = 'visible';

  ngAfterViewInit(): void {
    this.animateText();
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    const scrollPosition = window.pageYOffset || document.documentElement.scrollTop || 0;
    this.scrollAnimationState = scrollPosition > 100 ? 'hidden' : 'visible';
  }

  async animateText() {
    const textEl = document.getElementById('profession-text')!;
    const cursor = document.querySelector('.cursor-line') as HTMLElement;
    let index = 0;

    while (true) {
      const word = this.professions[index];
      await this.typeEffect(textEl, cursor, word);
      await this.sleep(this.pauseDelay);
      await this.eraseEffect(textEl);
      index = (index + 1) % this.professions.length;
    }
  }

  async typeEffect(element: HTMLElement, cursor: HTMLElement, text: string) {
    element.textContent = '';
    for (let i = 0; i < text.length; i++) {
      element.textContent = text.substring(0, i + 1);
      cursor.style.left = `${element.offsetWidth}px`;
      await this.sleep(this.typingSpeed);
    }
  }

  async eraseEffect(element: HTMLElement) {
    const text = element.textContent || '';
    for (let i = text.length; i >= 0; i--) {
      element.textContent = text.substring(0, i);
      await this.sleep(this.erasingSpeed);
    }
  }

  sleep(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  @HostListener('click', ['$event'])
  onButtonClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (target?.tagName === 'BUTTON') {
      this.buttonState = 'pressed';
      setTimeout(() => this.buttonState = 'default', 200);
    }
  }

  scrollToService(): void {
    const serviceSection = document.querySelector('#projects');
    if (serviceSection) {
      serviceSection.scrollIntoView({ behavior: 'smooth' });
    }
  }
}

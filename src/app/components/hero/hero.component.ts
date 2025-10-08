import { Component, HostListener, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { trigger, transition, style, animate, query, stagger, keyframes, AnimationTriggerMetadata } from '@angular/animations';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  animations: [
    trigger('staggerFadeInUp', [
      transition(':enter', [
        query(':self', [
          style({ opacity: 0, transform: 'translateY(30px)' }),
          animate('0.8s ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
        ], { optional: true }),
        query('h1', animate('0.8s 0.2s ease-out'), { optional: true }),
        query('p', animate('0.8s 0.4s ease-out'), { optional: true }),
        query('button', animate('0.8s 0.6s ease-out'), { optional: true })
      ])
    ]),
    trigger('scrollIndicator', [
      transition(':enter', [
        style({ opacity: 0 }),
        animate('1s 1s ease-out', style({ opacity: 1 }))
      ])
    ]),
    // REMOVED bounce trigger - will use CSS instead
    trigger('buttonPress', [
      transition('void => pressed', [
        animate('0.1s ease-in', style({ transform: 'scale(0.98)' })),
        animate('0.1s 0.1s ease-out', style({ transform: 'scale(1)' }))
      ])
    ])
  ] as AnimationTriggerMetadata[]
})
export class HeroComponent {
  buttonState = 'default';

  @HostListener('click', ['$event'])
  onButtonClick(event: MouseEvent): void {
    const target = event.target as HTMLElement;
    if (target?.tagName === 'BUTTON') {
      this.buttonState = 'pressed';
      setTimeout(() => this.buttonState = 'default', 200);
    }
  }

  scrollToService(): void {
    const serviceSection = document.querySelector('#services');
    if (serviceSection) {
      serviceSection.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { HeroComponent } from './components/hero/hero.component';
import { AboutComponent } from './components/about/about.component';
import { SkillsComponent } from './components/skills/skills.component';
import { ServicesComponent } from './components/services/services.component';
import { ProjectsComponent } from './components/projects/projects.component';
import { EducationComponent } from './components/education/education.component';
import { ContactComponent } from './components/contact/contact.component';
import { FooterComponent } from './components/footer/footer.component';
import { RouterOutlet } from '@angular/router';
import { SpotlightBackgroundComponent } from './components/spotlightbackground/spotlightbackground.component';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ExperienceComponent } from './components/experience/experience.component';

@Component({
  selector: 'app-root',
  imports: [
    CommonModule,
    RouterModule,
    RouterOutlet,
    HeaderComponent,
    HeroComponent,
    AboutComponent,
    SkillsComponent,
    ServicesComponent,
    ProjectsComponent,
    EducationComponent,
    ContactComponent,
    FooterComponent,
    ExperienceComponent,
    SpotlightBackgroundComponent
  ],
  template: `
   <app-spotlightbackground></app-spotlightbackground>
    <app-header></app-header>
    <app-hero></app-hero>
    <app-about></app-about>
    <app-skills></app-skills>
    <app-services></app-services>
    <app-experience></app-experience>
    <app-projects></app-projects>
    <app-education></app-education>
    <app-contact></app-contact>
    <app-footer></app-footer>
    <router-outlet></router-outlet>
  `,
  standalone: true
})
export class AppComponent {
  title = 'Tarak DHIEB - Portfolio';
}

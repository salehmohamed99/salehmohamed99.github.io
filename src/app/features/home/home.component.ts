import { Component, inject, signal } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { Project } from '../../core/models/portfolio.models';
import { HeroComponent } from './components/hero/hero.component';
import { SelectedWorkComponent } from './components/selected-work/selected-work.component';
import { EngineeringApproachComponent } from './components/engineering-approach/engineering-approach.component';
import { ServicesComponent } from './components/services/services.component';
import { AboutComponent } from './components/about/about.component';
import { ContactComponent } from './components/contact/contact.component';
import { CaseStudyModalComponent } from '../case-study-modal/case-study-modal.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    SelectedWorkComponent,
    EngineeringApproachComponent,
    ServicesComponent,
    AboutComponent,
    ContactComponent,
    CaseStudyModalComponent,
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent {
  readonly langService = inject(LanguageService);

  readonly activeCaseStudy = signal<Project | null>(null);

  openCaseStudy(project: Project): void {
    this.activeCaseStudy.set(project);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden';
    }
  }

  closeCaseStudy(): void {
    this.activeCaseStudy.set(null);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }
}

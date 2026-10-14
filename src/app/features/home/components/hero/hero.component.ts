import { Component, inject } from '@angular/core';
import { LanguageService } from '../../../../core/services/language.service';
import { PORTFOLIO_CONFIG } from '../../../../core/data/portfolio.config';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  readonly langService = inject(LanguageService);
  readonly config = PORTFOLIO_CONFIG;

  scrollTo(selector: string): void {
    if (typeof document !== 'undefined') {
      const el = document.querySelector(selector);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }
}

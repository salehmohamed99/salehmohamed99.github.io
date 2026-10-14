import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { PORTFOLIO_CONFIG } from '../../core/data/portfolio.config';

@Component({
  selector: 'app-about-page',
  standalone: true,
  imports: [],
  templateUrl: './about-page.component.html',
  styleUrl: './about-page.component.scss',
})
export class AboutPageComponent {
  readonly langService = inject(LanguageService);
  readonly config = PORTFOLIO_CONFIG;
}

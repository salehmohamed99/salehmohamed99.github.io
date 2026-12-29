import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../../../core/services/language.service';
import { PORTFOLIO_CONFIG } from '../../../../core/data/portfolio.config';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent {
  readonly langService = inject(LanguageService);
  readonly config = PORTFOLIO_CONFIG;
}

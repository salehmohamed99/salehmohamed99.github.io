import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';
import { PORTFOLIO_CONFIG } from '../../core/data/portfolio.config';

@Component({
  selector: 'app-services-page',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './services-page.component.html',
  styleUrl: './services-page.component.scss',
})
export class ServicesPageComponent {
  readonly langService = inject(LanguageService);
  readonly config = PORTFOLIO_CONFIG;
}

import { Component, inject } from '@angular/core';
import { LanguageService } from '../../../../core/services/language.service';

@Component({
  selector: 'app-engineering-approach',
  standalone: true,
  templateUrl: './engineering-approach.component.html',
  styleUrl: './engineering-approach.component.scss',
})
export class EngineeringApproachComponent {
  readonly langService = inject(LanguageService);
}

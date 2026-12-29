import { Component, EventEmitter, HostListener, Input, Output, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Project } from '../../core/models/portfolio.models';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-case-study-modal',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './case-study-modal.component.html',
  styleUrl: './case-study-modal.component.scss',
})
export class CaseStudyModalComponent {
  readonly langService = inject(LanguageService);

  @Input({ required: true }) project!: Project;
  @Output() close = new EventEmitter<void>();

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeModal();
  }

  closeModal(): void {
    this.close.emit();
  }

  onBackdropClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('modal-backdrop')) {
      this.closeModal();
    }
  }
}

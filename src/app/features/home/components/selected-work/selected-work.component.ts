import { Component, EventEmitter, Output, computed, inject } from '@angular/core';
import { LanguageService } from '../../../../core/services/language.service';
import { Project } from '../../../../core/models/portfolio.models';

@Component({
  selector: 'app-selected-work',
  standalone: true,
  templateUrl: './selected-work.component.html',
  styleUrl: './selected-work.component.scss',
})
export class SelectedWorkComponent {
  readonly langService = inject(LanguageService);

  readonly featuredProject = computed(() => this.langService.data().projects[0] ?? null);
  readonly supportingProjects = computed(() => this.langService.data().projects.slice(1));

  @Output() viewCaseStudy = new EventEmitter<Project>();

  openCaseStudy(project: Project): void {
    this.viewCaseStudy.emit(project);
  }
}

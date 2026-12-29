import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';
import { Project } from '../../core/models/portfolio.models';
import { CaseStudyModalComponent } from '../case-study-modal/case-study-modal.component';

type ProjectFilter = 'all' | 'dotnet' | 'ai-automation' | 'erp-systems';

@Component({
  selector: 'app-projects-page',
  standalone: true,
  imports: [RouterLink, CaseStudyModalComponent],
  templateUrl: './projects-page.component.html',
  styleUrl: './projects-page.component.scss',
})
export class ProjectsPageComponent {
  readonly langService = inject(LanguageService);
  readonly activeCaseStudy = signal<Project | null>(null);
  readonly selectedFilter = signal<ProjectFilter>('all');

  readonly filteredProjects = computed(() => {
    const list = this.langService.data().projects;
    const filter = this.selectedFilter();
    if (filter === 'all') return list;
    return list.filter((p) => p.filterGroup === filter);
  });

  setFilter(filter: ProjectFilter): void {
    this.selectedFilter.set(filter);
  }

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

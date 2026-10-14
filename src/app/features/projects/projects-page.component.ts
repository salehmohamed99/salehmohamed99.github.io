import { Component, computed, inject, signal } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { Project } from '../../core/models/portfolio.models';
import { CaseStudyModalComponent } from '../case-study-modal/case-study-modal.component';

@Component({
  selector: 'app-projects-page',
  standalone: true,
  imports: [CaseStudyModalComponent],
  templateUrl: './projects-page.component.html',
  styleUrl: './projects-page.component.scss',
})
export class ProjectsPageComponent {
  readonly langService = inject(LanguageService);
  readonly activeCaseStudy = signal<Project | null>(null);
  readonly selectedFilter = signal<string>('all');

  readonly filteredProjects = computed(() => {
    const list = this.langService.data().projects;
    const filter = this.selectedFilter();
    if (filter === 'all') return list;
    if (filter === 'dotnet') {
      return list.filter((p) => p.tags.includes('ASP.NET Core') || p.tags.includes('C#'));
    }
    if (filter === 'automation') {
      return list.filter((p) => p.tags.includes('N8N') || p.tags.includes('Node.js'));
    }
    if (filter === 'systems') {
      return list.filter((p) => p.tags.includes('Odoo ERP') || p.tags.includes('SQL Server'));
    }
    return list;
  });

  setFilter(filter: string): void {
    this.selectedFilter.set(filter);
  }

  openCaseStudy(project: Project): void {
    this.activeCaseStudy.set(project);
  }

  closeCaseStudy(): void {
    this.activeCaseStudy.set(null);
  }
}

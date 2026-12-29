import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { LanguageService } from '../../core/services/language.service';
import { PORTFOLIO_CONFIG } from '../../core/data/portfolio.config';

@Component({
  selector: 'app-project-detail',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './project-detail.component.html',
  styleUrl: './project-detail.component.scss',
})
export class ProjectDetailComponent {
  private readonly route = inject(ActivatedRoute);
  readonly langService = inject(LanguageService);
  readonly config = PORTFOLIO_CONFIG;

  private readonly projectId = toSignal(
    this.route.paramMap.pipe(map((params) => params.get('id') ?? '')),
    { initialValue: '' }
  );

  readonly projectIndex = computed(() => {
    const id = this.projectId();
    return this.langService.data().projects.findIndex((p) => p.id === id);
  });

  readonly project = computed(() => {
    const idx = this.projectIndex();
    const list = this.langService.data().projects;
    return idx >= 0 ? list[idx] : null;
  });

  readonly prevProject = computed(() => {
    const idx = this.projectIndex();
    const list = this.langService.data().projects;
    if (idx <= 0) return null;
    return list[idx - 1];
  });

  readonly nextProject = computed(() => {
    const idx = this.projectIndex();
    const list = this.langService.data().projects;
    if (idx < 0 || idx >= list.length - 1) return null;
    return list[idx + 1];
  });
}

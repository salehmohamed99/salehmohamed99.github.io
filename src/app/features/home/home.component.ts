import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  PLATFORM_ID,
  computed,
  inject,
  signal,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';
import { PORTFOLIO_CONFIG } from '../../core/data/portfolio.config';
import { Project } from '../../core/models/portfolio.models';
import { HeroComponent } from './components/hero/hero.component';
import { CaseStudyModalComponent } from '../case-study-modal/case-study-modal.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, HeroComponent, CaseStudyModalComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements AfterViewInit, OnDestroy {
  readonly langService = inject(LanguageService);
  readonly config = PORTFOLIO_CONFIG;
  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private readonly platformId = inject(PLATFORM_ID);
  private observer?: IntersectionObserver;

  readonly activeCaseStudy = signal<Project | null>(null);

  readonly featuredProjects = computed(() =>
    this.langService.data().projects.filter((p) => p.featured)
  );

  readonly moreProjects = computed(() =>
    this.langService.data().projects.filter((p) => !p.featured)
  );

  readonly workExperience = computed(() =>
    this.langService.data().experience.filter((e) => e.kind !== 'training')
  );

  readonly trainingExperience = computed(() =>
    this.langService.data().experience.filter((e) => e.kind === 'training')
  );

  ngAfterViewInit(): void {
    if (!isPlatformBrowser(this.platformId)) return;
    if (typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const elements = Array.from(
      this.elementRef.nativeElement.querySelectorAll('.fade-up')
    ) as HTMLElement[];

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            this.observer?.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '60px' }
    );

    const vh = window.innerHeight || 800;
    for (const el of elements) {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 1.1) {
        el.classList.add('visible');
      } else {
        el.classList.add('animate-ready');
        this.observer.observe(el);
      }
    }
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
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

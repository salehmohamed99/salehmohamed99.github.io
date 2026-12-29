import {
  AfterViewInit,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  PLATFORM_ID,
  ViewChild,
  effect,
  inject,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { ThemeService } from '../../../core/services/theme.service';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
}

@Component({
  selector: 'app-particle-canvas',
  standalone: true,
  template: `
    <canvas #bgCanvas id="canvas-bg" aria-hidden="true"></canvas>
    <div class="overlay-dark" aria-hidden="true"></div>
  `,
})
export class ParticleCanvasComponent implements AfterViewInit, OnDestroy {
  @ViewChild('bgCanvas') private canvasRef?: ElementRef<HTMLCanvasElement>;

  private readonly platformId = inject(PLATFORM_ID);
  private readonly ngZone = inject(NgZone);
  private readonly themeService = inject(ThemeService);

  private isBrowser = isPlatformBrowser(this.platformId);
  private ctx: CanvasRenderingContext2D | null = null;
  private width = 0;
  private height = 0;
  private particles: Particle[] = [];
  private animationId: number | null = null;
  private isLowEndDevice = false;
  private particleCount = 85;
  private connectionDist = 155;
  private lastFrameTime = 0;
  private lastMouseMove = 0;
  private prefersReducedMotion = false;
  private isDarkMode = true;

  private readonly onResizeBound = () => this.resizeCanvas();
  private readonly onMouseMoveBound = (e: MouseEvent) => this.handleMouseMove(e);

  constructor() {
    effect(() => {
      this.isDarkMode = this.themeService.isDark();
      if (this.isBrowser && this.prefersReducedMotion && this.ctx) {
        this.renderFrame();
      }
    });
  }

  ngAfterViewInit(): void {
    if (!this.isBrowser) return;

    const canvas = this.canvasRef?.nativeElement;
    if (!canvas) return;

    this.ctx = canvas.getContext('2d');
    if (!this.ctx) return;

    this.isLowEndDevice = /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    this.prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.particleCount = this.isLowEndDevice ? 40 : 85;
    this.connectionDist = this.isLowEndDevice ? 115 : 155;
    this.isDarkMode = this.themeService.isDark();

    this.ngZone.runOutsideAngular(() => {
      this.resizeCanvas();
      window.addEventListener('resize', this.onResizeBound, { passive: true });
      if (!this.isLowEndDevice && !this.prefersReducedMotion) {
        window.addEventListener('mousemove', this.onMouseMoveBound, { passive: true });
      }

      if (this.prefersReducedMotion) {
        this.renderFrame();
      } else {
        this.animate(0);
      }
    });
  }

  ngOnDestroy(): void {
    if (!this.isBrowser) return;
    if (this.animationId !== null) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }
    window.removeEventListener('resize', this.onResizeBound);
    window.removeEventListener('mousemove', this.onMouseMoveBound);
  }

  private resizeCanvas(): void {
    const canvas = this.canvasRef?.nativeElement;
    if (!canvas || !this.ctx) return;
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    canvas.width = this.width;
    canvas.height = this.height;
    this.initParticles();
    if (this.prefersReducedMotion) {
      this.renderFrame();
    }
  }

  private initParticles(): void {
    this.particles = [];
    for (let i = 0; i < this.particleCount; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.2,
        radius: this.isLowEndDevice ? Math.random() * 1.4 + 0.9 : Math.random() * 2 + 1.1,
        alpha: Math.random() * 0.45 + 0.2,
      });
    }
  }

  private handleMouseMove(e: MouseEvent): void {
    const now = Date.now();
    if (now - this.lastMouseMove < 20) return;
    this.lastMouseMove = now;

    const mx = e.clientX;
    const my = e.clientY;
    for (const p of this.particles) {
      const dx = p.x - mx;
      const dy = p.y - my;
      const dist = Math.hypot(dx, dy);
      if (dist < 110 && dist > 0) {
        const angle = Math.atan2(dy, dx);
        const force = ((110 - dist) / 110) * 0.22;
        p.vx = Math.max(-0.95, Math.min(0.95, p.vx + Math.cos(angle) * force));
        p.vy = Math.max(-0.95, Math.min(0.95, p.vy + Math.sin(angle) * force));
      }
    }
  }

  private renderFrame(): void {
    if (!this.ctx) return;
    this.ctx.clearRect(0, 0, this.width, this.height);

    const rgb = this.isDarkMode ? '0, 255, 0' : '22, 163, 74';
    const lineScale = this.isDarkMode
      ? this.isLowEndDevice
        ? 0.14
        : 0.24
      : this.isLowEndDevice
        ? 0.12
        : 0.2;
    const dotBoost = this.isDarkMode ? 0.18 : 0.08;

    for (let i = 0; i < this.particles.length; i++) {
      for (let j = i + 1; j < this.particles.length; j++) {
        const dx = this.particles[i].x - this.particles[j].x;
        const dy = this.particles[i].y - this.particles[j].y;
        const dist = Math.hypot(dx, dy);
        if (dist < this.connectionDist) {
          this.ctx.beginPath();
          this.ctx.moveTo(this.particles[i].x, this.particles[i].y);
          this.ctx.lineTo(this.particles[j].x, this.particles[j].y);
          this.ctx.strokeStyle = `rgba(${rgb}, ${(1 - dist / this.connectionDist) * lineScale})`;
          this.ctx.lineWidth = this.isLowEndDevice ? 0.5 : 0.7;
          this.ctx.stroke();
        }
      }
    }

    for (const p of this.particles) {
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(${rgb}, ${p.alpha + dotBoost})`;
      this.ctx.fill();
    }
  }

  private animate(timestamp: number): void {
    const interval = this.isLowEndDevice ? 33 : 16;
    if (timestamp && this.lastFrameTime && timestamp - this.lastFrameTime < interval) {
      this.animationId = requestAnimationFrame((t) => this.animate(t));
      return;
    }
    this.lastFrameTime = timestamp;

    this.renderFrame();

    for (const p of this.particles) {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0) p.x = this.width;
      if (p.x > this.width) p.x = 0;
      if (p.y < 0) p.y = this.height;
      if (p.y > this.height) p.y = 0;
    }

    this.animationId = requestAnimationFrame((t) => this.animate(t));
  }
}

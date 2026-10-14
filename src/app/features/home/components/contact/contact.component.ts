import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { LanguageService } from '../../../../core/services/language.service';
import { PORTFOLIO_CONFIG } from '../../../../core/data/portfolio.config';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.scss',
})
export class ContactComponent {
  private readonly fb = inject(FormBuilder);
  readonly langService = inject(LanguageService);
  readonly config = PORTFOLIO_CONFIG;

  readonly isSubmitting = signal<boolean>(false);
  readonly submissionCompleted = signal<boolean>(false);
  readonly copySuccess = signal<boolean>(false);

  readonly contactForm: FormGroup = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    inquiryType: ['backend-role', [Validators.required]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  isFieldInvalid(fieldName: string): boolean {
    const field = this.contactForm.get(fieldName);
    return !!field && field.invalid && (field.dirty || field.touched);
  }

  onSubmit(): void {
    if (this.contactForm.invalid) {
      this.contactForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);

    const formValues = this.contactForm.value;
    const recipient = this.config.social.email;
    const subject = encodeURIComponent(
      `[Portfolio Inquiry - ${formValues.inquiryType}] From ${formValues.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formValues.name}\nEmail: ${formValues.email}\nCategory: ${formValues.inquiryType}\n\nMessage:\n${formValues.message}`
    );

    // Open mailto with prefilled context without fabricating a fake server success
    if (typeof window !== 'undefined') {
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    }

    this.isSubmitting.set(false);
    this.submissionCompleted.set(true);
  }

  copyEmail(): void {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(this.config.social.email).then(() => {
        this.copySuccess.set(true);
        setTimeout(() => this.copySuccess.set(false), 2500);
      });
    }
  }
}

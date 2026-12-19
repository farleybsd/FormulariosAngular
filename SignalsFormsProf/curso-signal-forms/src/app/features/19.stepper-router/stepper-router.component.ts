import { Component, computed, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterOutlet, RouterLink, Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { filter, map } from 'rxjs';
import { steps } from './data/steps';
import { FormService } from './services/form.service';
import { submit } from '@angular/forms/signals';

@Component({
  selector: 'app-stepper-router',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './stepper-router.component.html',
  styleUrl: './stepper-router.component.css',
})
export class StepperRouter {
  private router = inject(Router);
  private activatedRoute = inject(ActivatedRoute);
  private formService = inject(FormService);

  private currentStepRoute = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
      map((url) => url.split('/').pop()),
    ),
  );

  protected currentStepIndex = computed(() => {
    return this.steps().findIndex((step) => step.path === this.currentStepRoute());
  });

  protected isFirstStep = computed(() => this.currentStepIndex() === 0);

  protected isLastStep = computed(() => this.currentStepIndex() === this.steps().length - 1);

  protected currentForm = computed(() => {
    const step = this.steps()[this.currentStepIndex()];
    return this.formService.form[step.formKey];
  });

  protected currentFormState = computed(() => this.currentForm()());

  protected isCurrentStepFormValid = computed(() => this.currentFormState().valid());

  protected steps = signal(steps);

  protected previousStep() {
    const path = this.steps()[this.currentStepIndex() - 1].path;
    this.router.navigate([path], { relativeTo: this.activatedRoute });
  }

  protected nextStep() {
    const path = this.steps()[this.currentStepIndex() + 1].path;
    this.router.navigate([path], { relativeTo: this.activatedRoute });
  }

  protected submit() {
    submit(this.formService.form, {
      action: async (form) => {
        console.log(form().value());

        await this.router.navigate(['dados-pessoais'], { relativeTo: this.activatedRoute });

        return {
          kind: 'serverError',
          fieldTree: form.personalData.cpf().fieldTree,
          message: 'Esse CPF já está em uso',
        };
      },
    });
  }
}

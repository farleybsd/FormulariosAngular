import { Component, computed, effect, signal } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { compatForm } from '@angular/forms/signals/compat';
import { FormRoot, FormField } from '@angular/forms/signals';
import { JsonPipe } from '@angular/common';

function strongPasswordValidator(): (control: AbstractControl) => ValidationErrors | null {
  const validationError: ValidationErrors = { weakPassword: true };
  const patterns = [/[a-z]/, /[A-Z]/, /[0-9]/, /[!@#$%^&*]/];

  return (control: AbstractControl) => {
    if (control.value.length < 8) {
      return validationError;
    }

    const score = patterns.reduce((score, pattern) => {
      if (pattern.test(control.value)) {
        return score + 1;
      }

      return score;
    }, 0);

    return score >= 3 ? null : validationError;
  };
}

@Component({
  selector: 'app-compat-form',
  imports: [FormRoot, FormField, ReactiveFormsModule, JsonPipe],
  templateUrl: './compat-form.component.html',
  styleUrl: './compat-form.component.css',
})
export class CompatForm {
  protected formModel = signal({
    password: new FormControl('', {
      validators: [strongPasswordValidator()],
      nonNullable: true,
    }),
    creditCardPayment: new FormGroup({
      number: new FormControl('', {
        validators: [Validators.required],
        nonNullable: true,
      }),
      cvv: new FormControl('', {
        validators: [Validators.required],
        nonNullable: true,
      }),
      expirationDate: new FormControl('', {
        validators: [Validators.required],
        nonNullable: true,
      }),
    }),
  });

  protected form = compatForm(this.formModel);

  protected formValue = computed(() => {
    return {
      password: this.form.password().value(),
      creditCardPayment: this.form.creditCardPayment().value(),
    }
  })

  constructor() {
    effect(() => {
      console.log(this.form.password().errors());
    });
  }
}
